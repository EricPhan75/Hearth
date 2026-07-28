// Utility-integration definitions + synthesized bill generator.
// In a real product these would be OAuth/scraper backends; here they're
// mocked so the demo flow looks real end-to-end (the synthesized bills
// DO get written to the live Document entity via uploadDoc).

// Each provider gets a pool of real PDFs in /public/sample-docs/ that
// synthesized bills can point at so the resulting docs are actually
// openable (not 404 paths). The pool is cycled through by index.
export const UTILITY_PROVIDERS = [
  {
    id: "toronto-hydro",
    name: "Toronto Hydro",
    domain: "torontohydro.com",
    category: "utilities",
    accent: "#3D6FA8",
    icon: "💡",
    description: "Electricity bills, every billing cycle",
    billingCycle: 30,
    sampleAmounts: [142.3, 168.5, 156.85, 189.2],
    accountLabel: "Account email",
    pdfPool: [
      "/sample-docs/11_Utility_Hydro_March.pdf",
      "/sample-docs/10_Utility_Hydro_February.pdf",
      "/sample-docs/11_Utility_Hydro_March.pdf",
    ],
  },
  {
    id: "enbridge-gas",
    name: "Enbridge Gas",
    domain: "enbridgegas.com",
    category: "utilities",
    accent: "#D77E2D",
    icon: "🔥",
    description: "Natural gas bills, monthly",
    billingCycle: 30,
    sampleAmounts: [85.4, 124.6, 98.2],
    accountLabel: "Account email",
    pdfPool: [
      "/sample-docs/11_Utility_Hydro_March.pdf",
      "/sample-docs/10_Utility_Hydro_February.pdf",
      "/sample-docs/11_Utility_Hydro_March.pdf",
    ],
  },
  {
    id: "rogers-internet",
    name: "Rogers Internet",
    domain: "rogers.com",
    category: "utilities",
    accent: "#D2232A",
    icon: "📡",
    description: "Internet bills, monthly",
    billingCycle: 30,
    sampleAmounts: [89.0],
    accountLabel: "Rogers username",
    pdfPool: ["/sample-docs/12_Utility_Internet_Rogers.pdf"],
  },
  {
    id: "bell-mobility",
    name: "Bell Mobility",
    domain: "bell.ca",
    category: "utilities",
    accent: "#0066CC",
    icon: "📱",
    description: "Phone plan bills, monthly",
    billingCycle: 30,
    sampleAmounts: [160.0],
    accountLabel: "Bell account number",
    pdfPool: ["/sample-docs/13_Utility_Phone_Rogers.pdf"],
  },
];

const STORAGE_KEY = "hearth_connected_utilities";

// Get the persistent list of connections (and stored credential flag).
export function getConnections() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveConnection(providerId, info) {
  const existing = getConnections();
  const next = {
    ...existing,
    [providerId]: {
      provider_id: providerId,
      connected_at: new Date().toISOString(),
      account_label: info.accountLabel,
      stored_credentials: info.storeForFuture === true,
      last_fetched_at: new Date().toISOString(),
      next_fetch_at: nextBillingDate(providerId).toISOString(),
      bills_fetched: info.billsFetched || 0,
    },
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next[providerId];
}

export function clearConnection(providerId) {
  const existing = getConnections();
  delete existing[providerId];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
}

function nextBillingDate(providerId) {
  const provider = UTILITY_PROVIDERS.find((p) => p.id === providerId);
  const cycle = provider?.billingCycle || 30;
  const d = new Date();
  d.setDate(d.getDate() + cycle);
  return d;
}

// Synthesize N realistic bills going back through recent billing cycles.
// Each is shaped like an uploadDoc payload (title/file_url/file_text/expires_at).
export function generateBillsFor(providerId, count = 3) {
  const provider = UTILITY_PROVIDERS.find((p) => p.id === providerId);
  if (!provider) return [];

  const now = new Date();
  const bills = [];
  for (let i = 0; i < count; i++) {
    const issued = new Date(now);
    issued.setMonth(issued.getMonth() - i);
    const due = new Date(issued);
    due.setDate(due.getDate() + 21);

    const amount = provider.sampleAmounts[i % provider.sampleAmounts.length];
    const month = issued.toLocaleString("en-US", { month: "long" });
    const year = issued.getFullYear();
    const pool = provider.pdfPool && provider.pdfPool.length ? provider.pdfPool : null;
    const fileUrl = pool ? pool[i % pool.length] : `/sample-docs/auto-fetched-${providerId}-${year}-${issued.getMonth() + 1}.pdf`;

    bills.push({
      title: `${provider.name} — ${month} ${year}`,
      file_url: fileUrl,
      file_text: [
        `${provider.name.toUpperCase()} STATEMENT`,
        `Statement period ${month} ${year}`,
        `Service address 42 Maple Lane, Toronto`,
        `Amount due $${amount.toFixed(2)}`,
        `Due date ${due.toISOString().slice(0, 10)}`,
        `Auto-fetched on ${now.toISOString().slice(0, 10)} via Hearth Connect`,
        `This is a utility bill for ${provider.name}.`,
      ].join(" · "),
      expires_at: due.toISOString().slice(0, 10),
      _auto_fetched: true,
      _provider: provider.id,
    });
  }
  return bills;
}
