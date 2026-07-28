// Smart-context engine — turns the household's documents/bills/timeline into
// a prioritized list of "Hearth should mention this" nudges.
//
// Drives:
//   • Hearth chat system context (so it brings up timely items proactively)
//   • Bulletin board sections (today / week / month)
//   • Future: push notifications
//
// Lead times per category — how early Hearth starts surfacing each doc type
// before its expiry/due date.
const LEAD_TIMES_DAYS = {
  ids: 90,          // passports/licenses — start nagging 90d out
  insurance: 45,    // renewals — 45d
  housing: 30,      // lease end, property tax — 30d
  utilities: 7,     // bills — 7d (short, recurring)
  financial: 14,    // taxes etc — 14d
  medical: 30,      // boosters, appointments — 30d
  vehicle: 60,      // registration, service — 60d
  family: 365,      // long-life docs (birth certs etc) — rarely nudge
};

// Urgency tier from days remaining (always wins over category tier)
const URGENCY_BUCKETS = [
  { max: 0,  tier: "overdue", label: "OVERDUE", color: "#9B1A1A", action: "this is past due — handle today" },
  { max: 2,  tier: "today",   label: "Today",   color: "#C5705D", action: "do this today" },
  { max: 7,  tier: "week",    label: "This week", color: "#D4A857", action: "queue for this week" },
  { max: 30, tier: "month",   label: "This month", color: "#6B8E5A", action: "watch this month" },
  { max: 90, tier: "soon",    label: "Coming up", color: "#8FB8C9", action: "fine to defer" },
];

function bucketFor(daysLeft) {
  for (const b of URGENCY_BUCKETS) {
    if (daysLeft <= b.max) return b;
  }
  return null;
}

function daysBetween(a, b) {
  return Math.round((a.getTime() - b.getTime()) / (1000 * 60 * 60 * 24));
}

function parseDate(value) {
  if (!value) return null;
  const d = new Date(value);
  if (isNaN(d.getTime())) return null;
  d.setHours(0, 0, 0, 0);
  return d;
}

// Main entry — given the live docs + hardcoded timeline/bills, return an
// ordered list of nudges Hearth should know about.
export function computeNudges({ documents = [], timeline = [], bills = [], now = new Date() }) {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const nudges = [];

  // 1. Documents with expires_at
  for (const doc of documents) {
    const exp = parseDate(doc.expires_at);
    if (!exp) continue;
    const daysLeft = daysBetween(exp, today);
    const leadDays = LEAD_TIMES_DAYS[doc.category] ?? 30;
    if (daysLeft > leadDays) continue; // too far out — don't nag yet
    const bucket = bucketFor(daysLeft);
    if (!bucket) continue;
    nudges.push({
      kind: "doc_expiry",
      tier: bucket.tier,
      bucketLabel: bucket.label,
      color: bucket.color,
      daysLeft,
      title: doc.title,
      category: doc.category,
      doc_id: doc.id,
      due_date: exp.toISOString().slice(0, 10),
      message: buildExpiryMessage(doc, daysLeft, bucket),
      action_hint: bucket.action,
    });
  }

  // 2. Hardcoded TIMELINE_ITEMS (appointments, household events)
  for (const t of timeline) {
    const d = parseFlexibleDate(t.date, t.time, now);
    if (!d) continue;
    const daysLeft = daysBetween(d, today);
    if (daysLeft < -3 || daysLeft > 90) continue;
    const bucket = bucketFor(daysLeft);
    if (!bucket) continue;
    nudges.push({
      kind: "timeline",
      tier: bucket.tier,
      bucketLabel: bucket.label,
      color: bucket.color,
      daysLeft,
      title: t.label,
      category: "timeline",
      due_date: d.toISOString().slice(0, 10),
      time: t.time,
      owner: t.owner,
      message: buildTimelineMessage(t, daysLeft, bucket),
      action_hint: bucket.action,
    });
  }

  // 3. Pending bills
  for (const b of bills) {
    if (b.status !== "pending") continue;
    const d = parseFlexibleDate(b.date, null, now);
    if (!d) continue;
    const daysLeft = daysBetween(d, today);
    if (daysLeft < -7 || daysLeft > 30) continue;
    const bucket = bucketFor(daysLeft);
    if (!bucket) continue;
    nudges.push({
      kind: "bill",
      tier: bucket.tier,
      bucketLabel: bucket.label,
      color: bucket.color,
      daysLeft,
      title: b.title,
      amount: b.amount,
      paidBy: b.paidBy,
      owes: b.owes,
      category: "bills",
      due_date: d.toISOString().slice(0, 10),
      message: `${b.title} — $${b.amount.toFixed(2)} ${daysLeft === 0 ? "due today" : daysLeft < 0 ? `${Math.abs(daysLeft)}d overdue` : `due in ${daysLeft}d`}`,
      action_hint: bucket.action,
    });
  }

  // Sort by urgency: overdue → today → week → month → soon, then by daysLeft asc
  const tierOrder = { overdue: 0, today: 1, week: 2, month: 3, soon: 4 };
  nudges.sort((a, b) => {
    const tDiff = tierOrder[a.tier] - tierOrder[b.tier];
    if (tDiff !== 0) return tDiff;
    return a.daysLeft - b.daysLeft;
  });

  return nudges;
}

