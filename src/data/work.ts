/* ==================================================================
   SELECTED WORK · the three case studies.

   HOW TO UPDATE A CASE STUDY
   - Facts you have confirmed go in the normal fields (summary, did,
     deliverables, tools, links, results).
   - Anything still unconfirmed sits in `todo`. Each `todo` line shows
     on the page as a dashed "TO ADD" note. When you have the real
     detail, write it into the normal field and delete the todo line.
   - `results` takes ONLY numbers you can show a source for (Instagram
     Insights export, YouTube Studio, an official report). Leave it
     empty rather than estimate.
   - Media: `photo` and `team` items point at images already in this
     site (src/data/media.json). For a new image, drop it in
     public/work/ and add { kind: "image", src: "/work/file.webp",
     w, h, caption }. A `slot` is an empty frame waiting for media.
   ================================================================== */

export type MediaRef =
  | { kind: "photo"; id: string; caption: string }
  | { kind: "team"; id: string; caption: string }
  | { kind: "image"; src: string; w: number; h: number; caption: string }
  | { kind: "slot"; label: string; hint: string };

export type CaseStudy = {
  id: string;
  n: string;
  title: string;
  kicker: string;
  period: string;
  role: string;
  context: string;
  team?: string;
  summary: string;
  did: string[];
  deliverables: string[];
  tools: string[];
  links: { label: string; href: string }[];
  results: { value: string; label: string; source: string }[];
  media: MediaRef[];
  todo: {
    brief?: string;
    deliverables?: string;
    tools?: string;
    results?: string;
    links?: string;
  };
};

export const caseStudies: CaseStudy[] = [
  {
    id: "vibrance",
    n: "01",
    title: "Vibrance",
    kicker: "Festival social media and outreach",
    period: "",
    role: "Head of Outreach, Student Welfare",
    context: "VIT Chennai’s international cultural festival",
    team: "Outreach team of 25+ across sponsorship, publicity and media",
    summary:
      "I handled the festival’s social media pages and turned the festival timeline into work for the sponsorship, publicity and media teams. On Day 1 I also shot the main stage.",
    did: [
      "Handled the Vibrance social media pages.",
      "Turned the festival timeline into deliverables for the sponsorship, publicity and media teams.",
      "Ran weekly reviews with a 25+ member team and acted as the link between students and the administration.",
      "Shot the Day 1 main-stage performances (frames below and in the photo section).",
    ],
    deliverables: [],
    tools: [],
    links: [],
    results: [],
    media: [
      { kind: "photo", id: "stage-04", caption: "Ignition: flame jets on the downbeat, Day 1" },
      { kind: "photo", id: "stage-01", caption: "Closing act, Day 1" },
      { kind: "photo", id: "stage-03", caption: "Classical set against the projection wall" },
      {
        kind: "slot",
        label: "Vibrance trailer or aftermovie",
        hint: "Add the cut you made or worked on, with a link.",
      },
    ],
    todo: {
      brief:
        "The brief in one or two lines: what the festival needed from its pages this year (for example: build up to the dates, reveal artists and events, cover the festival live).",
      deliverables:
        "What actually went out: post series, reels, stories, the aftermovie. List only what you made or directed.",
      tools: "Tools you used on this festival (for example Canva, Photoshop, your video editor).",
      results:
        "Results, only if you can show them: follower change over the festival window, reach of the top post, views on the aftermovie, with the source (Instagram Insights, YouTube Studio).",
      links: "Link to the Vibrance Instagram page and to two or three posts you are proud of.",
    },
  },
  {
    id: "technovit",
    n: "02",
    title: "TechnoVIT",
    kicker: "Festival social media and outreach",
    period: "",
    role: "Head of Outreach, Student Welfare",
    context: "VIT Chennai’s international technical festival",
    team: "Outreach team of 25+ across sponsorship, publicity and media",
    summary:
      "My second year on TechnoVIT. The first time I was a Student Convener, running teams, venues and schedules on the ground. The second time I handled the festival’s social media pages as Head of Outreach.",
    did: [
      "Handled the TechnoVIT social media pages.",
      "Turned the festival timeline into deliverables for the sponsorship, publicity and media teams.",
      "Came in knowing the festival from the inside: a Student Convener the year before, handling volunteers, crowds and last-minute changes against fixed dates.",
    ],
    deliverables: [],
    tools: [],
    links: [],
    results: [],
    media: [
      {
        kind: "team",
        id: "outreach-right",
        caption: "TechnoVIT valedictory, the year I was a Student Convener",
      },
      {
        kind: "slot",
        label: "TechnoVIT promo or event trailer",
        hint: "Add a promo, trailer or reel from the TechnoVIT pages.",
      },
      {
        kind: "slot",
        label: "TechnoVIT poster or carousel",
        hint: "Add one design that went out on the pages.",
      },
    ],
    todo: {
      brief: "The brief for the TechnoVIT pages, in one or two lines.",
      deliverables: "What went out on the pages that you made or directed.",
      tools: "Tools you used on this festival.",
      results: "Verified results with their source, or leave this out.",
      links: "Link to the TechnoVIT Instagram page and your best posts.",
    },
  },
  {
    id: "voice-it",
    n: "03",
    title: "VOICE-IT",
    kicker: "Visual media for a campus radio club",
    period: "2024–25",
    role: "Head of Visual Media and Event Management",
    context: "VIT Chennai’s campus radio club",
    team: "40+ member team across design, media and events",
    summary:
      "A radio club still has to look like something. I owned VOICE-IT’s visual output for a year and set up the workflow that took every piece from brief to publish.",
    did: [
      "Led a 40+ member team and set the content workflow from brief to publish, putting the design, media and events sub-teams on one shared schedule.",
      "Owned the club’s visual output end to end, from direction and shoot planning to editing and delivery, for recurring shows and campus-wide campaigns.",
      "Ran club events and cross-promotions with external partners.",
    ],
    deliverables: [],
    tools: [],
    links: [],
    results: [],
    media: [
      { kind: "team", id: "voiceit-main", caption: "The VOICE-IT team at Abracadabra" },
      { kind: "team", id: "voiceit-left", caption: "On the mic for VOICE-IT" },
      { kind: "team", id: "voiceit-right", caption: "From a VOICE-IT shoot" },
      {
        kind: "slot",
        label: "A VOICE-IT show visual or campaign edit",
        hint: "Add one show promo or campaign video you directed or edited.",
      },
    ],
    todo: {
      deliverables: "Name the recurring shows and the campus-wide campaigns, and what your team produced for them.",
      tools: "Tools you and the team used.",
      links: "Link to the VOICE-IT Instagram or YouTube.",
    },
  },
];
