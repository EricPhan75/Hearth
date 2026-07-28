import { useState, useEffect, useRef, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Send, Sparkles, ArrowRight } from "lucide-react";
import EmberIcon from "@/components/hearth/EmberIcon";
import BigEmber from "@/components/hearth/BigEmber";
import { useActiveProfile } from "@/components/hearth/ProfileContext";
import { HOUSEHOLD, MEMBERS, BILLS, TIMELINE_ITEMS } from "@/lib/hearthData";
import { useDocuments } from "@/hooks/useDocuments";
import { useGoogleCalendar } from "@/hooks/useGoogleCalendar";
import { useGoogleDrive } from "@/hooks/useGoogleDrive";
import { base44 } from "@/api/base44Client";

// --- Helpers --------------------------------------------------------------

const ACTION_PILL = { create_event: "calendar", split_bill: "bill" };
const GREETING_FLAG_KEY = "ember-greeting-shown";

const CATEGORY_LABEL = {
  ids: "IDs",
  insurance: "Insurance",
  housing: "Housing",
  utilities: "Utilities",
  financial: "Financial",
  medical: "Medical",
  vehicle: "Vehicle",
  family: "Family",
};

function stripActionJson(reply) {
  const start = reply.indexOf("{");
  const end = reply.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) return reply;
  return (reply.slice(0, start) + reply.slice(end + 1)).trim();
}

function buildHouseholdContext(profile, documents, calendarEvents = [], driveFiles = []) {
  return JSON.stringify(
    {
      household: { name: HOUSEHOLD.name, address: HOUSEHOLD.address },
      viewing_as: profile
        ? { name: profile.name, role: profile.role, relation: profile.relation }
        : null,
      members: MEMBERS.map((m) => ({ name: m.name, role: m.role, relation: m.relation })),
      documents: documents.map((d) => ({
        title: d.title,
        category: d.category,
        status: d.status,
        notes: d.notes,
        expires_at: d.expires_at,
      })),
      bills: BILLS.map((b) => ({
        title: b.title,
        amount: b.amount,
        paid_by: b.paidBy,
        split: b.split,
        owes: b.owes,
        status: b.status,
        date: b.date,
      })),
      upcoming: TIMELINE_ITEMS.map((t) => ({
        when: t.when,
        date: t.date,
        label: t.label,
        time: t.time,
        urgency: t.urgency,
        owner: t.owner,
      })),
      calendar_events: calendarEvents.map((e) => ({
        title: e.summary,
        start: e.start?.dateTime ?? e.start?.date,
        end: e.end?.dateTime ?? e.end?.date,
        description: e.description,
        location: e.location,
      })),
      drive_files: driveFiles.map((f) => ({
        name: f.name,
        type: f.mimeType,
        modified: f.modifiedTime,
      })),
    },
    null,
    2
  );
}

