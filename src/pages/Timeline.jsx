import { useEffect, useMemo, useState } from "react";
import { TIMELINE_ITEMS, MEMBERS } from "@/lib/hearthData";
import { base44 } from "@/api/base44Client";
import { useGoogleCalendar } from "@/hooks/useGoogleCalendar";
import { CONNECTOR_IDS } from "@/lib/connectors";
import RoomScene from "@/components/hearth/RoomScene";
import TimelineRoomBg from "@/components/hearth/rooms/TimelineRoomBg";
import Avatar from "@/components/hearth/Avatar";
import { Bell, ChevronLeft, ChevronRight, Plug } from "lucide-react";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const URGENCY = {
  soon: { bg: "#F5C9BD", text: "#C5705D", dot: "#C5705D" },
  upcoming: { bg: "#F5EBD8", text: "#7A6450", dot: "#D4A857" },
  future: { bg: "#D6E3CC", text: "#4A7C59", dot: "#6B8E5A" },
};

// Normalize a Google Calendar event into our internal shape.
function normalizeGoogleEvent(e) {
  const startStr = e.start?.dateTime || e.start?.date;
  if (!startStr) return null;
  const start = new Date(startStr);
  return {
    id: `g-${startStr}-${e.summary || "event"}`,
    date: start,
    label: e.summary || "(untitled event)",
    time: e.start?.dateTime
      ? start.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
      : null,
    source: "google",
    location: e.location,
    icon: "📅",
  };
}

