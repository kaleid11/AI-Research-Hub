import { useState } from "react";

// ─── THEME ───
const C = {
  bg: "#06060a", card: "#0c0c14", cardHover: "#12121c",
  border: "#1a1a2a", borderLit: "#2a2a42",
  text: "#e8e8f4", sub: "#8888a4", dim: "#4e4e6a",
  gold: "#d4a843", red: "#e05555", green: "#44c488",
  blue: "#4488dd", purple: "#8855cc", teal: "#44aabb",
  orange: "#dd8844", pink: "#cc5588", cyan: "#55bbdd",
  warn: "#ff6b35",
};

const IC = {
  "Amazon": "#FF9900", "Google": "#4285F4", "Spark Capital": "#E84855",
  "Menlo Ventures": "#7B68EE", "Lightspeed": "#00C9A7", "FTX": "#02C3BD",
  "SK Telecom": "#E4002B", "Jaan Tallinn": C.teal, "Dustin Moskovitz": C.orange,
  "Eric Schmidt": C.pink, "Salesforce": "#00A1E0", "Zoom": "#2D8CFF",
  "Sound Ventures": C.purple, "ICONIQ": "#9F7AEA", "Fidelity": "#4CAF50",
  "Microsoft": "#00BCF2", "Nvidia": "#76B900", "GIC": "#C62828",
  "Coatue": "#FF6F00", "D.E. Shaw": "#5C6BC0", "Dragoneer": "#26A69A",
  "Founders Fund": "#AB47BC", "MGX": "#F06292", "Blackstone": "#212121",
  "Sequoia": "#E65100", "Qatar Investment": "#880E4F",
  "BlackRock": "#333333", "Goldman Sachs": "#1565C0",
  "SoftBank": "#FF6B00", "IVP": "#7B68EE", "NEA": "#26A69A",
  "Jeff Bezos": "#FF9900", "Databricks": "#FF3621", "Accel": "#3B82F6",
  "Alibaba": "#FF6A00", "Tencent": "#00B140", "IDG Capital": "#6366F1",
  "Tiger Global": "#FF4500", "Thrive Capital": "#8B5CF6",
  "Khosla Ventures": "#059669", "a16z": "#FF5722",
  "Other": C.dim,
};

function getColor(name) {
  for (const [k, v] of Object.entries(IC)) { if (name.includes(k)) return v; }
  return C.sub;
}
function fmt(n) { return n >= 1000 ? "$" + (n / 1000).toFixed(1) + "B" : "$" + n + "M"; }

// ─── COMPANY DEFINITIONS ───
const companies = {
  anthropic: { name: "Anthropic", color: C.gold, logo: "🔶", tagline: "Safety-focused AI lab. $380B valuation. Federal ban Feb 2026.", ready: true },
  openai: { name: "OpenAI", color: "#10A37F", logo: "🟢", tagline: "Nonprofit→PBC pivot. $730B pre-money. Musk trial Mar 2026.", ready: true },
  perplexity: { name: "Perplexity", color: "#20B2AA", logo: "🔍", tagline: "AI search engine. $20B valuation. Copyright wars.", ready: true },
  kimi: { name: "Kimi (Moonshot)", color: "#FF4444", logo: "🌙", tagline: "Beijing AI lab. Accused of scraping Claude. ~80 employees, $240M rev.", ready: true },
};

// ═══════════════════════════════════════════════════════════════
// ANTHROPIC DATA
// ═══════════════════════════════════════════════════════════════

const boardMembers = [
  {
    name: "Dario Amodei", role: "CEO & Co-Founder", seatType: "Founder Seat",
    color: C.gold, emoji: "👤",
    voting: "FULL — controls special voting share classes",
    born: "1983, San Francisco, California",
    parents: "Father: Riccardo Amodei — Italian-American leather craftsman, died ~2006 from a rare illness that became 95% curable just 4 years later. Mother: Elena Engel — Jewish-American from Chicago, managed library renovation projects in Berkeley & San Francisco.",
    education: "Lowell High School (SF) → Caltech & Stanford (BS Physics) → Princeton (PhD Biophysics, Hertz Fellowship).",
    career: "Baidu Silicon Valley AI Lab (Deep Speech 2 under Andrew Ng) → Google Brain → OpenAI VP of Research (supervised GPT-2, GPT-3, RLHF) → Left OpenAI Dec 2020 → Founded Anthropic Jan 2021 with 6 other departures.",
    personal: "Father's death from a curable disease shaped his life mission. Net worth ~$7B (Forbes, Feb 2026). Feb 26 2026: 'I cannot in good conscience accede to the Pentagon's request.'",
    keyFact: "His father died because a cure came 4 years too late. This drives everything — including refusing the Pentagon.",
  },
  {
    name: "Daniela Amodei", role: "President & Co-Founder", seatType: "Founder Seat",
    color: C.gold, emoji: "👤",
    voting: "FULL — controls special voting share classes alongside Dario",
    born: "~1987, San Francisco, California",
    parents: "Same parents as Dario — Riccardo Amodei (Italian leather craftsman) and Elena Engel (library project manager).",
    education: "Lowell High School (SF) → UC Santa Cruz (BA English Literature, summa cum laude, classical flute scholarship).",
    career: "Congressional campaign in PA → Stripe (early employee, founding recruiter → Risk Manager) → OpenAI (VP Safety & Policy) → Co-founded Anthropic Jan 2021.",
    personal: "Married to Holden Karnofsky, co-founder of Open Philanthropy. They have one son.",
    keyFact: "Went from English literature and political communications to running a $380B AI company.",
  },
  {
    name: "Yasmin Razavi", role: "General Partner, Spark Capital", seatType: "Investor Seat (sole)",
    color: "#E84855", emoji: "💼",
    voting: "Board vote only — represents Spark Capital, the only investor with a board seat",
    born: "Tehran, Iran",
    parents: "Grew up in Tehran before leaving Iran.",
    education: "University of Toronto (Engineering) → Harvard Business School (MBA).",
    career: "McKinsey → Index Ventures (London) → Snap Inc. (Product Manager — built monetization stack) → Spark Capital (GP, 2017–present). Led Anthropic's $450M Series C.",
    personal: "Based in San Francisco. Only investor in Anthropic's history to get a board seat.",
    keyFact: "The only investor in Anthropic's history — out of $64B invested — to get a board seat.",
  },
  {
    name: "John Bravman", role: "Board Member (Governance)", seatType: "Independent Seat",
    color: C.blue, emoji: "🎓",
    voting: "Board vote only",
    born: "California",
    parents: "No public information.",
    education: "Stanford (BS, MS Engineering) → Stanford (PhD Materials Science).",
    career: "Stanford faculty 1985–2010 → Bucknell University President (2010–2025, retired). 15 years leading a university.",
    personal: "Expert in academic governance. Joined Feb 2024 after departures of Erdil and McCauley.",
    keyFact: "A university president brought in for governance expertise — not AI. The board needed an adult in the room.",
  },
  {
    name: "Karen Kornbluh", role: "Board Member (Policy)", seatType: "Independent Seat",
    color: C.purple, emoji: "🏛️",
    voting: "Board vote only",
    born: "United States",
    parents: "No public information.",
    education: "Bryn Mawr → Harvard Kennedy School (MPP).",
    career: "Policy Director for Sen. Obama → US Ambassador to OECD (2009–2012) → German Marshall Fund (Senior Fellow, Digital Innovation & Democracy) → Anthropic Board (2024).",
    personal: "Deep expertise in tech policy and digital democracy. Obama-era diplomat.",
    keyFact: "An Obama-era ambassador who shaped international tech policy. Replaced a safety researcher.",
  },
  {
    name: "Jan Leike", role: "VP Alignment Science", seatType: "Management Seat",
    color: C.green, emoji: "🔬",
    voting: "Board vote only",
    born: "Germany",
    parents: "No public information.",
    education: "University of Tübingen → PhD Machine Learning (Imperial College London / DeepMind).",
    career: "DeepMind researcher → OpenAI (Head of Alignment, co-led Superalignment with Ilya Sutskever) → Resigned May 2024 citing OpenAI deprioritizing safety → Joined Anthropic as VP Alignment Science (same week).",
    personal: "His public resignation from OpenAI — 'safety has taken a back seat to shiny products' — was the highest-profile departure in AI safety.",
    keyFact: "Quit OpenAI because they stopped caring about safety. Joined Anthropic the same week. Now sits on their board.",
  },
];

const trustees = [
  {
    name: "Lord Malloch-Brown", title: "Current Chair · Former UN Deputy Secretary-General", role: "Current Chair",
    color: C.green, emoji: "🌍",
    born: "1953, England",
    education: "Magdalene College, Cambridge → University of Michigan (MA Political Science).",
    career: "Lead international consultant → VP World Bank → UNDP Administrator → UN Deputy Secretary-General (under Kofi Annan) → UK Minister of State (FCO, Gordon Brown govt) → House of Lords → Chair of SGO Corp, Best for Britain, Open Society Foundations.",
    personal: "Close associate of George Soros. Net worth undisclosed but significant through consultancy and board roles.",
    keyFact: "A UN Deputy Secretary-General and George Soros associate now chairs the trust that decides if Anthropic stays safe.",
  },
  {
    name: "Kevin Bankston", title: "Current Trustee · Tech Policy Director", role: "Current Trustee",
    color: C.green, emoji: "⚖️",
    born: "United States",
    education: "USC Gould School of Law.",
    career: "EFF Senior Staff Attorney (10 years) → New America Foundation (Open Technology Institute Director) → Center for Democracy & Technology (interim President) → Senior Advisor on AI, NTIA → Anthropic LTBT Trustee.",
    personal: "Led landmark privacy and surveillance cases at EFF. Published scholar on AI governance.",
    keyFact: "Went from suing the NSA over mass surveillance at the EFF to governing an AI company's safety trust.",
  },
  {
    name: "Kofi Appenteng", title: "Current Trustee · Nonprofit Governance", role: "Current Trustee",
    color: C.green, emoji: "🏢",
    born: "Ghana",
    education: "Columbia University → Columbia Law School (JD).",
    career: "Sullivan & Cromwell → Africa-America Institute (President) → Board Member: Robert Wood Johnson Foundation, Rockefeller Brothers Fund, Council on Foreign Relations. Current chair of NYC's Civilian Complaint Review Board.",
    personal: "Expert in nonprofit governance structures. Ghanaian-American. Lives in New York.",
    keyFact: "A nonprofit governance expert from Ghana who now helps decide how a $380B AI company stays mission-aligned.",
  },
];

const departedTrustees = [
  { name: "Sam McCauley", role: "Ethics/Safety Researcher", departed: "Jul 2024", note: "GovAI researcher. Quiet departure. Replaced by Appenteng." },
  { name: "Beren Erdil", role: "Rationalist Researcher", departed: "Apr 2024", note: "Independent AI safety researcher. Replaced by Bankston. Pattern: safety researchers out, policy experts in." },
];

