import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { FileText, Sparkles, Check, UploadCloud, AlertTriangle } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { DOCUMENTS_QUERY_KEY } from "@/hooks/useDocuments";

const STAGES = [
  { t: 0, label: "reading..." },
  { t: 700, label: "categorizing..." },
  { t: 1500, done: true },
];

// Strip the extension and tidy up the filename for use as a doc title.
function titleFromFilename(name) {
  return name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
}

// Best-effort text extraction. For text-like files this is real content;
// for PDFs/images the result is mostly garbage but uploadDoc still gets
// the title to classify on. PDF parsing would require pdfjs-dist (not
// installed). A follow-up PR can swap this for a real PDF extractor.
async function readFileText(file) {
  if (!file) return "";
  if (file.size > 2_000_000) {
    // Skip giant files outright — Anthropic prompt budget can't fit them.
    return "";
  }
  try {
    const text = await file.text();
    // If a binary file (e.g. PDF) got through, the text will be mostly
    // non-printable. Strip non-printables and clip to ~4KB so we send
    // something sane to the classifier.
    const sane = text.replace(/[^\x20-\x7E\n\t]/g, " ").slice(0, 4000).trim();
    return sane;
  } catch {
    return "";
  }
}

export default function UploadAnimation({ onClose }) {
  const queryClient = useQueryClient();
  const inputRef = useRef(null);

  const [phase, setPhase] = useState("picking"); // picking | processing | done | error
  const [stage, setStage] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  // Drive the visual stage progression while processing.
  useEffect(() => {
    if (phase !== "processing") return;
    const timers = STAGES.map((s, i) => setTimeout(() => setStage(i), s.t));
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  const startUpload = async (file) => {
    if (!file) return;
    const docTitle = titleFromFilename(file.name) || "Untitled document";
    setTitle(docTitle);
    setStage(0);
    setPhase("processing");

    try {
      const fileText = await readFileText(file);
      const res = await base44.functions.invoke("uploadDoc", {
        title: docTitle,
        file_url: "", // no file storage wired yet; downloadable file is a follow-up
        file_text: fileText,
      });
      const data = res?.data ?? {};
      const cat = data.category || "ids";
      setCategory(cat);
      // Refresh anything reading the Document table so the new row shows up.
      queryClient.invalidateQueries({ queryKey: DOCUMENTS_QUERY_KEY });
      // Ensure the success state isn't shown before the visual animation finishes.
      setTimeout(() => {
        setPhase("done");
        // Nudge Hearth to react in the dock so the user sees the doc landed.
        window.dispatchEvent(
          new CustomEvent("ember-ask", {
            detail: `I just added "${docTitle}" to the cabinet (filed under ${cat}). Anything I should remind you about?`,
          })
        );
      }, STAGES[STAGES.length - 1].t);
    } catch (err) {
      setErrorMsg(err?.message || "Couldn't reach the cloud function. Try again.");
      setPhase("error");
    }
  };

  const onPick = (e) => {
    const file = e.target.files?.[0];
    startUpload(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer?.files?.[0];
    startUpload(file);
  };

  const done = phase === "done";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm" onClick={done || phase === "error" || phase === "picking" ? onClose : undefined} />

      <div
        className="relative bg-cream w-full max-w-sm text-center"
        style={{
          borderRadius: "28px",
          border: "3px solid #5A4530",
          boxShadow: "0 8px 0 #5A4530, 0 20px 40px -10px rgba(58, 40, 32, 0.5)",
          padding: "28px 24px",
        }}
      >
        {/* === PICKING === */}
        {phase === "picking" && (
          <div>
            <div className="font-hand text-2xl text-terracotta mb-1">drop a doc</div>
            <h2 className="font-serif text-lg font-semibold text-charcoal mb-4">
              I'll file it for you
            </h2>

            <label
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={onDrop}
              className="block cursor-pointer transition"
              style={{
                background: dragActive ? "#F5EBD8" : "#FFFFFF",
                borderRadius: "20px",
                border: `2.5px dashed ${dragActive ? "#C5705D" : "#5A4530"}`,
                padding: "28px 18px",
              }}
            >
              <UploadCloud
                className="w-10 h-10 mx-auto mb-2"
                style={{ color: dragActive ? "#C5705D" : "#7A5A40" }}
                strokeWidth={1.5}
              />
              <div className="font-serif font-semibold text-charcoal text-sm">
                drag a file here
              </div>
              <div className="text-[11px] text-soft-brown mt-1">
                or tap to browse · .txt .md .pdf
              </div>
              <input
                ref={inputRef}
                type="file"
                accept=".txt,.md,.pdf,text/*"
                className="hidden"
                onChange={onPick}
              />
            </label>

            <div className="mt-4 text-[11px] text-soft-brown font-hand">
              Hearth will read it, categorize it, and tuck it in the right drawer.
            </div>

            <button
              onClick={onClose}
              className="mt-4 px-4 py-2 rounded-full text-soft-brown text-sm hover:bg-beige"
            >
              never mind
            </button>
          </div>
        )}

        {/* === PROCESSING === */}
        {phase === "processing" && (
          <div>
            <div className="relative h-32 flex items-center justify-center mb-4">
              <div
                className="relative bg-white rounded-lg cozy-shadow px-4 py-6 transition-all duration-500"
                style={{ transform: "translateY(-4px) rotate(-2deg)" }}
              >
                <FileText className="w-12 h-12 text-terracotta" />
                {stage >= 1 && (
                  <div className="absolute -top-3 -right-3 text-3xl animate-pulse">🔍</div>
                )}
              </div>
            </div>
            <div className="font-hand text-2xl text-soft-brown animate-pulse">
              {STAGES[stage]?.label || "filing..."}
            </div>
            {title && (
              <div className="text-[11px] text-soft-brown/80 mt-1 truncate">{title}</div>
            )}
          </div>
        )}

        {/* === DONE === */}
        {phase === "done" && (
          <div className="animate-float-up">
            <div className="relative h-24 flex items-center justify-center mb-3">
              <div className="relative bg-white rounded-lg cozy-shadow px-4 py-5">
                <FileText className="w-10 h-10 text-terracotta" />
                <div className="absolute -top-2 -right-2 animate-float-up">
                  <Sparkles className="w-5 h-5 text-gold" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-full bg-sage flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
              <div className="font-serif font-semibold text-charcoal text-lg">filed it!</div>
            </div>
            <div className="text-sm text-charcoal mb-1 truncate">{title}</div>
            <div className="flex flex-wrap gap-1.5 justify-center mb-4">
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: "rgba(197, 112, 93, 0.18)", color: "#7A3525" }}
              >
                {category || "filed"}
              </span>
            </div>
            <div className="bg-beige rounded-xl p-3 text-sm text-charcoal mb-4">
              <span className="font-hand text-base text-terracotta">hearth: </span>
              tucked into the {category || "right"} drawer. ask me about it in the dock.
            </div>
            <button
              onClick={onClose}
              className="w-full px-4 py-2 rounded-full text-white text-sm font-semibold"
              style={{
                background: "#C5705D",
                border: "2.5px solid #7A3525",
                boxShadow: "0 3px 0 #7A3525",
              }}
            >
              done
            </button>
          </div>
        )}

        {/* === ERROR === */}
        {phase === "error" && (
          <div>
            <div className="relative h-20 flex items-center justify-center mb-3">
              <AlertTriangle className="w-12 h-12 text-terracotta" strokeWidth={1.5} />
            </div>
            <div className="font-serif font-semibold text-charcoal text-base mb-1">
              the fire flickered
            </div>
            <div className="text-xs text-soft-brown mb-4">{errorMsg}</div>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 rounded-full text-soft-brown text-sm border border-[#5A4530] bg-white"
              >
                close
              </button>
              <button
                onClick={() => {
                  setPhase("picking");
                  setErrorMsg("");
                  setTitle("");
                  setCategory(null);
                  setTimeout(() => inputRef.current?.click(), 50);
                }}
                className="flex-1 px-4 py-2 rounded-full text-white text-sm font-semibold"
                style={{
                  background: "#C5705D",
                  border: "2.5px solid #7A3525",
                  boxShadow: "0 3px 0 #7A3525",
                }}
              >
                try another
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
