// Hardcoded demo data for Hearth — no backend required

export const HOUSEHOLD = {
  name: "The Lin-Chen Household",
  address: "42 Maple Lane, Toronto",
  email: "home-lin@hearth.app",
};

export const MEMBERS = [
  { id: "sarah", name: "Sarah Chen", role: "Admin", relation: "Mom", color: "#A78BCC", emoji: "🌸" },
  { id: "david", name: "David Lin", role: "Admin", relation: "Dad", color: "#7BA7C9", emoji: "🌊" },
  { id: "emma", name: "Emma Lin", role: "Member", relation: "Teen", color: "#E8A5B8", emoji: "🌷" },
  { id: "alex", name: "Alex", role: "Member", relation: "Roommate", color: "#8FB87A", emoji: "🌿" },
];

export const CATEGORIES = [
  { id: "ids", name: "IDs", icon: "📇", desc: "Passports, licenses, health cards", color: "#C5705D" },
  { id: "insurance", name: "Insurance", icon: "🛡️", desc: "Home, auto, health, life", color: "#6B8E5A" },
  { id: "housing", name: "Housing", icon: "🏡", desc: "Lease, mortgage, property tax", color: "#D4A857" },
  { id: "utilities", name: "Utilities", icon: "💡", desc: "Hydro, gas, internet, phone", color: "#8FB8C9" },
  { id: "financial", name: "Financial", icon: "💰", desc: "Bank statements, taxes", color: "#4A7C59" },
  { id: "medical", name: "Medical", icon: "💊", desc: "Vaccinations, prescriptions", color: "#C5705D" },
  { id: "vehicle", name: "Vehicle", icon: "🚗", desc: "Registration, service records", color: "#7A6450" },
  { id: "family", name: "Family", icon: "👨‍👩‍👧", desc: "Birth certs, school records", color: "#D4A857" },
];