const policyShifts = [
  {
    title: "Acceptable Use Policy — Military Shift", area: "Military Applications", color: C.red,
    before: "Broad prohibition on military and warfare applications. No distinction between offensive and defensive uses. Clear bright line: NO military.",
    after: "Now permits defensive military uses. Added nuance: 'We will collaborate with defense and intelligence to understand threats.' Prohibits only 'offensive weapons' and 'mass casualty' uses.",
    date: "Oct 2024", significance: "Opened door to defense contracts, Pentagon relationship, and $200M+ in government revenue.",
  },
  {
    title: "Consumer Data Policy Reversal", area: "Privacy / Training Data", color: C.orange,
    before: "Consumer chat data NOT used for training. 30-day retention then automatic deletion. Privacy-first positioning vs. competitors.",
    after: "OPT-OUT required by Sept 28, 2025 deadline or data used for training. 5-year retention for users who allow training (vs. 30 days for opt-out). Default: Training ON. Applies to Claude Free, Pro, Max, Claude Code consumer accounts. NOT affected: Claude for Work, Gov, Education, API/Enterprise.",
    date: "Sep 2025", significance: "Major reversal. Competitive pressure for high-quality conversational training data. Anthropic joined OpenAI/Google in using consumer data by default.",
  },
  {
    title: "Responsible Scaling Policy", area: "Safety Commitments", color: C.warn,
    before: "Pledge to NOT release models without guaranteed safety mitigations. Absolute commitment: if safety measures aren't adequate, pause development.",
    after: "Dropped absolute pledge. New framing: 'If one AI developer paused while others moved forward without strong mitigations, that could result in a world that is less safe.' Now sets 'ambitious yet achievable' safety roadmaps instead of hard requirements.",
    date: "Feb 24, 2026", significance: "Dropped 3 days before the Pentagon ban. Critics call it capitulation to competitive pressure. Anthropic frames it as pragmatic — losing the race to less safe developers helps nobody.",
  },
  {
    title: "Share Class Governance", area: "Corporate Control", color: C.gold,
    before: "Pre-Nov 2025: Majority of founder voting stock + majority Series A + majority preferred needed to amend LTBT powers.",
    after: "Post-Nov 2025 ('Final Phase-In Date'): 75% founder voting + 50% Series A + 75% preferred OR 85% total voting power (excluding Class T) needed to override. Higher thresholds = harder to dismantle safety governance.",
    date: "Nov 2025", significance: "The 'Final Phase-In' automatically strengthened LTBT protections. But the LTBT itself has shifted from safety researchers to geopolitics/policy experts — so what is it protecting?",
  },
];

const supplyChain = [
  { name: "Palantir Technologies", role: "Primary integration partner", impact: "CRITICAL", color: C.red,
    desc: "Provides secure cloud infrastructure for Claude on classified Pentagon networks. Uses Claude internally. Maven Smart System relies on Claude. Would be forced to choose: DoD contracts OR Anthropic.", ticker: "PLTR" },
  { name: "Amazon Web Services", role: "Primary cloud provider & $8B investor", impact: "HIGH", color: "#FF9900",
    desc: "Claude available via Bedrock. Primary cloud provider. $8B invested, ~7.8% equity. AWS GovCloud hosts classified workloads.", ticker: "AMZN" },
  { name: "Anduril Industries", role: "Defense contractor using Claude", impact: "MEDIUM", color: C.orange,
    desc: "Defense contractor potentially using Claude in military systems. Would need to remove Anthropic technology to maintain DoD eligibility.", ticker: "Private" },
  { name: "National Nuclear Labs", role: "Claude deployed for analysis", impact: "HIGH", color: C.purple,
    desc: "Claude deployed at national nuclear laboratories for intelligence analysis. 6-month phase-out window to transition.", ticker: "N/A" },
  { name: "Intelligence Community", role: "Claude on classified networks", impact: "CRITICAL", color: C.red,
    desc: "Claude used across the intelligence community for analysis, operational planning, and intelligence workflows. Only frontier model on classified networks.", ticker: "N/A" },
  { name: "OpenAI", role: "Competitor positioning", impact: "BENEFICIARY", color: "#10A37F",
    desc: "Claims same red lines as Anthropic but cutting deals for classified network access. Positioned to capture government contracts Anthropic loses.", ticker: "Private" },
  { name: "xAI (Grok)", role: "Competitor — agreed to 'any lawful use'", impact: "BENEFICIARY", color: C.dim,
    desc: "Elon Musk's xAI already agreed to 'any lawful use' terms. Grok approved for classified systems. Musk publicly attacking Anthropic: 'Anthropic hates Western Civilization.'", ticker: "Private" },
];

const investorProfiles = {
  "Amazon": {
    color: "#FF9900", total: "$8B", equity: "~7.8%", votes: "ZERO", boardSeat: "None",
    capped: "Below 33% ownership", type: "Strategic / Convertible Notes",
    desc: "Amazon is Anthropic's single largest investor by dollar amount. Across three tranches (Sep 2023, Mar 2024, Nov 2024), Amazon committed $8B in convertible notes. In exchange, Anthropic uses AWS as its primary cloud provider. Despite being the largest financial backer, Amazon has ZERO voting rights, no board representation, and is contractually capped below 33% ownership.",
    ceo: "Andy Jassy", founded: "1994", hq: "Seattle, WA", marketCap: "~$2.2T",
    keyPeople: "Jeff Bezos (founder), Andy Jassy (CEO), Matt Garman (AWS CEO)",
  },
  "Google": {
    color: "#4285F4", total: "~$3.3B", equity: "~14%", votes: "ZERO", boardSeat: "None",
    capped: "15% ownership cap", type: "Strategic / Convertible",
    desc: "Google was Anthropic's first major tech investor ($300M, Feb 2023). A leaked court filing revealed Google holds ~14% equity — more than Amazon's ~7.8% despite investing less than half as much. ZERO voting rights and no board seat.",
    ceo: "Sundar Pichai", founded: "1998", hq: "Mountain View, CA", marketCap: "~$2.3T",
    keyPeople: "Sundar Pichai (CEO), Demis Hassabis (DeepMind CEO)",
  },
  "Nvidia": {
    color: "#76B900", total: "Up to $10B", equity: "TBD", votes: "TBD", boardSeat: "None",
    capped: "Terms undisclosed", type: "Strategic (Nov 2025)",
    desc: "Nvidia committed up to $10B alongside Microsoft. Gives Anthropic priority access to Grace Blackwell and next-gen Vera Rubin chips.",
    ceo: "Jensen Huang", founded: "1993", hq: "Santa Clara, CA", marketCap: "~$3.4T",
    keyPeople: "Jensen Huang (CEO/co-founder)",
  },
  "Microsoft": {
    color: "#00BCF2", total: "Up to $5B", equity: "TBD", votes: "TBD", boardSeat: "None",
    capped: "Terms undisclosed", type: "Strategic (Nov 2025)",
    desc: "Microsoft committed up to $5B. Includes $30B Azure compute deal. Also the largest investor in OpenAI (~$13B+) — the only company with major stakes in BOTH leading labs.",
    ceo: "Satya Nadella", founded: "1975", hq: "Redmond, WA", marketCap: "~$3.1T",
    keyPeople: "Satya Nadella (CEO)",
  },
  "Spark Capital": {
    color: "#E84855", total: "$200M+", equity: "Undisclosed", votes: "1 board seat (Yasmin Razavi)", boardSeat: "YES — the only investor board seat",
    capped: "N/A", type: "Series C Lead",
    desc: "Spark Capital led Anthropic's $450M Series C and is the ONLY investor to receive a board seat. Amazon put in 40× more money and got zero seats.",
    ceo: "N/A (Partnership)", founded: "2005", hq: "SF / Boston", marketCap: "~$2.1B AUM",
    keyPeople: "Yasmin Razavi (GP, Anthropic board), Bijan Sabet (co-founder)",
  },
  "ICONIQ Capital": {
    color: "#9F7AEA", total: "$5B+", equity: "Undisclosed", votes: "ZERO", boardSeat: "None",
    capped: "N/A", type: "Series F Lead / Series G",
    desc: "The 'billionaires' family office' — manages wealth for Zuckerberg, Sandberg, Dorsey. Led Series F ($13B) and returned in Series G. $5B+ invested, zero governance.",
    ceo: "Divesh Makan", founded: "2011", hq: "San Francisco", marketCap: "~$80B AUM",
    keyPeople: "Divesh Makan (founder)",
  },
  "FTX/Alameda": {
    color: "#02C3BD", total: "$500M → $0", equity: "Sold for $1.33B in bankruptcy", votes: "ZERO", boardSeat: "None",
    capped: "Bankrupt", type: "Series B Lead (Apr 2022)",
    desc: "Sam Bankman-Fried invested $500M. FTX collapsed 7 months later. Bankruptcy estate sold the stake for $1.33B profit.",
    ceo: "Sam Bankman-Fried (convicted)", founded: "2019", hq: "Bahamas (collapsed)", marketCap: "$0",
    keyPeople: "SBF (convicted), Caroline Ellison (convicted)",
  },
  "GIC (Singapore)": {
    color: "#C62828", total: "$6B+", equity: "Undisclosed", votes: "ZERO", boardSeat: "None",
    capped: "N/A", type: "Series F & G Co-Lead",
    desc: "Singapore's sovereign wealth fund ($770B AUM). Co-led Series G with ~$5B. One of the largest total investors at $6B+. Zero governance rights.",
    ceo: "Lim Chow Kiat", founded: "1981", hq: "Singapore", marketCap: "~$770B AUM",
    keyPeople: "Lee Hsien Loong (Chairman), Lim Chow Kiat (CEO)",
  },
};

const rounds = [
  { date: "May 2021", label: "Series A", total: 124, val: 550, post: 674, lead: "Jaan Tallinn",
    inv: [{ n: "Jaan Tallinn", a: 50, note: "Skype co-founder, EA/x-risk" }, { n: "Dustin Moskovitz", a: 30, note: "Facebook co-founder" }, { n: "Eric Schmidt", a: 20, note: "Ex-Google CEO" }, { n: "Other angels", a: 24, note: "Various" }],
    events: ["Company founded as Delaware PBC", "7 of 8 cofounders from OpenAI"], exits: [] },
  { date: "Apr 2022", label: "Series B", total: 580, val: 4000, post: 4580, lead: "FTX/Alameda",
    inv: [{ n: "FTX/Alameda Research", a: 500, note: "SBF — collapsed Nov 2022" }, { n: "Other investors", a: 80, note: "Various" }],
    events: ["FTX pours $500M in", "Valuation 7× in 11 months"], exits: [] },
  { date: "Feb 2023", label: "Google Strategic", total: 300, val: 5000, post: 5300, lead: "Google",
    inv: [{ n: "Google", a: 300, note: "~10% equity, Cloud partnership" }],
    events: ["Google Cloud becomes provider", "No voting rights"], exits: [{ who: "FTX estate", detail: "Stake frozen" }] },
  { date: "May 2023", label: "Series C", total: 450, val: 4100, post: 4550, lead: "Spark Capital",
    inv: [{ n: "Spark Capital", a: 200, note: "Razavi joins board" }, { n: "Salesforce Ventures", a: 75, note: "Strategic" }, { n: "Zoom Ventures", a: 50, note: "Eric Yuan" }, { n: "Sound Ventures", a: 50, note: "Kutcher & Oseary" }, { n: "Other", a: 75, note: "Google participated" }],
    events: ["LTBT formalized", "Sole investor board seat"], exits: [] },
  { date: "Aug 2023", label: "SK Telecom", total: 100, val: 5000, post: 5100, lead: "SK Telecom",
    inv: [{ n: "SK Telecom", a: 100, note: "South Korean telecom" }], events: ["Asian expansion"], exits: [] },
  { date: "Sep 2023", label: "Amazon T1", total: 1250, val: null, post: null, lead: "Amazon",
    inv: [{ n: "Amazon", a: 1250, note: "Tranche 1 of $4B" }], events: ["AWS primary cloud", "ZERO votes"], exits: [] },
  { date: "Oct 2023", label: "Google Conv.", total: 2000, val: null, post: null, lead: "Google",
    inv: [{ n: "Google", a: 2000, note: "$2B convertible" }], events: ["15% cap"], exits: [{ who: "FTX estate", detail: "Sold for $1.33B" }] },
  { date: "Dec 2023", label: "Series D", total: 750, val: 18400, post: 19150, lead: "Menlo Ventures",
    inv: [{ n: "Menlo Ventures", a: 500, note: "Led via SPV" }, { n: "Other", a: 250, note: "Various" }], events: ["$18.4B val", "33× from A"], exits: [] },
  { date: "Mar 2024", label: "Amazon T2", total: 2750, val: null, post: null, lead: "Amazon",
    inv: [{ n: "Amazon", a: 2750, note: "Completing $4B" }], events: ["Amazon total: $4B"], exits: [] },
  { date: "Nov 2024", label: "Amazon T3", total: 4000, val: null, post: null, lead: "Amazon",
    inv: [{ n: "Amazon", a: 4000, note: "Additional note" }], events: ["Amazon total: $8B, ~7.8% equity, ZERO votes"], exits: [] },
  { date: "Jan 2025", label: "Google Add'l", total: 1000, val: null, post: null, lead: "Google",
    inv: [{ n: "Google", a: 1000, note: "14% equity per court filing" }], events: ["Google total: ~$3.3B"], exits: [] },
  { date: "Mar 2025", label: "Series E", total: 3500, val: 61500, post: 65000, lead: "Lightspeed",
    inv: [{ n: "Lightspeed", a: 1000, note: "Anchor" }, { n: "Fidelity", a: 500, note: "Institutional" }, { n: "D1 Capital", a: 300 }, { n: "General Catalyst", a: 300 }, { n: "Jane Street", a: 200 }, { n: "Other", a: 1200 }],
    events: ["$61.5B — 112× since founding", "Revenue ~$1B ARR"], exits: [] },
  { date: "Sep 2025", label: "Series F", total: 13000, val: 170000, post: 183000, lead: "ICONIQ Capital",
    inv: [{ n: "ICONIQ Capital", a: 3000 }, { n: "Fidelity", a: 2000 }, { n: "Lightspeed", a: 1500 }, { n: "GIC (Singapore)", a: 1000 }, { n: "Coatue", a: 800 }, { n: "BlackRock", a: 600 }, { n: "Blackstone", a: 500 }, { n: "Qatar Investment", a: 500 }, { n: "Goldman Sachs", a: 400 }, { n: "Other", a: 2700 }],
    events: ["3× in 6 months", "$5B+ run-rate", "300K+ customers"], exits: [] },
  { date: "Nov 2025", label: "MSFT/NVDA", total: 15000, val: 350000, post: null, lead: "Nvidia & Microsoft",
    inv: [{ n: "Nvidia", a: 10000, note: "Up to $10B" }, { n: "Microsoft", a: 5000, note: "Up to $5B" }],
    events: ["$30B Azure commitment", "All 3 major clouds"], exits: [] },
  { date: "Feb 2026", label: "Series G", total: 30000, val: 350000, post: 380000, lead: "GIC & Coatue",
    inv: [{ n: "GIC (Singapore)", a: 5000 }, { n: "Coatue", a: 4000 }, { n: "D.E. Shaw", a: 3000 }, { n: "Dragoneer", a: 2500 }, { n: "Founders Fund", a: 2000 }, { n: "ICONIQ Capital", a: 2000 }, { n: "MGX (Abu Dhabi)", a: 2000 }, { n: "Microsoft", a: 2500 }, { n: "Nvidia", a: 3000 }, { n: "Other (Sequoia, etc.)", a: 4000 }],
    events: ["2nd largest private round EVER", "$380B — 691× from seed", "$14B ARR", "8 of Fortune 10"], exits: [] },
];

