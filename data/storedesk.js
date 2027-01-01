/* StoreDesk's page. About 120 words show; the rest sits behind closed headings.
   Shop numbers come from a made-up test shop. */
window.STOREDESK = {
  id: "storedesk",
  type: "AI product",
  card: "App to catch supplier price rises",
  short: "Prototype.",
  title: "StoreDesk",
  kind: "My product, with a partner, 2026 to now",
  problem: "Small shops find out too late when a supplier raises a price.",
  label: "What I did",
  did: "Set the goals, the tests and what a person must check. AI wrote most of the code to my direction.",
  result: "A working prototype, live on the web. No customers yet.",
  test: {
    asks: "Are any of my suppliers charging more than the market?",
    right: "Yes. You pay $5.51 a pound for ground beef, and the market tops out at $4.36.",
    note: "From a made-up shop. Not live yet: AI testing is under way."
  },
  picture: { src: "img/dashboard.webp", w: 1366, h: 628, caption: "The dashboard, with a made-up shop", alt: "StoreDesk's dashboard for a made-up shop: bills due, cash in the drawer, items running low and money this month." },
  links: [["Open StoreDesk's sign-in page", "https://storedesk.criticalcode97.workers.dev"]],

  /* behind closed headings */
  modelsTitle: "AI models compared",
  toolTitle: "Price rise calculator",
  toolLine: "49% of independent grocers say they have no reliable way to catch a supplier's price change. They keep only 1 to 3% of what they sell.",
  toolSource: [["Vori's 2026 grocer study, 53 answers", "https://www.vori.com/blog/the-2026-state-of-independent-grocery"]],
  caseTitle: "Business case",
  facts: [
    ["Who it's for first", "Small grocery shops and restaurants near the University of Denver"],
    ["What it can save", "$2,074 in eight weeks, in the made-up shop, on three items"],
    ["What the AI costs", "Less than $1 for 1,000 questions, whichever model wins"]
  ],
  answersTitle: "Common questions",
  answers: [
    ["Why these models?", "They're open models that run on a free cloud plan, so a small shop's price can stay low."],
    ["What counts as a fail?", "A number that isn't in the shop's records, a guess, or showing staff the shop's money."],
    ["What has the AI got wrong?", "The AI that writes the code broke one release twice. The second time, a cash figure went missing after a stock count. The checks caught it before it went live."],
    ["What does a person still check?", "Any receipt the AI is less than 90% sure of, and every supplier invoice. The assistant can read the books, but it can't change them."],
    ["What did I cut, and why?", "For the smallest shops, most of the features, because they don't need them. I also paused the phone app to get the website right first."]
  ]
};

/* Put in real scores only. When a model has run, fill in "right" (answers it
   got right) and "asked" (questions it was given). "note" is one short line on
   what it got wrong. When one goes live, set its "live" to true. */
window.MODELS = {
  updated: "January 1, 2027",
  questions: 55,
  firstRound: 18,
  sums: { right: 250, of: 250 },
  list: [
    { name: "Gemma 4 26B", maker: "Google", why: "Already reads receipts in the app, at a low cost", cost: 0.21, right: null, asked: null, note: "", live: false },
    { name: "GPT-OSS 120B", maker: "OpenAI", why: "Strong at reasoning", cost: 0.68, right: null, asked: null, note: "", live: false },
    { name: "GPT-OSS 20B", maker: "OpenAI", why: "Its smaller, faster sibling", cost: 0.36, right: null, asked: null, note: "", live: false },
    { name: "GLM 4.7 Flash", maker: "Z.ai", why: "Over 100 languages, for owners who work in Telugu or Hindi", cost: 0.17, right: null, asked: null, note: "", live: false },
    { name: "Llama 4 Scout", maker: "Meta", why: "Widely used, to compare the others against", cost: 0.58, right: null, asked: null, note: "", live: false }
  ]
};

window.TOOLS = [
  ["Cloudflare Workers AI", "runs the open models"],
  ["promptfoo", "is set up to ask the test questions and mark the answers"],
  ["GitHub Actions", "is set up to run the model tests after every change"],
  ["Cloudflare Workers and D1", "host the app and its data"]
];
