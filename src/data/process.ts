/* ==================================================================
   HOW I WORK · process, honest fit against the brief, toolkit, about.
   Each "where" line points at something real: a role on your résumé
   or a sample on this site.
   ================================================================== */

export const process = [
  {
    n: "01",
    title: "Brief",
    body: "Who it’s for, what it should make them do, and when it’s due. If those three aren’t clear, nothing after them will be.",
    where: "Set the brief-to-publish workflow for VOICE-IT’s 40+ member team.",
  },
  {
    n: "02",
    title: "Research and check",
    body: "Read the source before writing a word: the spec sheet, the rule, the event schedule. Every figure gets a source and a date.",
    where: "Every sample here ends with its fact-check log.",
  },
  {
    n: "03",
    title: "Draft",
    body: "Write the plain version first, then make it sound like the brand. I use AI tools for research and first drafts, and check every fact myself.",
    where: "Writing samples 01–04.",
  },
  {
    n: "04",
    title: "Produce",
    body: "Shoot, design, edit. Plan the shots before the shoot so the edit has what it needs.",
    where: "Direction, shoot planning and editing at VOICE-IT; Vibrance stage photography.",
  },
  {
    n: "05",
    title: "Review",
    body: "Show work early, take the notes without defending the draft, and turn the next version around fast.",
    where: "Weekly reviews with a 25+ member outreach team.",
  },
  {
    n: "06",
    title: "Publish and revisit",
    body: "Post it, see what landed, and fix what didn’t. When a fact changes, the old post changes too.",
    where: "Festival pages for Vibrance and TechnoVIT.",
  },
];

/** The role’s needs, and an honest answer for each. */
export type FitStatus = "done" | "sample" | "learning";

export const fit: { need: string; answer: string; status: FitStatus[] }[] = [
  {
    need: "Social captions and carousel copy",
    answer: "Handled the festival pages for Vibrance and TechnoVIT. Carousel sample 04.",
    status: ["done", "sample"],
  },
  {
    need: "Reels and YouTube scripts",
    answer: "Shoot planning, direction and editing at VOICE-IT. Reel script sample 03.",
    status: ["done", "sample"],
  },
  {
    need: "Working with designers and video editors",
    answer: "Put VOICE-IT’s design, media and events sub-teams on one schedule, brief to publish.",
    status: ["done"],
  },
  {
    need: "Plain-language explanations of technical products",
    answer: "Explained model results and their limits to scientists in weekly reviews during my IGCAR internship. Spec explainer sample 01.",
    status: ["done", "sample"],
  },
  {
    need: "Checking specs, prices and figures against real sources",
    answer: "A fact-check log on every sample. I also built ClaimGate, a tool that checks AI answers against their sources.",
    status: ["done", "sample"],
  },
  {
    need: "AI tools for research and drafting",
    answer: "Part of how I work, with every fact checked by hand afterwards.",
    status: ["done"],
  },
  {
    need: "Long-form and SEO",
    answer: "Nothing published yet. Sample 02 shows how I’d brief and structure a guide. Learning the keyword tools.",
    status: ["sample", "learning"],
  },
  {
    need: "Press releases and founder-bylined articles",
    answer: "Not done yet, and I won’t pretend otherwise.",
    status: ["learning"],
  },
  {
    need: "Taking feedback and turning drafts around fast",
    answer: "Weekly reviews with a 25+ member team for a full festival cycle.",
    status: ["done"],
  },
  {
    need: "Bonus: Canva and basic video editing",
    answer: "Canva and Photoshop for statics; editing for festival and club content.",
    status: ["done"],
  },
  {
    need: "Bonus: an Indian language besides English",
    answer: "Tamil and Hindi.",
    status: ["done"],
  },
];

export const statusLabel: Record<FitStatus, string> = {
  done: "Done in my roles",
  sample: "Sample on this site",
  learning: "Still learning",
};

export const toolkit = [
  {
    title: "Design",
    items: ["Canva", "Photoshop", "AI design tools"],
    // TO ADD: name the AI design tools you actually use.
  },
  {
    title: "Video",
    items: ["Video editing", "Videography", "Shoot planning", "Direction"],
    // TO ADD: name your editing software.
  },
  {
    title: "Photo",
    items: ["Event and stage photography", "Available light", "Sony A7 III + 70–200mm (Vibrance)"],
  },
  {
    title: "Words and research",
    items: ["Captions and scripts", "Plain-language explainers", "Fact-checking", "AI-assisted research and drafting"],
  },
  {
    title: "Languages",
    items: ["English", "Tamil", "Hindi"],
  },
];

export const credentials = [
  "Google UX Design certificate courses: Foundations of UX Design; Start the UX Design Process; Build Wireframes and Low-Fidelity Prototypes",
  "Runner-Up, Figma × Apple Vision Pro Design Challenge, GDSC VIT Chennai (2023)",
];

export const engineering = {
  title: "The other half",
  body: "I’m a final-year B.Tech CSE (AI & ML) student. One of my projects, ClaimGate, checks an AI assistant’s answer sentence by sentence against its source documents and flags what the sources don’t support, including wrong numbers and units. It’s the same habit I bring to copy: a figure isn’t done until it has a source.",
  links: [
    { label: "ClaimGate on GitHub", href: "https://github.com/mithinsagar/claimgate" },
    { label: "Engineering portfolio", href: "https://mithinsagar.github.io" },
  ],
};

export const about = {
  lead: "I’m Mithin, a final-year Computer Science (AI & ML) student at VIT Chennai who has spent as much time on festival teams and behind a camera as writing code.",
  body: [
    "For two years I worked on the teams that make VIT Chennai’s festivals and clubs visible: first as Head of Visual Media and Event Management at VOICE-IT, then as Head of Outreach for Student Welfare, where I handled the social pages for Vibrance and TechnoVIT and looked after sponsorship, publicity, media, delegate visits and international meetings.",
    "I want a content and brand role where I write about products people use every day, work next to designers and editors, and where getting the facts right is part of the job.",
  ],
  facts: [
    { k: "Based in", v: "Chennai, India" },
    { k: "Studying", v: "B.Tech CSE (AI & ML), VIT Chennai" },
    { k: "Graduating", v: "May 2027" },
    { k: "Languages", v: "English, Tamil, Hindi" },
  ],
};