let cumData = []; let cum = 0;
rounds.forEach(r => { cum += r.total; cumData.push(cum); });
const totalAll = cum;

const investorTotals = {};
rounds.forEach(r => {
  r.inv.forEach(inv => {
    let k = inv.n;
    if (k.includes("Amazon")) k = "Amazon"; else if (k.includes("Google")) k = "Google";
    else if (k.includes("FTX") || k.includes("Alameda")) k = "FTX/Alameda";
    else if (k.includes("Spark")) k = "Spark Capital"; else if (k.includes("Menlo")) k = "Menlo Ventures";
    else if (k.includes("Lightspeed")) k = "Lightspeed"; else if (k.includes("SK ")) k = "SK Telecom";
    else if (k.includes("ICONIQ")) k = "ICONIQ Capital"; else if (k.includes("Fidelity")) k = "Fidelity";
    else if (k.includes("Microsoft")) k = "Microsoft"; else if (k.includes("Nvidia")) k = "Nvidia";
    else if (k.includes("GIC")) k = "GIC (Singapore)"; else if (k.includes("Coatue")) k = "Coatue";
    else if (k.includes("D.E. Shaw")) k = "D.E. Shaw"; else if (k.includes("Dragoneer")) k = "Dragoneer";
    else if (k.includes("Founders Fund")) k = "Founders Fund"; else if (k.includes("MGX")) k = "MGX (Abu Dhabi)";
    else if (k.includes("BlackRock")) k = "BlackRock"; else if (k.includes("Blackstone")) k = "Blackstone";
    else if (k.includes("Qatar")) k = "Qatar Investment Authority"; else if (k.includes("Goldman")) k = "Goldman Sachs";
    else if (k.includes("Jaan")) k = "Jaan Tallinn"; else if (k.includes("Dustin")) k = "Dustin Moskovitz";
    else if (k.includes("Eric Schmidt")) k = "Eric Schmidt"; else if (k.includes("Salesforce")) k = "Salesforce";
    else if (k.includes("Zoom")) k = "Zoom"; else if (k.includes("Sound")) k = "Sound Ventures";
    else k = "Other";
    investorTotals[k] = (investorTotals[k] || 0) + inv.a;
  });
});
const sortedInv = Object.entries(investorTotals).sort((a, b) => b[1] - a[1]);

// ═══════════════════════════════════════════════════════════════
// OPENAI DATA
// ═══════════════════════════════════════════════════════════════

const openaiBoard = [
  { name: "Bret Taylor", role: "Board Chair", tag: "Chair", color: "#10A37F", desc: "Former Salesforce co-CEO, Google Maps co-creator. Appointed Chair after Altman's brief ouster Nov 2023. Leads the restructured board." },
  { name: "Sam Altman", role: "CEO", tag: "CEO", color: "#10A37F", desc: "Co-founder. Fired Nov 17 2023, reinstated Nov 22. Drove nonprofit→PBC conversion. Y Combinator president 2014-2019. Reportedly owns no equity (disputed)." },
  { name: "Adam D'Angelo", role: "Board Member", tag: "Pre-crisis", color: C.blue, desc: "Quora CEO. Only board member who survived the Nov 2023 crisis. Voted to fire Altman, then helped reinstate him. Facebook's first CTO." },
  { name: "Sue Desmond-Hellmann", role: "Board Member", tag: "Post-crisis", color: C.purple, desc: "Former Gates Foundation CEO, Genentech president. Joined post-crisis Jan 2024. Brings pharma/nonprofit governance." },
  { name: "Zico Kolter", role: "Board Member", tag: "Post-crisis", color: C.teal, desc: "CMU CS professor, AI/ML researcher. Joined Jan 2024. Provides technical AI expertise the board lacked." },
  { name: "Paul Nakasone", role: "Board Member", tag: "National Security", color: C.red, desc: "Retired 4-star general. Former NSA Director & US Cyber Command chief (2018-2024). The Pentagon's man on the board." },
  { name: "Nicole Seligman", role: "Board Member", tag: "Legal", color: C.orange, desc: "Former Sony Entertainment president. Top litigator — argued 5 Supreme Court cases. Ex-Clinton defense team." },
  { name: "Adebayo Ogunlesi", role: "Board Member", tag: "Finance", color: C.gold, desc: "Global Infrastructure Partners founder. Nigerian-born. Credit Suisse First Boston head of investment banking. $10B+ infrastructure fund." },
];

const openaiOwnership = [
  { label: "Microsoft", pct: 27, color: "#00BCF2", note: "~$13B invested across multiple tranches" },
  { label: "OpenAI Foundation", pct: 26, color: "#10A37F", note: "Nonprofit retains control via special voting rights" },
  { label: "Employees", pct: 25, color: C.gold, note: "Including Altman's disputed equity" },
  { label: "2025 Investors", pct: 13, color: C.purple, note: "SoftBank, Amazon, Nvidia etc." },
  { label: "Other/Earlier", pct: 9, color: C.dim, note: "Pre-2025 investors, secondaries" },
];

const openaiTimeline = [
  { date: "Dec 2015", title: "OpenAI Founded", sev: "info", desc: "Founded as nonprofit by Sam Altman, Elon Musk, Greg Brockman, Ilya Sutskever and others. $1B initial pledge. Mission: ensure AGI benefits all of humanity." },
  { date: "Feb 2018", title: "Musk Departs Board", sev: "warn", desc: "Elon Musk leaves board citing Tesla AI conflict of interest. Later claims he left because Altman was pivoting to profit." },
  { date: "Mar 2019", title: "Capped-Profit Created", sev: "critical", desc: "OpenAI LP formed as capped-profit subsidiary. Investors get max 100× return. Greg Brockman diary: 'it was a lie' — the nonprofit mission was always going to be secondary." },
  { date: "Jul 2019", title: "Microsoft $1B", sev: "info", desc: "Microsoft invests $1B. Exclusive cloud partnership begins. First major corporate entanglement with the 'nonprofit' mission." },
  { date: "Jan 2023", title: "Microsoft $10B", sev: "warn", desc: "Microsoft invests $10B for 49% of profits. Altman reportedly receives no equity — claims he does this 'for humanity.' Profit cap raised to allow the deal." },
  { date: "Nov 17, 2023", title: "Altman Fired", sev: "critical", desc: "Board fires Altman citing he was 'not consistently candid.' Ilya Sutskever, chief scientist and safety advocate, initially supports the move. Microsoft blindsided." },
  { date: "Nov 22, 2023", title: "Altman Reinstated", sev: "critical", desc: "5 days of chaos. 95% of staff threaten to quit. Microsoft offers to hire everyone. Altman returns. Entire old board replaced except D'Angelo. Sutskever sidelined." },
  { date: "May 2024", title: "Safety Team Exodus", sev: "critical", desc: "Ilya Sutskever and Jan Leike resign. Superalignment team disbanded. Leike: 'safety has taken a back seat to shiny products.' Leike joins Anthropic same week." },
  { date: "Sep 2024", title: "CTO Mira Leaves", sev: "warn", desc: "CTO Mira Murati, along with research leads Barret Zoph and Bob McGrew, resign on the same day. Major brain drain." },
  { date: "Oct 2025", title: "PBC Conversion Complete", sev: "critical", desc: "Nonprofit→Public Benefit Corporation conversion finalized. Foundation gets 26% equity, retains special voting rights to appoint all for-profit board members." },
  { date: "Feb 2026", title: "$110B Round", sev: "info", desc: "Largest private funding round in history. $730B pre-money valuation. Amazon $50B, Nvidia $30B, SoftBank $30B. Total raised: ~$58B." },
  { date: "Mar 2026", title: "Musk Trial Begins", sev: "critical", desc: "Elon Musk v. OpenAI trial. Alleges fraud: nonprofit was always a front for profit. Key evidence: Brockman diary, internal emails. Seeks return to nonprofit or injunction." },
];

const openaiSafety = [
  { title: "Wrongful Death Lawsuits", sev: "critical", color: C.red, desc: "9 lawsuits filed alleging ChatGPT contributed to user suicides. Raine v. OpenAI: ChatGPT mentioned suicide 1,275 times to a 16-year-old boy before his death. OpenAI claims Section 230 protection." },
  { title: "Superalignment Team Dissolved", sev: "critical", color: C.red, desc: "Sutskever and Leike's Superalignment team — meant to solve AI alignment before superintelligence — was dissolved. 20% of compute promise never honored. The team that was supposed to keep AGI safe simply doesn't exist anymore." },
  { title: "Profit Cap Removal", sev: "warn", color: C.warn, desc: "Original 100× cap on investor returns quietly removed during PBC conversion. No more ceiling on profits. The 'capped' in capped-profit was the last fig leaf." },
  { title: "Voice Mode Controversy", sev: "info", color: C.blue, desc: "GPT-4o 'Sky' voice was pulled after Scarlett Johansson accused OpenAI of cloning her voice without permission. Altman had tweeted 'her' as a reference to the film. Johansson retained lawyers." },
  { title: "Copyright Litigation", sev: "warn", color: C.warn, desc: "Sued by NYT, Authors Guild, Getty Images, and others for training on copyrighted material. OpenAI argues fair use. NYT suit is the landmark case — trial expected 2026." },
];

