import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CATEGORIES, DOCUMENTS as DEMO_DOCS } from "@/lib/hearthData";
import { useDocuments } from "@/hooks/useDocuments";
import { base44 } from "@/api/base44Client";
import RoomScene from "@/components/hearth/RoomScene";
import CategoryRoomBg from "@/components/hearth/rooms/CategoryRoomBgs";
import { FileText, Download, Share2, Trash2, Loader2 } from "lucide-react";

function formatExpiry(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export default function DocumentDetail() {
  const { docId } = useParams();
  const navigate = useNavigate();
  const { documents, isLoading, refetch } = useDocuments();
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  // Find in live first, then fall back to demo seed
  const doc = useMemo(
    () => documents.find((d) => d.id === docId) || DEMO_DOCS.find((d) => d.id === docId),
    [documents, docId]
  );

  // Live docs (from the entity) are id-strings from base44. Demo docs have
  // hardcoded id strings like "d1" — those can't be deleted from the backend.
  const isLiveDoc = !!documents.find((d) => d.id === docId);

  const handleDelete = async () => {
    if (!isLiveDoc) {
      setDeleteError("This is a demo seed — only docs you've uploaded can be deleted.");
      return;
    }
    setDeleting(true);
    setDeleteError(null);
    try {
      await base44.entities.Document.delete(docId);
      await refetch?.();
      // Bounce back to the category drawer it came from
      const catId = doc?.category || "ids";
      navigate(`/vault/${catId}`);
    } catch (e) {
      setDeleteError(e?.message || "couldn't delete that doc");
      setDeleting(false);
    }
  };

  if (isLoading && !doc) {
    return (
      <RoomScene
        background={<CategoryRoomBg categoryId="ids" />}
        roomName="loading…"
        greeting="grabbing that document…"
        panelTitle="Loading"
      >
        <div className="text-center py-6 font-hand text-xl text-soft-brown">one sec…</div>
      </RoomScene>
    );
  }

  if (!doc) {
    return (
      <RoomScene
        background={<CategoryRoomBg categoryId="ids" />}
        roomName="hmm"
        greeting="can't find that doc. want to head back?"
        quickReplies={[{ id: "v", label: "back to vault", onClick: () => navigate("/vault") }]}
        panelTitle="Not found"
      >
        <div className="text-center py-6 font-hand text-xl text-soft-brown">doc not found.</div>
      </RoomScene>
    );
  }

  const cat = CATEGORIES.find((c) => c.id === doc.category) ?? CATEGORIES[0];
  const expiry = formatExpiry(doc.expires_at);

  const shareButton = (
    <button
      onClick={() => alert("(mocked) shared with the household")}
      className="btn-chunky btn-chunky-primary flex items-center gap-1.5 shrink-0"
      style={{ fontSize: 13 }}
    >
      <Share2 className="w-3.5 h-3.5" strokeWidth={2.5} />
      share
    </button>
  );

  return (
    <RoomScene
      background={<CategoryRoomBg categoryId={cat.id} />}
      roomName={`looking at "${doc.title.length > 30 ? doc.title.slice(0, 30) + "…" : doc.title}"`}
      subtitle={`from the ${cat.name.toLowerCase()} drawer`}
      greeting={`here's "${doc.title}". want me to do something with it?`}
      quickReplies={[
        { id: "drawer", label: `back to ${cat.name.toLowerCase()}`, onClick: () => navigate(`/vault/${cat.id}`) },
        { id: "remind", label: "remind me about this", onClick: () => window.dispatchEvent(new CustomEvent("ember-ask", { detail: `Remind me about ${doc.title}` })) },
        { id: "share", label: "share with household", onClick: () => alert("(mocked) shared with the household") },
      ]}
      panelTitle={`${cat.icon} ${doc.title}`}
      panelSubtitle={cat.name}
      accent={cat.color}
      headerRight={shareButton}
      onBack={() => navigate(-1)}
      backLabel={`${cat.name.toLowerCase()}`}
    >
      <div className="space-y-3">
        {/* Doc preview — embed the PDF if file_url is a PDF, else fallback card */}
        {doc.file_url && /\.pdf($|\?)/i.test(doc.file_url) ? (
          <div
            className="relative overflow-hidden"
            style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              border: "2.5px solid #5A4530",
              boxShadow: "0 4px 0 #5A4530, 0 8px 16px -4px rgba(58, 40, 32, 0.25)",
              height: "min(60vh, 520px)",
            }}
          >
            <embed src={doc.file_url} type="application/pdf" width="100%" height="100%" style={{ borderRadius: 16 }} />
            <div className="absolute top-3 right-3 text-[10px] text-soft-brown bg-beige px-2 py-1 rounded-full font-hand" style={{ border: "1.5px solid #5A4530" }}>
              preview
            </div>
          </div>
        ) : (
          <div
            className="flex items-center justify-center relative overflow-hidden p-8"
            style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              border: "2.5px solid #5A4530",
              boxShadow: "0 4px 0 #5A4530, 0 8px 16px -4px rgba(58, 40, 32, 0.25)",
              minHeight: "180px",
            }}
          >
            <div className="absolute top-3 right-3 text-[10px] text-soft-brown bg-beige px-2 py-1 rounded-full font-hand" style={{ border: "1.5px solid #5A4530" }}>
              preview
            </div>
            <div className="text-center">
              <FileText className="w-16 h-16 mx-auto mb-2 text-terracotta/40" strokeWidth={1.5} />
              <div className="font-serif text-charcoal font-semibold text-base">{doc.title}</div>
              {doc.status && (
                <div className="text-xs text-soft-brown mt-1 capitalize">{doc.status}</div>
              )}
            </div>
          </div>
        )}

        {/* Expiry */}
        {expiry && (
          <div
            className="p-3 flex items-center gap-3"
            style={{
              background: "#FFFFFF",
              borderRadius: "16px",
              border: "2.5px solid #5A4530",
              boxShadow: "0 3px 0 #5A4530",
            }}
          >
            <div className="text-2xl">⏰</div>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-soft-brown font-bold">expires</div>
              <div className="font-serif font-semibold text-charcoal text-base leading-tight">{expiry}</div>
            </div>
          </div>
        )}

        {/* Notes */}
        {doc.notes && (
          <div
            className="p-3"
            style={{
              background: "#FFFFFF",
              borderRadius: "16px",
              border: "2.5px solid #5A4530",
              boxShadow: "0 3px 0 #5A4530",
            }}
          >
            <div className="text-[10px] uppercase tracking-wide text-soft-brown font-bold mb-1.5">notes</div>
            <div className="text-sm text-charcoal whitespace-pre-wrap">{doc.notes}</div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          {doc.file_url ? (
            <a
              href={doc.file_url}
              target="_blank"
              rel="noreferrer"
              className="btn-chunky flex-1 flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={2.5} /> open file
            </a>
          ) : (
            <button disabled className="btn-chunky flex-1 flex items-center justify-center gap-1.5 opacity-50">
              <Download className="w-3.5 h-3.5" strokeWidth={2.5} /> no file
            </button>
          )}
          <button className="btn-chunky btn-chunky-primary flex-1 flex items-center justify-center gap-1.5">
            <Share2 className="w-3.5 h-3.5" strokeWidth={2.5} /> share
          </button>
        </div>

        {/* Delete — only enabled for live docs (uploaded via the app) */}
        <button
          onClick={() => setConfirmDelete(true)}
          disabled={!isLiveDoc}
          className="w-full flex items-center justify-center gap-1.5 px-4 py-2 mt-2 rounded-full font-semibold text-sm transition disabled:opacity-40"
          style={{
            background: "#FBF6EC",
            border: "2.5px solid #C5705D",
            color: "#C5705D",
            boxShadow: "0 3px 0 #7A3525",
          }}
          title={isLiveDoc ? "Delete this document" : "Demo seed — re-upload to make it deletable"}
        >
          <Trash2 className="w-3.5 h-3.5" strokeWidth={2.5} />
          {isLiveDoc ? "delete document" : "delete (demo seed only)"}
        </button>

        {deleteError && (
          <div className="text-[11px] text-terracotta px-3 py-2 rounded-lg bg-terracotta/10 border border-terracotta/30">
            {deleteError}
          </div>
        )}
      </div>

      {/* Confirm-delete modal */}
      {confirmDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
          <div
            className="absolute inset-0 backdrop-blur-sm"
            style={{ background: "rgba(20, 14, 10, 0.6)" }}
            onClick={() => !deleting && setConfirmDelete(false)}
          />
          <div
            className="relative bg-cream p-5 w-[min(380px,92vw)]"
            style={{
              borderRadius: "24px",
              border: "3px solid #5A4530",
              boxShadow: "0 8px 0 #5A4530, 0 20px 50px -10px rgba(0,0,0,0.5)",
            }}
          >
            <div className="font-serif font-semibold text-charcoal text-lg mb-1">delete this document?</div>
            <div className="text-sm text-soft-brown mb-4">
              <strong>{doc.title}</strong> will be permanently removed from your vault.
              This can't be undone.
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmDelete(false)}
                disabled={deleting}
                className="btn-chunky flex-1"
              >
                keep it
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="btn-chunky flex-1 flex items-center justify-center gap-1.5"
                style={{
                  background: "#C5705D",
                  color: "#FBF6EC",
                  border: "2.5px solid #7A3525",
                  boxShadow: "0 4px 0 #7A3525",
                }}
              >
                {deleting ? (
                  <><Loader2 className="w-3.5 h-3.5 animate-spin" /> deleting…</>
                ) : (
                  <><Trash2 className="w-3.5 h-3.5" strokeWidth={2.5} /> delete</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </RoomScene>
  );
}
