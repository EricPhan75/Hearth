import { useState, useEffect } from "react";
import { CONNECTOR_IDS } from "@/lib/connectors";
import { getConnectorToken } from "@/lib/connectorToken";

export function useGoogleCalendar() {
  const [events, setEvents] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    async function fetchEvents() {
      const accessToken = await getConnectorToken(CONNECTOR_IDS.googlecalendar);
      if (!accessToken) return;
      setConnected(true);

      const now = new Date().toISOString();
      const future = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

      try {
        const params = new URLSearchParams({
          timeMin: now,
          timeMax: future,
          singleEvents: "true",
          orderBy: "startTime",
          maxResults: "20",
          fields: "items(summary,start,end,description,location)",
        });
        const res = await fetch(
          `https://www.googleapis.com/calendar/v3/calendars/primary/events?${params}`,
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );
        const data = await res.json();
        setEvents(data.items ?? []);
      } catch {
        // calendar data is bonus context — silently ignore failures
      }
    }
    fetchEvents();
  }, []);

  return { events, connected };
}
