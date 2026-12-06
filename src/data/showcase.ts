/* ==================================================================
   VIDEO + DESIGN · the screening room and the design wall.

   An item with no `href` / `youtubeId` (video) or no `image` (design)
   renders as an empty slate or artboard, and disappears when
   SHOW_PLACEHOLDERS is false (src/data/profile.ts).

   VIDEO, to fill a slot:
   1. Export a thumbnail (a frame from the edit) as WebP, about 1600 px
      wide for 16:9 or 900 px wide for 9:16, into public/video/.
   2. Set `thumb: "/video/<file>.webp"`.
   3. For YouTube, set `youtubeId` (the part after v= in the URL); the
      video plays in place. For Instagram, Drive or anything else, set
      `href` and it opens in a new tab.
   4. Replace `title`, `role`, `tools` and `note` with the real details.

   DESIGN, to fill a slot:
   1. Export the artwork as WebP (about 1400 px on the long side) into
      public/design/ and set `image: "/design/<file>.webp"`.
   2. Fill in `context`, `contribution` and `tools`.
   ================================================================== */

export type Ratio = "16:9" | "9:16" | "4:5" | "1:1" | "a-series" | "3:1";

export type VideoItem = {
  id: string;
  title: string;
  project: string;
  format: Exclude<Ratio, "a-series" | "3:1">;
  platform: string;
  /** What YOU did on it: shot, directed, edited, scripted. */
  role?: string;
  tools?: string[];
  note?: string;
  duration?: string;
  thumb?: string;
  href?: string;
  youtubeId?: string;
  /** Placeholder guidance shown on the empty slate. */
  hint: string;
};

export const videos: VideoItem[] = [
  {
    id: "vibrance-trailer",
    title: "Vibrance: official trailer",
    project: "Vibrance",
    format: "16:9",
    platform: "Instagram",
    role: "Trailer edit",
    note: "The announcement trailer: the scale of the festival, the stage and the dates, cut to build up to the first night.",
    duration: "2:28",
    thumb: "/video/vibrance-trailer.webp",
    href: "https://www.instagram.com/reel/DUQU2FjEXAW/",
    hint: "",
  },
  {
    id: "technovit-trailer",
    title: "TechnoVIT: official trailer",
    project: "TechnoVIT",
    format: "16:9",
    platform: "Instagram",
    role: "Trailer edit",
    note: "Two weeks of pre-events and three festival days in one cut: robots, drones, the drift show and the international delegations.",
    duration: "2:12",
    thumb: "/video/technovit-trailer.webp",
    href: "https://www.instagram.com/reel/DDwzZLXSoCX/",
    hint: "",
  },
  {
    id: "voiceit-kala-utsav",
    title: "Kala Utsav: aftermovie",
    project: "VOICE-IT",
    format: "16:9",
    platform: "Instagram",
    role: "Shot and edited",
    note: "Seven clubs, one event. The full day from the lamp lighting to the final group photo.",
    duration: "2:20",
    thumb: "/video/voiceit-kala-utsav.webp",
    href: "https://www.instagram.com/reel/DBsmcDySf24/",
    hint: "",
  },
  {
    id: "vibrance-day1",
    title: "Vibrance Day 1: Premgi Amaran",
    project: "Vibrance",
    format: "16:9",
    platform: "Instagram",
    role: "Videography and edit",
    note: "Day 1 aftermovie for the Vibrance page, one of a series that covered every night of the festival.",
    thumb: "/video/vibrance-day1-premgi.webp",
    href: "https://www.instagram.com/reel/DU8TYUwEUAy/",
    hint: "",
  },
  {
    id: "vibrance-day2",
    title: "Vibrance Day 2: Pineapple Express",
    project: "Vibrance",
    format: "16:9",
    platform: "Instagram",
    role: "Videography and edit",
    note: "Day 2 aftermovie for the Vibrance page, one of a series that covered every night of the festival.",
    thumb: "/video/vibrance-day2-pineapple.webp",
    href: "https://www.instagram.com/reel/DWYPBDiEZ-c/",
    hint: "",
  },
  {
    id: "vibrance-day3-raftaar",
    title: "Vibrance Day 3: Raftaar",
    project: "Vibrance",
    format: "16:9",
    platform: "Instagram",
    role: "Videography and edit",
    note: "Day 3 aftermovie for the Vibrance page, one of a series that covered every night of the festival.",
    thumb: "/video/vibrance-day3-raftaar.webp",
    href: "https://www.instagram.com/reel/DVD7DIHkZSv/",
    hint: "",
  },
  {
    id: "vibrance-day3-makka",
    title: "Vibrance Day 3: Makka Band",
    project: "Vibrance",
    format: "16:9",
    platform: "Instagram",
    role: "Videography and edit",
    note: "Day 3 aftermovie for the Vibrance page, one of a series that covered every night of the festival.",
    thumb: "/video/vibrance-day3-makka.webp",
    href: "https://www.instagram.com/reel/DWQ-eZrEe3o/",
    hint: "",
  },
  {
    id: "vibrance-day4-camilla",
    title: "Vibrance Day 4: DJ Camilla Lynx",
    project: "Vibrance",
    format: "16:9",
    platform: "Instagram",
    role: "Videography and edit",
    note: "Day 4 aftermovie for the Vibrance page, one of a series that covered every night of the festival.",
    thumb: "/video/vibrance-day4-camilla.webp",
    href: "https://www.instagram.com/reel/DVPvFeOkX2L/",
    hint: "",
  },
  {
    id: "vibrance-day4-deepika",
    title: "Vibrance Day 4: DJ Deepika",
    project: "Vibrance",
    format: "16:9",
    platform: "Instagram",
    role: "Videography and edit",
    note: "Day 4 aftermovie for the Vibrance page, one of a series that covered every night of the festival.",
    thumb: "/video/vibrance-day4-deepika.webp",
    href: "https://www.instagram.com/reel/DWgT5b7D6de/",
    hint: "",
  },
];