// All 19 demo documents — pre-allocated to every category so the vault is
// never empty. `notes` carries extracted body content so Hearth can answer
// specific body-content questions (deductible, amount due, due date, etc.)
// without needing to OCR the PDF on every chat. New real-PDF uploads get
// the same field populated client-side via lib/pdfText.js (pdfjs-dist).
export const DOCUMENTS = [
  // IDs (3)
  { id: "d1",  category: "ids",       title: "Sarah's Passport",            owner: "sarah", visibility: "shared", tags: ["passport", "expires Aug 11, 2026"], date: "Issued 2016", expires_at: "2026-08-11", file_url: "/sample-docs/01_ID_Passport_Sarah_Chen.pdf", color: "#A78BCC",
    notes: "PASSPORT · Government of Canada · Surname CHEN · Given SARAH · DOB 1985-06-14 · Place of birth Toronto, ON · Sex F · Issue 2016-08-12 · Expiry 2026-08-11 · Passport # AB123456 · Issuing authority Passport Canada. National identity document — required for international travel." },
  { id: "d2",  category: "ids",       title: "David's Driver's License",    owner: "david", visibility: "shared", tags: ["Class G", "expires Sep 22, 2028"], date: "Renewed Mar 2024", expires_at: "2028-09-22", file_url: "/sample-docs/02_ID_Drivers_License_David_Lin.pdf", color: "#7BA7C9",
    notes: "ONTARIO DRIVER'S LICENCE · Class G · Surname LIN · Given DAVID · DOB 1983-09-22 · Address 42 Maple Lane, Toronto · Issued 2024-03-15 · Expires 2028-09-22 · License # L1234-56789-01234 · No conditions or endorsements." },
  { id: "d3",  category: "ids",       title: "Emma's Health Card",          owner: "emma",  visibility: "shared", tags: ["OHIP", "valid"], date: "Issued 2010", file_url: "/sample-docs/03_ID_Health_Card_Emma_Lin.pdf", color: "#E8A5B8",
    notes: "ONTARIO HEALTH INSURANCE PLAN · Surname LIN · Given EMMA · DOB 2010-03-12 · OHIP # 1234-567-890-AB · Version XY · Photo ID for healthcare access at any Ontario provider." },
  // Insurance (4)
  { id: "d4",  category: "insurance", title: "Home Insurance Policy",       owner: "sarah", visibility: "shared", tags: ["TD Insurance", "$1,200/yr"], date: "Renews Mar 1, 2027", expires_at: "2027-03-01", file_url: "/sample-docs/04_Insurance_Home_Policy.pdf",
    notes: "TD INSURANCE — HOME POLICY · Policy # H-2026-447821 · Insured Lin-Chen Household · 42 Maple Lane, Toronto · Period 2026-03-01 to 2027-03-01 · Annual premium $1,200 · Coverage: Dwelling $1.2M · Personal property $250,000 · Liability $1,000,000 · Deductible $1,000 standard / $2,500 water · Mortgagee TD Mortgage Corp. Overland flood + sewer backup endorsements included." },
  { id: "d5",  category: "insurance", title: "Auto Insurance — David",      owner: "david", visibility: "shared", tags: ["Civic", "$1,420/yr"], date: "Renews Nov 22, 2026", expires_at: "2026-11-22", file_url: "/sample-docs/05_Insurance_Auto_David.pdf",
    notes: "INTACT AUTO INSURANCE · Policy # A-2025-99182 · Named insured David Lin · Vehicle 2020 Honda Civic LX · VIN 2HGFC2F69LH523741 · Annual premium $1,420 · Period 2025-11-22 to 2026-11-22 · Liability $2M · Collision deductible $500 · Comprehensive $250 · Clean driving discount applied." },
  { id: "d6",  category: "insurance", title: "Auto Insurance — Sarah",      owner: "sarah", visibility: "shared", tags: ["RAV4", "$1,520/yr"], date: "Renews Sep 14, 2026", expires_at: "2026-09-14", file_url: "/sample-docs/06_Insurance_Auto_Sarah.pdf",
    notes: "TD AUTO INSURANCE · Policy # A-2025-67541 · Named insured Sarah Chen · Vehicle 2022 Toyota RAV4 XLE · VIN 4T1B11HK0KU123456 · Annual premium $1,520 · Period 2025-09-14 to 2026-09-14 · Liability $2M · Collision deductible $500 · Comprehensive $250 · Bundled with home for 10% multi-policy discount." },
  { id: "d7",  category: "insurance", title: "Family Health Plan",          owner: "sarah", visibility: "shared", tags: ["Manulife", "active"], date: "Through Dec 2026", expires_at: "2026-12-31", file_url: "/sample-docs/07_Insurance_Family_Health.pdf",
    notes: "MANULIFE GROUP BENEFITS · Plan ID G-7821-9 · Primary Sarah Chen · Dependents David Lin, Emma Lin · Period 2026-01-01 to 2026-12-31 · Drug 80% reimbursement · Dental 80% basic / 50% major · Vision $200/2yr · Paramedical $500/practitioner. Direct deposit set up; claims via Manulife portal." },
  // Housing (2)
  { id: "d8",  category: "housing",   title: "Lease Agreement",             owner: "david", visibility: "shared", tags: ["3-yr term", "ends May 2027"], date: "Signed Jun 2024", expires_at: "2027-05-31", file_url: "/sample-docs/08_Housing_Lease_Agreement.pdf",
    notes: "RESIDENTIAL LEASE · Tenant David Lin · Landlord 42 Maple Holdings Inc. · Premises 42 Maple Lane, Toronto · Term 3 years · Start 2024-06-01 · End 2027-05-31 · Monthly rent $3,200 due 1st · LMR deposit $3,200 · Pets allowed (1 dog <25lb) · Tenant pays hydro/gas/internet · Landlord pays water/property tax/building insurance · 60-day renewal notice." },
  { id: "d9",  category: "housing",   title: "Property Tax 2026",           owner: "david", visibility: "shared", tags: ["due May 31", "$1,840"], date: "2026", expires_at: "2026-05-31", file_url: "/sample-docs/09_Housing_Property_Tax_2026.pdf",
    notes: "CITY OF TORONTO PROPERTY TAX · Roll # 1904-12-345-678 · Owner David Lin · 42 Maple Lane · 2026 assessed value $1,240,000 · 2026 annual tax $7,360 split 4 installments · Next installment $1,840 due 2026-05-31 · Late fee 1.25%/mo · Pre-authorized payment plan available." },
  // Utilities (4)
  { id: "d10", category: "utilities", title: "Hydro Bill — February",       owner: "sarah", visibility: "shared", tags: ["$142.30", "paid"], date: "Feb 2026", file_url: "/sample-docs/10_Utility_Hydro_February.pdf",
    notes: "TORONTO HYDRO · Account 9876543210 · Holder Sarah Chen · Service 42 Maple Lane · Billing period 2026-01-15 to 2026-02-14 · Usage 612 kWh · Electricity $89.40 · Delivery $34.20 · Regulatory $8.10 · HST $10.60 · Total $142.30 · PAID via auto-pay 2026-02-25." },
  { id: "d11", category: "utilities", title: "Hydro Bill — March",          owner: "sarah", visibility: "shared", tags: ["$168.50", "due Sat May 30"], date: "Mar 2026", expires_at: "2026-05-30", file_url: "/sample-docs/11_Utility_Hydro_March.pdf",
    notes: "TORONTO HYDRO · Account 9876543210 · Holder Sarah Chen · 42 Maple Lane · Billing period 2026-02-15 to 2026-03-14 · Usage 728 kWh · Electricity $108.20 · Delivery $38.40 · Regulatory $8.50 · HST $13.40 · Total $168.50 · Due 2026-05-30 · NOT on auto-pay this cycle. Higher usage attributed to colder weather." },
  { id: "d12", category: "utilities", title: "Internet — Rogers",           owner: "david", visibility: "shared", tags: ["$89/mo", "autopay"], date: "Monthly", file_url: "/sample-docs/12_Utility_Internet_Rogers.pdf",
    notes: "ROGERS IGNITE INTERNET · Account 5544-7711 · Holder David Lin · 42 Maple Lane · Plan 1.5 Gbps · Monthly $89 · Auto-pay Visa ending 4218 · Equipment Rogers XB7 modem (included) · Contract month-to-month · No data cap." },
  { id: "d13", category: "utilities", title: "Phone Plans — Rogers",        owner: "david", visibility: "shared", tags: ["4 lines", "$160/mo"], date: "Monthly", file_url: "/sample-docs/13_Utility_Phone_Rogers.pdf",
    notes: "ROGERS WIRELESS · Account 5544-7711 · 4 lines · David Lin (primary), Sarah Chen, Emma Lin, spare · Plan Infinite Premium · Each line $40 unlimited talk/text/data · Total $160/month · Auto-pay enabled · No financing balance." },
  // Financial (2)
  { id: "d14", category: "financial", title: "Bank Statement — April",      owner: "sarah", visibility: "shared", tags: ["RBC chequing"], date: "Apr 2026", file_url: "/sample-docs/14_Financial_Bank_Statement_April.pdf",
    notes: "ROYAL BANK OF CANADA — CHEQUING · Holder Sarah Chen · Account 04123-7892341 · Period 2026-04-01 to 2026-04-30 · Opening $8,432.10 · Total deposits $6,840.00 · Total withdrawals $6,147.45 · Closing $9,124.65 · Notable: salary $5,200 (Apr 15), rent $3,200 (Apr 1), groceries $312.40 (Apr 12), hydro $142.30 (Apr 25) · Overdraft protection $5k." },
  { id: "d18", category: "financial", title: "2025 Tax Return",             owner: "david", visibility: "shared", tags: ["CRA filed", "refund $1,240"], date: "Filed Apr 2026", file_url: "/sample-docs/18_Financial_Tax_Return_2025.pdf",
    notes: "CRA T1 GENERAL · Tax year 2025 · Taxpayer David Lin · SIN 123-456-789 · Total income $124,500 · RRSP contributions $18,200 · Net income $106,300 · Federal tax $14,820 · Provincial (ON) $7,440 · Total payable $22,260 · Total paid $23,500 · REFUND $1,240 · Filed 2026-04-15 · NOA 2026-04-28 · RRSP room remaining $3,800." },
  // Medical (1)
  { id: "d15", category: "medical",   title: "Emma's Vaccinations",         owner: "emma",  visibility: "shared", tags: ["MMR · DTaP · HPV"], date: "Last Mar 2025", expires_at: "2030-03-12", file_url: "/sample-docs/15_Medical_Vaccination_Emma.pdf",
    notes: "IMMUNIZATION RECORD · Patient Emma Lin · DOB 2010-03-12 · OHIP 1234-567-890-AB · On file: MMR (2010-06, 2015-09 booster), DTaP (2010-05, 2012-04, 2014-06, 2018-08), Hep B (2010-06 series), Varicella (2011-04), HPV Gardasil-9 (2024-09, 3-dose). Next: Tdap booster recommended 2030. Provider Dr. P. Patel, North York Family Clinic." },
  // Vehicle (2)
  { id: "d16", category: "vehicle",   title: "RAV4 Registration",           owner: "sarah", visibility: "shared", tags: ["valid until Sep 14"], date: "2026", expires_at: "2026-09-14", file_url: "/sample-docs/16_Vehicle_Registration_RAV4.pdf",
    notes: "ONTARIO VEHICLE REGISTRATION · Plate ABCD-123 · Vehicle 2022 Toyota RAV4 XLE · VIN 4T1B11HK0KU123456 · Owner Sarah Chen, 42 Maple Lane · Valid 2025-09-15 to 2026-09-14 · Sticker # 8821-447 · Annual fee $120 · Plate validation due before expiry · No outstanding tickets or 407 ETR debts." },
  { id: "d17", category: "vehicle",   title: "RAV4 Service Record",         owner: "david", visibility: "shared", tags: ["Mr. Lube", "$72", "next Jul 15"], date: "Jan 2026", expires_at: "2026-07-15", file_url: "/sample-docs/17_Vehicle_Service_Record.pdf",
    notes: "MR. LUBE SERVICE INVOICE · 2022 Toyota RAV4 (VIN 4T1B11HK0KU123456) · Service date 2026-01-15 · Odometer 41,820 km · Performed: full synthetic oil change (5W-30), oil filter, tire rotation, multi-point inspection · Total $72.00 + HST · Next recommended 2026-07-15 or 48,000 km · Brake pads 60% front / 70% rear." },
  // Family (1)
  { id: "d19", category: "family",    title: "Emma's Birth Certificate",    owner: "emma",  visibility: "shared", tags: ["long-form", "Ontario"], date: "Issued 2010", file_url: "/sample-docs/19_Family_Birth_Certificate_Emma.pdf",
    notes: "PROVINCE OF ONTARIO — BIRTH CERTIFICATE (LONG FORM) · Name Emma Lin · DOB 2010-03-12 · Time 14:32 · Place Toronto General Hospital · Sex F · Father David Lin (b. 1983 Toronto) · Mother Sarah Chen (b. 1985 Vancouver) · Reg # ON-2010-784521 · Issued 2010-04-08 · ServiceOntario seal · Long-form required for passport applications." },
];

