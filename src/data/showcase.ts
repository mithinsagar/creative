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
    id: "vibrance-aftermovie",
    title: "Vibrance: trailer / aftermovie",
    project: "Vibrance",
    format: "16:9",
    platform: "YouTube / Instagram",
    hint: "Your main festival edit. Add the link, a thumbnail, and your role (shot, edited, or both).",
  },
  {
    id: "vibrance-reel",
    title: "Vibrance reel",
    project: "Vibrance",
    format: "9:16",
    platform: "Instagram Reels",
    hint: "An announcement, reveal or event-day reel from the festival pages.",
  },
  {
    id: "technovit-reel",
    title: "TechnoVIT reel",
    project: "TechnoVIT",
    format: "9:16",
    platform: "Instagram Reels",
    hint: "A promo or recap reel from the TechnoVIT pages.",
  },
  {
    id: "outreach-reel",
    title: "Outreach or behind-the-scenes reel",
    project: "Student Welfare outreach",
    format: "9:16",
    platform: "Instagram Reels",
    hint: "A short from outreach work: delegate visits, team prep, set-up day.",
  },
  {
    id: "technovit-promo",
    title: "TechnoVIT promo",
    project: "TechnoVIT",
    format: "16:9",
    platform: "YouTube / Instagram",
    hint: "The festival promo or event trailer.",
  },
  {
    id: "voiceit-edit",
    title: "VOICE-IT show or campaign edit",
    project: "VOICE-IT",
    format: "16:9",
    platform: "YouTube / Instagram",
    hint: "A show promo or campaign film you directed or edited.",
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
