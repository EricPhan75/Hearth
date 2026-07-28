// Browser-side PDF text extraction using pdfjs-dist.
// Works for typed PDFs (most household documents). Scanned-image-only PDFs
// will return empty text — those need real OCR (Tesseract or Claude Vision)
// which is a follow-up.
//
// Usage:
//   const text = await extractPdfText(file);            // from a File / Blob
//   const text = await extractPdfTextFromUrl(url);      // from a URL string

import * as pdfjsLib from "pdfjs-dist/build/pdf.mjs";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.mjs?url";

// Wire up the worker so pdfjs runs off the main thread
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

const MAX_PAGES = 10;       // cap to keep prompt sizes reasonable
const MAX_CHARS = 8000;     // hard char cap (Anthropic context budget)

export async function extractPdfText(fileOrBlob) {
  if (!fileOrBlob) return "";
  try {
    const buf = await fileOrBlob.arrayBuffer();
    return await extractFromArrayBuffer(buf);
  } catch (e) {
    console.warn("[pdfText] extractPdfText failed", e);
    return "";
  }
}

export async function extractPdfTextFromUrl(url) {
  if (!url) return "";
  try {
    const res = await fetch(url);
    if (!res.ok) return "";
    const buf = await res.arrayBuffer();
    return await extractFromArrayBuffer(buf);
  } catch (e) {
    console.warn("[pdfText] extractPdfTextFromUrl failed", url, e);
    return "";
  }
}

async function extractFromArrayBuffer(buf) {
  const loadingTask = pdfjsLib.getDocument({ data: buf, disableWorker: false });
  const pdf = await loadingTask.promise;
  const pageCount = Math.min(pdf.numPages, MAX_PAGES);
  const chunks = [];
  for (let i = 1; i <= pageCount; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items
      .map((it) => ("str" in it ? it.str : ""))
      .filter(Boolean)
      .join(" ");
    chunks.push(pageText);
    if (chunks.join(" ").length > MAX_CHARS) break;
  }
  await pdf.destroy?.();
  let combined = chunks.join("\n\n").replace(/\s+/g, " ").trim();
  if (combined.length > MAX_CHARS) combined = combined.slice(0, MAX_CHARS) + " …(truncated)";
  return combined;
}
