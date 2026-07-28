import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useActiveProfile } from "@/components/hearth/ProfileContext";
import { CATEGORIES, DOCUMENTS as DEMO_DOCS, MEMBERS } from "@/lib/hearthData";
import { useDocuments } from "@/hooks/useDocuments";
import RoomScene from "@/components/hearth/RoomScene";
import CategoryRoomBg from "@/components/hearth/rooms/CategoryRoomBgs";
import Avatar from "@/components/hearth/Avatar";
import UploadAnimation from "@/components/hearth/UploadAnimation";
import ConnectUtility from "@/components/hearth/ConnectUtility";
import { Users, Eye, EyeOff, Upload, Zap } from "lucide-react";

function isVisible(doc, profileId) {
  if (doc.visibility === "shared" || !doc.visibility) return true;
  if (doc.visibility === "admin") {
    const me = MEMBERS.find((m) => m.id === profileId);
    return me?.role === "Admin" || doc.owner === profileId;
  }
  if (doc.visibility === "private") return doc.owner === profileId;
  return false;
}

const VIS = {
  shared: { label: "shared", icon: Users, color: "#6B8E5A" },
  admin: { label: "admin", icon: Eye, color: "#D4A857" },
  private: { label: "private", icon: EyeOff, color: "#C5705D" },
};

export default function CategoryDetail() {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { profile } = useActiveProfile();
  const [uploading, setUploading] = useState(false);
  const cat = CATEGORIES.find((c) => c.id === categoryId);
  const { documents, isLoading, refetch } = useDocuments();
  const [connectOpen, setConnectOpen] = useState(false);

  // Always union demo + live so every drawer has content. Live wins on title
  // duplicates so re-uploads update the displayed doc.
  const allDocs = useMemo(() => {
    const liveTitles = new Set(documents.map((d) => d.title));
    const demoMinusOverlap = DEMO_DOCS.filter((d) => !liveTitles.has(d.title));
    return [...documents, ...demoMinusOverlap];
  }, [documents]);

  if (!cat) {
    return (
      <RoomScene
        background={<CategoryRoomBg categoryId="ids" />}
        roomName="hmm"
        greeting="that drawer doesn't exist. want me to take you back to the vault?"
        quickReplies={[{ id: "v", label: "back to vault", onClick: () => navigate("/vault") }]}
        panelTitle="Not found"
      >
        <div className="text-center py-6 font-hand text-xl text-soft-brown">no drawer here.</div>
      </RoomScene>
    );
  }

  const docs = allDocs.filter((d) => d.category === categoryId && isVisible(d, profile?.id));
  const hasLive = documents.some((d) => d.category === categoryId);

  const uploadButton = (
    <div className="flex items-center gap-2 shrink-0">
      {categoryId === "utilities" && (
        <button
          onClick={() => setConnectOpen(true)}
          className="btn-chunky btn-chunky-sage flex items-center gap-1.5"
          style={{ fontSize: 13 }}
          title="Connect Toronto Hydro / Enbridge / Rogers — auto-fetch every billing cycle"
        >
          <Zap className="w-3.5 h-3.5" strokeWidth={2.5} />
          auto-fetch
        </button>
      )}
      <button
        onClick={() => setUploading(true)}
        className="btn-chunky btn-chunky-primary flex items-center gap-1.5"
        style={{ fontSize: 13 }}
      >
        <Upload className="w-3.5 h-3.5" strokeWidth={2.5} />
        add
      </button>
    </div>
  );

  return (
    <>
      <RoomScene
        background={<CategoryRoomBg categoryId={cat.id} />}
        roomName={`the ${cat.name.toLowerCase()} drawer`}
        subtitle={`${docs.length} doc${docs.length !== 1 ? "s" : ""}${hasLive ? " · live" : ""}`}
        greeting={
          isLoading
            ? "let me find that drawer…"
            : `your ${cat.name.toLowerCase()} drawer. ${docs.length} ${docs.length === 1 ? "doc" : "docs"} inside${docs.length ? "." : " yet — drop something!"}`
        }
        quickReplies={[
          ...(docs[0]
            ? [{ id: "first", label: `open "${(docs[0].title || "doc").split(" ").slice(0, 2).join(" ")}…"`, onClick: () => navigate(`/doc/${docs[0].id}`) }]
            : []),
          { id: "back", label: "back to vault", onClick: () => navigate("/vault") },
          { id: "up", label: "drop a new doc", onClick: () => setUploading(true) },
        ]}
        panelTitle={`${cat.icon} ${cat.name}`}
        panelSubtitle={cat.desc}
        accent={cat.color}
        headerRight={uploadButton}
        onBack={() => navigate("/vault")}
        backLabel="vault"
      >
        <div className="space-y-2">
          {docs.map((doc) => {
            const ownerId = doc.owner || doc.created_by_id;
            const owner = MEMBERS.find((m) => m.id === ownerId);
            const Vis = VIS[doc.visibility] || VIS.shared;
            const VIcon = Vis.icon;
            const isLiveEntity = !!doc.created_date || !!doc.created_by_id;
            return (
              <button
                key={doc.id}
                onClick={() => navigate(`/doc/${doc.id}`)}
                className="w-full text-left transition hover:-translate-y-0.5 active:translate-y-0.5"
                style={{
                  background: "#FFFFFF",
                  borderRadius: "18px",
                  border: "2.5px solid #5A4530",
                  boxShadow: "0 3px 0 #5A4530, 0 6px 12px -4px rgba(58, 40, 32, 0.2)",
                  padding: "12px 14px",
                }}
              >
                <div className="flex items-center gap-3">
                  <Avatar member={owner} size={40} />
                  <div className="flex-1 min-w-0">
                    <div className="font-serif font-semibold text-charcoal truncate text-base flex items-center gap-2">
                      {doc.title}
                      {isLiveEntity && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-sage/20 text-leaf font-bold uppercase tracking-wide">
                          live
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                      {(doc.tags || []).map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-beige text-soft-brown font-medium">
                          {tag}
                        </span>
                      ))}
                      {doc.expires_at && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/30 text-soft-brown font-medium">
                          expires {doc.expires_at}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="flex items-center gap-1 text-[11px] justify-end font-bold" style={{ color: Vis.color }}>
                      <VIcon className="w-3 h-3" strokeWidth={2.5} />
                      <span>{Vis.label}</span>
                    </div>
                    <div className="text-[10px] text-soft-brown mt-0.5">{doc.date || doc.status || ""}</div>
                  </div>
                </div>
              </button>
            );
          })}
          {docs.length === 0 && (
            <div className="text-center py-12">
              <div className="font-hand text-xl text-soft-brown mb-3">
                nothing here yet · drop something
              </div>
              <button
                onClick={() => setUploading(true)}
                className="btn-chunky btn-chunky-primary inline-flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" strokeWidth={2.5} />
                drop a doc into {cat.name.toLowerCase()}
              </button>
            </div>
          )}
        </div>
      </RoomScene>

      {uploading && (
        <UploadAnimation
          onClose={() => setUploading(false)}
          onUploaded={() => refetch()}
        />
      )}

      <ConnectUtility
        open={connectOpen}
        defaultProviderId="toronto-hydro"
        onClose={() => setConnectOpen(false)}
        onConnected={() => refetch()}
      />
    </>
  );
}
