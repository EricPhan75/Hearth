import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDocuments } from "@/hooks/useDocuments";
import { TIMELINE_ITEMS, BILLS, MEMBERS, CATEGORIES, DOCUMENTS as DEMO_DOCS } from "@/lib/hearthData";
import { computeNudges } from "@/lib/notificationRules";
import { X, Calendar, Receipt, FileText } from "lucide-react";

// Daily bulletin board — aggregates everything happening:
//   • Today      — items due/happening today
//   • This week  — within 7 days
//   • This month — within 30 days
//
// Sources merged in priority order:
//   1. Live Documents with expires_at (real)
//   2. TIMELINE_ITEMS (hardcoded — no entity for events yet)
//   3. BILLS marked pending (hardcoded — no entity for bills yet)
//
// Empty state per section. Click any item to drill in.
//
// Props:
//   open      - whether to show the modal
//   onClose   - close handler
export default function BulletinBoard({ open, onClose }) {
  const navigate = useNavigate();
  const { documents } = useDocuments();

  // Use the same notification engine Hearth does so the board and chat agree.
  const sections = useMemo(() => {
    const sourceDocs = documents.length > 0 ? documents : DEMO_DOCS;
    const nudges = computeNudges({
      documents: sourceDocs,
      timeline: TIMELINE_ITEMS,
      bills: BILLS,
    });
    return groupByBucket(nudges);
  }, [documents]);

  if (!open) return null;

  const totalToday = sections.today.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 backdrop-blur-sm"
        style={{ background: "rgba(20, 14, 10, 0.55)" }}
        onClick={onClose}
      />

      <div
        className="relative bg-cream w-[min(720px, 94vw)] max-h-[88vh] overflow-y-auto"
        style={{
          borderRadius: "28px",
          border: "3px solid #5A4530",
          boxShadow: "0 8px 0 #5A4530, 0 20px 50px -10px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header — looks like a cork board top */}
        <div
          className="px-6 py-4 flex items-center gap-3 sticky top-0 z-10"
          style={{
            background: "linear-gradient(to right, #E8C9A5, #D9B58A)",
            borderBottom: "3px solid #5A4530",
          }}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #C5705D, #D4A857)",
              border: "2px solid #7A3525",
              boxShadow: "0 3px 0 #7A3525",
            }}
          >
            <span className="text-lg">📌</span>
          </div>
          <div className="flex-1">
            <div className="font-serif font-semibold text-charcoal text-xl leading-tight">
              The Bulletin Board
            </div>
            <div className="font-hand text-sm text-terracotta">
              {totalToday === 0
                ? "all quiet today — breathe easy"
                : `${totalToday} thing${totalToday === 1 ? "" : "s"} on the board for today`}
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-105 transition"
            style={{
              background: "#FBF6EC",
              border: "2.5px solid #5A4530",
              boxShadow: "0 3px 0 #5A4530",
              color: "#5A4530",
            }}
          >
            <X className="w-4 h-4" strokeWidth={3} />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <Section
            title="Today"
            subtitle={sections.today.length === 0 ? "nothing pinned for today" : "pinned for today"}
            items={sections.today}
            accent="#C5705D"
            onItemClick={(item) => handleItemClick(item, navigate, onClose)}
          />
          <Section
            title="This week"
            subtitle={sections.thisWeek.length === 0 ? "calm week ahead" : "coming up in the next 7 days"}
            items={sections.thisWeek}
            accent="#D4A857"
            onItemClick={(item) => handleItemClick(item, navigate, onClose)}
          />
          <Section
            title="This month"
            subtitle={sections.thisMonth.length === 0 ? "nothing on the longer horizon" : "in the next 30 days"}
            items={sections.thisMonth}
            accent="#6B8E5A"
            onItemClick={(item) => handleItemClick(item, navigate, onClose)}
          />
        </div>
      </div>
    </div>
  );
}