export const TIMELINE_ITEMS = [
  { id: "t1", when: "this-week", date: "Thu", label: "Emma's dentist appointment", time: "2:00 PM", urgency: "soon", icon: "🦷", owner: "emma" },
  { id: "t2", when: "this-week", date: "Sat", label: "Hydro bill due", time: "$168.50", urgency: "soon", icon: "💡", owner: "sarah" },
  { id: "t3", when: "this-month", date: "May 31", label: "Property tax installment", time: "$1,840", urgency: "upcoming", icon: "🏡", owner: "david" },
  { id: "t4", when: "this-month", date: "Jun 18", label: "Emma's parent-teacher night", time: "6:30 PM", urgency: "upcoming", icon: "🎓", owner: "emma" },
  { id: "t5", when: "coming-up", date: "Aug 2026", label: "Sarah's passport expires", time: "Renew soon", urgency: "future", icon: "📘", owner: "sarah" },
  { id: "t6", when: "coming-up", date: "Sep 14", label: "Car insurance renewal", time: "Camry", urgency: "future", icon: "🚗", owner: "sarah" },
];

export const BILLS = [
  { id: "b1", title: "Hydro - March", amount: 168.50, paidBy: "sarah", split: "50/50", owes: { david: 84.25 }, status: "pending", date: "Mar 2026" },
  { id: "b2", title: "Internet - April", amount: 89.00, paidBy: "david", split: "50/50", owes: { sarah: 44.50 }, status: "pending", date: "Apr 2026" },
  { id: "b3", title: "Groceries - Costco run", amount: 312.40, paidBy: "sarah", split: "50/50", owes: { david: 156.20 }, status: "paid", date: "Apr 12" },
  { id: "b4", title: "Phone bill", amount: 160.00, paidBy: "david", split: "by-line", owes: { sarah: 40, emma: 40 }, status: "paid", date: "Apr 2026" },
];

