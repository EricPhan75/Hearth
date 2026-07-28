// All 19 sample PDFs (from /Users/linbrett/Downloads/files/Hearth_MockDocuments.zip).
// Copied into /public/sample-docs/ so Vite serves them — the file_url in each
// payload points at the served path. file_text is synthesized content that the
// LLM categorizer reads. expires_at and notify_rule drive Hearth's proactive
// notifications via the smart-context engine in lib/notificationRules.js.

export const SAMPLE_DOCS = [
  // ============== IDs ==============
  {
    key: "passport-sarah",
    icon: "📘",
    label: "Sarah's Passport",
    sub: "expires Aug 11, 2026",
    payload: {
      title: "Sarah Chen — Passport",
      file_url: "/sample-docs/01_ID_Passport_Sarah_Chen.pdf",
      file_text:
        "PASSPORT · Government of Canada · Surname CHEN · Given names SARAH · DOB 1985-06-14 · Issue 2016-08-12 · Expiry 2026-08-11 · Passport AB123456 · National identity document.",
      expires_at: "2026-08-11",
    },
  },
  {
    key: "license-david",
    icon: "🪪",
    label: "David's Driver's License",
    sub: "renew Mar 2028",
    payload: {
      title: "David Lin — Driver's License",
      file_url: "/sample-docs/02_ID_Drivers_License_David_Lin.pdf",
      file_text:
        "ONTARIO DRIVER'S LICENCE · Surname LIN · Given DAVID · DOB 1983-09-22 · Class G · Issued 2024-03-15 · Expires 2028-09-22 · Photo ID required to drive.",
      expires_at: "2028-09-22",
    },
  },
  {
    key: "health-emma",
    icon: "💳",
    label: "Emma's Health Card",
    sub: "OHIP · valid",
    payload: {
      title: "Emma Lin — Health Card",
      file_url: "/sample-docs/03_ID_Health_Card_Emma_Lin.pdf",
      file_text:
        "ONTARIO HEALTH INSURANCE PLAN · Surname LIN · Given EMMA · DOB 2010-03-12 · OHIP #1234-567-890-AB · Photo ID for healthcare access.",
    },
  },
  // ============== Insurance ==============
  {
    key: "home-ins",
    icon: "🛡️",
    label: "Home Insurance Policy",
    sub: "renews Mar 1, 2027",
    payload: {
      title: "Home Insurance Policy — TD",
      file_url: "/sample-docs/04_Insurance_Home_Policy.pdf",
      file_text:
        "TD INSURANCE · Home Insurance Policy · Policyholder Lin-Chen Household · Address 42 Maple Lane · Annual premium $1,200 · Period Mar 2026 — Mar 2027 · Liability $1M contents $250k.",
      expires_at: "2027-03-01",
    },
  },
  {
    key: "auto-david",
    icon: "🚙",
    label: "Auto Insurance — David",
    sub: "renew Nov 22",
    payload: {
      title: "Auto Insurance — David's Civic",
      file_url: "/sample-docs/05_Insurance_Auto_David.pdf",
      file_text:
        "INTACT AUTO INSURANCE · Policyholder David Lin · Vehicle 2020 Honda Civic LX · Premium $1,420/yr · Period Nov 2025 — Nov 2026 · Comprehensive coverage.",
      expires_at: "2026-11-22",
    },
  },
  {
    key: "auto-sarah",
    icon: "🚗",
    label: "Auto Insurance — Sarah",
    sub: "renew Sep 14",
    payload: {
      title: "Auto Insurance — Sarah's RAV4",
      file_url: "/sample-docs/06_Insurance_Auto_Sarah.pdf",
      file_text:
        "TD AUTO INSURANCE · Policyholder Sarah Chen · Vehicle 2022 Toyota RAV4 XLE · Premium $1,520/yr · Period Sep 2025 — Sep 2026 · Comprehensive coverage.",
      expires_at: "2026-09-14",
    },
  },
  {
    key: "health-plan",
    icon: "❤️",
    label: "Family Health Plan",
    sub: "Manulife · 2026",
    payload: {
      title: "Family Health Insurance — Manulife",
      file_url: "/sample-docs/07_Insurance_Family_Health.pdf",
      file_text:
        "MANULIFE GROUP BENEFITS · Plan family health insurance · Members Sarah, David, Emma · Coverage dental, vision, drug · Active through 2026-12-31.",
      expires_at: "2026-12-31",
    },
  },
  // ============== Housing ==============
  {
    key: "lease",
    icon: "🏡",
    label: "Lease Agreement",
    sub: "3-yr · ends 2027",
    payload: {
      title: "Lease Agreement — 42 Maple Lane",
      file_url: "/sample-docs/08_Housing_Lease_Agreement.pdf",
      file_text:
        "RESIDENTIAL LEASE · Tenant David Lin · Landlord 42 Maple Holdings · 42 Maple Lane, Toronto · 3-year term · Start 2024-06-01 · End 2027-05-31 · Rent $3,200/mo.",
      expires_at: "2027-05-31",
    },
  },
  {
    key: "property-tax",
    icon: "🏠",
    label: "Property Tax 2026",
    sub: "due May 31 · $1,840",
    payload: {
      title: "Property Tax Statement 2026",
      file_url: "/sample-docs/09_Housing_Property_Tax_2026.pdf",
      file_text:
        "CITY OF TORONTO PROPERTY TAX · Roll 1904-12-345-678 · Owner David Lin · 42 Maple Lane · Assessed value $1,240,000 · Annual tax $1,840 · Installment due 2026-05-31.",
      expires_at: "2026-05-31",
    },
  },
  // ============== Utilities ==============
  {
    key: "hydro-feb",
    icon: "⚡",
    label: "Hydro — February",
    sub: "paid · $142.30",
    payload: {
      title: "Hydro Bill — February",
      file_url: "/sample-docs/10_Utility_Hydro_February.pdf",
      file_text:
        "TORONTO HYDRO · Statement period February 2026 · Account holder Sarah Chen · Service address 42 Maple Lane · Amount due $142.30 · Status PAID · Utility electric bill.",
    },
  },
  {
    key: "hydro-mar",
    icon: "💡",
    label: "Hydro — March",
    sub: "due Sat May 30 · $168.50",
    payload: {
      title: "Hydro Bill — March",
      file_url: "/sample-docs/11_Utility_Hydro_March.pdf",
      file_text:
        "TORONTO HYDRO · Statement period March 2026 · Account holder Sarah Chen · Service address 42 Maple Lane · Amount due $168.50 · Due 2026-05-30 · Utility electric bill.",
      expires_at: "2026-05-30",
    },
  },
  {
    key: "internet",
    icon: "📡",
    label: "Internet — Rogers",
    sub: "$89/mo · autopay",
    payload: {
      title: "Internet Service — Rogers",
      file_url: "/sample-docs/12_Utility_Internet_Rogers.pdf",
      file_text:
        "ROGERS IGNITE INTERNET · Account David Lin · Service 42 Maple Lane · Plan 1.5 Gbps · Monthly $89 · Auto-pay enabled · Utility internet bill.",
    },
  },
  {
    key: "phone",
    icon: "📱",
    label: "Phone — Rogers",
    sub: "$160/mo · 4 lines",
    payload: {
      title: "Phone Plans — Rogers",
      file_url: "/sample-docs/13_Utility_Phone_Rogers.pdf",
      file_text:
        "ROGERS WIRELESS · Account David Lin · 4 lines (David, Sarah, Emma, +1 spare) · Total $160/mo · Auto-pay · Utility phone bill.",
    },
  },
  // ============== Financial ==============
  {
    key: "bank-stmt",
    icon: "🏦",
    label: "Bank Statement — April",
    sub: "RBC chequing",
    payload: {
      title: "Bank Statement — April",
      file_url: "/sample-docs/14_Financial_Bank_Statement_April.pdf",
      file_text:
        "ROYAL BANK OF CANADA · Sarah Chen · Period April 1-30, 2026 · Opening $8,432.10 · Closing $9,124.65 · Financial monthly chequing statement.",
    },
  },
  {
    key: "taxes",
    icon: "💰",
    label: "2025 Tax Return",
    sub: "refund $1,240",
    payload: {
      title: "2025 Tax Return",
      file_url: "/sample-docs/18_Financial_Tax_Return_2025.pdf",
      file_text:
        "CRA T1 GENERAL · Tax year 2025 · Taxpayer David Lin · Total income $124,500 · Refund $1,240 · Filed 2026-04-15 · NOA 2026-04-28 · Financial document.",
    },
  },
  // ============== Medical ==============
  {
    key: "emma-shots",
    icon: "💊",
    label: "Emma's Vaccinations",
    sub: "MMR · DTaP · HPV",
    payload: {
      title: "Emma's Vaccination Record",
      file_url: "/sample-docs/15_Medical_Vaccination_Emma.pdf",
      file_text:
        "IMMUNIZATION RECORD · Patient Emma Lin · DOB 2010-03-12 · MMR (2010, 2015) · DTaP (2010-2018) · HPV (2024) · Tdap booster due 2030 · Dr. Patel · Medical health record.",
      expires_at: "2030-03-12",
    },
  },
  // ============== Vehicle ==============
  {
    key: "rav4-reg",
    icon: "🚗",
    label: "RAV4 Registration",
    sub: "renew Sep 14",
    payload: {
      title: "RAV4 Vehicle Registration",
      file_url: "/sample-docs/16_Vehicle_Registration_RAV4.pdf",
      file_text:
        "ONTARIO VEHICLE REGISTRATION · Owner Sarah Chen · Plate ABCD-123 · 2022 Toyota RAV4 XLE · VIN 4T1B11HK0KU123456 · Valid until 2026-09-14 · Vehicle ownership document.",
      expires_at: "2026-09-14",
    },
  },
  {
    key: "service-record",
    icon: "🔧",
    label: "RAV4 Service Record",
    sub: "last service Jan 2026",
    payload: {
      title: "RAV4 — Service Record",
      file_url: "/sample-docs/17_Vehicle_Service_Record.pdf",
      file_text:
        "MR. LUBE SERVICE · 2022 Toyota RAV4 · Last service 2026-01-15 · Oil change, tire rotation · Next recommended 2026-07-15 · Cost $72 · Vehicle maintenance record.",
      expires_at: "2026-07-15",
    },
  },
  // ============== Family ==============
  {
    key: "emma-birth",
    icon: "👨‍👩‍👧",
    label: "Emma's Birth Certificate",
    sub: "long-form · ON",
    payload: {
      title: "Emma Lin — Birth Certificate",
      file_url: "/sample-docs/19_Family_Birth_Certificate_Emma.pdf",
      file_text:
        "PROVINCE OF ONTARIO · Birth Certificate · Name Emma Lin · DOB 2010-03-12 · Place Toronto General Hospital · Parents David Lin, Sarah Chen · Reg ON-2010-784521 · Family identity document.",
    },
  },
];
