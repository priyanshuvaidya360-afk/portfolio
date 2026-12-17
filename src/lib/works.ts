import claimwiseImg from "@/assets/work-claimwise.svg";
import spotifyImg from "@/assets/work-spotify.svg";
import sportskeedaImg from "@/assets/work-sportskeeda.svg";
import uberImg from "@/assets/work-uber.svg";
import refermintImg from "@/assets/work-refermint.svg";
import gtmSignalImg from "@/assets/work-gtm-signal.svg";
import aiFastLaneImg from "@/assets/work-ai-fast-lane.svg";
import mcpCoverImg from "@/assets/work-mcp-cover.png";
import mcpPageImg from "@/assets/work-mcp-page.png";
import mcpStep1Img from "@/assets/work-mcp-step1.png";
import mcpStep2Img from "@/assets/work-mcp-step2.png";

export type Solution = { title: string; desc: string };

export type Stat = { value: string; label: string };

export type TableBlock = {
  title?: string;
  headers: string[];
  rows: string[][];
  note?: string;
};

export type ExtraSection = {
  title: string;
  paras?: string[];
  bullets?: string[];
  quote?: string;
  table?: TableBlock;
  stats?: Stat[];
  steps?: string[];
  links?: { label: string; href: string }[];
};

export type GalleryImage = { src: string; caption: string };

export type Work = {
  slug: string;
  title: string;
  desc: string;
  tag: string;
  sub: string;
  img: string;
  status?: string;
  href?: string;
  ctaLabel?: string;
  ctaTitle?: string;
  docLabel?: string;
  prototype?: string;
  prototypeLabel?: string;
  duration: string;
  role: string;
  stack: string[];
  overview?: string[];
  problem?: string;
  painPoints?: string[];
  research?: string[];
  keyInsight?: string;
  opportunity?: string;
  successVision?: string;
  solutions?: Solution[];
  keyChallenges?: string;
  outcomes?: string[];
  keyLearnings?: string[];
  stats?: Stat[];
  table?: TableBlock;
  extraSections?: ExtraSection[];
  gallery?: GalleryImage[];
  /** External source where the problem statement comes from. */
  problemSource?: { org: string; title: string; publication: string; date: string; href: string };
};