export const NEIGHBORS = [
  { id: "sarah-h", name: "Sarah's House", subtitle: "thriving · garden in bloom", state: "thriving", color: "#E8B7A5", smoke: true, garden: "bloom" },
  { id: "alex-jamie", name: "Alex & Jamie's", subtitle: "just had a baby 👶", state: "cozy", color: "#A8C8B8", smoke: true, garden: "bloom" },
  { id: "patel", name: "The Patel Family", subtitle: "could use a hand", state: "wilting", color: "#D4B896", smoke: false, garden: "wilting" },
  { id: "roomies", name: "Roomies on King St", subtitle: "always a party 🎉", state: "lively", color: "#C9A8D4", smoke: true, garden: "lively" },
  { id: "parents", name: "Mom & Dad's", subtitle: "classic home", state: "thriving", color: "#B5C6A0", smoke: true, garden: "bloom" },
];

export const GIFTS = [
  { id: "g1", name: "Share a checklist", desc: "My moving checklist that saved my life", icon: "📜", color: "#D4A857" },
  { id: "g2", name: "Recommendation", desc: "The best dentist in our neighborhood", icon: "📇", color: "#8FB8C9" },
  { id: "g3", name: "Send a meal", desc: "DoorDash gift card", icon: "🍱", color: "#C5705D" },
  { id: "g4", name: "Send a coffee", desc: "Tim's or Starbucks credit", icon: "☕", color: "#7A6450" },
  { id: "g5", name: "Send flowers", desc: "Fresh bouquet, delivered", icon: "💐", color: "#E8A5B8" },
  { id: "g6", name: "Offer help", desc: "I'm free Saturday to lend a hand", icon: "🤝", color: "#6B8E5A" },
];

export const EMBER_GREETINGS = [
  "hi! what's on your mind today?",
  "ooh hi. what can I help with?",
  "hey — anything you need me to dig up?",
];
