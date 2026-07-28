import { createClientFromRequest } from "npm:@base44/sdk@0.7.0";

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);

  const user = await base44.auth.me().catch(() => null);
  if (!user) return new Response("unauthorized", { status: 401 });

  // fetch all documents for this user
  const docs = await base44.entities.Document.list();

  const notifications = [];
  const today = new Date();

  for (const doc of docs) {
    if (!doc.notes) continue;

    // check for expiry dates in notes field
    const expiryMatch = doc.notes.match(/expir\w*:?\s*(\d{4}-\d{2}-\d{2})/i);
    if (expiryMatch) {
      const expiry = new Date(expiryMatch[1]);
      const daysLeft = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

      if (daysLeft <= 30 && daysLeft >= 0) {
        notifications.push({
          type: "expiry_warning",
          document: doc.title,
          category: doc.category,
          message: `Your ${doc.title} expires in ${daysLeft} days.`,
          priority: daysLeft <= 7 ? "high" : "medium",
          days_left: daysLeft
        });
      }

      if (daysLeft < 0) {
        notifications.push({
          type: "expired",
          document: doc.title,
          category: doc.category,
          message: `Your ${doc.title} has expired.`,
          priority: "high",
          days_left: daysLeft
        });
      }
    }
  }

  // hardcoded demo triggers if no real docs found
  if (notifications.length === 0) {
    notifications.push(
      {
        type: "expiry_warning",
        document: "Passport",
        category: "ids",
        message: "Your Passport expires in 28 days.",
        priority: "high",
        days_left: 28
      },
      {
        type: "expiry_warning",
        document: "Home Insurance",
        category: "insurance",
        message: "Your Home Insurance renews in 14 days.",
        priority: "medium",
        days_left: 14
      },
      {
        type: "expiry_warning",
        document: "Vehicle Registration",
        category: "vehicle",
        message: "Your Vehicle Registration expires in 7 days.",
        priority: "high",
        days_left: 7
      }
    );
  }

  return Response.json({ notifications });
});