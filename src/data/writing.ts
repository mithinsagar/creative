/* ==================================================================
   WRITING · spec samples and your own published writing.

   The four EMotorad pieces are SPEC WORK: self-initiated, written for
   this portfolio from EMotorad's public pages. They are not
   commissioned, reviewed or published by EMotorad, and the page says
   so on every sample.

   BEFORE YOU SHARE THIS SITE: rewrite every sample in your own words.
   They are drafts to start from. The written task and the interview
   will test your own writing, and these should sound like you.

   Facts: every product figure below was read from emotorad.com on
   5 December 2026 and is listed in that sample's `factCheck`. Prices
   and warranty terms are deliberately left out (see the notes). If
   you change a figure, re-check it on the live page and update
   `checked`.

   To add your own festival captions, fill `festivalCaptions` at the
   bottom. Each one shows on the writing desk as real, published work.
   ================================================================== */

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "spec"; label: string; text: string }
  | { t: "list"; items: string[] }
  | { t: "note"; text: string }
  | { t: "kv"; rows: [string, string][] }
  | { t: "outline"; items: { h: string; points: string[] }[] }
  | {
      t: "script";
      rows: { time: string; shot: string; onScreen: string; vo: string }[];
    }
  | { t: "slides"; slides: { n: string; head: string; body?: string }[] };

export type Check = {
  claim: string;
  source: string;
  href?: string;
  status: "verified" | "calculated" | "query" | "omitted";
  note?: string;
};

export type Sample = {
  slug: string;
  n: string;
  kind: string;
  title: string;
  dek: string;
  format: string;
  forUse: string;
  blocks: Block[];
  factCheck: Check[];
  checked: string;
  /** Optional: how you made it. Shown only when filled in. */
  process?: string;
};

const TREX = "https://emotorad.com/explore/t-rex-air";
const DOODLE = "https://emotorad.com/explore/doodle-pro";
const X1 = "https://emotorad.com/explore/x1";
const CHECKED = "5 December 2026";

export const specDisclaimer =
  "Spec work. Written for this portfolio using EMotorad’s public product pages as source material. Not commissioned, reviewed or published by EMotorad, and I’m not affiliated with the company.";

