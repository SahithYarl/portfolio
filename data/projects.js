/* The projects, in the order they show. Case competitions are at the end of
   this file. To add a project, copy a whole { ... } block, change the words and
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
    kind: "Supply Chain Analyst, Clean Harbors, 2020-21",
    problem: "Requisitions sat in an approval inbox, so approvals took 24 hours.",
    did: "Move approvals into Oracle SCM, test it with developers, and train 400 branch managers.",
    result: "Approvals cut from 24 hours to 8.",
    shows: "Root cause analysis, UAT, training",
    blocks: [
      { kind: "bars", items: [
        { label: "Hours to approve, before", value: 24, show: "24" },
        { label: "After", value: 8, show: "8", on: true }
      ], max: 24 }
    ]
  },
  {
    id: "server-access",
    title: "Automatic software access for students",
    type: "Automation",
    short: "8 to 12 hours saved a quarter.",
    kind: "IT Analyst, University of Denver, 2024-26",
    problem: "Students needed server accounts to use their course software. Staff made each one by hand from spreadsheets, so late joiners had to wait.",
    label: "What I did",
    did: "Gathered requirements from faculty, developers and IT, so server access could come from Banner enrollment data.",
    result: "8 to 12 hours of manual work removed every quarter, for 200+ students and researchers.",
    shows: "Requirements, process improvement, automation"
  },
  {
    id: "growth-plan",
    title: "Nonprofit growth roadmap",
    type: "Strategy",
    short: "Three years, board approved.",
    kind: "MBA Consultant (pro bono), team of four, with the University of Denver, Sep – Nov 2026",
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
    id: "hostess",
    title: "What was Hostess worth?",
    type: "Finance",
    short: "Valued at $1.08 billion.",
    kind: "MBA team case, with a week on Wall Street, August 2026",
    problem: "A buyer's model promised a 28.8% yearly return on Hostess. The company went bankrupt again.",
    label: "What we did",
    did: "Found the flaws in that model, valued the business, and chose which of its debt to buy.",
    result: "Worth about $1.08 billion without its union and pension costs. We'd buy the third-lien loan at 8% of face value.",
    shows: "Valuation, comparing companies, risk",
    blocks: [
      { kind: "bars", items: [
        { label: "Hostess, best operating margin (EBITDA) 2006-08", value: 1.3, show: "1.3%", on: true },
        { label: "Flowers Foods", value: 10.6, show: "10.6%" },
        { label: "Grupo Bimbo", value: 12.2, show: "12.2%" },
        { label: "Sara Lee", value: 12.8, show: "12.8%" }
      ], max: 12.8 },
      { kind: "fold", title: "What the buyer's model got wrong", blocks: [
        { kind: "list", title: "Six flaws", items: [
          "It left out a $1 billion pension liability.",
          "It turned falling sales into growth, with nothing to support it.",
          "It counted all $110M of union savings as profit.",
          "It raised margins from 0.8% to 6%, with the same work rules.",
          "It assumed a sale at 7 times earnings, when Bimbo traded at 5.9.",
          "It had no downside case."
        ] }
      ] },
      { kind: "fold", title: "How we got to $1.08 billion", blocks: [
        { kind: "text", text: "Sales of $2.76 billion, cut 60% for further decline, leave about $1.66 billion. A 10% margin gives $166 million, and 6.5 times that is $1.08 billion. After $75 million to restructure, about $1 billion is left for lenders and owners." }
      ] },
      { kind: "fold", title: "The week in New York", blocks: [
        { kind: "text", text: "Part of the course An Organized Walk Down Wall Street. The itinerary covered 11 sessions with banks, investors and the New York Stock Exchange, including Bessemer Trust, GLC Advisors, Bank of America, Silver Point Capital and UBS." }
      ] }
    ]
  },
  {
    id: "insights-to-innovation",
    title: "Crave, a meal-replacement bar",
    type: "Product",
    short: "From interviews to prototype.",
    kind: "Insights to Innovation, MBA team project, fall 2026",
    problem: "Busy, health-conscious professionals need a quick meal that's good for them.",
    label: "What we did",
    did: "Interviewed consumers, then built a persona, a journey map, a concept and a prototype.",
    result: "A high-protein meal-replacement bar, with the concept refined from feedback.",
    shows: "Consumer research, journey mapping, prototyping"
  },
  {
    id: "campus-it",
    title: "Four campus IT projects",
    type: "Planning",
    short: "On budget, costs down 12%.",
    kind: "IT Project Manager Intern, University of Denver, 2022-23",
    problem: "Four projects, including new backup power for two data centers, and 25+ sponsors, vendors and staff.",
    did: "Flag risks early. I caught a licensing limit that could have cut off campus safety users in a signage upgrade, and reset the rollout.",
    result: "All four delivered on time and on budget, with costs down 12%.",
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
  { id: "consulting", label: "Consulting", projects: ["faster-approvals", "server-access", "growth-plan", "hostess", "insights-to-innovation", "campus-it", "colorado-ai", "data-center-power", "menu-launch"] },
  { id: "ai-product", label: "AI product", projects: ["colorado-ai", "insights-to-innovation", "data-center-power", "faster-approvals", "server-access", "campus-it", "growth-plan", "stock-tracker"] },
  { id: "data", label: "Data", projects: ["data-center-power", "hostess", "faster-approvals", "server-access", "stock-tracker"] }
];
