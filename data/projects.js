/* The projects, in the order they show. Case competitions are at the end of
   this file, and StoreDesk has its own. To add a project, copy a whole { ... } block, change the words and
   save. Its card and its page follow.

   id       short name for the link, letters and dashes only
   card     a shorter title for its card, when "title" is long
   short    one line for the card
   type     the small label on the card, one or two words
   problem, did, result, shows   one short line each. "did" is headed
            "My decision" unless you add a "label".
   blocks   a picture or chart, and folds for anything longer. Kinds you can
            use: pictures, slides, bars, links, columns, list, text, and
            fold (a closed heading with its own blocks)
   photo    a picture beside the four lines, for a project that has one
   slides   true adds "See the slides" to its card
   Keep each page to about 80 words showing. **Two stars** make words bold. */
window.PROJECTS = [
  {
    id: "faster-approvals",
    title: "Faster purchase approvals",
    type: "Operations",
    short: "24 hours down to 8.",
    kind: "Supply chain analyst, Clean Harbors, 2020-21",
    problem: "Purchase requests sat in an inbox, so approvals took 24 hours.",
    did: "Move approvals into Oracle's supply chain system, and train 400 branch managers.",
    result: "Approvals cut from 24 hours to 8.",
    shows: "Root cause analysis, process improvement, change management",
    blocks: [
      { kind: "bars", items: [
        { label: "Hours to approve, before", value: 24, show: "24" },
        { label: "After", value: 8, show: "8", on: true }
      ], max: 24 }
    ]
  },
  {
    id: "growth-plan",
    title: "Nonprofit growth roadmap",
    type: "Strategy",
    short: "Three years, board approved.",
    kind: "MBA consultant, team of four, with the University of Denver, 2026",
    problem: "An emergency-preparedness nonprofit needed a plan to grow, and partners to grow with.",
    did: "Map how volunteers join, then score industries to find corporate partners.",
    result: "A three-year roadmap, approved by the founder and full board, with my recommendations in it.",
    shows: "Process analysis, partner research, roadmaps",
    slides: true,
    blocks: [
      { kind: "slides", deck: "nonprofit-roadmap", small: "Our team's slides, without contact details." }
    ]
  },
  {
    id: "campus-it",
    title: "Four campus IT projects",
    type: "Planning",
    short: "On budget, costs down 12%.",
    kind: "IT project manager intern, University of Denver, 2022-23",
    problem: "Four projects and 25+ sponsors, vendors and staff, who all had to work from the same plans.",
    did: "Flag risks early, keep every step in one shared library, and meet every two weeks.",
    result: "Backup power, signage and wireless rollouts on budget, with costs down 12%.",
    shows: "Project planning, risk tracking, vendor work"
  },
  {
    id: "colorado-ai",
    title: "AI adoption plan for Colorado state staff",
    card: "AI adoption plan for Colorado",
    type: "AI",
    short: "Plan: from 15% to half.",
    kind: "Independent study, with AI's help, 2026",
    problem: "By November 2025, a year after the pilot, only 12 to 15% of state staff used Google's AI.",
    did: "Open low-risk tools to everyone, measure the time saved, and redesign three busy processes.",
    result: "A plan to reach half the staff. At UK rates, that saves 574 to 786 people's time.",
    shows: "Comparing options, roadmaps, responsible AI",
    slides: true,
    blocks: [
      { kind: "slides", deck: "colorado-ai", small: "My own proposal, not work for the state. The companion projects it mentions aren't on this site." },
      { kind: "fold", title: "Sources", blocks: [
        { kind: "links", links: [
          ["The state's award entry", "https://www.nascio.org/wp-content/uploads/2025/09/CO_Artificial-Intelligence.pdf"],
          ["StateTech", "https://statetechmagazine.com/article/2025/10/qa-colorado-cio-david-edinger-strives-right-mix-solutions"],
          ["Axios Denver", "https://www.axios.com/local/denver/2025/11/13/colorado-ai-state-government"]
        ] }
      ] }
    ]
  },
  {
    id: "data-center-power",
    title: "Data center power contracts: who carries the cost",
    card: "Data center power contracts",
    type: "Energy",
    short: "Up to 73% of cost covered.",
    kind: "Independent study, with AI's help, 2026",
    problem: "If a data center leaves early, other customers can end up paying for its power plants.",
    did: "Judge eight utilities' contracts by how much of the plant they pay for.",
    result: "Colorado's proposed 15-year contract covers 73% at most. Covering 90% takes 23 years.",
    shows: "Financial modeling, comparing companies, risk",
    blocks: [
      { kind: "pictures", items: [
        { src: "img/power-cost-left.webp", w: 1470, h: 792, caption: "What each contract length leaves unpaid", alt: "Chart: a 15-year contract leaves about $2.9 billion of a 2 gigawatt build uncovered. 10 years leaves $4.8 billion, 20 years $1.6 billion, 25 years $0.7 billion, 30 years nothing." }
      ] },
      { kind: "fold", title: "Method", blocks: [
        { kind: "text", text: "From public records, with 100,000 simulated cases. Costs are at 7% a year. If the years a data center takes to fill up count against the contract, the 73% falls to 57%." }
      ] }
    ]
  },
  {
    id: "menu-launch",
    title: "National menu launch",
    type: "Planning",
    short: "Under a $50M limit.",
    kind: "Master's team project, fall 2021",
    problem: "A class exercise: put a new item in every restaurant of a chain, for under $50M.",
    label: "My part",
    did: "The cost estimate and the schedule.",
    result: "A $49.95M budget and 10 milestones over eight months.",
    shows: "Budgeting, scheduling",
    blocks: [
      { kind: "bars", items: [
        { label: "The product itself", value: 37, show: "$37M", on: true },
        { label: "Advertising", value: 5, show: "$5M" },
        { label: "Contract labor", value: 3, show: "$3M" },
        { label: "Distribution", value: 2, show: "$2M" },
        { label: "Everything else", value: 2.95, show: "$2.95M" }
      ], max: 37 },
      { kind: "links", links: [["The full cost table and schedule", "https://github.com/SahithYarl/portfolio/blob/main/du-projects/menu-launch-plan-2021/cost-and-schedule.md"]] }
    ]
  },
  {
    id: "stock-tracker",
    title: "Python stock tracker",
    type: "Data",
    short: "Eight stocks, charted.",
    kind: "Master's assignment, June 2022",
    problem: "2,855 daily prices say little until they're sorted and drawn.",
    label: "What I did",
    did: "Wrote a program that saves the prices in a database, works out averages and draws the chart.",
    result: "A working program, with its code on GitHub.",
    shows: "Python, SQL, clear charts",
    blocks: [
      { kind: "pictures", items: [
        { src: "du-projects/stock-tracker-2022/stock-prices.svg", w: 960, h: 360, caption: "Eight stocks to August 2017", alt: "Small charts of the closing price of eight stocks. Each has its own scale." }
      ] },
      { kind: "links", links: [["The code", "https://github.com/SahithYarl/portfolio/tree/main/du-projects/stock-tracker-2022"]] }
    ]
  }
];