function Section({ title, subtitle, items, accent, onItemClick }) {
  return (
    <div>
      <div className="flex items-baseline gap-2 mb-2">
        <h3 className="font-serif text-lg font-semibold text-charcoal">{title}</h3>
        <span className="font-hand text-sm" style={{ color: accent }}>
          · {subtitle}
        </span>
      </div>
      {items.length === 0 ? (
        <div
          className="text-center py-4 font-hand text-soft-brown text-sm"
          style={{
            background: `${accent}10`,
            borderRadius: "14px",
            border: `2px dashed ${accent}60`,
          }}
        >
          {subtitle}
        </div>
      ) : (
        <div className="space-y-1.5">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onItemClick(item)}
              className="w-full text-left flex items-center gap-3 p-3 transition hover:-translate-y-0.5 active:translate-y-0.5"
              style={{
                background: "#FFFFFF",
                borderRadius: "16px",
                border: "2.5px solid #5A4530",
                boxShadow: "0 3px 0 #5A4530",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  background: `${item.accent}22`,
                  border: `2px solid ${item.accent}`,
                }}
              >
                {item.iconJsx ? item.iconJsx : <span className="text-lg">{item.icon}</span>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-serif font-semibold text-charcoal text-sm leading-tight truncate">
                  {item.title}
                </div>
                <div className="text-[11px] text-soft-brown leading-tight mt-0.5 truncate">
                  {item.subtitle}
                </div>
              </div>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
                style={{ background: `${item.accent}22`, color: item.accent }}
              >
                {item.badge}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function handleItemClick(item, navigate, onClose) {
  if (item.href) {
    navigate(item.href);
    onClose();
  }
}

// ---- Aggregation ----

function groupByBucket(nudges) {
  const today = [];
  const thisWeek = [];
  const thisMonth = [];
  for (const n of nudges) {
    const cat = CATEGORIES.find((c) => c.id === n.category);
    const item = {
      id: `${n.kind}-${n.title}-${n.due_date}`,
      title: n.title,
      subtitle: n.message,
      icon: cat?.icon || iconForKind(n.kind),
      iconJsx: iconJsxFor(n.kind, cat?.color || n.color),
      accent: n.color,
      date: new Date(n.due_date),
      href: hrefFor(n),
      badge:
        n.daysLeft < 0
          ? `${Math.abs(n.daysLeft)}d ago`
          : n.daysLeft === 0
            ? "today"
            : `${n.daysLeft}d`,
      sortKey: n.daysLeft,
    };
    if (n.tier === "overdue" || n.tier === "today") today.push(item);
    else if (n.tier === "week") thisWeek.push(item);
    else if (n.tier === "month" || n.tier === "soon") thisMonth.push(item);
  }
  return { today, thisWeek, thisMonth };
}

function iconForKind(kind) {
  if (kind === "bill") return "🧾";
  if (kind === "timeline") return "📅";
  return "📄";
}

function iconJsxFor(kind, color) {
  if (kind === "bill") return <Receipt className="w-4 h-4 text-terracotta" strokeWidth={2.5} />;
  if (kind === "timeline") return <Calendar className="w-4 h-4 text-sage" strokeWidth={2.5} />;
  return <FileText className="w-4 h-4" style={{ color }} strokeWidth={2.5} />;
}

function hrefFor(n) {
  if (n.kind === "doc_expiry" && n.doc_id) return `/doc/${n.doc_id}`;
  if (n.kind === "bill") return "/bills";
  if (n.kind === "timeline") return "/timeline";
  return null;
}

// Legacy direct-buildSections kept for compat (no longer called)
function buildSectionsLegacy(liveDocs) {
  const today = startOfDay(new Date());
  const week = addDays(today, 7);
  const month = addDays(today, 30);

  const items = [];

  // 1) Live Documents with expires_at
  for (const d of liveDocs) {
    if (!d.expires_at) continue;
    const exp = parseDate(d.expires_at);
    if (!exp) continue;
    const cat = CATEGORIES.find((c) => c.id === d.category);
    items.push({
      id: `doc-${d.id}`,
      title: d.title,
      subtitle: `${cat?.name || "Document"} · expires ${formatDate(exp)}`,
      icon: cat?.icon || "📄",
      iconJsx: <FileText className="w-4 h-4" style={{ color: cat?.color || "#7A6450" }} strokeWidth={2.5} />,
      accent: cat?.color || "#7A6450",
      date: exp,
      href: `/doc/${d.id}`,
      badge: bucketLabel(exp, today, week, month),
      sortKey: exp.getTime(),
    });
  }

  // 2) TIMELINE_ITEMS (hardcoded, no entity yet)
  for (const t of TIMELINE_ITEMS) {
    const d = guessDate(t);
    if (!d) continue;
    const owner = MEMBERS.find((m) => m.id === t.owner);
    items.push({
      id: `tl-${t.id}`,
      title: t.label,
      subtitle: `${t.date}${t.time ? ` · ${t.time}` : ""}${owner ? ` · ${owner.name.split(" ")[0]}` : ""}`,
      icon: t.icon || "📅",
      iconJsx: <Calendar className="w-4 h-4 text-sage" strokeWidth={2.5} />,
      accent: t.urgency === "soon" ? "#C5705D" : t.urgency === "upcoming" ? "#D4A857" : "#6B8E5A",
      date: d,
      href: "/timeline",
      badge: bucketLabel(d, today, week, month),
      sortKey: d.getTime(),
    });
  }

  // 3) BILLS (pending) — derived "due" from .date field where possible
  for (const b of BILLS) {
    if (b.status !== "pending") continue;
    const d = guessDate({ date: b.date });
    if (!d) continue;
    items.push({
      id: `bill-${b.id}`,
      title: `${b.title} · $${b.amount.toFixed(2)}`,
      subtitle: `split ${b.split} · ${MEMBERS.find((m) => m.id === b.paidBy)?.name.split(" ")[0]} paid`,
      icon: "🧾",
      iconJsx: <Receipt className="w-4 h-4 text-terracotta" strokeWidth={2.5} />,
      accent: "#C5705D",
      date: d,
      href: "/bills",
      badge: bucketLabel(d, today, week, month),
      sortKey: d.getTime(),
    });
  }

  // Bucket
  const todayItems = items.filter((i) => i.date <= today || sameDay(i.date, today));
  const weekItems = items.filter((i) => i.date > today && i.date <= week && !sameDay(i.date, today));
  const monthItems = items.filter((i) => i.date > week && i.date <= month);

  todayItems.sort((a, b) => a.sortKey - b.sortKey);
  weekItems.sort((a, b) => a.sortKey - b.sortKey);
  monthItems.sort((a, b) => a.sortKey - b.sortKey);

  return { today: todayItems, thisWeek: weekItems, thisMonth: monthItems };
}

function startOfDay(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function parseDate(s) {
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : startOfDay(d);
}

// TIMELINE_ITEMS and BILLS use human strings like "Thu", "Sat", "May 31",
// "Aug 2026", "Sep 14", "Mar 2026". Best-effort parse for the bulletin.
function guessDate(item) {
  if (!item?.date) return null;
  const s = item.date;
  // Already an ISO date
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return parseDate(s);

  const now = new Date();
  const year = now.getFullYear();

  // "May 31", "Sep 14" etc.
  const mdMatch = s.match(/^([A-Za-z]{3,9})\s+(\d{1,2})$/);
  if (mdMatch) {
    return parseDate(`${mdMatch[1]} ${mdMatch[2]} ${year}`);
  }

  // "Aug 2026", "Mar 2026" — assume the 1st
  const myMatch = s.match(/^([A-Za-z]{3,9})\s+(\d{4})$/);
  if (myMatch) {
    return parseDate(`${myMatch[1]} 1 ${myMatch[2]}`);
  }

  // Day-of-week abbreviation — find the next occurrence
  const dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dowIdx = dows.indexOf(s.slice(0, 3));
  if (dowIdx !== -1) {
    const today = startOfDay(now);
    const todayDow = today.getDay();
    const diff = (dowIdx - todayDow + 7) % 7;
    return addDays(today, diff === 0 ? 7 : diff);
  }

  return null;
}

function bucketLabel(date, today, week) {
  if (sameDay(date, today)) return "today";
  if (date <= week) {
    const diff = Math.round((date - today) / 86400000);
    return `${diff}d`;
  }
  const diff = Math.round((date - today) / 86400000);
  return `${diff}d`;
}

function formatDate(d) {
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