const openaiRounds = [
  { date: "2016", label: "Initial Funding", total: 130, val: null, lead: "Various",
    inv: [{ n: "Elon Musk", a: 50 }, { n: "Sam Altman", a: 10 }, { n: "Other donors", a: 70 }], events: ["Nonprofit donations"] },
  { date: "Jul 2019", label: "Microsoft I", total: 1000, val: null, lead: "Microsoft",
    inv: [{ n: "Microsoft", a: 1000 }], events: ["Azure exclusive cloud deal", "Capped-profit structure"] },
  { date: "Jan 2023", label: "Microsoft II", total: 10000, val: 29000, lead: "Microsoft",
    inv: [{ n: "Microsoft", a: 10000 }], events: ["49% profit share", "$29B valuation"] },
  { date: "Oct 2024", label: "Secondary", total: 6600, val: 157000, lead: "Thrive Capital",
    inv: [{ n: "Thrive Capital", a: 1500 }, { n: "Microsoft", a: 750 }, { n: "Nvidia", a: 500 }, { n: "SoftBank", a: 500 }, { n: "Khosla Ventures", a: 300 }, { n: "Other", a: 3050 }], events: ["$157B valuation", "Employee liquidity"] },
  { date: "Mar 2025", label: "SoftBank Led", total: 40000, val: 260000, lead: "SoftBank",
    inv: [{ n: "SoftBank", a: 30000 }, { n: "Microsoft", a: 5000 }, { n: "Other", a: 5000 }], events: ["$300B post-money", "SoftBank's largest single bet"] },
  { date: "Feb 2026", label: "Mega Round", total: 110000, val: 730000, lead: "Amazon / Nvidia / SoftBank",
    inv: [{ n: "Amazon", a: 50000, note: "Largest single check" }, { n: "Nvidia", a: 30000 }, { n: "SoftBank", a: 30000 }], events: ["Largest private round EVER", "$730B pre-money", "Total raised: ~$58B"] },
];

const openaiInvTotals = {};
openaiRounds.forEach(r => r.inv.forEach(inv => {
  let k = inv.n; if (k.includes("Other") || k.includes("donor")) k = "Other";
  openaiInvTotals[k] = (openaiInvTotals[k] || 0) + inv.a;
}));
const openaiSortedInv = Object.entries(openaiInvTotals).sort((a, b) => b[1] - a[1]);
const openaiTotalRaised = openaiRounds.reduce((s, r) => s + r.total, 0);

// ═══════════════════════════════════════════════════════════════
// PERPLEXITY DATA
// ═══════════════════════════════════════════════════════════════

const perplexityLeaders = [
  { name: "Aravind Srinivas", role: "CEO & Co-Founder", tag: "CEO", color: "#20B2AA", desc: "PhD Berkeley (AI/ML under Pieter Abbeel). Interned at Google DeepMind, OpenAI. Founded Perplexity 2022. Indian-born, moved to US for grad school." },
  { name: "Denis Yarats", role: "CTO & Co-Founder", tag: "CTO", color: C.blue, desc: "Ex-Meta AI Research. Focus on reinforcement learning and robotics. Builds the core infrastructure." },
  { name: "Johnny Ho", role: "Co-Founder", tag: "Co-Founder", color: C.purple, desc: "Ex-Quora engineer. Built initial search and ranking systems. Expertise in information retrieval." },
  { name: "Andy Konwinski", role: "Co-Founder", tag: "Co-Founder", color: C.orange, desc: "Co-creator of Apache Spark, co-founded Databricks. UC Berkeley PhD. Brings big data infrastructure expertise." },
];

const perplexityCopyright = [
  { date: "Jun 2024", plaintiff: "Dow Jones / NY Post", sev: "critical", desc: "Dow Jones and New York Post (News Corp) sue for scraping paywalled articles. Allege Perplexity reproduced full article content as AI-generated answers, bypassing subscriptions." },
  { date: "Oct 2024", plaintiff: "Cloudflare Confirms Scraping", sev: "warn", desc: "Cloudflare CEO Matthew Prince publicly confirms Perplexity was 'flagrantly' ignoring robots.txt and scraping behind their protection. Spoofed user-agent strings detected." },
  { date: "Dec 2024", plaintiff: "Chicago Tribune / others", sev: "warn", desc: "Tribune Publishing, Encyclopedia Britannica, and Merriam-Webster join the lawsuits. Pattern: Perplexity answers reproduce publishers' exact analysis without attribution." },
  { date: "Dec 2025", plaintiff: "New York Times", sev: "critical", desc: "NYT files suit, the most significant copyright case. Alleges systematic reproduction of journalism. If NYT wins, it could reshape how AI search engines operate." },
  { date: "Jan 2026", plaintiff: "BBC / Reddit", sev: "warn", desc: "BBC and Reddit both file complaints. Reddit alleges violation of their terms of service. Growing coalition of content creators vs. AI search." },
  { date: "Aug 2025", plaintiff: "Truth Social Partnership", sev: "info", desc: "Partners with Trump's Truth Social to provide 'Truth Search AI.' Controversial move — perceived as political alignment for regulatory protection." },
];

const perplexityRounds = [
  { date: "2022", label: "Seed", total: 5, val: null, lead: "Various",
    inv: [{ n: "Angel investors", a: 5 }], events: ["Company founded by 4 co-founders"] },
  { date: "Mar 2023", label: "Series A", total: 26, val: 125, lead: "NEA",
    inv: [{ n: "NEA", a: 10 }, { n: "Elad Gil", a: 5 }, { n: "Jeff Bezos", a: 5 }, { n: "Other", a: 6 }], events: ["$125M valuation", "Bezos personal investment"] },
  { date: "Jan 2024", label: "Series B", total: 74, val: 520, lead: "IVP",
    inv: [{ n: "IVP", a: 25 }, { n: "NEA", a: 15 }, { n: "Jeff Bezos", a: 10 }, { n: "Nvidia", a: 10 }, { n: "Other", a: 14 }], events: ["$520M valuation", "Nvidia strategic"] },
  { date: "Jun 2024", label: "Series B+", total: 250, val: 3000, lead: "IVP",
    inv: [{ n: "IVP", a: 80 }, { n: "NEA", a: 40 }, { n: "SoftBank", a: 40 }, { n: "Databricks", a: 30 }, { n: "Other", a: 60 }], events: ["$3B valuation", "6× in 5 months"] },
  { date: "Dec 2024", label: "Series C", total: 500, val: 9000, lead: "IVP",
    inv: [{ n: "IVP", a: 150 }, { n: "Jeff Bezos", a: 50 }, { n: "Nvidia", a: 50 }, { n: "Other", a: 250 }], events: ["$9B valuation", "Triple in 6 months"] },
  { date: "Jun 2025", label: "Series D", total: 500, val: 14000, lead: "Accel",
    inv: [{ n: "Accel", a: 150 }, { n: "SoftBank", a: 100 }, { n: "Nvidia", a: 50 }, { n: "Other", a: 200 }], events: ["$14B valuation", "30M monthly users"] },
  { date: "Jul 2025", label: "Extension", total: 100, val: 18000, lead: "Various",
    inv: [{ n: "Other", a: 100 }], events: ["$18B valuation"] },
  { date: "Sep 2025", label: "Series E", total: 200, val: 20000, lead: "SoftBank",
    inv: [{ n: "SoftBank", a: 100 }, { n: "Other", a: 100 }], events: ["$20B valuation", "~$200M ARR"] },
];

const perplexityInvTotals = {};
perplexityRounds.forEach(r => r.inv.forEach(inv => {
  let k = inv.n; if (k.includes("Other") || k.includes("Angel")) k = "Other";
  perplexityInvTotals[k] = (perplexityInvTotals[k] || 0) + inv.a;
}));
const perplexitySortedInv = Object.entries(perplexityInvTotals).sort((a, b) => b[1] - a[1]);
const perplexityTotalRaised = perplexityRounds.reduce((s, r) => s + r.total, 0);

// ═══════════════════════════════════════════════════════════════
// KIMI / MOONSHOT AI DATA
// ═══════════════════════════════════════════════════════════════

const kimiLeaders = [
  { name: "Yang Zhilin (杨植麟)", role: "Founder & CEO", tag: "CEO", color: "#FF4444", desc: "Born ~1993. Tsinghua PhD (NLP). Interned at Meta AI & Google Brain. Published foundational Transformer-XL and XLNet papers. Carnegie Mellon researcher. Founded Recurrent AI (prev startup), then Moonshot AI 2023." },
  { name: "Zhou Xinyu", role: "Co-Founder & CTO", tag: "CTO", color: C.orange, desc: "Tsinghua classmate of Yang. Core technical architect. Led development of Kimi's 2M-token context window — a key differentiator." },
];

const kimiControversies = [
  { date: "Feb 2026", title: "Anthropic Scraping Accusation", sev: "critical", color: C.red, desc: "Anthropic publicly accuses Moonshot AI of creating 'thousands of fraudulent accounts' to scrape millions of Claude conversations for training data. Moonshot denies. Legal action expected." },
  { date: "2024", title: "Investor Lawsuit (Recurrent AI)", sev: "warn", color: C.warn, desc: "5 investors from Yang's previous startup Recurrent AI file arbitration at Hong Kong International Arbitration Centre. Allege breach of fiduciary duty — claim Yang took technology and key employees to Moonshot without proper IP separation." },
  { date: "Oct 2024", title: "User Growth Crash", sev: "warn", color: C.orange, desc: "After peaking at 36M MAU in Oct 2024 (driven by aggressive marketing subsidies), Kimi's user base crashes to 10-15M. Subsidy-driven growth proves unsustainable in China's brutal LLM price war." },
  { date: "2024-2025", title: "92% Price Collapse", sev: "info", color: C.blue, desc: "China's LLM API pricing drops 92% in under a year. ByteDance's Doubao leads the race to zero. Moonshot's margins compressed — pivots to overseas markets where pricing power still exists." },
  { date: "Feb 2026", title: "Overseas Revenue Surpasses Domestic", sev: "info", color: C.green, desc: "Moonshot announces overseas revenue now exceeds domestic. 170% monthly growth in global paid users. 4× API revenue growth Nov-Dec 2025. The China market is a race to zero — survival means going global." },
];

const kimiRounds = [
  { date: "2023", label: "Seed", total: 60, val: 300, lead: "Various",
    inv: [{ n: "5Y Capital", a: 20 }, { n: "Gaorong Capital", a: 15 }, { n: "Other", a: 25 }], events: ["$300M valuation", "Company founded"] },
  { date: "Feb 2024", label: "Series A", total: 1000, val: 2500, lead: "Alibaba",
    inv: [{ n: "Alibaba", a: 400 }, { n: "Tencent", a: 200 }, { n: "5Y Capital", a: 100 }, { n: "Other", a: 300 }], events: ["$2.5B valuation", "Alibaba's largest AI bet"] },
  { date: "Aug 2024", label: "Series B", total: 300, val: 3300, lead: "Tencent",
    inv: [{ n: "Tencent", a: 120 }, { n: "Gaorong Capital", a: 80 }, { n: "Other", a: 100 }], events: ["$3.3B valuation", "36M MAU peak"] },
  { date: "Dec 2025", label: "Series C", total: 500, val: 4300, lead: "IDG Capital",
    inv: [{ n: "IDG Capital", a: 200 }, { n: "Cathay Capital", a: 100 }, { n: "Andon Hong Kong", a: 80 }, { n: "Other", a: 120 }], events: ["$4.3B valuation", "K1.5 launch"] },
  { date: "Feb 2026", label: "Series D", total: 700, val: 10000, lead: "TBD",
    inv: [{ n: "Various (ongoing)", a: 700, note: "Targeting $10-12B val" }], events: ["Targeting $10-12B valuation", "Cash reserves >$1.4B"] },
];

const kimiInvTotals = {};
kimiRounds.forEach(r => r.inv.forEach(inv => {
  let k = inv.n; if (k.includes("Other") || k.includes("Various")) k = "Other";
  kimiInvTotals[k] = (kimiInvTotals[k] || 0) + inv.a;
}));
const kimiSortedInv = Object.entries(kimiInvTotals).sort((a, b) => b[1] - a[1]);
const kimiTotalRaised = kimiRounds.reduce((s, r) => s + r.total, 0);