function buildExpiryMessage(doc, daysLeft, bucket) {
  const t = doc.title;
  if (daysLeft < 0) return `${t} expired ${Math.abs(daysLeft)} days ago — renew now.`;
  if (daysLeft === 0) return `${t} expires today — handle it.`;
  if (daysLeft <= 7) return `${t} expires in ${daysLeft} day${daysLeft === 1 ? "" : "s"} (${bucket.label.toLowerCase()}).`;
  if (daysLeft <= 30) return `${t} expires in ${daysLeft} days — queue the renewal soon.`;
  if (daysLeft <= 90) return `${t} expires in about ${Math.round(daysLeft / 30)} month${daysLeft <= 60 ? "" : "s"} — start the renewal so you're not rushed.`;
  return `${t} expires in ${daysLeft} days.`;
}

function buildTimelineMessage(t, daysLeft, bucket) {
  const who = t.owner ? `${capitalize(t.owner)}'s ` : "";
  if (daysLeft < 0) return `${who}${t.label} was ${Math.abs(daysLeft)} day${daysLeft === -1 ? "" : "s"} ago.`;
  if (daysLeft === 0) return `${who}${t.label} is today${t.time ? ` at ${t.time}` : ""}.`;
  if (daysLeft <= 7) return `${who}${t.label} is in ${daysLeft} day${daysLeft === 1 ? "" : "s"}${t.time ? ` at ${t.time}` : ""}.`;
  return `${who}${t.label} is in ${daysLeft} day${daysLeft === 1 ? "" : "s"}.`;
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

// Handles strings like "Sat", "May 31", "Aug 2026", "2026-05-30", "Thu"
function parseFlexibleDate(s, timeStr, now) {
  if (!s) return null;
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return parseDate(s);
  const year = (now || new Date()).getFullYear();
  const mdMatch = s.match(/^([A-Za-z]{3,9})\s+(\d{1,2})$/);
  if (mdMatch) return parseDate(`${mdMatch[1]} ${mdMatch[2]} ${year}`);
  const myMatch = s.match(/^([A-Za-z]{3,9})\s+(\d{4})$/);
  if (myMatch) return parseDate(`${myMatch[1]} 1 ${myMatch[2]}`);
  const dows = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dowIdx = dows.indexOf(s.slice(0, 3));
  if (dowIdx !== -1) {
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    const diff = (dowIdx - today.getDay() + 7) % 7;
    const d = new Date(today);
    d.setDate(d.getDate() + (diff === 0 ? 7 : diff));
    return d;
  }
  return null;
}