export const samples: Sample[] = [
  /* ------------------------------------------------------------ */
  {
    slug: "t-rex-air-spec-sheet",
    n: "01",
    kind: "Product explainer",
    title: "What the T-Rex Air spec sheet is actually telling you",
    dek: "A spec sheet is a list of promises written in units. Here is the T-Rex Air’s, translated line by line for someone buying their first electric cycle.",
    format: "Blog post or product-page module",
    forUse: "Product pages · buyer guides",
    checked: CHECKED,
    blocks: [
      {
        t: "p",
        text: "Spec sheets are written for people who already know what a watt-hour is. Most first-time buyers don’t, and they shouldn’t have to. So here is the T-Rex Air’s sheet, one line at a time, with what each number means once you’re actually riding.",
      },
      {
        t: "spec",
        label: "36V 350W rear hub motor.",
        text: "The motor sits inside the hub of the back wheel and pushes the cycle along with you. 350 watts is its power rating. The page lists a 25 km/h top speed, so more watts doesn’t mean a faster cycle. You feel the motor as help: pulling away from a signal, or climbing a flyover with a bag on your back.",
      },
      {
        t: "spec",
        label: "36V 10.2Ah removable Li-ion battery.",
        text: "Two numbers, and the useful one is hiding between them. Multiply volts by amp-hours and you get watt-hours, which is the size of the fuel tank: 36 × 10.2 comes to about 367 Wh. Watt-hours are the number to compare between cycles, because two batteries with the same amp-hours but different voltages don’t hold the same energy. Removable means you can take the battery out and charge it off the cycle.",
      },
      {
        t: "spec",
        label: "Up to 50 km on PAS, up to 40 km on throttle.",
        text: "PAS is pedal assist: you pedal, and the motor adds to your effort. Throttle is the motor doing all of it. Pedal assist goes further on the same charge because your legs are carrying part of the load. Then there’s “up to”. Your weight, the hills on your route, a headwind, your tyre pressure and the assist level you pick all decide where your own number lands.",
      },
      {
        t: "spec",
        label: "5 assist levels.",
        text: "The lower levels add a little help and make the battery last. The higher levels add more and spend it faster. A sensible habit: a low level on the flat, a higher one for climbs.",
      },
      {
        t: "spec",
        label: "4–5 hours to charge.",
        text: "Long enough that charging is an overnight or workday habit, not a coffee-break top-up.",
      },
      {
        t: "spec",
        label: "29″ × 2.4″ nylon tyres with up to 3 mm puncture protection.",
        text: "29 inches is the wheel size and 2.4 inches is the tyre’s width. Big, wide tyres roll over broken patches and speed breakers more calmly than thin ones. The puncture layer is a buffer against small thorns and glass, not a promise you’ll never fix a flat.",
      },
      {
        t: "spec",
        label: "Mechanical disc brakes with auto cut-off.",
        text: "Disc brakes grip a metal rotor at the hub, so they keep working when the rim is wet or muddy. Auto cut-off means the motor stops pushing the moment you pull a brake lever, so the brakes never have to fight the motor.",
      },
      {
        t: "spec",
        label: "High-tensile steel frame, Shimano TY300 7-speed.",
        text: "Steel is strong and forgiving on rough roads, and heavier than aluminium. The page doesn’t list a weight, so I’d ask before quoting one. Seven gears mean the cycle is still comfortable to pedal with the motor off.",
      },
      { t: "h", text: "What the sheet can’t tell you" },
      {
        t: "p",
        text: "How it feels. Whether the riding position suits your back, how it handles your route, whether you like it. That part needs a test ride.",
      },
    ],
    factCheck: [
      { claim: "36V 350W rear hub motor", source: "T-Rex Air product page, spec table", href: TREX, status: "verified" },
      {
        claim: "36V 10.2Ah Li-ion removable battery",
        source: "T-Rex Air product page, spec table",
        href: TREX,
        status: "query",
        note: "The same page also mentions a 12.75Ah capacity, possibly a variant. I’d confirm which battery this copy describes before publishing.",
      },
      {
        claim: "About 367 Wh",
        source: "Calculated: 36 V × 10.2 Ah = 367.2 Wh",
        status: "calculated",
      },
      { claim: "Up to 50 km on PAS, up to 40 km on throttle", source: "T-Rex Air product page", href: TREX, status: "verified" },
      { claim: "25 km/h top speed, 5 assist levels", source: "T-Rex Air product page", href: TREX, status: "verified" },
      { claim: "4–5 hours charging", source: "T-Rex Air product page", href: TREX, status: "verified" },
      { claim: "29″ × 2.4″ nylon tyres, up to 3 mm puncture protection", source: "T-Rex Air product page", href: TREX, status: "verified" },
      { claim: "Mechanical disc brakes with auto cut-off", source: "T-Rex Air product page", href: TREX, status: "verified" },
      { claim: "High-tensile steel frame, Shimano TY300 7-speed", source: "T-Rex Air product page", href: TREX, status: "verified" },
      {
        claim: "Price, warranty and weight",
        source: "Left out on purpose",
        status: "omitted",
        note: "On the day I checked, the shop and product pages showed different price and warranty figures, and no weight was listed. These would come from the product team, not from me.",
      },
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "electric-cycle-range-guide-outline",
    n: "02",
    kind: "SEO article outline",
    title: "Electric cycle range in India: what “up to 50 km” really means",
    dek: "A brief and outline for a 2,000-word guide, written the way I’d hand it to an editor: target query, search intent, structure, internal links, sources and a refresh plan.",
    format: "Long-form guide · ~2,000 words",
    forUse: "Blog · search",
    checked: CHECKED,
    blocks: [
      {
        t: "kv",
        rows: [
          ["Working title", "Electric Cycle Range in India: What “Up to 50 km” Really Means (2027 Guide)"],
          ["Target query", "electric cycle range · e-cycle range in km (a hypothesis: I haven’t checked volumes; validate in Search Console or Ahrefs before writing)"],
          ["Search intent", "Informational, close to purchase. The reader is comparing models and doesn’t trust “up to” numbers."],
          ["Promise to the reader", "By the end you can estimate your own range for your own route, and compare two spec sheets properly."],
          ["Length", "About 2,000 words, one comparison table, one worked example"],
        ],
      },
      { t: "h", text: "Outline" },
      {
        t: "outline",
        items: [
          {
            h: "1. The short answer",
            points: [
              "40 to 60 words written to be quoted in a search snippet: a claimed range is a best case, measured in pedal assist; your range depends on weight, terrain and assist level.",
            ],
          },
          {
            h: "2. Where the range number comes from",
            points: [
              "Pedal assist vs throttle in plain words.",
              "Worked example from the official page: T-Rex Air, up to 50 km on PAS and up to 40 km on throttle.",
            ],
          },
          {
            h: "3. Watt-hours: the number to compare",
            points: [
              "Volts × amp-hours = watt-hours, explained as the size of the fuel tank.",
              "Table: T-Rex Air 36V 10.2Ah (≈367 Wh, up to 50 km PAS) · Doodle Pro 36V 12.75Ah (≈459 Wh, up to 60 km PAS). Each figure linked to its product page.",
              "Why amp-hours alone mislead when voltages differ.",
            ],
          },
          {
            h: "4. Six things that move your number",
            points: [
              "Rider and cargo weight · hills and flyovers · assist level · tyre width and pressure (contrast the Doodle Pro’s 20″ × 4.0″ fat tyres with the T-Rex Air’s 29″ × 2.4″) · headwind and stop-start traffic · battery age and heat.",
              "No percentages unless a cited test supports them.",
            ],
          },
          {
            h: "5. Estimate your own range in a week",
            points: [
              "A simple method: full charge, your normal route and assist level, note the km until the battery warning. Repeat on a hilly day.",
              "Turn it into a commute rule: daily round trip plus a margin.",
            ],
          },
          {
            h: "6. Charging and battery care basics",
            points: [
              "Official charging times: T-Rex Air 4–5 hours; Doodle Pro 5–7 hours, 80% in 4.6 hours.",
              "Link to the manual for care advice instead of inventing rules.",
            ],
          },
          {
            h: "7. Licence and registration",
            points: [
              "Editor’s note: e-cycle rules sit under the Central Motor Vehicles Rules, and MoRTH has reportedly proposed changes to the low-speed category. Write this section from the gazette notification on the day of publishing, have it checked by the team, and date-stamp it.",
            ],
          },
          {
            h: "8. FAQ (for FAQ schema)",
            points: [
              "Is 50 km enough for a daily commute? · Does using the throttle reduce range? · Do fat tyres reduce range? · How long does a full charge take?",
            ],
          },
        ],
      },
      { t: "h", text: "Internal links" },
      {
        t: "list",
        items: [
          "T-Rex Air product page (emotorad.com/explore/t-rex-air) from section 2",
          "Doodle Pro product page (emotorad.com/explore/doodle-pro) from sections 3 and 4",
          "X1 product page (emotorad.com/explore/x1) in the comparison table",
          "“Road Electric Cycles in India: A Practical Buyer’s Guide (2026)” from the conclusion",
          "“Mountain Electric Cycles in India: What to Check Before You Buy (2026)” from section 4",
        ],
      },
      { t: "h", text: "Refresh plan" },
      {
        t: "p",
        text: "Re-check every spec and the licence section each quarter and whenever a model year changes. Show a “last checked” date under the title, and keep a change log at the bottom so returning readers can see what moved.",
      },
    ],
    factCheck: [
      { claim: "T-Rex Air: up to 50 km PAS / 40 km throttle; 36V 10.2Ah; 4–5 h charge; 29″ × 2.4″", source: "T-Rex Air product page", href: TREX, status: "verified" },
      { claim: "Doodle Pro: up to 60 km PAS / 45 km throttle; 36V 12.75Ah; 5–7 h, 80% in 4.6 h; 20″ × 4.0″", source: "Doodle Pro product page", href: DOODLE, status: "verified" },
      { claim: "≈367 Wh and ≈459 Wh", source: "Calculated: 36 × 10.2 = 367.2; 36 × 12.75 = 459", status: "calculated" },
      { claim: "X1 exists as a current model with its own product page", source: "X1 product page", href: X1, status: "verified" },
      { claim: "Both linked blog posts exist", source: "emotorad.com/blogs", href: "https://emotorad.com/blogs", status: "verified" },
      {
        claim: "Proposed changes to the low-speed category",
        source: "Trade press (Autocar India, GKToday), not the gazette",
        status: "query",
        note: "Reported, not confirmed from the notification itself. The outline says to write that section from the gazette.",
      },
      { claim: "Search volumes", source: "Not checked", status: "omitted", note: "No keyword tool was used; the target query is a hypothesis to validate." },
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "throttle-or-pedal-assist-reel",
    n: "03",
    kind: "Reel script",
    title: "Throttle or pedal assist? A 30-second reel",
    dek: "A vertical short for Instagram Reels and YouTube Shorts: shot list, on-screen text, voice-over and caption, written so an editor can cut it without a meeting.",
    format: "9:16 · 30 seconds · 6 shots",
    forUse: "Reels · Shorts",
    checked: CHECKED,
    blocks: [
      {
        t: "script",
        rows: [
          {
            time: "0:00–0:02",
            shot: "Close-up: rider’s hand on the throttle. Hard cut to feet on the pedals.",
            onScreen: "Throttle or pedals?",
            vo: "Same e-cycle. Two ways to ride it.",
          },
          {
            time: "0:02–0:08",
            shot: "Side tracking shot on a flat city road, rider not pedalling.",
            onScreen: "Throttle: the motor does all the work",
            vo: "Throttle is the motor doing everything. No pedalling.",
          },
          {
            time: "0:08–0:15",
            shot: "Low angle on the chainring and pedals turning, then up to the rider’s face, relaxed, not straining.",
            onScreen: "Pedal assist: you pedal, the motor adds",
            vo: "Pedal assist adds power while you pedal, and you choose how much.",
          },
          {
            time: "0:15–0:23",
            shot: "Split screen: two riders on the same route, one on each mode.",
            onScreen: "T-Rex Air: up to 50 km on PAS · up to 40 km on throttle*",
            vo: "Because your legs share the load, pedal assist goes further on a charge.",
          },
          {
            time: "0:23–0:28",
            shot: "Rider climbs a flyover on pedal assist, then cruises home on throttle at dusk.",
            onScreen: "Use both",
            vo: "Pedal when you can. Throttle when you need it.",
          },
          {
            time: "0:28–0:30",
            shot: "End card over a parked cycle.",
            onScreen: "Save this for your first ride",
            vo: "(music out)",
          },
        ],
      },
      {
        t: "note",
        text: "*On-screen footnote, held for the whole shot: “Claimed figures from emotorad.com. Real range depends on rider weight, terrain and assist level.”",
      },
      { t: "h", text: "Caption" },
      {
        t: "p",
        text: "Throttle or pedal assist? You don’t have to pick one. Pedal assist stretches your range; the throttle gets you home when your legs are done. Which one do you use more?",
      },
      { t: "h", text: "Production notes" },
      {
        t: "list",
        items: [
          "One location, daylight plus one dusk shot. Six set-ups, so it can be shot in a morning.",
          "Captions burned in for sound-off viewing. Keep all text inside the 4:5 safe area so the grid crop still reads.",
          "Cut on the beat of the first two shots; the hook has to land before 2 seconds.",
          "Show the rider pedalling properly in the PAS shot. If it looks effortless, it looks fake.",
        ],
      },
    ],
    factCheck: [
      { claim: "Up to 50 km on PAS, up to 40 km on throttle", source: "T-Rex Air product page", href: TREX, status: "verified" },
      {
        claim: "Throttle type (thumb or twist)",
        source: "Not stated on the page",
        status: "omitted",
        note: "The script says “throttle” without describing the control, because the page doesn’t say which kind it is.",
      },
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "range-is-not-one-number-carousel",
    n: "04",
    kind: "Carousel copy",
    title: "Range isn’t one number",
    dek: "Seven slides and a caption for Instagram, explaining why two riders on the same cycle get different range. One idea per slide, no slide over 20 words.",
    format: "Instagram carousel · 7 slides",
    forUse: "Social",
    checked: CHECKED,
    blocks: [
      {
        t: "slides",
        slides: [
          { n: "1", head: "“Up to 50 km.”", body: "Up to what, exactly?" },
          { n: "2", head: "The 50 is the best case.", body: "That’s on pedal assist. The T-Rex Air’s throttle rating is up to 40 km." },
          { n: "3", head: "Weight.", body: "You, your bag, your groceries. More weight, more work for the motor." },
          { n: "4", head: "Hills and flyovers.", body: "Climbing spends more charge than cruising on the flat." },
          { n: "5", head: "Assist level.", body: "Low assist stretches the battery. High assist spends it faster." },
          { n: "6", head: "Tyres and wind.", body: "Soft tyres and a headwind both make the motor work harder." },
          { n: "7", head: "So what’s your number?", body: "Ride your usual route on a full charge and note the km. That’s your range." },
        ],
      },
      { t: "h", text: "Caption" },
      {
        t: "p",
        text: "Your range is personal. Here’s what moves the number. Save this before you compare spec sheets.",
      },
      { t: "h", text: "Design notes for the designer" },
      {
        t: "list",
        items: [
          "Slide 1 is the hook: the quote marks do the work, so set them big.",
          "Slides 3 to 6 share one layout with a single icon each, so the swipe feels like a list.",
          "Footnote on slide 2: “Claimed figures, emotorad.com.”",
        ],
      },
    ],
    factCheck: [
      { claim: "T-Rex Air rated up to 50 km on PAS and up to 40 km on throttle", source: "T-Rex Air product page", href: TREX, status: "verified" },
    ],
  },
];

/* ==================================================================
   YOUR OWN PUBLISHED WRITING
   Paste two or three captions you actually wrote for the Vibrance or
   TechnoVIT pages, with the post link and date. These show as real,
   published work, so only add text you wrote yourself.
   ================================================================== */

export type FestivalCaption = {
  page: string; // "Vibrance" / "TechnoVIT"
  date: string; // "12 Feb 2026"
  text: string;
  href?: string;
};

export const festivalCaptions: FestivalCaption[] = [];

export function wordCount(blocks: Block[]) {
  const text = blocks
    .map((b) => {
      switch (b.t) {
        case "p":
        case "h":
        case "note":
          return b.text;
        case "spec":
          return `${b.label} ${b.text}`;
        case "list":
          return b.items.join(" ");
        case "kv":
          return b.rows.map((r) => r.join(" ")).join(" ");
        case "outline":
          return b.items.map((i) => `${i.h} ${i.points.join(" ")}`).join(" ");
        case "script":
          return b.rows.map((r) => `${r.onScreen} ${r.vo}`).join(" ");
        case "slides":
          return b.slides.map((s) => `${s.head} ${s.body ?? ""}`).join(" ");
      }
    })
    .join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}