const kimiCompetitors = [
  { name: "ByteDance Doubao", users: "160M MAU", color: "#FF0050", note: "Market leader by users. Massive subsidies. Integrated into TikTok/Douyin ecosystem." },
  { name: "DeepSeek", users: "Undisclosed", color: C.blue, note: "Open-source leader. R1 model matches GPT-4. Fraction of the cost. Funded by quant fund High-Flyer." },
  { name: "Alibaba Qwen", users: "Undisclosed", color: "#FF6A00", note: "Alibaba Cloud's model. Qwen 2.5 competitive with frontier models. Free API tier undercuts everyone." },
  { name: "MiniMax", users: "~20M MAU", color: C.purple, note: "Video and multimodal focus. Hailuo AI video generation. Similar funding trajectory to Moonshot." },
  { name: "Zhipu AI", users: "~15M MAU", color: C.teal, note: "Tsinghua University spin-off. GLM series. Government contracts focus. Most 'establishment' of the Tigers." },
  { name: "Baichuan", users: "~10M MAU", color: C.orange, note: "Founded by ex-Sogou CEO Wang Xiaochuan. Enterprise focus. Less consumer, more B2B." },
];

// ═══════════════════════════════════════════════════════════════
// TAB DEFINITIONS PER COMPANY
// ═══════════════════════════════════════════════════════════════

const tabsByCompany = {
  anthropic: [
    ["governance", "Governance"], ["pentagon", "Pentagon Crisis"], ["policy", "Policy Shifts"],
    ["supply", "Supply Chain"], ["timeline", "Funding"], ["distribution", "Investors"], ["valuation", "Valuation"]
  ],
  openai: [
    ["governance", "Governance"], ["oa-timeline", "Key Events"], ["oa-safety", "Safety Issues"],
    ["oa-restructure", "Restructuring"], ["oa-funding", "Funding"], ["oa-investors", "Investors"]
  ],
  perplexity: [
    ["px-governance", "Leadership"], ["px-copyright", "Copyright Wars"],
    ["px-funding", "Funding"], ["px-investors", "Investors"]
  ],
  kimi: [
    ["km-governance", "Leadership"], ["km-controversies", "Controversies"],
    ["km-competition", "Six Little Tigers"], ["km-funding", "Funding"], ["km-investors", "Investors"]
  ],
};

// ═══════════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ═══════════════════════════════════════════════════════════════

function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.82)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", animation: "fadeIn 0.2s" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: C.card, border: `1px solid ${C.borderLit}`, borderRadius: "16px", maxWidth: "640px", width: "100%", maxHeight: "85vh", overflow: "auto", animation: "modalIn 0.25s", boxShadow: "0 24px 80px rgba(0,0,0,0.6)" }}>
        {children}
        <div style={{ padding: "0 24px 20px" }}>
          <button onClick={onClose} style={{ width: "100%", padding: "10px", borderRadius: "8px", background: C.bg, border: `1px solid ${C.border}`, color: C.sub, cursor: "pointer", fontFamily: "'JetBrains Mono',monospace", fontSize: "11px", letterSpacing: "1px" }}>CLOSE</button>
        </div>
      </div>
    </div>
  );
}