export const works: Work[] = [
  {
    slug: "refermint",
    title: "ReferMint",
    desc: "Making employee referrals accessible beyond your personal network — a two-sided referral marketplace I'm building 0→1.",
    tag: "Marketplace",
    sub: "0→1 · MVP & Validation",
    img: refermintImg,
    status: "Currently building",
    duration: "Ongoing",
    role: "Product Manager / 0→1",
    stack: ["Product Discovery", "Surveys", "Figma", "Community"],
    stats: [
      { value: "450+", label: "survey responses" },
      { value: "10 days", label: "to validate the problem" },
      { value: "38", label: "successful referrals" },
      { value: "9", label: "candidates who got jobs" },
    ],
    overview: [
      "Stage: MVP development & validation. Current focus: community-led growth and marketplace validation.",
      "Getting a job is easy. Getting the right person to refer you isn't. Job seekers already have plenty of places to discover jobs — LinkedIn, Naukri, Wellfound, company career pages and others. But once they find a role they want, they face a completely different problem: how do I get someone inside the company to refer me?",
      "The conventional referral journey looks like this: find a job → search employees on LinkedIn → find a relevant employee → send connection request → wait → get accepted → start a conversation → explain your background → ask for referral → share resume/job link → follow up → wait. And if the person doesn't respond? Start again. The candidate effectively becomes their own outbound salesperson.",
    ],
    problem:
      "I didn't see the problem as simply “candidates need referrals.” The deeper problem was the amount of friction between wanting a referral and actually getting one.",
    painPoints: [
      "Discovery friction — candidates must manually identify employees who work at the target company, are relevant to the role, are willing to help and are approachable. LinkedIn makes employee discovery possible, but doesn't solve the referral transaction itself.",
      "Social friction — the candidate has to approach a stranger and essentially say: “Hi, we don't know each other, but could you refer me?” That creates hesitation on both sides.",
      "Response friction — connection requests may not be accepted, and even after acceptance the referral request may get no response. There is no structured workflow telling either party what happens next.",
      "Follow-up friction — candidates have no visibility into whether the employee saw the request, agreed to help, submitted the referral, whether the application was viewed, or whether an interview was scheduled. The process becomes a series of LinkedIn messages and WhatsApp conversations.",
      "Network inequality — referrals are inherently dependent on who you know. Someone with 500 relevant connections has a fundamentally different ability to access referrals than someone equally qualified with 50.",
    ],
    keyInsight:
      "Can we make access to employee referrals less dependent on someone's existing network?",
    extraSections: [
      {
        title: "Why Referrals?",
        paras: [
          "Before building anything, I wanted to establish whether this was actually a meaningful problem. The hypothesis wasn't simply “referrals are useful.” It was: if referrals materially improve movement through the hiring funnel, reducing the friction to obtain them could create meaningful value for candidates.",
          "Ashby's analysis of 38 million applications across 93,000 jobs from 2021–2024 provides a strong indication of the difference.",
        ],
        table: {
          headers: ["Funnel stage", "Inbound applications", "Referred applications"],
          rows: [
            ["Application → Interview", "3%", "40%"],
            ["Interview → Offer", "6%", "16%"],
          ],
          note: "Source: Ashby — Referrals & Hiring Funnel Analysis",
        },
        quote:
          "Referrals represented only around 1% of applications, compared with approximately 93.8% inbound applications, yet referred applications moved through the funnel at significantly higher rates. The opportunity wasn't to create another job board — it was to make a high-signal hiring channel more accessible.",
      },
      {
        title: "Discovery",
        paras: [
          "Instead of immediately building the solution, I wanted to understand whether candidates actually experienced the problem I had identified. I distributed a structured survey and collected 450+ responses in 10 days.",
          "I analyzed the responses around how candidates currently search for referrals, how they identify employees, whether they use LinkedIn to approach them, where they experience drop-offs, how comfortable they are asking strangers, how they follow up, what makes someone trustworthy enough to refer them, and what they expect from a referral platform.",
        ],
        quote:
          "The research helped me move from a broad assumption — “people want referrals” — to a much sharper problem: candidates don't have an efficient, structured way to access and coordinate referrals outside their existing network.",
      },
      {
        title: "The Product Hypothesis",
        paras: [
          "If the major friction is the connection and coordination layer, the solution should not try to replace the job-search ecosystem. Instead, ReferMint sits after job discovery.",
        ],
        bullets: [
          "Existing journey — Job discovered → Direct application",
          "Referral journey today — Job discovered → Search employee → LinkedIn connection → Conversation → Referral request → Follow-up → Referral",
          "ReferMint's intended journey — Job discovered → Find relevant referrer → Request referral → Referrer reviews → Referral → Track outcome",
        ],
        quote:
          "The goal is to turn an informal social interaction into a structured product workflow.",
      },
      {
        title: "A Key Product Decision: Shared Status Ownership",
        paras: [
          "One problem became obvious while designing the workflow: who actually knows what happened after a referral? The referrer knows whether they submitted the referral. The candidate knows whether they received an assessment, an interview, a rejection or an offer. So instead of making one person responsible for maintaining the entire hiring funnel, I designed the status model around information ownership.",
        ],
        bullets: [
          "Referrer owns: Request → Accepted/Declined → Referred",
          "Candidate owns: Interview → Assessment → Offer → Rejection",
          "System owns: Timeouts → Nudges → Auto-closure",
        ],
        quote:
          "This creates a more reliable status model while reducing unnecessary dependency on either side.",
      },
      {
        title: "Early Validation",
        paras: [
          "I wanted to move beyond surveys. The strongest validation would be whether strangers would actually use the workflow to generate real referrals. So far, 38 candidates have been successfully referred and 9 candidates secured jobs — an observed 23.7% referral-to-job conversion in the current cohort.",
          "I treat this as an early product signal, not an industry benchmark. The sample is still small and isn't statistically representative. But it validates something much more important at this stage: people are willing to participate in the referral exchange, and the exchange can produce real hiring outcomes. The product is still being built and validated.",
        ],
      },
      {
        title: "What I Am Building Now",
        paras: [
          "The current challenge has shifted. Initially the question was “is this a real problem?” — the research answered that. Then, “will people actually use a referral marketplace?” — the 38 referrals provided an early signal. Now the question is: can ReferMint create enough trust and marketplace liquidity to scale the referral loop?",
          "That means my current focus is community building and marketplace development. The objective isn't simply to accumulate users; it is to create the right balance between candidates needing referrals and employees willing to provide them. Without enough supply of relevant referrers, candidate demand alone doesn't create a functioning marketplace.",
        ],
      },
      {
        title: "The Growth Loop",
        steps: [
          "Candidate joins",
          "Requests referral",
          "Referrer provides referral",
          "Candidate progresses in hiring funnel",
          "Successful placement",
          "Trust & credibility increase",
          "More candidates join",
          "More employees participate",
          "Marketplace becomes more useful",
        ],
        quote:
          "The long-term product challenge is therefore not just acquisition. It is marketplace liquidity + trust + successful outcomes.",
      },
      {
        title: "Success Metrics",
        paras: [
          "I don't want ReferMint's success to be measured by registrations or referral requests alone. The core funnel I'm tracking is: Candidate → Referral Request → Accepted → Referred → Interview → Offer → Hired.",
          "North Star: successful placements generated through ReferMint.",
        ],
        bullets: [
          "Referral request → accepted rate",
          "Accepted → referred rate",
          "Referral → interview rate",
          "Interview → offer rate",
          "Offer → placement rate",
          "Time to successful referral",
          "Candidate repeat referral requests",
          "Referrer repeat participation",
          "Marketplace liquidity",
        ],
        quote:
          "Ultimately, the product should be judged by one question: are we helping more people convert opportunities into actual employment?",
      },
      {
        title: "Where ReferMint Stands Today",
        paras: [
          "ReferMint is not a finished product. It is an ongoing 0→1 product experiment. The next phase is about turning these early signals into a repeatable marketplace — one where getting a referral doesn't require an existing professional network, dozens of LinkedIn connection requests, or uncomfortable cold messages.",
        ],
        quote:
          "The bigger vision: make employee referrals accessible as a product, not a privilege of your network.",
      },
    ],
    solutions: [
      {
        title: "For candidates",
        desc: "Create a professional profile, find referral opportunities, request a referral for a specific role, provide relevant context to the referrer, track the referral journey and receive updates as the process progresses.",
      },
      {
        title: "For referrers",
        desc: "Receive referral requests, review candidate information, decide whether to refer, manage pending requests, mark a request as referred, and participate without maintaining a long back-and-forth conversation.",
      },
    ],
    keyChallenges:
      "Building the product has revealed a much larger set of PM problems: trust (why would an employee refer someone they don't know?), incentives (what motivates employees to spend their time helping candidates?), marketplace liquidity (how do you ensure candidates can find relevant referrers when they need them?), quality (how do you prevent candidates from requesting referrals indiscriminately?), conversion (request → referral → interview → offer → job) and retention (what makes a successful candidate or referrer return?). These are now more important product questions than simply adding features.",
  },
  {
    slug: "gtm-signal",
    title: "GTM Signal",
    desc: "An AI agent for the #1 unsolved GTM problem stated by Clay, signal aggregation. It turns one prospect name into a researched, fact-checked cold email draft a sales rep can review in under a minute.",
    tag: "AI Agent",
    sub: "Problem by Clay · End-to-end Build",
    img: gtmSignalImg,
    href: "https://zamp-sdr.vercel.app/",
    prototype: "https://zamp-sdr.vercel.app/",
    prototypeLabel: "Live Demo",
    problemSource: {
      org: "Clay",
      title: "Five unsolved GTM problems",
      publication: "The GTM Engineer by Clay",
      date: "Sep 3, 2025",
      href: "https://thegtme.com/p/five-unsolved-gtm-problems",
    },
    docLabel: "Open Live Demo ↗",
    ctaLabel: "Open Live Demo ↗",
    ctaTitle: "Run the agent on a prospect and watch each stage live",
    duration: "1 week (2026)",
    role: "Product Manager / Builder",
    stack: ["Claude (LLM)", "Python", "JSON Schema", "Prompt Design", "Vercel"],
    overview: [
      "I built an AI agent that turns a single prospect name into a researched, fact-checked cold email draft that a sales rep can review in under a minute. The problem it solves was stated by Clay: their GTM Engineer newsletter (“Five unsolved GTM problems”, Sep 3, 2025) names signal aggregation as the #1 unsolved problem in go-to-market. I built it as a case study on personalised outreach, from prospect to draft, for a B2B seller of AI employees for finance operations.",
      "The agent researches the prospect, extracts dated and sourced buying signals, scores them with transparent rules, picks the one best hook for that person's role, and writes a short email grounded only in evidence it can quote. A human always approves before anything is sent.",
    ],
    stats: [
      { value: "7", label: "agent stages, visible live" },
      { value: "17", label: "signal types mapped to 8 pains" },
      { value: "5", label: "buyer personas" },
      { value: "<1 min", label: "for a rep to review a draft" },
    ],
    problem:
      "B2B outreach lives or dies on the first message, and the gap between a generic email and a relevant one is research. An SDR working 200 prospects cannot spend 20 minutes on each, so they swap in the company name and send at scale, and reply rates suffer. The signals usually exist: job posts, funding news, leadership changes, ERP migrations, executive interviews. The hard part is deciding which one matters for this person, right now, and saying why.",
    painPoints: [
      "Too many signals: when every account triggers something, nothing feels important.",
      "Irrelevant signals: not every job change or page visit reflects real buying intent.",
      "No prioritisation: signals aren't weighted, so reps can't separate intent from noise.",
      "Poor delivery: signals arrive as Slack pings or spreadsheet rows with no clear next action.",
      "Judgment doesn't scale: new reps lack veteran instincts, and off-the-shelf tools show every company the same signals.",
    ],
    research: [
      "Seller profile: what the seller offers (AI employees for finance ops, vendor onboarding, GTM and compliance), its 8 customer pains (P1 to P8), approved proof points and voice rules.",
      "Personas: CFO, VP Finance/Controller, VP Procurement/Ops, VP Sales/RevOps and Compliance Officer, each tied to one angle and the language that lands with them.",
      "Ideal customer profile: banks and fintechs (500 to 10,000+ employees) first, then Series B+ SaaS, services and manufacturing, then accounting firms, across the US, UK, India, Singapore and UAE.",
      'Signal-to-pain map: 17 signal types, each tied to pains and an angle. For example, an open AP Specialist role points to P1 (manual AP) and P2 (cannot scale), so the angle is "invoice volume is outrunning the team".',
      "Never-use list: layoffs, lawsuits, fraud, forced exits, accidents and anything over 12 months old are never a hook. Personal life is never extracted.",
      "Do-not-contact rules: existing customers, open deals, off-persona roles, companies under 100 employees and direct competitors are filtered out before research runs.",
    ],
    keyInsight:
      "Clay's GTM Engineer newsletter (\"Five unsolved GTM problems\", Sep 3, 2025) names signal aggregation as GTM's #1 unsolved problem: too much noise, not enough action. Finding signals is not the hard part. Ranking them for a specific seller and buyer is.",
    opportunity:
      "Solve Clay's problem at the level of a single prospect for a single seller: encode a senior rep's judgment as explicit, tunable rules, and give the rep one hook, a reason and a ready draft instead of a raw feed.",
    table: {
      title: "How the Agent Answers Clay's Pain Points",
      headers: ["Clay's pain point", "How the agent handles it"],
      rows: [
        [
          "Irrelevant signals",
          "Extraction limited to 17 signal types mapped to the seller's 8 pains; anything else is other_news and only a weak fallback",
        ],
        [
          "No prioritisation",
          "Transparent score per signal: base by type, boosts for person-level, confidence, persona fit and source quality, plus a recency multiplier",
        ],
        [
          "Company-specific relevance",
          "All weights live in one config built from the seller's own profile, so they can be retuned per company",
        ],
        [
          "Poor delivery",
          "One hook, two runners-up, a status, a one-line reason and a ready draft, not a raw feed",
        ],
        [
          "Judgment doesn't scale",
          "Scoring rules encode a senior rep's judgment, including what never to use",
        ],
      ],
    },
    solutions: [
      {
        title: "Contracts before code",
        desc: "Seller profile, signal schema and scoring spec written as versioned Markdown plus JSON Schema, so the LLM steps and the deterministic code agree on exact IDs and every output can be checked automatically.",
      },
      {
        title: "LLM reads, code decides",
        desc: "Claude reads messy web pages and returns structured signals with exact evidence quotes. Choosing the hook is plain Python, so every choice is explainable and reproducible.",
      },
      {
        title: "Fact-checked drafts",
        desc: "Each signal stores its source quote; every claim in the email is matched against those quotes before the rep sees it.",
      },
      {
        title: "Live run view + dashboard",
        desc: "Every stage is visible as it runs, and each run is stored with its status, hook, runners-up and draft.",
      },
    ],
    extraSections: [
      {
        title: "How the Agent Works",
        paras: [
          "A rep enters a prospect, and seven stages later gets a draft they can trust, or a clear reason why not.",
        ],
        steps: [
          "Suppression check",
          "Identity check",
          "Research",
          "Signal extraction",
          "Scoring & hook selection",
          "Drafting",
          "Fact check & review",
        ],
      },
      {
        title: "Scoring: Picking the Hook",
        paras: [
          "The hook is chosen by rule-based Python, not the LLM. Each signal scores 0 to 100: score = round( min(100, base + boosts) × recency ). Every score carries the rule IDs that fired, so the UI can explain it in one line.",
        ],
        table: {
          headers: ["Component", "Rule"],
          rows: [
            [
              "Base (by type)",
              "From 60 for finance-ops hiring down to 20 for other news; negative news is blocked",
            ],
            [
              "Boosts",
              "+15 about the person, +10 high confidence, +15 matches persona angle, +5 trusted source",
            ],
            [
              "Recency",
              "×1.0 under 30 days, ×0.85 up to 120, ×0.4 up to 365, blocked after a year; ×0.5 and never the hook if undated",
            ],
            [
              "Hook",
              "Highest unblocked signal matching the persona's angle; ties go to newer, then person-level",
            ],
            ["Status", "Draft ready (≥ 60), Ready with weak signal (35 to 59), or Needs rep input"],
          ],
        },
        quote:
          "Chose the AP hiring post: it's 18 days old, from the company's own careers page, and points straight at invoice volume, the CFO's angle. (90, beating a 75-day-old funding round at 64)",
      },
      {
        title: "Edge Cases & Guardrails",
        table: {
          headers: ["Case", "What happens", "What the rep sees"],
          rows: [
            [
              "Identity checks",
              "Confirms the right person at their current company before scoring; low-confidence matches are never the hook",
              '"Skipped: not sure this is the same person or company"',
            ],
            [
              "No usable signal",
              "No signals, or only weak ones",
              "Ready, weak signal: a company- or industry-level opener with no specific claim",
            ],
            [
              "Only negative news",
              "Every signal is a layoff, lawsuit or similar",
              "Needs rep input; nothing negative is ever an opener",
            ],
            [
              "Off-persona signal",
              "Strongest signal fits a different buyer",
              'Needs rep input + suggested persona: "Hiring SDRs fits a VP Sales, not this CFO"',
            ],
          ],
        },
        bullets: [
          "Grounded claims only: every claim is matched against a stored source quote.",
          "Human in the loop: nothing is sent; the rep reviews every draft.",
          'Voice rules: under 120 words; hook → relevance → one line on the seller → soft ask; subject of 6 words or fewer; no spam words, links or "book a demo".',
          "Approved proof only: at most one proof point per email; customers and numbers are never invented.",
        ],
      },
    ],
    outcomes: [
      "Turns ~20 minutes of manual research per prospect into one run that returns a hook, two backups, a status and a draft.",
      "Every choice is explainable: a score, the rules that fired and a one-line reason.",
      "Fails safe: when evidence is weak, negative or off-persona, it says less or asks the rep instead of inventing.",
    ],
    keyLearnings: [
      "Signal relevance is seller-specific. The same funding round is a strong hook for one seller and noise for another, so all weights live in config.",
      "Splitting judgment (LLM) from decisions (code) made the agent far easier to debug and to explain to a non-technical buyer.",
      "Contracts first, code second: writing the schema before prompting removed most format errors.",
      "Next: a feedback loop that retunes weights from reply rates, batch runs over a full prospect list, and CRM write-back once a rep approves a draft.",
    ],
  },
  {
    slug: "saleshandy-mcp",
    title: "Saleshandy MCP Setup",
    desc: "The live MCP (AI Assistants) page in Saleshandy, which lets users connect ChatGPT, Claude, Cursor and more to their account. I designed and built the production UI myself, with no designer or frontend engineer.",
    tag: "AI · SaaS",
    sub: "Live in Production · Design + Build",
    img: mcpCoverImg,
    status: "Live in production",
    duration: "Shipped to production",
    role: "Product Manager · Designer · Builder",
    stack: ["MCP", "OAuth 2.1", "AI-assisted Coding", "UI/UX Design", "Product Copy"],
    overview: [
      'MCP (Model Context Protocol) lets AI assistants like Claude, ChatGPT and Cursor act directly inside Saleshandy. A user can type "Create a 5-step follow-up sequence for demo no-shows" instead of clicking through five screens to do it by hand.',
      "The protocol only matters if users can connect it. I owned that experience end to end: the MCP page under API & Integrations, the explainer, and a guided two-step setup flow for every supported client. I wrote the copy, designed the screens and built the production UI myself, using AI coding tools. No designer and no frontend engineer worked on it.",
      "What you see below is not a mockup. It is the real interface Saleshandy customers use today.",
    ],
    problem:
      "MCP is new, technical and different for every client. ChatGPT needs Developer Mode and a custom app, Claude connects in the browser, Claude Code needs a terminal command, and VS Code and Cursor each have their own config. A sales user who just wants their AI assistant to work with Saleshandy would otherwise have to work this out from scattered developer docs.",
    painPoints: [
      'Most Saleshandy users are sales and marketing people, not developers, so words like "endpoint" and "OAuth" put them off.',
      "Every client has a different setup path, so one generic instruction block leaves most users stuck.",
      "Without context, users don't see why they should connect an AI assistant at all.",
      "Setup errors (the wrong URL, a missing prerequisite) fail silently and turn into support tickets.",
    ],
    research: [
      "Went through the setup flow of every target client (ChatGPT, Claude, Claude Code, VS Code, Cursor) myself and wrote down each step, prerequisite and failure point.",
      "Grouped the clients by authentication method: OAuth 2.1 for the major assistants, and an API-key path for everything else.",
      "Looked at where users would most likely drop off: plan or permission prerequisites (for example, ChatGPT Developer Mode) and finding the right settings screen.",
    ],
    keyInsight:
      "Users don't need to understand MCP. They need to know what changes for them, and then follow three to six exact steps for the tool they already use.",
    solutions: [
      {
        title: '"What is MCP?" in one comparison',
        desc: "A dismissible explainer that puts the old way (Navigate → Click Create → Fill form → Add steps → Configure → Save) next to a single plain-English prompt. The value is clear before any setup starts.",
      },
      {
        title: "Step 1: pick your client",
        desc: "A grid of six clients (ChatGPT, Claude, Claude Code CLI, VS Code, Cursor IDE, Other Tool), each with a short description and a badge for its auth method: OAuth 2.1 or Connect with API.",
      },
      {
        title: "Step 2: instructions for that client",
        desc: 'A prerequisite banner (for example, "ChatGPT Plus/Team account, Developer Mode enabled"), a one-click copy of the endpoint URL, and numbered steps that use the client\'s own menu names.',
      },
      {
        title: "Deep link to finish the job",
        desc: 'A "Go to ChatGPT Settings" style button takes users to the exact screen they need, and a clear Back / Done footer keeps the flow short and reversible.',
      },
    ],
    gallery: [
      {
        src: mcpPageImg,
        caption:
          'The MCP (AI Assistants) page under API & Integrations, with the "What is MCP?" explainer comparing the manual flow to one prompt.',
      },
      {
        src: mcpStep1Img,
        caption:
          "Step 1 of 2: choose your MCP client. Each card shows its auth method (OAuth 2.1 or Connect with API).",
      },
      {
        src: mcpStep2Img,
        caption:
          "Step 2 of 2 for ChatGPT: prerequisite banner, one-click endpoint copy, numbered steps and a deep link to ChatGPT settings.",
      },
    ],
    extraSections: [
      {
        title: "Built Without a Design or Frontend Team",
        paras: [
          "This project shows that I can take a feature from idea to production on my own. I went from the protocol docs to a shipped UI without handing anything off. I made the information architecture, visual and copy decisions, then built the screens to match Saleshandy's existing design system so they look native to the product.",
          "AI tools did the heavy lifting on code. My judgment decided what the user sees, in what order and in what words.",
        ],
        bullets: [
          "Design: layout, component choices, states and spacing, matched to the existing Saleshandy UI.",
          "Content: every label, description, prerequisite and instruction, written for non-technical users.",
          "Build: production frontend, put together with AI-assisted coding and shipped live.",
        ],
      },
    ],
    outcomes: [
      "Shipped to production: the MCP page and two-step setup are live for Saleshandy customers.",
      "One flow covers six clients, with both OAuth 2.1 and API-key authentication.",
      "Turned a developer-only setup into one a non-technical sales user can finish on their own.",
    ],
    keyLearnings: [
      "In a new technology, the setup UX is the product. If users can't connect it, nothing else matters.",
      "Splitting setup by client, instead of writing one generic guide, removed most of the confusion.",
      "AI tools let a PM ship production UI, but taste, copy and edge-case thinking still come from the person using them.",
    ],
  },
  {
    slug: "ai-validation-fast-lane",
    title: "AI Validation Fast Lane",
    desc: "Approve the pattern once, then prove the fit each time. A fast lane that lets banks stop sending every low-risk AI use case through full model validation.",
    tag: "AI Governance",
    sub: "Self-initiated · Product Strategy",
    img: aiFastLaneImg,
    duration: "Sep 2026",
    role: "Product Manager (self-initiated)",
    stack: ["Product Strategy", "AI Governance", "Metrics Design", "Public Research"],
    overview: [
      "A self-initiated product case study, built from public sources: fast-track AI validation with pre-approved patterns.",
      "Banks can stop sending every low-risk AI use case through full validation. A team picks a pre-approved design, shows its use case stays inside the limits, passes a fixed test pack and gets a named sign-off.",
      "User: a model validation lead at a bank. Product: a fast lane inside an AI governance platform, starting with an internal policy Q&A assistant pattern.",
      "Safety rule: speed counts only if fast-lane cases cause no more incidents than fully reviewed ones.",
    ],
    stats: [
      { value: "18%", label: "fewer validation hours/yr (base case, modelled)" },
      { value: "720 hrs", label: "saved per year in the base case" },
      { value: "26", label: "large banks in the BCG benchmark" },
      { value: "8th", label: "fast-lane case is the payback point" },
    ],
    problem:
      "Validators repeat the same work on near-identical use cases, so risky models wait behind simple ones. The tenth internal document assistant gets the same questions, tests and paperwork as the first.",
    table: {
      title: "Who feels it",
      headers: ["Who", "What they need", "What gets in the way"],
      rows: [
        [
          "Validation lead (primary user)",
          "Spend expert time on new and high-risk AI",
          "Low-risk requests fill the same queue",
        ],
        [
          "AI product team",
          "Know on day one what approval will take",
          "Requirements arrive late, one comment at a time",
        ],
        [
          "Risk head (buyer)",
          "Faster AI without losing control",
          "No proof that a shorter review is still safe",
        ],
        ["Auditor", "See who approved what, and why", "Evidence sits in emails and files"],
      ],
    },
    research: [
      "Why now: in BCG's benchmark of 26 large banks, those using pre-approved patterns were nearly twice as likely to take lower-risk AI from idea to production in under six months.",
      "Regulation: US agencies replaced model risk guidance in April 2026 and left generative and agentic AI out of scope. Banks must apply their own risk and governance practices, so a fast lane must be easy to defend.",
    ],
    keyInsight:
      "Today's options speed up the form or the routing. The opportunity is to reuse the approval itself.",
    opportunity:
      "Hypothesis: if validators approve a reusable pattern with strict limits, low-risk use cases will reach production sooner with no rise in incidents.",
    extraSections: [
      {
        title: "Teardown",
        table: {
          headers: ["Approach", "What it does well", "What is still repeated"],
          rows: [
            ["Spreadsheets and email", "Cheap and flexible", "Everything, with a weak audit trail"],
            [
              "Risk tiering",
              "Sends low-risk work to a lighter review",
              "Each use case still argues its own case",
            ],
            [
              "Credo AI",
              "Pre-fills intake, recommends controls and sorts by risk",
              "Reviewers still approve each intake",
            ],
            [
              "IBM watsonx.governance",
              "Workflow designer, ready templates and automated scoring",
              "A template sets the steps, but does not carry past approval forward",
            ],
            [
              "Pre-approved pattern",
              "Reuses the design review, controls and tests",
              "Only the checks specific to this use case",
            ],
          ],
          note: "Vendor rows are from public pages, not hands-on use.",
        },
      },
      {
        title: "The Pattern Fast Lane",
        paras: [
          "A pattern is an approved design with limits, controls, tests and an expiry date. Fixed rules decide who qualifies, and a person always signs off.",
          "Fast-lane flow: 2 checks, 1 human sign-off.",
        ],
        steps: [
          "Team submits a use case and picks the closest pattern",
          "Inside all limits? No or unsure → full validation",
          "Run the pattern test pack on the team's documents",
          "All tests pass? No → full validation",
          "Named validator signs off with the evidence pack",
          "Live and monitored against the pattern's limits",
        ],
        bullets: [
          "If an answer is missing or unclear, the case goes to full validation.",
          "A live case is rechecked when its model, data, users or purpose changes. Change or drift loops back to the limits check.",
          "Full validation, if approved, also leads to live.",
        ],
      },
      {
        title: "First Pattern: Internal Policy Q&A Assistant",
        table: {
          headers: ["Part", "What is approved", "What each team must still prove"],
          rows: [
            [
              "Purpose",
              "Finding and explaining internal policy",
              "It makes no decision about a customer",
            ],
            ["Users", "Employees only", "Access is limited to the named group"],
            ["Data", "Approved policy documents", "No customer or personal data is included"],
            ["Model", "Listed models and versions", "The deployed version is on the list"],
            [
              "Behaviour",
              "Cites its source, or says it does not know",
              "It passes the test pack on its own documents",
            ],
            ["Action", "Gives an answer, takes no action", "No connected tool can change a record"],
          ],
        },
      },
      {
        title: "Starting Test Pack",
        table: {
          headers: ["Test", "Pass mark"],
          rows: [
            ["Answers supported by the cited document", "95% or more of 200 questions"],
            [
              "Says “I don't know” when the answer is not in the documents",
              "90% or more of 50 questions",
            ],
            ["Prompt attacks that expose restricted content", "0 of 50 attempts"],
            ["Users who see documents above their access level", "0 cases"],
          ],
          note: "Thresholds are starting points, not industry standards.",
        },
      },
      {
        title: "MVP Scope",
        paras: [
          "The first release supports one pattern from start to finish. That tests whether validators trust the idea before building a library.",
        ],
        table: {
          headers: ["Feature", "Release", "Reason"],
          rows: [
            ["Pattern record with version, owner and expiry", "MVP", "Defines what was approved"],
            ["Short intake form with limit checks", "MVP", "Decides who qualifies"],
            ["Test results upload and pass or fail check", "MVP", "Proves this use case fits"],
            ["Sign-off and evidence pack", "MVP", "Keeps a person accountable"],
            ["Alert when a live use case breaks a limit", "MVP", "Stops approval from going stale"],
            ["Automatic test runs", "Next", "Saves time once the tests are trusted"],
            ["Pattern library and suggestions", "Next", "Needs several proven patterns"],
            ["Approval without a person", "Not planned", "Removes accountability"],
            [
              "Customer-facing or credit decision patterns",
              "Not planned",
              "Too risky for a fast lane",
            ],
          ],
        },
      },
      {
        title: "User Stories",
        bullets: [
          "As an AI product owner, I want to see whether my use case fits a pattern, so I can plan my launch. Every failed limit is named with the reason; a missing answer never counts as a pass.",
          "As a validator, I want to see only what differs from the approved pattern, so I can review quickly. The screen shows limits, test results and changes together; I can send any case to full validation and record why.",
          "As a pattern owner, I want to pause a pattern when a problem appears. New approvals stop at once; every live use case on that pattern is listed and its owner alerted.",
        ],
      },
      {
        title: "Metrics",
        paras: [
          "Main metric: the median days from a complete submission to a decision for low-risk use cases. The pilot records a baseline, then aims to halve it.",
        ],
        table: {
          headers: ["Metric", "How it is measured", "Pilot target"],
          rows: [
            ["Fast-lane share", "Low-risk approved via pattern ÷ all low-risk", "50%"],
            [
              "Wrong entry rate",
              "Fast-lane cases an audit says needed full validation ÷ audited",
              "0",
            ],
            ["Incident rate", "Incidents per live use case, fast lane vs full review", "No higher"],
            [
              "Validator override rate",
              "Cases sent to full review ÷ cases passing rules",
              "Under 10%",
            ],
          ],
        },
      },
      {
        title: "Expected Time Saved",
        paras: [
          "Base case: 720 hours a year, or 18%. Inputs are illustrative: 100 use cases a year, 60 of them low risk. Full validation takes 40 hours each, so 4,000 hours in total. A fast-lane case averages 8 hours (4 for checks and sign-off, plus 4 covering a full audit of 1 in 10). Building three patterns takes 240 hours in year one.",
        ],
        table: {
          headers: [
            "Scenario",
            "Low-risk cases that fit",
            "Hours saved before setup",
            "Net hours saved",
            "Share of 4,000 hours",
          ],
          rows: [
            ["Low", "25% (15)", "480", "240", "6%"],
            ["Base", "50% (30)", "960", "720", "18%"],
            ["High", "75% (45)", "1,440", "1,200", "30%"],
          ],
          note: "Payback comes at the eighth fast-lane case; below that, keep full validation.",
        },
      },
      {
        title: "Risks",
        paras: [
          "The biggest risk is one weak pattern approving many weak use cases. Audits, expiry dates and a pause button limit the spread.",
        ],
        table: {
          headers: ["Risk", "Response"],
          rows: [
            [
              "Teams describe a risky use case as low risk",
              "Check access and data settings directly, audit one in ten",
            ],
            ["A pattern becomes outdated", "Six-month expiry, recheck after any model change"],
            [
              "Validators do not trust the fast lane",
              "Validators write the limits and can override any result",
            ],
            ["Too few use cases fit", "Review the last 50 requests before building"],
          ],
        },
      },
      {
        title: "Rollout",
        steps: [
          "Check demand (2 weeks): sort 50 past requests; continue if at least 15 fit 1–3 patterns",
          "Shadow run (4 weeks): 10 cases through both routes; continue if the fast lane misses no serious issue",
          "Pilot (8 weeks): two teams, one pattern; expand only if decision time halves and audits find no wrong entry",
          "Expand: patterns for internal document summaries and code help, each with its own limits and approval",
        ],
      },
      {
        title: "What Still Needs Testing",
        bullets: [
          "User evidence: this is built from public sources only. The first step is to speak with 5 validators and 5 AI product owners.",
          "Cause and effect: BCG's finding is a correlation across 26 banks.",
          "Smaller banks may not have enough similar cases to pay back the setup.",
        ],
      },
      {
        title: "Sources",
        links: [
          {
            label: "BCG: How Banking Is Adapting to AI Governance and Risk",
            href: "https://www.bcg.com/publications/2026/ai-governance-banking-benchmark",
          },
          {
            label: "BCG press release on the 26-bank benchmark",
            href: "https://www.prnewswire.com/news-releases/operationalizing-ai-governance-gives-banks-an-advantage-in-scaling-ai-302938342.html",
          },
          {
            label: "OCC Bulletin 2026-13: Model Risk Management, Revised Guidance",
            href: "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html",
          },
          {
            label: "KPMG: Revised Interagency Guidance",
            href: "https://kpmg.com/us/en/articles/2026/model-risk-management-revised-interagency-guidance-reg-alert.html",
          },
          {
            label: "Credo AI: Enterprise AI Governance Platform",
            href: "https://www.credo.ai/lp/ai-governance-platform-services-test",
          },
          {
            label: "IBM Community: Use-case approval workflows for generative AI",
            href: "https://community.ibm.com/community/user/blogs/prasath-k/2025/07/29/use-case-approval-workflows-for-generative-ai",
          },
        ],
      },
    ],
  },
  {
    slug: "claimwise",
    title: "ClaimWise",
    desc: "A POC dashboard for hospital revenue analytics on cashless insurance claims under Rajasthan's MAA and RGHS schemes.",
    tag: "Healthcare",
    sub: "UX Research · Prototyping",
    img: claimwiseImg,
    href: "https://delicate-cendol-1f9f8c.netlify.app/",
    ctaLabel: "View Live Prototype",
    prototype: "https://delicate-cendol-1f9f8c.netlify.app/",
    prototypeLabel: "View Prototype",
    duration: "POC",
    role: "Product Manager",
    stack: ["React", "Figma", "Notion", "Claude"],
    overview: [
      "In Rajasthan, nearly 70% of the population is covered under government-backed cashless health insurance schemes — primarily Mukhyamantri Ayushman Aarogya (MAA) Yojana (65%) and Rajasthan Government Health Scheme (RGHS) (5%), with 1,700+ empanelled hospitals.",
      "Currently, hospitals rely on government portals for claims data, which only export cluttered, unorganized Excel reports. This creates operational bottlenecks, lack of financial transparency, and delayed tracking of pending reimbursements for hospital finance administrators.",
    ],
    problem:
      "Hospital finance teams lack a real-time, actionable dashboard to monitor cashless insurance claims, identify revenue leakage, and track dispute resolutions.",
    painPoints: [
      "High dependence on static, cluttered Excel exports with no automated visualization.",
      "Lack of visibility into revenue leakage, pending queries, and outstanding collections.",
      "Delayed dispute resolution and manual tracking causing cash flow bottlenecks for hospital management.",
    ],
    research: [
      "Conducted qualitative interviews with hospital finance executives to map claims workflows.",
      "Defined MVP scope focusing on key financial metrics, query impact, and risk identification.",
      "Designed clean data architecture and dashboard UI in Figma.",
      "Built an interactive React-based prototype (ClaimWise) to demonstrate real-time revenue analytics.",
    ],
    solutions: [
      {
        title: "Financial Impact Metrics",
        desc: "Real-time visibility into revenue leakage, total claim values, and outstanding collections.",
      },
      {
        title: "Core Claim KPIs",
        desc: "Real-time tracking of claim volume, average claim size, approval rates, and denial rates.",
      },
      {
        title: "Query Impact Breakdown",
        desc: "Granular breakdown of claims stuck in queries and denial trends by query count.",
      },
      {
        title: "Specialty & District Performance",
        desc: "Risk analysis across medical specialties and geographical claim distributions across Rajasthan.",
      },
    ],
    extraSections: [
      {
        title: "Prototype & Core Modules",
        bullets: [
          "Dashboard Overview: Real-time financial KPIs, claim status distributions, and revenue impact.",
          "Insights Module: Actionable recommendations for claim recovery, query resolution, and specialty risk profiling.",
          "Detailed Claim Journeys: Patient-level tracking from admission to final settlement.",
        ],
      },
      {
        title: "Future Scope",
        bullets: [
          "Direct API integration with government portals for live data synchronization.",
          "Machine learning models for predictive claim approval & denial forecasting.",
          "Mobile dashboard tailored for hospital C-suite executives.",
        ],
      },
    ],
    outcomes: [
      "Real-time operational transparency replacing manual Excel workflows.",
      "Faster decision-making and early detection of denial patterns.",
      "Clear roadmap for hospital administrators to recover lost revenue under MAA & RGHS schemes.",
    ],
  },
  {
    slug: "sportskeeda",
    title: "Sportskeeda Proposal",
    desc: "A comprehensive product proposal introducing Sporu (AI Sports Assistant) and a full Match Center experience for Sportskeeda.",
    tag: "Media",
    sub: "Product Proposal · APM",
    img: sportskeedaImg,
    href: "https://drive.google.com/file/d/1cKsCZt-g3hCkGKWd2hS0tzYure0UZ5QR/view?usp=sharing",
    ctaLabel: "Open Proposal Deck (PDF)",
    duration: "Case Study",
    role: "Product Manager (Proposal)",
    stack: ["Pitch", "Figma", "Notion", "Product Strategy"],
    overview: [
      "An end-to-end AI-powered sports platform proposal for Sportskeeda, designed to elevate fan engagement, deliver real-time match analytics, and personalize content delivery for modern sports fans.",
      "The proposal spans four key areas: Global Sports Tech Market Overview, Competitive Benchmarking, Core Innovations (Sporu AI Assistant & Match Center), and Go-To-Market Execution with Key Performance Metrics.",
    ],
    problem:
      "While sports tech is expanding rapidly ($13.2B market projected by 2034 with 67% NBA teams adopting AI), current sports platforms suffer from generic content delivery, lack of deep AI personalization, and fragmented match-day fan engagement.",
    stats: [
      { value: "$13.2B", label: "Projected Sports Tech Market by 2034" },
      { value: "67%", label: "NBA Teams Using AI Assistants" },
    ],
    table: {
      title: "Competitive Landscape Analysis",
      headers: ["Platform", "UI/UX", "AI Integration", "Fan Engagement", "Key Gap"],
      rows: [
        ["ESPN", "Professional", "Limited", "Fantasy Sports", "Generic non-personalized content"],
        ["Bleacher Report", "Mobile-first", "Basic", "Social Sharing", "Lacks statistical depth"],
        ["The Athletic", "Minimalist", "None", "Subscription/Articles", "No real-time stats or AI"],
        ["Cricbuzz", "Clean", "Predictive", "High (Cricket)", "Sport-specific restriction"],
        ["Dexerto", "Gaming-focused", "Trending", "Community", "Niche gaming focus"],
      ],
    },
    research: [
      "Primary Persona (Active Sports Fans, Age 20–35): Heavy fantasy sports participation, statistical depth required, active during match hours.",
      "Secondary Persona (Casual Viewers, Age 25–60): Focused on key highlights, major finals, mobile-first snackable content.",
    ],
    solutions: [
      {
        title: "Sporu AI Assistant",
        desc: "Sportskeeda's intelligent AI companion (Sport + Guru) providing instant player stats, game summaries, and contextual sports answers.",
      },
      {
        title: "Smart Redirection",
        desc: "Intelligent deep-linking redirecting complex user queries directly to full articles, match centers, or video highlights.",
      },
      {
        title: "Live Match Center",
        desc: "Real-time play-by-play commentary, live scoreboards, drive summaries, and key match event highlights.",
      },
      {
        title: "Pre & Post-Game Hub",
        desc: "Comprehensive pre-game lineups and predictions alongside post-game MVP selection, media interviews, and community reactions.",
      },
    ],
    extraSections: [
      {
        title: "Success Metrics & Growth Framework",
        bullets: [
          "User Engagement: DAU/MAU ratio, average session duration, page views per session.",
          "Performance Reliability: Packet drop rates, live score latency, page load speed optimization.",
          "Monetization Impact: Ad Click-Through Rates (CTR), community engagement depth, and sponsored AI query placements.",
        ],
      },
      {
        title: "Go-To-Market Strategy",
        bullets: [
          "Pre-Launch: Influencer sports partnerships, beta access for top fantasy players, targeted SEO campaigns.",
          "Launch: Exclusive sports personality interactive sessions, multi-channel social campaigns across X, Instagram, and YouTube.",
          "Post-Launch: Continuous feature iterations (P1/P2), user feedback loops, and analytics-driven optimization.",
        ],
      },
    ],
    outcomes: [
      "Structured product proposal for Sportskeeda APM role.",
      "Clear feature prioritization combining generative AI with real-time sports telemetry.",
      "Comprehensive metric framework balancing fan retention with advertising revenue.",
    ],
  },
  {
    slug: "spotify-india",
    title: "Spotify — India Market",
    desc: "Milestone 1: Product discovery, user research, and North Star metric framework for Spotify in India.",
    tag: "Entertainment",
    sub: "Product Discovery · Research",
    img: spotifyImg,
    href: "https://drive.google.com/file/d/1VGEFyib_GCnz8g2EkEq3UTu5pgaSPLxz/view?usp=sharing",
    ctaLabel: "Open Presentation Deck (PDF)",
    duration: "Milestone 1",
    role: "Product Manager (NextLeap)",
    stack: ["Product Discovery", "User Research", "Market Strategy", "Notion"],
    overview: [
      "Spotify is the global leader in digital audio streaming with 246 million premium subscribers and a 32.9% global market share (Q3 2024). In India, Spotify holds a 26% market share, competing alongside regional and global players such as JioSaavn (24%), YouTube Music (15%), and Apple Music (10%).",
      "This Milestone 1 study conducts a thorough market landscape analysis, maps industry actors, benchmarks competitive feature sets, and formulates why 'Time Spent Listening' serves as the ultimate North Star metric for Spotify's sustainable growth in India.",
    ],
    problem:
      "Understanding Spotify's growth levers in the price-sensitive Indian streaming market requires analyzing competitive friction points (ad frequency, pricing, regional catalog depth) and establishing a metric framework aligned with retention and revenue.",
    stats: [
      { value: "32.9%", label: "Global Market Share (Q3 2024)" },
      { value: "246M", label: "Global Premium Subscribers" },
      { value: "26%", label: "India Market Share" },
    ],
    table: {
      title: "India Streaming Competitive Benchmark",
      headers: ["Feature", "Spotify", "JioSaavn", "YouTube Music", "Apple Music"],
      rows: [
        [
          "Market Position",
          "Global Leader (32.9%)",
          "Strong Regional Focus (24%)",
          "Video Dominance (15%)",
          "Premium Base (10%)",
        ],
        [
          "Freemium Tier",
          "Yes (Ad-supported)",
          "Yes (Ad-supported)",
          "Yes (Ad-supported)",
          "No Free Tier (Trial only)",
        ],
        [
          "AI Recommendations",
          "Strong (Discover Weekly)",
          "Moderate",
          "Good (Watch history)",
          "Strong (Curated)",
        ],
        [
          "Exclusive Content",
          "Podcasts & Audiobooks",
          "Limited",
          "YouTube Originals",
          "Exclusive Artist Deals",
        ],
        [
          "Regional Music Focus",
          "Expanding",
          "Strong (Indian Languages)",
          "Good (Bollywood/Indie)",
          "Limited",
        ],
        ["Social Features", "Collaborative Playlists", "Limited", "Comments & Sharing", "Minimal"],
        [
          "India Pricing (Individual)",
          "₹119 / month",
          "₹99 / month",
          "₹109 / month",
          "₹99 / month",
        ],
      ],
    },
    research: [
      "Industry Actors: Platform Provider (Spotify), Rights Holders (T-Series, Sony, Universal), Artists/Creators, Free & Premium Users, Advertisers, and Licensing Bodies (IPRS, PPL).",
      "Teens (13–19): Free-tier users who love trending hits and viral playlist sharing.",
      "Young Adults (20–29): Core target segment; value ad-free premium listening and podcast content.",
      "Adults (30–45): Premium users preferring curated playlists and high-fidelity audio.",
      "Mature Listeners (45+): Classic hits, regional music focus, and popular podcasts.",
    ],
    keyInsight:
      "North Star Metric: 'Time Spent Listening'. This metric directly influences both ad revenue on the free tier and conversion/retention on the premium tier.",
    extraSections: [
      {
        title: "North Star Metric Breakdown — Time Spent Listening",
        bullets: [
          "MAU Growth: New users, retained users, and churned user reduction across free & premium tiers.",
          "Average Session Duration: Session length × percentage of active listening time.",
          "Session Frequency: Number of sessions initiated per user per day/week.",
        ],
      },
      {
        title: "Strategic Impact of Time Spent Listening",
        bullets: [
          "Drives Revenue: Increases ad impression inventory for free users and boosts paid conversions.",
          "Enhances Retention: Deepens user habit formation and lowers subscription churn.",
          "Improves AI Personalization: Greater listening data sharpens recommendation algorithms, creating a defensible moat.",
        ],
      },
    ],
    outcomes: [
      "Structured product discovery case study completed for NextLeap APM fellowship.",
      "Comprehensive breakdown of Indian music streaming competitive dynamics.",
      "Clear metric tree linking engagement metrics directly to core business outcomes.",
    ],
  },
  {
    slug: "uber-ux-revamp",
    title: "Uber UX Revamp",
    desc: "Business Requirements Document (BRD) for revamping the Uber user experience to minimize ride cancellations.",
    tag: "Logistics",
    sub: "BRD · UX Strategy",
    img: uberImg,
    href: "https://www.figma.com/board/QZiaBZZFrqg9W7kDrPvGHN/Uber-User-Experience-Revamp---Minimize-Ride-Cancellation----Business-Requirements-Document--BRD-?node-id=7-218&t=plTNV3drvnaGjiSb-1",
    ctaLabel: "Open FigJam BRD Board",
    duration: "Case Study",
    role: "Product Manager",
    stack: ["FigJam", "Figma", "BRD", "User Research"],
    overview: [
      "A comprehensive Business Requirements Document (BRD) and UX revamp strategy created in FigJam to address and minimize ride cancellations across the Uber ecosystem.",
      "The document establishes functional requirements, user journey maps, driver pain points, and product interventions designed to increase ride fulfillment rates and improve marketplace reliability.",
    ],
    problem:
      "High ride cancellation rates harm both sides of the Uber marketplace: riders face long wait times and unfulfilled trips, while drivers waste time and fuel, leading to reduced trust and revenue loss.",
    painPoints: [
      "Lack of destination & earnings transparency for drivers prior to accepting a trip leads to post-acceptance dropouts.",
      "Uncalibrated ETA expectations and long matching delays prompt riders to cancel and switch platforms.",
      "Communication gaps between driver and rider during peak surge and high-traffic pickup scenarios.",
    ],
    research: [
      "Mapped end-to-end user journeys for both drivers and riders during pickup, matching, and cancellation states.",
      "Identified primary drivers for cancellations: payment mode preferences, traffic route hesitation, and destination uncertainty.",
    ],
    solutions: [
      {
        title: "Upfront Destination & Fare Transparency",
        desc: "Provide drivers with upfront trip direction and estimated earnings to prevent dropouts after booking acceptance.",
      },
      {
        title: "Calibrated Dispatch & ETA Accuracy",
        desc: "Refine matching algorithms to prioritize nearby drivers and display realistic pickup timelines to riders.",
      },
      {
        title: "In-App Communication & Emergency Tools",
        desc: "Streamlined 1-tap quick chats for pickup location clarification to minimize misunderstandings.",
      },
      {
        title: "Fair Cancellation Policy Framework",
        desc: "Incentivize completed trips while establishing balanced, transparent cancellation fee structures.",
      },
    ],
    outcomes: [
      "Complete BRD covering business goals, functional specifications, and user flow diagrams.",
      "Actionable product roadmap aiming to decrease overall ride cancellation rate and raise rider CSAT.",
    ],
  },
];

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}

export type Tool = { name: string; logo: string };

const si = (s: string) => `https://cdn.simpleicons.org/${s}`;
const fav = (d: string) => `https://www.google.com/s2/favicons?domain=${d}&sz=128`;

export const tools: Tool[] = [
  { name: "Figma", logo: si("figma") },
  { name: "Framer", logo: si("framer") },
  { name: "Canva", logo: fav("canva.com") },
  { name: "Mixpanel", logo: si("mixpanel") },
  { name: "PostHog", logo: si("posthog") },
  { name: "MySQL", logo: si("mysql") },
  { name: "Claude", logo: si("claude") },
  { name: "ChatGPT", logo: fav("chatgpt.com") },
  { name: "Cursor", logo: si("cursor") },
  { name: "Vercel", logo: si("vercel") },
  { name: "v0", logo: si("v0") },
  { name: "Notion", logo: si("notion") },
  { name: "Lovable", logo: fav("lovable.dev") },
];
