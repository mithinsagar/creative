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
    kicker: "Festival social media, video and photography",
    period: "",
    role: "Head of Outreach, Student Welfare",
    context: "VIT Chennai’s international cultural festival",
    team: "Outreach team of 25+ across sponsorship, publicity and media",
    summary:
      "I handled the festival’s social media pages and turned the festival timeline into work for the sponsorship, publicity and media teams. I edited the official trailer, designed posters for the pages, and covered the festival night by night on video and from the photo pit.",
    did: [
      "Handled the Vibrance social media pages, from the build-up to the festival through to the last night.",
      "Edited the official trailer that announced the festival.",
      "Covered all four nights: a day-by-day aftermovie series for the page (Premgi Amaran, Pineapple Express, Raftaar, Makka Band, DJ Camilla Lynx, DJ Deepika).",
      "Shot the main stage and the headline sets, including Ramya Ram (frames below and in the photo section).",
      "Designed posters for the pages.",
      "Ran weekly reviews with a 25+ member team and acted as the link between students and the administration.",
    ],
    deliverables: [
      "Official trailer",
      "Day-by-day aftermovie series (6 reels)",
      "Main-stage and headline photography",
      "Posters for the festival pages",
    ],
    tools: [],
    links: [
      { label: "Vibrance on Instagram", href: "https://www.instagram.com/vibrancevitchennai/" },
      { label: "Official trailer", href: "https://www.instagram.com/reel/DUQU2FjEXAW/" },
      { label: "Day 1 aftermovie", href: "https://www.instagram.com/reel/DU8TYUwEUAy/" },
    ],
    results: [
      { value: "2,554", label: "likes on the Day 1 aftermovie", source: "Instagram, public count, 6 Dec 2026" },
      { value: "1,523", label: "likes on the Day 4 aftermovie (DJ Deepika)", source: "Instagram, public count, 6 Dec 2026" },
      { value: "1,211", label: "likes on the Day 3 aftermovie (Makka Band)", source: "Instagram, public count, 6 Dec 2026" },
      { value: "713", label: "likes on the Day 3 aftermovie (Raftaar)", source: "Instagram, public count, 6 Dec 2026" },
    ],
    media: [
      { kind: "image", src: "/video/vibrance-trailer.webp", w: 1600, h: 900, caption: "Official trailer" },
      { kind: "photo", id: "ramya-01", caption: "Ramya Ram, her name on the LED wall" },
      { kind: "photo", id: "stage-04", caption: "Ignition: flame jets on the downbeat" },
      { kind: "image", src: "/video/vibrance-day3-makka.webp", w: 1600, h: 900, caption: "Day 3 aftermovie, Makka Band" },
      { kind: "image", src: "/video/vibrance-day4-deepika.webp", w: 1600, h: 900, caption: "Day 4 aftermovie, DJ Deepika" },
    ],
    todo: {},
  },
  {
    id: "technovit",
    n: "02",
    title: "TechnoVIT",
    kicker: "Festival social media, video and design",
    period: "",
    role: "Head of Outreach, Student Welfare",
    context: "VIT Chennai’s international technical festival",
    team: "Outreach team of 25+ across sponsorship, publicity and media",
    summary:
      "My second year on TechnoVIT. The first time I was a Student Convener, running teams, venues and schedules on the ground. The second time I handled the festival’s social media pages as Head of Outreach. I edited the official trailer and designed posters for the pages.",
    did: [
      "Handled the TechnoVIT social media pages.",
      "Edited the official trailer: two weeks of pre-events and three festival days, the international delegations, and the robots, drones and drift show.",
      "Designed posters for the pages, and shot video and photos on festival days.",
      "Turned the festival timeline into deliverables for the sponsorship, publicity and media teams.",
      "Came in knowing the festival from the inside: a Student Convener the year before, handling volunteers, crowds and last-minute changes against fixed dates.",
    ],
    deliverables: ["Official trailer", "Posters for the festival pages", "Festival-day video and photography"],
    tools: [],
    links: [
      { label: "TechnoVIT on Instagram", href: "https://www.instagram.com/technovitchennai/" },
      { label: "Official trailer", href: "https://www.instagram.com/reel/DDwzZLXSoCX/" },
    ],
    results: [],
    media: [
      { kind: "image", src: "/video/technovit-trailer.webp", w: 1600, h: 900, caption: "Official trailer" },
      {
        kind: "team",
        id: "outreach-right",
        caption: "TechnoVIT valedictory, the year I was a Student Convener",
      },
      { kind: "image", src: "/work/technovit-robot.webp", w: 1280, h: 581, caption: "A frame from the trailer" },
    ],
    todo: {},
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
      "A radio club still has to look like something. I owned VOICE-IT’s visual output for a year, set up the workflow that took every piece from brief to publish, and shot and edited the aftermovie for Kala Utsav.",
    did: [
      "Led a 40+ member team and set the content workflow from brief to publish, putting the design, media and events sub-teams on one shared schedule.",
      "Shot and edited the Kala Utsav aftermovie: seven clubs, one event, from the lamp lighting to the final group photo.",
      "Owned the club’s visual output end to end, from direction and shoot planning to editing and delivery, for recurring shows and campus-wide campaigns.",
      "Ran club events and cross-promotions with external partners.",
    ],
    deliverables: ["Kala Utsav aftermovie", "Show and campaign visuals"],
    tools: [],
    links: [
      { label: "Kala Utsav aftermovie", href: "https://www.instagram.com/reel/DBsmcDySf24/" },
      { label: "VOICE-IT on Instagram", href: "https://www.instagram.com/voiceit_vitcc/" },
    ],
    results: [],
    media: [
      { kind: "image", src: "/video/voiceit-kala-utsav.webp", w: 1600, h: 900, caption: "Kala Utsav aftermovie" },
      { kind: "team", id: "voiceit-main", caption: "The VOICE-IT team at Abracadabra" },
      { kind: "team", id: "voiceit-left", caption: "On the mic for VOICE-IT" },
      { kind: "team", id: "voiceit-right", caption: "From a VOICE-IT shoot" },
      { kind: "image", src: "/work/voiceit-kala-utsav-crowd.webp", w: 1280, h: 720, caption: "Kala Utsav, from the aftermovie" },
    ],
    todo: {},
  },
];