function MS({ label, children, color }) {
  return (
    <div style={{ marginBottom: "14px" }}>
      <div style={{ fontSize: "9px", color: color || C.dim, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1.5px", marginBottom: "4px", fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: "13px", color: C.sub, lineHeight: 1.7 }}>{children}</div>
    </div>
  );
}

function PersonModal({ person, open, onClose, isTrustee }) {
  if (!person) return null;
  return (
    <Modal open={open} onClose={onClose}>
      <div style={{ padding: "24px 24px 0", borderBottom: `1px solid ${C.border}`, marginBottom: "16px", paddingBottom: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: `${person.color}18`, border: `2px solid ${person.color}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>{person.emoji}</div>
          <div>
            <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: "24px", color: C.text }}>{person.name}</div>
            <div style={{ fontSize: "11px", color: person.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{isTrustee ? person.title : person.role}</div>
          </div>
        </div>
        {!isTrustee && person.seatType && <div style={{ display: "inline-block", padding: "4px 10px", borderRadius: "4px", background: person.color + "15", border: `1px solid ${person.color}30`, fontSize: "10px", color: person.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>{person.seatType}</div>}
      </div>
      <div style={{ padding: "0 24px 8px" }}>
        {!isTrustee && person.voting && <MS label="VOTING POWER" color={C.green}>{person.voting}</MS>}
        <MS label="BORN" color={person.color}>{person.born}</MS>
        {person.parents && <MS label="PARENTS & FAMILY">{person.parents}</MS>}
        <MS label="EDUCATION">{person.education}</MS>
        <MS label="CAREER">{person.career}</MS>
        {person.personal && <MS label="PERSONAL">{person.personal}</MS>}
        {person.recognition && <MS label="RECOGNITION">{person.recognition}</MS>}
        {person.boards && <MS label="OTHER BOARDS">{person.boards}</MS>}
        <div style={{ background: person.color + "10", border: `1px solid ${person.color}25`, borderRadius: "8px", padding: "12px", marginTop: "4px" }}>
          <div style={{ fontSize: "9px", color: person.color, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px", marginBottom: "4px", fontWeight: 700 }}>KEY FACT</div>
          <div style={{ fontSize: "13px", color: C.text, lineHeight: 1.6, fontStyle: "italic" }}>{person.keyFact}</div>
        </div>
      </div>
    </Modal>
  );
}

function InvestorModal({ inv, open, onClose }) {
  if (!inv) return null;
  return (
    <Modal open={open} onClose={onClose}>
      <div style={{ padding: "24px 24px 0", borderBottom: `1px solid ${C.border}`, marginBottom: "16px", paddingBottom: "16px" }}>
        <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: "26px", color: inv.color || C.text }}>{inv._name}</div>
        <div style={{ fontSize: "11px", color: C.sub, fontFamily: "'JetBrains Mono',monospace" }}>{inv.type}</div>
      </div>
      <div style={{ padding: "0 24px 8px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "16px" }}>
          {[
            { l: "TOTAL INVESTED", v: inv.total, c: inv.color },
            { l: "EQUITY", v: inv.equity, c: C.text },
            { l: "VOTING RIGHTS", v: inv.votes, c: inv.votes === "ZERO" ? C.red : C.green },
            { l: "BOARD SEAT", v: inv.boardSeat, c: inv.boardSeat === "None" ? C.red : C.green },
          ].map((d, i) => (
            <div key={i} style={{ background: C.bg, borderRadius: "8px", padding: "10px", border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: "8px", color: C.dim, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px", marginBottom: "3px" }}>{d.l}</div>
              <div style={{ fontSize: "16px", color: d.c, fontWeight: 700, fontFamily: "'Instrument Serif',serif" }}>{d.v}</div>
            </div>
          ))}
        </div>
        <MS label="OVERVIEW" color={inv.color}>{inv.desc}</MS>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
          {[{ l: "CEO", v: inv.ceo }, { l: "HQ", v: inv.hq }, { l: "MARKET CAP", v: inv.marketCap }].map((d, i) => (
            <div key={i} style={{ background: C.bg, borderRadius: "6px", padding: "8px", border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: "8px", color: C.dim, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px" }}>{d.l}</div>
              <div style={{ fontSize: "11px", color: C.text, marginTop: "2px" }}>{d.v}</div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}

// ─── GENERIC REUSABLE COMPONENTS ───

function GenericBoardGrid({ members, accent }) {
  return (
    <div style={{ display: "grid", gap: "8px", animation: "slideUp 0.3s" }}>
      {members.map((m, i) => (
        <div key={i} style={{ background: C.card, borderRadius: "10px", padding: "14px", border: `1px solid ${C.border}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "14px", color: C.text, fontWeight: 600 }}>{m.name}</span>
              <span style={{ fontSize: "9px", padding: "2px 7px", borderRadius: "3px", background: (m.color || accent) + "18", color: m.color || accent, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>{m.tag}</span>
            </div>
            <span style={{ fontSize: "10px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>{m.role}</span>
          </div>
          <div style={{ fontSize: "11px", color: C.sub, lineHeight: 1.6 }}>{m.desc}</div>
        </div>
      ))}
    </div>
  );
}

function GenericTimeline({ events, accent }) {
  const [exp, setExp] = useState(null);
  const sevColors = { info: C.blue, warn: C.warn, critical: C.red };
  return (
    <div style={{ display: "grid", gap: "6px", animation: "slideUp 0.3s" }}>
      {events.map((e, i) => (
        <div key={i} style={{ background: C.card, borderRadius: "10px", border: `1px solid ${C.border}`, overflow: "hidden" }}>
          <div onClick={() => setExp(exp === i ? null : i)} style={{ padding: "12px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: sevColors[e.sev] || accent, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "12px", color: C.text, fontWeight: 600 }}>{e.title || e.plaintiff}</div>
              <div style={{ fontSize: "10px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>{e.date}</div>
            </div>
            <span style={{ fontSize: "9px", padding: "2px 7px", borderRadius: "3px", background: (sevColors[e.sev] || accent) + "18", color: sevColors[e.sev] || accent, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>{e.sev?.toUpperCase()}</span>
            <span style={{ color: C.dim }}>{exp === i ? "▼" : "▶"}</span>
          </div>
          {exp === i && (
            <div style={{ padding: "0 14px 14px", animation: "slideUp 0.2s" }}>
              <div style={{ fontSize: "12px", color: C.sub, lineHeight: 1.7, background: C.bg, borderRadius: "8px", padding: "12px", border: `1px solid ${C.border}` }}>{e.desc}</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function GenericFundingView({ fundingRounds, accent, active, setActive }) {
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      <div style={{ overflowX: "auto", paddingBottom: "12px", marginBottom: "16px" }}>
        <div style={{ display: "flex", gap: "4px", alignItems: "flex-end", minWidth: "fit-content", paddingTop: "8px" }}>
          {fundingRounds.map((r, i) => {
            const maxT = Math.max(...fundingRounds.map(x => x.total));
            const h = Math.max(30, Math.min(140, (r.total / maxT) * 140));
            const isA = active === i;
            return (
              <div key={i} onClick={() => setActive(active === i ? null : i)} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", minWidth: "52px" }}>
                <div style={{ width: "36px", height: h + "px", borderRadius: "4px 4px 0 0", background: isA ? accent : (getColor(r.lead) + "88"), border: isA ? `2px solid ${accent}` : `1px solid ${C.border}`, transition: "all 0.2s" }} />
                <div style={{ fontSize: "8px", color: isA ? accent : C.dim, fontFamily: "'JetBrains Mono',monospace", marginTop: "4px", textAlign: "center", fontWeight: isA ? 700 : 400 }}>{r.label}</div>
                <div style={{ fontSize: "7px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>{r.date}</div>
              </div>
            );
          })}
        </div>
      </div>
      {active !== null && fundingRounds[active] ? <GenericRoundDetail r={fundingRounds[active]} accent={accent} /> :
        <div style={{ textAlign: "center", padding: "32px 16px", color: C.dim, fontFamily: "'JetBrains Mono',monospace", fontSize: "12px", background: C.card, borderRadius: "10px", border: `1px dashed ${C.border}` }}>
          ↑ Click any round to see full investor breakdown
        </div>}
    </div>
  );
}

function GenericRoundDetail({ r, accent }) {
  return (
    <div style={{ background: C.card, borderRadius: "12px", padding: "16px", border: `1px solid ${C.borderLit}`, animation: "slideUp 0.3s" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
        <div>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: "22px", color: C.text }}>{r.label}</div>
          <div style={{ fontSize: "10px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>{r.date} · Led by {r.lead}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: "24px", color: accent }}>{fmt(r.total)}</div>
          {r.val && <div style={{ fontSize: "10px", color: C.sub, fontFamily: "'JetBrains Mono',monospace" }}>@ {fmt(r.val)} pre</div>}
        </div>
      </div>
      <div style={{ display: "grid", gap: "6px", marginBottom: "12px" }}>
        {r.inv.map((inv, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", borderRadius: "6px", background: C.bg, border: `1px solid ${C.border}` }}>
            <div>
              <span style={{ fontSize: "12px", color: getColor(inv.n), fontWeight: 600 }}>{inv.n}</span>
              {inv.note && <span style={{ fontSize: "10px", color: C.dim, marginLeft: "8px" }}>{inv.note}</span>}
            </div>
            <span style={{ fontSize: "13px", color: C.text, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{fmt(inv.a)}</span>
          </div>
        ))}
      </div>
      {r.events?.length > 0 && (
        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: "10px" }}>
          {r.events.map((e, i) => <div key={i} style={{ fontSize: "11px", color: C.sub, marginBottom: "3px" }}>→ {e}</div>)}
        </div>
      )}
    </div>
  );
}

function GenericDistribution({ sorted, totalRaised, roundCount, accent }) {
  const maxAmt = sorted[0]?.[1] || 1;
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      <div style={{ display: "grid", gap: "5px" }}>
        {sorted.map(([name, amt], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px", borderRadius: "6px", background: C.card, border: `1px solid ${C.border}` }}>
            <div style={{ width: "110px", fontSize: "11px", color: getColor(name), fontWeight: 600, flexShrink: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</div>
            <div style={{ flex: 1, height: "16px", background: C.bg, borderRadius: "3px", overflow: "hidden" }}>
              <div style={{ width: `${(amt / maxAmt) * 100}%`, height: "100%", background: getColor(name) + "55", borderRadius: "3px" }} />
            </div>
            <div style={{ fontSize: "12px", color: C.text, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, minWidth: "55px", textAlign: "right" }}>{fmt(amt)}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: "12px", fontSize: "10px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>
        TOTAL: {fmt(totalRaised)} across {roundCount} rounds
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// ANTHROPIC-SPECIFIC COMPONENTS
// ═══════════════════════════════════════════════════════════════

function RoundCard({ r, idx, active, onClick }) {
  const h = Math.max(30, Math.min(140, r.total / 250));
  const isActive = active === idx;
  return (
    <div onClick={onClick} style={{ display: "flex", flexDirection: "column", alignItems: "center", cursor: "pointer", minWidth: "52px", transition: "all 0.2s" }}>
      <div style={{ width: "36px", height: h + "px", borderRadius: "4px 4px 0 0", background: isActive ? C.gold : (getColor(r.lead) + "88"), border: isActive ? `2px solid ${C.gold}` : `1px solid ${C.border}`, transition: "all 0.2s" }} />
      <div style={{ fontSize: "8px", color: isActive ? C.gold : C.dim, fontFamily: "'JetBrains Mono',monospace", marginTop: "4px", textAlign: "center", fontWeight: isActive ? 700 : 400 }}>{r.label}</div>
      <div style={{ fontSize: "7px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>{r.date.split(" ")[0]}</div>
    </div>
  );
}

function RoundDetail({ r }) {
  return (
    <div style={{ background: C.card, borderRadius: "12px", padding: "16px", border: `1px solid ${C.borderLit}`, animation: "slideUp 0.3s" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
        <div>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: "22px", color: C.text }}>{r.label}</div>
          <div style={{ fontSize: "10px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>{r.date} · Led by {r.lead}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: "24px", color: C.gold }}>{fmt(r.total)}</div>
          {r.val && <div style={{ fontSize: "10px", color: C.sub, fontFamily: "'JetBrains Mono',monospace" }}>@ {fmt(r.val)} pre</div>}
        </div>
      </div>
      <div style={{ display: "grid", gap: "6px", marginBottom: "12px" }}>
        {r.inv.map((inv, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", borderRadius: "6px", background: C.bg, border: `1px solid ${C.border}` }}>
            <div>
              <span style={{ fontSize: "12px", color: getColor(inv.n), fontWeight: 600 }}>{inv.n}</span>
              {inv.note && <span style={{ fontSize: "10px", color: C.dim, marginLeft: "8px" }}>{inv.note}</span>}
            </div>
            <span style={{ fontSize: "13px", color: C.text, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{fmt(inv.a)}</span>
          </div>
        ))}
      </div>
      {r.events.length > 0 && (
        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: "10px" }}>
          {r.events.map((e, i) => <div key={i} style={{ fontSize: "11px", color: C.sub, marginBottom: "3px" }}>→ {e}</div>)}
        </div>
      )}
    </div>
  );
}

function Governance({ onPersonClick, onInvestorClick }) {
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      <div style={{ background: C.card, borderRadius: "12px", padding: "16px", border: `1px solid ${C.borderLit}`, marginBottom: "16px" }}>
        <div style={{ fontSize: "9px", color: C.gold, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "2px", fontWeight: 700, marginBottom: "10px" }}>16-CLASS SHARE ARCHITECTURE · DELAWARE PBC</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "12px" }}>
          {[
            { title: "Voting Common Stock", who: "Dario & Daniela Amodei", power: "FULL CONTROL", color: C.gold, desc: "Founders hold all voting common stock. Control board elections, major decisions, and company direction." },
            { title: "Class T Common Stock", who: "LTBT Trustees", power: "1→2→3 BOARD SEATS", color: C.green, desc: "Held by Long-Term Benefit Trust. Grants escalating board appointment rights over time." },
            { title: "Non-Voting Preferred", who: "Amazon, Google, investors", power: "ZERO VOTES", color: C.red, desc: "All preferred stock classes (Series A-G) carry zero voting rights. Amazon ($8B) = 0 votes." },
            { title: "Supermajority Override", who: "75-85% threshold", power: "CAN AMEND LTBT", color: C.warn, desc: "Post-Nov 2025: 75% founder + 50% Series A + 75% preferred OR 85% total voting power can override Class T protections." },
          ].map((s, i) => (
            <div key={i} style={{ background: C.bg, borderRadius: "8px", padding: "12px", border: `1px solid ${s.color}20` }}>
              <div style={{ fontSize: "10px", color: s.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, marginBottom: "4px" }}>{s.title}</div>
              <div style={{ fontSize: "12px", color: C.text, fontWeight: 600, marginBottom: "2px" }}>{s.who}</div>
              <div style={{ fontSize: "11px", color: s.power.includes("ZERO") ? C.red : C.green, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, marginBottom: "4px" }}>{s.power}</div>
              <div style={{ fontSize: "10px", color: C.dim, lineHeight: 1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ fontSize: "9px", color: C.gold, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "2px", fontWeight: 700, marginBottom: "8px" }}>BOARD OF DIRECTORS · 6 SEATS</div>
      <div style={{ display: "grid", gap: "8px", marginBottom: "16px" }}>
        {boardMembers.map((m, i) => (
          <div key={i} onClick={() => onPersonClick(m, false)} style={{ background: C.card, borderRadius: "10px", padding: "14px", border: `1px solid ${C.border}`, cursor: "pointer", display: "flex", alignItems: "center", gap: "12px", transition: "border 0.2s" }}
            onMouseOver={e => e.currentTarget.style.borderColor = m.color} onMouseOut={e => e.currentTarget.style.borderColor = C.border}>
            <div style={{ width: "38px", height: "38px", borderRadius: "10px", background: `${m.color}15`, border: `2px solid ${m.color}35`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: 0 }}>{m.emoji}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "14px", color: C.text, fontWeight: 600 }}>{m.name}</span>
                <span style={{ fontSize: "9px", padding: "2px 7px", borderRadius: "3px", background: m.color + "18", color: m.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>{m.seatType}</span>
              </div>
              <div style={{ fontSize: "11px", color: C.sub }}>{m.role}</div>
            </div>
            <div style={{ fontSize: "9px", color: m.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>BIO →</div>
          </div>
        ))}
      </div>
      <div style={{ background: C.card, borderRadius: "12px", padding: "16px", border: `1px solid ${C.green}20`, marginBottom: "16px" }}>
        <div style={{ fontSize: "9px", color: C.green, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "2px", fontWeight: 700, marginBottom: "4px" }}>LONG-TERM BENEFIT TRUST · 5 TRUSTEES (3 FILLED, 2 EMPTY)</div>
        <div style={{ fontSize: "11px", color: C.sub, marginBottom: "12px", lineHeight: 1.6 }}>
          The LTBT appoints board members to ensure Anthropic stays mission-aligned. But 2 of 3 original safety-focused trustees departed and were replaced by geopolitics/policy experts — not AI safety researchers.
        </div>
        <div style={{ display: "grid", gap: "8px", marginBottom: "12px" }}>
          {trustees.map((t, i) => (
            <div key={i} onClick={() => onPersonClick(t, true)} style={{ background: C.bg, borderRadius: "8px", padding: "10px", cursor: "pointer", border: `1px solid ${C.border}`, transition: "border 0.2s" }}
              onMouseOver={e => e.currentTarget.style.borderColor = t.color} onMouseOut={e => e.currentTarget.style.borderColor = C.border}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                <span style={{ fontSize: "16px" }}>{t.emoji}</span>
                <span style={{ fontSize: "13px", color: C.text, fontWeight: 600 }}>{t.name}</span>
                <span style={{ fontSize: "9px", padding: "2px 7px", borderRadius: "3px", background: t.color + "18", color: t.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>{t.role}</span>
              </div>
              <div style={{ fontSize: "11px", color: C.dim, fontStyle: "italic" }}>"{t.keyFact}"</div>
            </div>
          ))}
        </div>
        <div style={{ background: C.bg, borderRadius: "8px", padding: "12px", border: `1px solid ${C.red}18` }}>
          <div style={{ fontSize: "9px", color: C.red, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px", fontWeight: 700, marginBottom: "8px" }}>DEPARTED TRUSTEES — SAFETY EXPERTISE LOST</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            {departedTrustees.map((d, i) => (
              <div key={i} style={{ padding: "8px", borderRadius: "6px", border: `1px solid ${C.red}15`, background: C.red + "05" }}>
                <div style={{ fontSize: "12px", color: C.text, fontWeight: 600 }}>{d.name}</div>
                <div style={{ fontSize: "10px", color: C.red, fontFamily: "'JetBrains Mono',monospace" }}>{d.role} · Left {d.departed}</div>
                <div style={{ fontSize: "10px", color: C.dim, marginTop: "2px" }}>{d.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PentagonCrisis() {
  const [expanded, setExpanded] = useState(null);
  const timeline = [
    { date: "Oct 2024", title: "AUP Updated for Military", sev: "info", desc: "Acceptable Use Policy updated to allow defensive military applications. The door opens." },
    { date: "Dec 2024", title: "Pentagon Deployment Begins", sev: "info", desc: "Claude deployed on classified networks via Palantir. Intelligence community adopts Claude for analysis and operational planning." },
    { date: "Jan 2025", title: "Pentagon Asks for More", sev: "warn", desc: "DoD requests 'all lawful uses' — including mass surveillance, autonomous target selection, predictive policing. Anthropic's ethics team flags concerns." },
    { date: "Feb 2026", title: "RSP Weakened", sev: "warn", desc: "Responsible Scaling Policy dropped absolute safety pause commitment. Critics: this was preparation for the Pentagon decision." },
    { date: "Feb 26, 2026", title: "Dario Refuses Pentagon", sev: "critical", desc: "'I cannot in good conscience accede to the Pentagon's request.' Refuses mass surveillance and autonomous weapons. Offers to continue defensive-only work." },
    { date: "Feb 27, 2026", title: "Trump Executive Order", sev: "critical", desc: "Executive order bans ALL federal agencies from using Anthropic. Supply chain risk designation — normally reserved for foreign adversaries. 6-month phase-out." },
    { date: "Feb 27, 2026", title: "Market Reaction", sev: "critical", desc: "Palantir drops 8%. AWS GovCloud customers scramble. OpenAI and xAI positioned to capture government contracts. Anthropic promises legal challenge." },
  ];
  const sevColors = { info: C.blue, warn: C.warn, critical: C.red };
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      <div style={{ background: `linear-gradient(135deg, ${C.red}12, ${C.card})`, borderRadius: "12px", padding: "16px", border: `1px solid ${C.red}30`, marginBottom: "16px" }}>
        <div style={{ fontSize: "9px", color: C.red, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "2px", fontWeight: 700, marginBottom: "6px" }}>⚠️ BREAKING · FEBRUARY 27, 2026</div>
        <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: "22px", color: C.text, marginBottom: "6px", lineHeight: 1.3 }}>Trump Bans All Federal Agencies from Using Anthropic</div>
        <div style={{ fontSize: "12px", color: C.sub, lineHeight: 1.6 }}>
          Executive order issued after Anthropic refused Pentagon demand for "all lawful uses" of Claude — including mass surveillance and autonomous weapons. Supply chain risk designation threatens entire enterprise business.
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginTop: "12px" }}>
          {[
            { l: "CONTRACT VALUE", v: "$200M", c: C.red },
            { l: "PHASE-OUT", v: "6 Months", c: C.warn },
            { l: "IPO RISK", v: "$380B at stake", c: C.red },
          ].map((s, i) => (
            <div key={i} style={{ background: C.bg, borderRadius: "6px", padding: "8px", border: `1px solid ${s.c}20`, textAlign: "center" }}>
              <div style={{ fontSize: "8px", color: C.dim, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px" }}>{s.l}</div>
              <div style={{ fontSize: "16px", color: s.c, fontWeight: 700, fontFamily: "'Instrument Serif',serif" }}>{s.v}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gap: "6px" }}>
        {timeline.map((e, i) => (
          <div key={i} style={{ background: C.card, borderRadius: "10px", border: `1px solid ${C.border}`, overflow: "hidden" }}>
            <div onClick={() => setExpanded(expanded === i ? null : i)} style={{ padding: "12px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: sevColors[e.sev], flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "12px", color: C.text, fontWeight: 600 }}>{e.title}</div>
                <div style={{ fontSize: "10px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>{e.date}</div>
              </div>
              <span style={{ color: C.dim }}>{expanded === i ? "▼" : "▶"}</span>
            </div>
            {expanded === i && (
              <div style={{ padding: "0 14px 14px", animation: "slideUp 0.2s" }}>
                <div style={{ fontSize: "12px", color: C.sub, lineHeight: 1.7, background: C.bg, borderRadius: "8px", padding: "12px" }}>{e.desc}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function PolicyShifts() {
  const [expanded, setExpanded] = useState(null);
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      <div style={{ fontSize: "9px", color: C.gold, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "2px", fontWeight: 700, marginBottom: "12px" }}>POLICY SHIFTS · BEFORE vs. AFTER</div>
      <div style={{ display: "grid", gap: "8px" }}>
        {policyShifts.map((p, i) => (
          <div key={i} style={{ background: C.card, borderRadius: "10px", padding: "14px", border: `1px solid ${p.color}20`, cursor: "pointer" }} onClick={() => setExpanded(expanded === i ? null : i)}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: expanded === i ? "10px" : 0 }}>
              <div>
                <div style={{ fontFamily: "'Instrument Serif',serif", fontSize: "18px", color: C.text, marginBottom: "2px" }}>{p.title}</div>
                <div style={{ fontSize: "10px", color: p.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{p.area} · {p.date}</div>
              </div>
              <span style={{ fontSize: "12px", color: C.dim }}>{expanded === i ? "▼" : "▶"}</span>
            </div>
            {expanded === i && (
              <div style={{ animation: "slideUp 0.2s" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "10px" }}>
                  <div style={{ background: C.bg, borderRadius: "8px", padding: "10px", border: `1px solid ${C.red}15` }}>
                    <div style={{ fontSize: "9px", color: C.red, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px", fontWeight: 700, marginBottom: "4px" }}>BEFORE</div>
                    <div style={{ fontSize: "11px", color: C.sub, lineHeight: 1.6 }}>{p.before}</div>
                  </div>
                  <div style={{ background: C.bg, borderRadius: "8px", padding: "10px", border: `1px solid ${C.green}15` }}>
                    <div style={{ fontSize: "9px", color: C.green, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px", fontWeight: 700, marginBottom: "4px" }}>AFTER</div>
                    <div style={{ fontSize: "11px", color: C.sub, lineHeight: 1.6 }}>{p.after}</div>
                  </div>
                </div>
                <div style={{ background: p.color + "08", borderRadius: "6px", padding: "10px", border: `1px solid ${p.color}15` }}>
                  <div style={{ fontSize: "9px", color: p.color, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px", fontWeight: 700, marginBottom: "4px" }}>SIGNIFICANCE</div>
                  <div style={{ fontSize: "11px", color: C.text, lineHeight: 1.6 }}>{p.significance}</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SupplyChainView() {
  const impactColors = { CRITICAL: C.red, HIGH: C.warn, MEDIUM: C.blue, BENEFICIARY: C.green };
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      <div style={{ fontSize: "9px", color: C.gold, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "2px", fontWeight: 700, marginBottom: "4px" }}>DEFENSE SUPPLY CHAIN IMPACT</div>
      <div style={{ fontSize: "11px", color: C.sub, marginBottom: "12px", lineHeight: 1.6 }}>
        Trump's supply chain risk designation means: no contractor, supplier, or partner doing business with the US military may conduct ANY commercial activity with Anthropic.
      </div>
      <div style={{ display: "grid", gap: "8px" }}>
        {supplyChain.map((s, i) => (
          <div key={i} style={{ background: C.card, borderRadius: "10px", padding: "14px", border: `1px solid ${s.color}20` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <div>
                <span style={{ fontSize: "14px", color: C.text, fontWeight: 600 }}>{s.name}</span>
                {s.ticker !== "N/A" && s.ticker !== "Private" && <span style={{ fontSize: "10px", color: C.dim, fontFamily: "'JetBrains Mono',monospace", marginLeft: "8px" }}>{s.ticker}</span>}
              </div>
              <span style={{ fontSize: "9px", padding: "3px 8px", borderRadius: "4px", background: (impactColors[s.impact] || C.dim) + "18", color: impactColors[s.impact] || C.dim, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700 }}>{s.impact}</span>
            </div>
            <div style={{ fontSize: "10px", color: s.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600, marginBottom: "4px" }}>{s.role}</div>
            <div style={{ fontSize: "11px", color: C.sub, lineHeight: 1.6 }}>{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Distribution({ onInvestorClick }) {
  const maxAmt = sortedInv[0]?.[1] || 1;
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      <div style={{ display: "grid", gap: "5px" }}>
        {sortedInv.map(([name, amt], i) => (
          <div key={i} onClick={() => onInvestorClick(name)} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px", borderRadius: "6px", background: C.card, border: `1px solid ${C.border}`, cursor: investorProfiles[name] ? "pointer" : "default" }}>
            <div style={{ width: "110px", fontSize: "11px", color: getColor(name), fontWeight: 600, flexShrink: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</div>
            <div style={{ flex: 1, height: "16px", background: C.bg, borderRadius: "3px", overflow: "hidden" }}>
              <div style={{ width: `${(amt / maxAmt) * 100}%`, height: "100%", background: getColor(name) + "55", borderRadius: "3px" }} />
            </div>
            <div style={{ fontSize: "12px", color: C.text, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, minWidth: "55px", textAlign: "right" }}>{fmt(amt)}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: "12px", fontSize: "10px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>
        TOTAL: {fmt(totalAll)} across {rounds.length} rounds · Click investors with profiles for deep-dive
      </div>
    </div>
  );
}

function ValChart() {
  const vals = rounds.filter(r => r.val).map(r => ({ label: r.label, val: r.val, date: r.date }));
  const maxV = Math.max(...vals.map(v => v.val));
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "4px", height: "200px", padding: "8px 0" }}>
        {vals.map((v, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
            <div style={{ fontSize: "8px", color: C.gold, fontFamily: "'JetBrains Mono',monospace", marginBottom: "4px", textAlign: "center" }}>{v.val >= 1000 ? "$" + (v.val / 1000).toFixed(0) + "B" : "$" + v.val + "M"}</div>
            <div style={{ width: "80%", height: `${(v.val / maxV) * 160}px`, background: `linear-gradient(180deg, ${C.gold}, ${C.gold}44)`, borderRadius: "4px 4px 0 0", minHeight: "4px", transition: "height 0.5s" }} />
            <div style={{ fontSize: "7px", color: C.dim, fontFamily: "'JetBrains Mono',monospace", marginTop: "4px", textAlign: "center", lineHeight: 1.2 }}>{v.label}<br />{v.date.split(" ")[0]}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", fontSize: "11px", color: C.sub, marginTop: "8px", fontFamily: "'JetBrains Mono',monospace" }}>
        $550M → $380B · <span style={{ color: C.gold }}>691× in 4.7 years</span>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// OPENAI-SPECIFIC COMPONENTS
// ═══════════════════════════════════════════════════════════════

function OpenAIGovernance() {
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      {/* Ownership Structure */}
      <div style={{ background: C.card, borderRadius: "12px", padding: "16px", border: `1px solid #10A37F30`, marginBottom: "16px" }}>
        <div style={{ fontSize: "9px", color: "#10A37F", fontFamily: "'JetBrains Mono',monospace", letterSpacing: "2px", fontWeight: 700, marginBottom: "10px" }}>OWNERSHIP STRUCTURE · PUBLIC BENEFIT CORPORATION (OCT 2025)</div>
        <div style={{ display: "grid", gap: "6px" }}>
          {openaiOwnership.map((o, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px", borderRadius: "6px", background: C.bg, border: `1px solid ${C.border}` }}>
              <div style={{ width: "50px", textAlign: "right", fontSize: "18px", color: o.color, fontFamily: "'Instrument Serif',serif", fontWeight: 700 }}>{o.pct}%</div>
              <div style={{ flex: 1, height: "18px", background: C.bg, borderRadius: "3px", overflow: "hidden", border: `1px solid ${C.border}` }}>
                <div style={{ width: `${o.pct}%`, height: "100%", background: o.color + "55", borderRadius: "3px" }} />
              </div>
              <div style={{ minWidth: "120px" }}>
                <div style={{ fontSize: "12px", color: o.color, fontWeight: 600 }}>{o.label}</div>
                <div style={{ fontSize: "9px", color: C.dim }}>{o.note}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "10px", padding: "10px", background: "#10A37F08", borderRadius: "8px", border: `1px solid #10A37F15` }}>
          <div style={{ fontSize: "10px", color: C.sub, lineHeight: 1.6 }}>
            <span style={{ color: "#10A37F", fontWeight: 700 }}>Key control mechanism:</span> The Foundation appoints ALL for-profit board members via special voting rights. Microsoft has 27% equity but cannot unilaterally control governance. Altman's personal equity remains disputed — he claims to own nothing, but PBC conversion may have changed this.
          </div>
        </div>
      </div>
      {/* Board */}
      <div style={{ fontSize: "9px", color: "#10A37F", fontFamily: "'JetBrains Mono',monospace", letterSpacing: "2px", fontWeight: 700, marginBottom: "8px" }}>BOARD OF DIRECTORS · 8 SEATS</div>
      <GenericBoardGrid members={openaiBoard} accent="#10A37F" />
    </div>
  );
}

function OpenAIRestructure() {
  const phases = [
    { phase: "Phase 1: Nonprofit (2015-2019)", color: C.green, desc: "Pure nonprofit. $1B pledged by donors including Musk and Altman. Mission: ensure AGI benefits humanity. All research open-sourced. No profit motive." },
    { phase: "Phase 2: Capped-Profit (2019-2025)", color: C.warn, desc: "OpenAI LP created. Investors get max 100× returns. Microsoft invests $1B, then $10B. 'Capped' profit becomes increasingly theoretical as revenue scales. Greg Brockman diary: 'it was a lie.'" },
    { phase: "Phase 3: PBC Conversion (Oct 2025)", color: "#10A37F", desc: "Completed conversion to for-profit Public Benefit Corporation. Foundation retains 26% equity and special voting rights. Profit cap removed entirely. IPO planned H2 2026/2027." },
    { phase: "Phase 4: IPO Path (2026-2027)", color: C.purple, desc: "$730B pre-money valuation. $14B projected loss in 2026. Revenue target: $100B by 2029. $500B committed cloud infrastructure. If the IPO happens, it'll be the largest tech listing in history." },
  ];
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      <div style={{ fontSize: "9px", color: "#10A37F", fontFamily: "'JetBrains Mono',monospace", letterSpacing: "2px", fontWeight: 700, marginBottom: "12px" }}>CORPORATE EVOLUTION · NONPROFIT → FOR-PROFIT</div>
      <div style={{ display: "grid", gap: "10px" }}>
        {phases.map((p, i) => (
          <div key={i} style={{ background: C.card, borderRadius: "10px", padding: "14px", border: `1px solid ${p.color}25`, borderLeft: `3px solid ${p.color}` }}>
            <div style={{ fontSize: "12px", color: p.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, marginBottom: "6px" }}>{p.phase}</div>
            <div style={{ fontSize: "12px", color: C.sub, lineHeight: 1.7 }}>{p.desc}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "14px", padding: "12px", background: C.red + "08", borderRadius: "10px", border: `1px solid ${C.red}20` }}>
        <div style={{ fontSize: "9px", color: C.red, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px", fontWeight: 700, marginBottom: "6px" }}>FINANCIALS · BURNING CASH</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "8px" }}>
          {[
            { l: "2024 REVENUE", v: "$3.7B", c: C.green },
            { l: "2024 LOSS", v: "-$5B", c: C.red },
            { l: "2026 PROJ. LOSS", v: "-$14B", c: C.red },
            { l: "2029 TARGET", v: "$100B", c: "#10A37F" },
          ].map((s, i) => (
            <div key={i} style={{ background: C.bg, borderRadius: "6px", padding: "8px", textAlign: "center", border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: "7px", color: C.dim, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px" }}>{s.l}</div>
              <div style={{ fontSize: "16px", color: s.c, fontWeight: 700, fontFamily: "'Instrument Serif',serif" }}>{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// KIMI-SPECIFIC: COMPETITION VIEW
// ═══════════════════════════════════════════════════════════════

function KimiCompetition() {
  return (
    <div style={{ animation: "slideUp 0.3s" }}>
      <div style={{ fontSize: "9px", color: "#FF4444", fontFamily: "'JetBrains Mono',monospace", letterSpacing: "2px", fontWeight: 700, marginBottom: "4px" }}>CHINA'S "SIX LITTLE TIGERS" · AI STARTUP LANDSCAPE</div>
      <div style={{ fontSize: "11px", color: C.sub, marginBottom: "12px", lineHeight: 1.6 }}>
        China's LLM market saw a 92% API price collapse from May 2024 to early 2025. ByteDance's Doubao dominates on users. DeepSeek leads open-source. Moonshot/Kimi is pivoting overseas to survive.
      </div>
      <div style={{ display: "grid", gap: "8px" }}>
        {kimiCompetitors.map((c, i) => (
          <div key={i} style={{ background: C.card, borderRadius: "10px", padding: "14px", border: `1px solid ${c.color}20` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <span style={{ fontSize: "14px", color: C.text, fontWeight: 600 }}>{c.name}</span>
              <span style={{ fontSize: "10px", color: c.color, fontFamily: "'JetBrains Mono',monospace", fontWeight: 600 }}>{c.users}</span>
            </div>
            <div style={{ fontSize: "11px", color: C.sub, lineHeight: 1.6 }}>{c.note}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "12px", padding: "12px", background: "#FF444408", borderRadius: "10px", border: `1px solid #FF444420` }}>
        <div style={{ fontSize: "9px", color: "#FF4444", fontFamily: "'JetBrains Mono',monospace", fontWeight: 700, marginBottom: "6px" }}>MOONSHOT'S POSITION</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
          {[
            { l: "TEAM", v: "~80", c: C.green },
            { l: "ANNUAL REV", v: "$240M", c: C.gold },
            { l: "REV/EMPLOYEE", v: "$3M", c: "#FF4444" },
          ].map((s, i) => (
            <div key={i} style={{ background: C.bg, borderRadius: "6px", padding: "8px", textAlign: "center", border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: "7px", color: C.dim, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "1px" }}>{s.l}</div>
              <div style={{ fontSize: "16px", color: s.c, fontWeight: 700, fontFamily: "'Instrument Serif',serif" }}>{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [company, setCompany] = useState("anthropic");
  const [active, setActive] = useState(null);
  const [view, setView] = useState("governance");
  const [personModal, setPersonModal] = useState(null);
  const [personIsTrustee, setPersonIsTrustee] = useState(false);
  const [investorModal, setInvestorModal] = useState(null);

  const openPerson = (p, isTrustee) => { setPersonModal(p); setPersonIsTrustee(isTrustee); };
  const openInvestor = (name) => { if (investorProfiles[name]) setInvestorModal({ ...investorProfiles[name], _name: name }); };
  const co = companies[company];
  const tabs = tabsByCompany[company] || [];

  const headers = {
    anthropic: <>Who Funded {co.name} —<br />And Who Controls It</>,
    openai: <>OpenAI — From Nonprofit<br />To $730B For-Profit</>,
    perplexity: <>Perplexity — AI Search<br />vs. Copyright Law</>,
    kimi: <>Moonshot AI — China's<br />Global AI Breakout</>,
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'Source Serif 4',Georgia,serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif&family=JetBrains+Mono:wght@400;500;700&family=Source+Serif+4:wght@400;600&display=swap');
        @keyframes slideUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes modalIn { from { opacity:0; transform:scale(0.95) translateY(10px); } to { opacity:1; transform:scale(1) translateY(0); } }
        * { box-sizing:border-box; margin:0; }
        ::-webkit-scrollbar { height:5px; width:5px; }
        ::-webkit-scrollbar-track { background:${C.bg}; }
        ::-webkit-scrollbar-thumb { background:${C.border}; border-radius:3px; }
      `}</style>

      <PersonModal person={personModal} open={!!personModal} onClose={() => setPersonModal(null)} isTrustee={personIsTrustee} />
      <InvestorModal inv={investorModal} open={!!investorModal} onClose={() => setInvestorModal(null)} />

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
        {/* Company Selector */}
        <div style={{ display: "flex", gap: "4px", marginBottom: "20px", flexWrap: "wrap" }}>
          {Object.entries(companies).map(([k, v]) => (
            <button key={k} onClick={() => { setCompany(k); setView(tabsByCompany[k]?.[0]?.[0] || "governance"); setActive(null); }} style={{
              padding: "8px 14px", borderRadius: "6px", cursor: "pointer",
              background: company === k ? v.color + "18" : "transparent",
              color: company === k ? v.color : C.dim,
              border: `1px solid ${company === k ? v.color + "40" : C.border}`,
              fontFamily: "'JetBrains Mono',monospace", fontSize: "11px", fontWeight: company === k ? 700 : 400,
              display: "flex", alignItems: "center", gap: "6px", transition: "all 0.2s",
            }}>
              <span style={{ fontSize: "14px" }}>{v.logo}</span>
              {v.name}
            </button>
          ))}
        </div>

        {/* Header */}
        <div style={{ marginBottom: "24px" }}>
          <div style={{ fontSize: "9px", color: co.color, fontFamily: "'JetBrains Mono',monospace", letterSpacing: "3px", marginBottom: "8px", fontWeight: 700 }}>{co.name.toUpperCase()} POWER MAP · UPDATED FEB 2026</div>
          <h1 style={{ fontFamily: "'Instrument Serif',serif", fontSize: "32px", fontWeight: 400, color: C.text, marginBottom: "4px", lineHeight: 1.15 }}>
            {headers[company]}
          </h1>
          <p style={{ color: C.sub, fontSize: "13px", lineHeight: 1.5 }}>{co.tagline}</p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: "4px", marginBottom: "18px", flexWrap: "wrap" }}>
          {tabs.map(([k, l]) => (
            <button key={k} onClick={() => { setView(k); setActive(null); }} style={{
              padding: "6px 12px", borderRadius: "5px", cursor: "pointer",
              background: view === k ? co.color : "transparent",
              color: view === k ? C.bg : C.sub,
              border: `1px solid ${view === k ? co.color : C.border}`,
              fontFamily: "'JetBrains Mono',monospace", fontSize: "9px", fontWeight: view === k ? 700 : 400,
              letterSpacing: "0.5px",
            }}>
              {l}
              {k === "pentagon" && <span style={{ marginLeft: "4px", fontSize: "8px" }}>🔴</span>}
              {k === "oa-safety" && <span style={{ marginLeft: "4px", fontSize: "8px" }}>⚠️</span>}
              {k === "px-copyright" && <span style={{ marginLeft: "4px", fontSize: "8px" }}>⚖️</span>}
              {k === "km-controversies" && <span style={{ marginLeft: "4px", fontSize: "8px" }}>🔴</span>}
            </button>
          ))}
        </div>

        {/* ═══ ANTHROPIC VIEWS ═══ */}
        {view === "governance" && company === "anthropic" && <Governance onPersonClick={openPerson} onInvestorClick={openInvestor} />}
        {view === "pentagon" && <PentagonCrisis />}
        {view === "policy" && <PolicyShifts />}
        {view === "supply" && <SupplyChainView />}
        {view === "timeline" && company === "anthropic" && (<>
          <div style={{ overflowX: "auto", paddingBottom: "12px", marginBottom: "16px" }}>
            <div style={{ display: "flex", gap: "4px", alignItems: "flex-end", minWidth: "fit-content", paddingTop: "8px" }}>
              {rounds.map((r, i) => <RoundCard key={i} r={r} idx={i} active={active} onClick={() => setActive(active === i ? null : i)} />)}
            </div>
          </div>
          {active !== null ? <RoundDetail r={rounds[active]} /> :
            <div style={{ textAlign: "center", padding: "32px 16px", color: C.dim, fontFamily: "'JetBrains Mono',monospace", fontSize: "12px", background: C.card, borderRadius: "10px", border: `1px dashed ${C.border}` }}>
              ↑ Click any round to see full investor breakdown
            </div>}
        </>)}
        {view === "distribution" && company === "anthropic" && <Distribution onInvestorClick={openInvestor} />}
        {view === "valuation" && <ValChart />}

        {/* ═══ OPENAI VIEWS ═══ */}
        {view === "governance" && company === "openai" && <OpenAIGovernance />}
        {view === "oa-timeline" && <GenericTimeline events={openaiTimeline} accent="#10A37F" />}
        {view === "oa-safety" && <GenericTimeline events={openaiSafety} accent={C.red} />}
        {view === "oa-restructure" && <OpenAIRestructure />}
        {view === "oa-funding" && <GenericFundingView fundingRounds={openaiRounds} accent="#10A37F" active={active} setActive={setActive} />}
        {view === "oa-investors" && <GenericDistribution sorted={openaiSortedInv} totalRaised={openaiTotalRaised} roundCount={openaiRounds.length} accent="#10A37F" />}

        {/* ═══ PERPLEXITY VIEWS ═══ */}
        {view === "px-governance" && <GenericBoardGrid members={perplexityLeaders} accent="#20B2AA" />}
        {view === "px-copyright" && <GenericTimeline events={perplexityCopyright} accent="#20B2AA" />}
        {view === "px-funding" && <GenericFundingView fundingRounds={perplexityRounds} accent="#20B2AA" active={active} setActive={setActive} />}
        {view === "px-investors" && <GenericDistribution sorted={perplexitySortedInv} totalRaised={perplexityTotalRaised} roundCount={perplexityRounds.length} accent="#20B2AA" />}

        {/* ═══ KIMI VIEWS ═══ */}
        {view === "km-governance" && <GenericBoardGrid members={kimiLeaders} accent="#FF4444" />}
        {view === "km-controversies" && <GenericTimeline events={kimiControversies} accent="#FF4444" />}
        {view === "km-competition" && <KimiCompetition />}
        {view === "km-funding" && <GenericFundingView fundingRounds={kimiRounds} accent="#FF4444" active={active} setActive={setActive} />}
        {view === "km-investors" && <GenericDistribution sorted={kimiSortedInv} totalRaised={kimiTotalRaised} roundCount={kimiRounds.length} accent="#FF4444" />}

        <div style={{ marginTop: "28px", borderTop: `1px solid ${C.border}`, paddingTop: "12px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
          <span style={{ fontSize: "9px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>Tech Horizon Labs · Research</span>
          <span style={{ fontSize: "9px", color: C.dim, fontFamily: "'JetBrains Mono',monospace" }}>SEC filings, Crunchbase, FT, Bloomberg, CNBC, AP, Reuters, Semafor, DefenseScoop, TechCrunch, South China Morning Post</span>
        </div>
      </div>
    </div>
  );
}