/* Case competitions, in a section of their own. One without an id is a card
   with no page behind it. */
window.COMPETITIONS = [
  { type: "Nature Place, 2025", card: "First place", short: "Forest health." },
  {
    id: "case-competition",
    title: "Affordable outdoor access in Colorado",
    card: "Second place, $3,000",
    type: "Inclusive Excellence Case Competition, 2025",
    short: "Affordable outdoor access.",
    kind: "Inclusive Excellence Case Competition, Daniels College of Business, 2025. Team of four.",
    problem: "A weekend ski trip costs more than $1,000, so many people are priced out.",
    label: "My part",
    did: "Organized the team's work, and made the strategy to bring businesses in as partners.",
    result: "Second place, $3,000.",
    shows: "Partnership strategy, organizing a team",
    slides: true,
    photo: { src: "img/second-place.webp", w: 1000, h: 969, caption: "The second place check, May 16, 2025", alt: "A smiling person holds up a large check from the Daniels College of Business, University of Denver: Team B, $3,000, second place, Inclusive Excellence Case Competition." },
    blocks: [
      { kind: "slides", deck: "accesswild", small: "Our team's slides. Photos we can't share are plain color." },
      { kind: "fold", title: "The partnership strategy", blocks: [
        { kind: "columns", items: [
          ["Sponsors", "Pay for stipends, training and gear, and open doors to jobs."],
          ["Local outdoor businesses", "Mentor the fellows, one to one."],
          ["Fellows", "Train for six months and each lead a community project."]
        ] },
        { kind: "list", title: "Why a business would join", items: [
          "It promotes what the brand stands for.",
          "It reaches new people through the fellows.",
          "It can widen the customer base.",
          "It meets future interns and employees.",
          "It builds loyalty."
        ], small: "Our team's proposal, not signed deals." }
      ] }
    ]
  }
];

/* Shorter lists by topic, strongest first. Each has two
   links: #consulting opens the home page with these projects, and
   #projects-consulting opens the list alone. */
window.VIEWS = [
  { id: "consulting", label: "Consulting", projects: ["faster-approvals", "growth-plan", "campus-it", "colorado-ai", "data-center-power", "menu-launch"] },
  { id: "ai-product", label: "AI product", projects: ["colorado-ai", "data-center-power", "faster-approvals", "campus-it", "growth-plan", "stock-tracker"] },
  { id: "data", label: "Data", projects: ["data-center-power", "faster-approvals", "stock-tracker"] }
];
