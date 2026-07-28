import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useActiveProfile } from "@/components/hearth/ProfileContext";
import { MEMBERS, CATEGORIES, DOCUMENTS as DEMO_DOCS } from "@/lib/hearthData";
import { useDocuments } from "@/hooks/useDocuments";
import RoomScene from "@/components/hearth/RoomScene";
import VaultRoomBg from "@/components/hearth/rooms/VaultRoomBg";
import Avatar from "@/components/hearth/Avatar";
import UploadAnimation from "@/components/hearth/UploadAnimation";
import { Upload } from "lucide-react";

function isVisible(doc, profileId) {
  if (doc.visibility === "shared" || !doc.visibility) return true;
  if (doc.visibility === "admin") {
    const me = MEMBERS.find((m) => m.id === profileId);
    return me?.role === "Admin" || doc.owner === profileId;
  }
  if (doc.visibility === "private") return doc.owner === profileId;
  return false;
}

export default function Vault() {
  const navigate = useNavigate();
  const { profile } = useActiveProfile();
  const [filter, setFilter] = useState(null);
  const [uploading, setUploading] = useState(false);
  const { documents, isLoading, refetch } = useDocuments();

  // Always union demo + live so every drawer has content. Live wins on title
  // duplicates.
  const allDocs = useMemo(() => {
    const liveTitles = new Set(documents.map((d) => d.title));
    const demoMinusOverlap = DEMO_DOCS.filter((d) => !liveTitles.has(d.title));
    return [...documents, ...demoMinusOverlap];
  }, [documents]);

  const visibleDocs = useMemo(
    () => allDocs.filter((d) => isVisible(d, profile?.id)),
    [allDocs, profile]
  );

  const countFor = (catId) => {
    let docs = visibleDocs.filter((d) => d.category === catId);
    if (filter) docs = docs.filter((d) => (d.owner || d.created_by_id) === filter);
    return docs.length;
  };

  const totalDocs = visibleDocs.length;
  const hasLive = documents.length > 0;

  const uploadButton = (
    <button
      onClick={() => setUploading(true)}
      className="btn-chunky btn-chunky-primary flex items-center gap-1.5 shrink-0"
      style={{ fontSize: 13 }}
    >
      <Upload className="w-3.5 h-3.5" strokeWidth={2.5} />
      drop a doc
    </button>
  );

  return (
    <>
      <RoomScene
        background={<VaultRoomBg />}
        roomName="the records archive"
        subtitle={`${CATEGORIES.length} drawers · ${totalDocs} docs${hasLive ? " · live" : " (demo seed)"}`}
        greeting={
          isLoading
            ? "let me pull your archive…"
            : hasLive
              ? `welcome back! you've got ${totalDocs} documents on file. which drawer?`
              : `archive is empty — drop your first doc and i'll file it!`
        }
        quickReplies={[
          { id: "up", label: "drop a new doc", onClick: () => setUploading(true) },
          { id: "ids", label: "show me IDs", onClick: () => navigate("/vault/ids") },
          { id: "ut", label: "open utilities", onClick: () => navigate("/vault/utilities") },
        ]}
        panelTitle="Your Vault"
        panelSubtitle={`${CATEGORIES.length} drawers · ${totalDocs} document${totalDocs !== 1 ? "s" : ""}`}
        accent="#7A5A40"
        headerRight={uploadButton}
      >
        {/* Filter strip */}
        <div className="mb-4 flex items-center gap-2 overflow-x-auto pb-1">
          <span className="text-[11px] text-soft-brown font-medium uppercase tracking-wide shrink-0">filter:</span>
          <button
            onClick={() => setFilter(null)}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-full transition"
            style={{
              background: filter === null ? "#C5705D" : "#FBF6EC",
              color: filter === null ? "#FBF6EC" : "#3A3128",
              border: `2px solid ${filter === null ? "#7A3525" : "#5A4530"}`,
              fontSize: 12,
              fontWeight: 600,
              boxShadow: `0 3px 0 ${filter === null ? "#7A3525" : "#5A4530"}`,
            }}
          >
            🏡 everyone
          </button>
          {MEMBERS.map((m) => (
            <button
              key={m.id}
              onClick={() => setFilter(filter === m.id ? null : m.id)}
              className="shrink-0 flex items-center gap-1.5 px-2 py-1 rounded-full transition"
              style={{
                background: filter === m.id ? "#C5705D" : "#FBF6EC",
                color: filter === m.id ? "#FBF6EC" : "#3A3128",
                border: `2px solid ${filter === m.id ? "#7A3525" : "#5A4530"}`,
                fontSize: 12,
                fontWeight: 600,
                boxShadow: `0 3px 0 ${filter === m.id ? "#7A3525" : "#5A4530"}`,
              }}
            >
              <Avatar member={m} size={20} />
              {m.name.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => {
            const count = countFor(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => navigate(`/vault/${cat.id}`)}
                className="relative text-left p-4 transition hover:-translate-y-1 active:translate-y-0.5"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "20px",
                  border: "2.5px solid #5A4530",
                  boxShadow: "0 4px 0 #5A4530, 0 8px 14px -4px rgba(58, 40, 32, 0.25)",
                }}
              >
                <div
                  className="absolute -top-3 -right-3 w-11 h-11 rounded-full flex items-center justify-center text-xl"
                  style={{
                    background: cat.color,
                    border: "2.5px solid #5A4530",
                    boxShadow: "0 3px 0 #5A4530",
                    color: "#FBF6EC",
                  }}
                >
                  {cat.icon}
                </div>
                <div className="font-serif font-semibold text-charcoal text-base leading-tight pr-9">
                  {cat.name}
                </div>
                <div className="text-[11px] text-soft-brown mt-0.5 line-clamp-1">{cat.desc}</div>
                <div
                  className="mt-2 inline-block text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ background: `${cat.color}22`, color: cat.color }}
                >
                  {count} {count === 1 ? "doc" : "docs"}
                </div>
              </button>
            );
          })}
        </div>

        {!hasLive && !isLoading && (
          <div className="mt-4 text-center font-hand text-sm text-soft-brown">
            ✶ showing demo seed — drop a doc to start your real archive
          </div>
        )}
      </RoomScene>

      {uploading && (
        <UploadAnimation
          onClose={() => setUploading(false)}
          onUploaded={() => refetch()}
        />
      )}
    </>
  );
}