export type DesignItem = {
  id: string;
  title: string;
  project: string;
  format: Ratio;
  /** Shown on the empty artboard, e.g. "Instagram post · 1080 × 1350". */
  spec: string;
  context?: string;
  contribution?: string;
  tools?: string[];
  image?: string;
  /** Empty-artboard colourway, purely visual. */
  tone: "paper" | "ink" | "ember";
  hint: string;
};

export const designs: DesignItem[] = [
  {
    id: "vibrance-poster",
    title: "Vibrance poster",
    project: "Vibrance",
    format: "a-series",
    spec: "Poster · A3 portrait",
    tone: "ink",
    hint: "A headline or event poster you designed.",
  },
  {
    id: "technovit-post",
    title: "TechnoVIT announcement post",
    project: "TechnoVIT",
    format: "4:5",
    spec: "Instagram post · 1080 × 1350",
    tone: "ember",
    hint: "An announcement or reveal post.",
  },
  {
    id: "carousel",
    title: "Festival carousel",
    project: "Vibrance / TechnoVIT",
    format: "1:1",
    spec: "Carousel · 1080 × 1080 × n",
    tone: "paper",
    hint: "A multi-slide carousel: schedule, rules, line-up or recap.",
  },
  {
    id: "story",
    title: "Event-day story",
    project: "Vibrance",
    format: "9:16",
    spec: "Story · 1080 × 1920",
    tone: "paper",
    hint: "A story frame from live coverage or a countdown.",
  },
  {
    id: "voiceit-poster",
    title: "VOICE-IT show poster",
    project: "VOICE-IT",
    format: "a-series",
    spec: "Poster · A3 portrait",
    tone: "ember",
    hint: "A show or event poster from VOICE-IT.",
  },
  {
    id: "banner",
    title: "Festival banner or cover",
    project: "Vibrance / TechnoVIT",
    format: "3:1",
    spec: "Banner · 1500 × 500",
    tone: "ink",
    hint: "A page cover, stage backdrop or web banner.",
  },
];