// Build the AC-style morning rundown. Returns the message body + a small set
// of action chips that can navigate to a drawer, send a message, or both.
function buildMorningRundown(profile, documents) {
  const firstName = profile?.name?.split(" ")[0] ?? "friend";
  const lines = [`hi ${firstName.toLowerCase()}! fire's going. here's the rundown:`];

  // Documents expiring in the next ~60 days
  const today = new Date();
  const expiring = documents
    .filter((d) => d.expires_at)
    .map((d) => {
      const exp = new Date(d.expires_at);
      const days = Math.floor((exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return { ...d, days };
    })
    .filter((d) => d.days >= 0 && d.days <= 60)
    .sort((a, b) => a.days - b.days);

  if (expiring.length === 0) {
    lines.push("• your cabinet is calm — nothing expiring soon");
  } else {
    expiring.slice(0, 3).forEach((d) => {
      const when = d.days === 0 ? "today" : d.days === 1 ? "tomorrow" : `in ${d.days} days`;
      lines.push(`• ${d.title} expires ${when}`);
    });
  }

  // Pending bills
  const pendingBills = BILLS.filter((b) => b.status === "pending");
  if (pendingBills.length > 0) {
    const b = pendingBills[0];
    lines.push(`• ${b.title} — $${b.amount} due ${b.date.toLowerCase()}`);
  }

  // This week's timeline
  const thisWeek = TIMELINE_ITEMS.filter((t) => t.when === "this-week");
  if (thisWeek.length > 0) {
    const t = thisWeek[0];
    lines.push(`• ${t.label}${t.date ? ` (${t.date}${t.time ? ` ${t.time}` : ""})` : ""}`);
  }

  lines.push("");
  lines.push("what can I help you with?");

  // Action chips — at most 4. Each can navigate, send a message, or both.
  const chips = [];

  if (expiring.length > 0) {
    const top = expiring[0];
    const catLabel = CATEGORY_LABEL[top.category] || top.category;
    chips.push({
      label: `open ${catLabel.toLowerCase()}`,
      route: `/vault/${top.category}`,
      message: `Show me my ${catLabel} documents`,
    });
  }

  if (pendingBills.length > 0) {
    chips.push({
      label: "split the bill",
      route: "/bills",
      message: `Split last month's ${pendingBills[0].title.toLowerCase()} 50/50`,
    });
  }

  chips.push({ label: "what's coming up?", message: "What's coming up this week?" });
  chips.push({ label: "ask me something else", focusInput: true });

  return { content: lines.join("\n"), chips };
}

// Route-aware quick-reply chips that sit above the input. Different from the
// embedded "first message" chips above — these are ongoing suggestions.
const DEFAULT_CHIPS = [
  "what's coming up?",
  "what expires soon?",
  "summarize my docs",
];

function chipsForRoute(pathname) {
  if (pathname.startsWith("/vault/")) {
    return [
      "what's in this drawer?",
      "anything expiring here?",
      "find me my passport",
    ];
  }
  if (pathname.startsWith("/vault")) {
    return [
      "what's expiring soon?",
      "where's my passport?",
      "what insurance do I have?",
    ];
  }
  if (pathname.startsWith("/doc/")) {
    return [
      "what does this say?",
      "remind me about this",
      "when does this expire?",
    ];
  }
  if (pathname.startsWith("/timeline")) {
    return [
      "what's this week?",
      "what's the next deadline?",
      "remind me about hydro",
    ];
  }
  if (pathname.startsWith("/bills")) {
    return [
      "who owes what?",
      "split last month's hydro 50/50",
      "any unpaid bills?",
    ];
  }
  return DEFAULT_CHIPS;
}

// Dock only shows on the living-room Home view. On subpages (RoomScene-based
// vaults/bills/timeline/doc-detail), conversation reverts to the inline
// EmberSpeechBubble above BigEmber.
const HIDDEN_ROUTES = [
  "/profile",
  "/neighborhood",
  "/account",
  "/settings",
  "/vault",
  "/bills",
  "/timeline",
  "/doc",
];

// --- Component ------------------------------------------------------------

export default function EmberDock() {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile } = useActiveProfile();
  const { documents, isLoading: docsLoading } = useDocuments();
  const { events: calendarEvents } = useGoogleCalendar();
  const { files: driveFiles } = useGoogleDrive();

  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const greetingShownRef = useRef(false);

  const messagesRef = useRef(messages);
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const ongoingChips = useMemo(() => chipsForRoute(location.pathname), [location.pathname]);
  const hidden = HIDDEN_ROUTES.some(
    (r) => location.pathname === r || location.pathname.startsWith(r + "/")
  );

  // Auto-scroll history to bottom on new messages.
  useEffect(() => {
    if (expanded) {
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }, [messages, expanded]);

  // ---- AC-style greeting on first session load ----
  // Fires once per browser session (sessionStorage), waits until profile
  // + documents are ready so the rundown is grounded in real data.
  useEffect(() => {
    if (hidden) return;
    if (greetingShownRef.current) return;
    if (!profile) return;
    if (docsLoading) return;
    if (sessionStorage.getItem(GREETING_FLAG_KEY) === "1") {
      greetingShownRef.current = true;
      return;
    }

    greetingShownRef.current = true;
    sessionStorage.setItem(GREETING_FLAG_KEY, "1");

    const rundown = buildMorningRundown(profile, documents);
    setMessages([
      {
        role: "hearth",
        content: rundown.content,
        chips: rundown.chips,
        greeting: true,
      },
    ]);
    // Small delay so the greeting feels deliberate, not instant.
    setTimeout(() => setExpanded(true), 500);
  }, [profile, documents, docsLoading, hidden]);

  // Listen for ember-ask (send a message) and ember-open (just expand).
  useEffect(() => {
    const askHandler = (e) => {
      if (e?.detail) send(e.detail);
      else setExpanded(true);
    };
    const openHandler = () => {
      setExpanded(true);
      setTimeout(() => inputRef.current?.focus(), 50);
    };
    window.addEventListener("ember-ask", askHandler);
    window.addEventListener("ember-open", openHandler);
    return () => {
      window.removeEventListener("ember-ask", askHandler);
      window.removeEventListener("ember-open", openHandler);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const send = async (text) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setInput("");
    setExpanded(true);

    const history = messagesRef.current.map((m) => ({
      role: m.role === "user" ? "user" : "assistant",
      content: m.content,
    }));

    setMessages((m) => [...m, { role: "user", content: t }]);
    setTyping(true);

    try {
      const household_context = buildHouseholdContext(profile, documents, calendarEvents, driveFiles);
      const res = await base44.functions.invoke("hearthChat", {
        message: t,
        history,
        household_context,
      });
      const data = res.data ?? {};
      const reply = data.reply ?? "…";
      const cleanContent = data.action ? stripActionJson(reply) : reply;
      const pill = data.action ? ACTION_PILL[data.action.action] : undefined;
      setMessages((m) => [
        ...m,
        { role: "hearth", content: cleanContent || "…", ...(pill ? { action: pill } : {}) },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "hearth", content: "the fire flickered for a second — try that again?" },
      ]);
    } finally {
      setTyping(false);
    }
  };

  // Handle a chip click from an embedded greeting-message chip set.
  // Chips can navigate, send a message, or just focus the input.
  const handleEmbeddedChip = (chip) => {
    if (chip.route) navigate(chip.route);
    if (chip.message) {
      send(chip.message);
    } else if (chip.focusInput) {
      setExpanded(true);
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  };

  if (hidden) return null;

  return (
    <>
      {/* Backdrop scrim only when expanded — closes history on tap */}
      {expanded && (
        <div
          className="fixed inset-0 z-30 bg-charcoal/30 backdrop-blur-[2px]"
          onClick={() => setExpanded(false)}
        />
      )}

      {/* BigEmber character floats next to the chat when expanded — talks while Hearth is typing */}
      {expanded && (
        <div
          className="fixed z-30 pointer-events-none hidden lg:block animate-float-up"
          style={{
            bottom: "0px",
            left: "calc(50% - 24rem - 320px)",
          }}
        >
          <div className="relative pointer-events-auto">
            <BigEmber size={320} talking={typing} butler={true} />
          </div>
        </div>
      )}

      {/* Dock container — pinned to bottom center, single chunky speech-bubble shell */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex justify-center px-2 sm:px-4 pb-2 sm:pb-3 pointer-events-none">
        <div
          className="w-full max-w-2xl pointer-events-auto bg-cream overflow-hidden animate-float-up"
          style={{
            borderRadius: "24px",
            border: "3px solid #5A4530",
            boxShadow: "0 8px 0 #5A4530, 0 20px 40px -8px rgba(58, 40, 32, 0.4)",
          }}
        >
          {/* Expanded history — top half of the unified bubble */}
          {expanded && (
            <div
              className="flex flex-col"
              style={{
                maxHeight: "min(56vh, 480px)",
              }}
            >
              {/* History header */}
              <div
                className="px-4 py-3 flex items-center gap-3"
                style={{
                  borderBottom: "3px solid #5A4530",
                  background: "linear-gradient(to right, #F5EBD8, #FBF6EC)",
                }}
              >
                <EmberIcon size={40} />
                <div className="flex-1">
                  <div className="font-serif font-semibold text-charcoal text-lg leading-tight">
                    Hearth
                  </div>
                  <div className="text-[11px] text-soft-brown flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> your butler · always listening
                  </div>
                </div>
                <button
                  onClick={() => setExpanded(false)}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition hover:scale-105"
                  style={{
                    background: "#FBF6EC",
                    border: "2.5px solid #5A4530",
                    boxShadow: "0 3px 0 #5A4530",
                    color: "#5A4530",
                  }}
                  aria-label="Minimize chat"
                >
                  <ChevronDown className="w-4 h-4" strokeWidth={3} />
                </button>
              </div>

              {/* History body */}
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                {messages.length === 0 && (
                  <div className="text-center py-6">
                    <div className="font-hand text-2xl text-terracotta mb-1">
                      hi{profile?.name ? `, ${profile.name.split(" ")[0].toLowerCase()}` : ""}!
                    </div>
                    <div className="font-hand text-base text-soft-brown">
                      ask me anything — or tap a chip below.
                    </div>
                  </div>
                )}
                {messages.map((msg, i) => {
                  const isGreeting = msg.role === "hearth" && msg.greeting;
                  return (
                    <div
                      key={i}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-float-up`}
                    >
                      {msg.role === "hearth" && (
                        <div className="mr-2 shrink-0">
                          <EmberIcon size={26} animate={false} />
                        </div>
                      )}
                      <div
                        className={`${isGreeting ? "max-w-[92%]" : "max-w-[80%]"} rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-terracotta text-white rounded-br-sm"
                            : "bg-white text-charcoal cozy-shadow rounded-bl-sm"
                        }`}
                        style={isGreeting ? { border: "2.5px solid #5A4530", boxShadow: "0 3px 0 #5A4530" } : undefined}
                      >
                        {isGreeting ? (
                          <div className="font-hand text-[15px] leading-snug whitespace-pre-wrap text-charcoal">
                            {msg.content}
                          </div>
                        ) : (
                          <div
                            dangerouslySetInnerHTML={{
                              __html: msg.content.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"),
                            }}
                          />
                        )}

                        {/* Embedded AC-style chips (greeting only) */}
                        {msg.chips && msg.chips.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {msg.chips.map((chip, ci) => {
                              const primary = ci === msg.chips.length - 1;
                              return (
                                <button
                                  key={ci}
                                  onClick={() => handleEmbeddedChip(chip)}
                                  className="px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition hover:-translate-y-0.5 active:translate-y-0.5 flex items-center gap-1.5"
                                  style={{
                                    background: primary ? "#C5705D" : "#FBF6EC",
                                    color: primary ? "#FBF6EC" : "#3A3128",
                                    border: `2.5px solid ${primary ? "#7A3525" : "#5A4530"}`,
                                    boxShadow: `0 2.5px 0 ${primary ? "#7A3525" : "#5A4530"}`,
                                  }}
                                >
                                  {chip.label}
                                  {(chip.route || primary) && (
                                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={3} />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {msg.action === "calendar" && (
                          <div className="mt-2 bg-beige rounded-lg px-2.5 py-1.5 text-[11px] text-charcoal flex items-center gap-2">
                            📅 <span className="font-medium">Calendar event created</span>
                          </div>
                        )}
                        {msg.action === "bill" && (
                          <div className="mt-2 bg-beige rounded-lg px-2.5 py-1.5 text-[11px] text-charcoal flex items-center gap-2">
                            🧾 <span className="font-medium">Added to Bills</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                {typing && (
                  <div className="flex justify-start">
                    <div className="mr-2 shrink-0">
                      <EmberIcon size={26} animate={false} />
                    </div>
                    <div className="bg-white rounded-2xl px-3.5 py-2.5 cozy-shadow flex gap-1">
                      <span className="w-1.5 h-1.5 bg-soft-brown/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-soft-brown/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-soft-brown/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>
            </div>
          )}

          {/* Bottom half of the unified bubble — chips + input.
              Separated from the history by a divider when expanded. */}
          <div style={{ borderTop: expanded ? "3px solid #5A4530" : "none" }}>
            <div className="px-3 pt-2.5 pb-1 flex items-center gap-2 overflow-x-auto">
              <span className="text-[10px] uppercase tracking-wide text-soft-brown font-bold shrink-0">
                try
              </span>
              {ongoingChips.map((chip) => (
                <button
                  key={chip}
                  onClick={() => send(chip)}
                  className="shrink-0 px-3 py-1 rounded-full text-[12px] font-medium transition hover:-translate-y-0.5 active:translate-y-0.5"
                  style={{
                    background: "#FBF6EC",
                    color: "#3A3128",
                    border: "2px solid #5A4530",
                    boxShadow: "0 2px 0 #5A4530",
                  }}
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="px-3 pb-2.5 pt-1 flex items-center gap-2"
            >
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition hover:scale-105"
                style={{
                  background: "radial-gradient(circle at 50% 60%, #F5D78A 0%, #D4A857 50%, #C5705D 100%)",
                  border: "2.5px solid #7A3525",
                  boxShadow: "0 3px 0 #7A3525",
                }}
                aria-label={expanded ? "Minimize Hearth chat" : "Open Hearth chat"}
              >
                <span className="text-sm">🔥</span>
              </button>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onFocus={() => setExpanded(true)}
                placeholder="ask hearth anything..."
                className="flex-1 bg-white rounded-full px-4 py-2.5 text-sm outline-none transition placeholder:text-soft-brown/70"
                style={{ border: "2.5px solid #5A4530" }}
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-40 transition"
                style={{
                  background: "#C5705D",
                  color: "#FBF6EC",
                  border: "2.5px solid #7A3525",
                  boxShadow: "0 3px 0 #7A3525",
                }}
                aria-label="Send message"
              >
                <Send className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