// Spread TIMELINE_ITEMS across this month so the calendar isn't empty when
// Google isn't connected. Mock items don't carry real dates.
function mockToCalendarEvent(item, idx, today) {
  let date = new Date(today);
  if (item.when === "this-week") {
    date.setDate(today.getDate() + (idx % 7));
  } else if (item.when === "this-month") {
    date.setDate(today.getDate() + 10 + idx);
  } else {
    date.setDate(today.getDate() + 25 + idx);
  }
  return {
    id: `m-${item.id}`,
    date,
    label: item.label,
    time: item.time,
    owner: item.owner,
    urgency: item.urgency,
    icon: item.icon || "📌",
    source: "mock",
  };
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

async function connectGoogle() {
  try {
    const redirectUrl = await base44.connectors.connectAppUser(CONNECTOR_IDS.googlecalendar);
    if (redirectUrl) window.location.href = redirectUrl;
  } catch {
    /* fail silently */
  }
}

export default function Timeline() {
  const { events: googleEvents, connected: googleConnected } = useGoogleCalendar();
  const [liveNudge, setLiveNudge] = useState(null);
  const [cursorDate, setCursorDate] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await base44.functions.invoke("notifications", {});
        if (cancelled) return;
        const first = res?.data?.notifications?.[0];
        if (first) setLiveNudge(first);
      } catch {
        /* silent */
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // Build a unified list of events for the current month grid.
  const allEvents = useMemo(() => {
    const today = new Date();
    const fromGoogle = (googleEvents || []).map(normalizeGoogleEvent).filter(Boolean);
    const fromMock = TIMELINE_ITEMS.map((it, i) => mockToCalendarEvent(it, i, today));
    // If google is connected, hide the mock items to avoid double-up
    return googleConnected ? fromGoogle : [...fromGoogle, ...fromMock];
  }, [googleEvents, googleConnected]);

  // Compute the 6-week grid for the visible month.
  const grid = useMemo(() => {
    const year = cursorDate.getFullYear();
    const month = cursorDate.getMonth();
    const first = new Date(year, month, 1);
    const startDow = first.getDay();
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const d = new Date(year, month, 1 - startDow + i);
      cells.push(d);
    }
    return cells;
  }, [cursorDate]);

  const eventsByDay = useMemo(() => {
    const map = new Map();
    for (const ev of allEvents) {
      const key = ev.date.toDateString();
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(ev);
    }
    return map;
  }, [allEvents]);

  const today = new Date();
  const monthLabel = `${MONTH_NAMES[cursorDate.getMonth()]} ${cursorDate.getFullYear()}`;
  const eventsOnSelected = selectedDate ? (eventsByDay.get(selectedDate.toDateString()) || []) : [];

  const headerRight = (
    <div className="flex items-center gap-1.5 shrink-0">
      {!googleConnected && (
        <button
          onClick={connectGoogle}
          className="btn-chunky btn-chunky-primary flex items-center gap-1.5"
          style={{ fontSize: 13 }}
        >
          <Plug className="w-3.5 h-3.5" strokeWidth={2.5} />
          connect Google
        </button>
      )}
      <button
        onClick={() => window.dispatchEvent(new CustomEvent("ember-ask", { detail: "Set a reminder for the hydro bill" }))}
        className="btn-chunky btn-chunky-sage flex items-center gap-1.5"
        style={{ fontSize: 13 }}
      >
        <Bell className="w-3.5 h-3.5" strokeWidth={2.5} />
        remind me
      </button>
    </div>
  );

  return (
    <RoomScene
      background={<TimelineRoomBg />}
      roomName="the planning study"
      subtitle={googleConnected ? `${allEvents.length} events from your Google calendar` : `${allEvents.length} items on the horizon`}
      greeting={
        googleConnected
          ? `synced with your Google calendar. ${allEvents.length} events coming up.`
          : `here's what's coming up. connect Google calendar for the real thing.`
      }
      quickReplies={[
        { id: "week", label: "this week's plan", onClick: () => { window.dispatchEvent(new CustomEvent("ember-ask", { detail: "What's coming up this week?" })); } },
        { id: "remind", label: "remind me about hydro", onClick: () => { window.dispatchEvent(new CustomEvent("ember-ask", { detail: "Remind me about the hydro bill before saturday" })); } },
      ]}
      panelTitle="📅 Calendar"
      panelSubtitle={googleConnected ? "live · Google" : "demo data · not connected"}
      accent="#6B8E5A"
      headerRight={headerRight}
    >
      {/* Live notification nudge */}
      {liveNudge && (
        <div
          className="mb-4 p-3 flex gap-3 items-start"
          style={{
            background: "linear-gradient(135deg, #F5EBD8, #FBF6EC)",
            border: "2.5px solid #5A4530",
            borderRadius: "16px",
            boxShadow: "0 3px 0 #5A4530",
          }}
        >
          <div className="text-xl">🔥</div>
          <div className="flex-1">
            <div className="font-hand text-sm text-terracotta">a heads up from hearth</div>
            <div className="text-sm text-charcoal leading-relaxed">{liveNudge.message}</div>
          </div>
        </div>
      )}

      {/* Month header with prev/next */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => setCursorDate(new Date(cursorDate.getFullYear(), cursorDate.getMonth() - 1, 1))}
          className="w-9 h-9 rounded-full flex items-center justify-center transition hover:scale-105"
          style={{ background: "#FBF6EC", border: "2.5px solid #5A4530", boxShadow: "0 3px 0 #5A4530", color: "#5A4530" }}
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={3} />
        </button>
        <div className="font-serif text-xl font-semibold text-charcoal">{monthLabel}</div>
        <button
          onClick={() => setCursorDate(new Date(cursorDate.getFullYear(), cursorDate.getMonth() + 1, 1))}
          className="w-9 h-9 rounded-full flex items-center justify-center transition hover:scale-105"
          style={{ background: "#FBF6EC", border: "2.5px solid #5A4530", boxShadow: "0 3px 0 #5A4530", color: "#5A4530" }}
        >
          <ChevronRight className="w-4 h-4" strokeWidth={3} />
        </button>
      </div>

      {/* Day-of-week header */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAY_NAMES.map((d) => (
          <div key={d} className="text-center text-[10px] uppercase tracking-wide font-bold text-soft-brown">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div
        className="grid grid-cols-7 gap-1 p-2 mb-4"
        style={{
          background: "#FFFFFF",
          borderRadius: "18px",
          border: "2.5px solid #5A4530",
          boxShadow: "0 3px 0 #5A4530",
        }}
      >
        {grid.map((d, i) => {
          const inMonth = d.getMonth() === cursorDate.getMonth();
          const isToday = isSameDay(d, today);
          const isSelected = selectedDate && isSameDay(d, selectedDate);
          const dayEvents = eventsByDay.get(d.toDateString()) || [];
          return (
            <button
              key={i}
              onClick={() => setSelectedDate(d)}
              className="aspect-square flex flex-col items-stretch p-1 text-left rounded-md transition hover:bg-beige/60"
              style={{
                background: isSelected ? "#F5C9BD" : isToday ? "#F5EBD8" : "transparent",
                border: isToday ? "2px solid #C5705D" : "2px solid transparent",
                opacity: inMonth ? 1 : 0.35,
              }}
            >
              <div
                className="text-[11px] font-semibold leading-none"
                style={{ color: isToday ? "#C5705D" : "#3A3128" }}
              >
                {d.getDate()}
              </div>
              <div className="flex-1 mt-1 flex flex-col gap-0.5 overflow-hidden">
                {dayEvents.slice(0, 2).map((ev, ei) => (
                  <div
                    key={ei}
                    className="text-[9px] leading-tight px-1 py-0.5 rounded truncate font-medium"
                    style={{
                      background: ev.source === "google" ? "#D6E3CC" : URGENCY[ev.urgency]?.bg || "#F5EBD8",
                      color: ev.source === "google" ? "#4A7C59" : URGENCY[ev.urgency]?.text || "#7A6450",
                    }}
                    title={ev.label}
                  >
                    {ev.icon} {ev.label}
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <div className="text-[9px] text-soft-brown leading-tight">+{dayEvents.length - 2} more</div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected-day events panel */}
      {selectedDate && (
        <div
          className="p-3"
          style={{
            background: "#FFFFFF",
            borderRadius: "16px",
            border: "2.5px solid #5A4530",
            boxShadow: "0 3px 0 #5A4530",
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="font-serif font-semibold text-base text-charcoal">
              {selectedDate.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
            </div>
            <button
              onClick={() => setSelectedDate(null)}
              className="text-xs text-soft-brown hover:text-charcoal"
            >
              clear
            </button>
          </div>
          {eventsOnSelected.length === 0 ? (
            <div className="text-sm text-soft-brown font-hand">nothing on this day. peaceful.</div>
          ) : (
            <div className="space-y-1.5">
              {eventsOnSelected.map((ev, i) => {
                const owner = ev.owner ? MEMBERS.find((m) => m.id === ev.owner) : null;
                return (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-lg" style={{ background: "#FBF6EC" }}>
                    <div className="text-xl shrink-0">{ev.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-serif font-semibold text-sm text-charcoal leading-tight truncate">{ev.label}</div>
                      {ev.time && <div className="text-[11px] text-soft-brown">{ev.time}</div>}
                      {ev.location && <div className="text-[10px] text-soft-brown truncate">📍 {ev.location}</div>}
                    </div>
                    {owner && <Avatar member={owner} size={28} />}
                    {ev.source === "google" && (
                      <span className="text-[9px] uppercase tracking-wide font-bold text-sage shrink-0">Google</span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </RoomScene>
  );
}
