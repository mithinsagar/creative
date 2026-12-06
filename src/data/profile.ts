/* ==================================================================
   PROFILE · who you are, how to reach you, and the master switch
   for placeholders.

   Every fact here comes from your résumé, your engineering portfolio
   or what you told me. Nothing is estimated.
   ================================================================== */

/**
 * Placeholders ("TO ADD" boxes, empty video slates, empty artboards)
 * are visible while this is true, so you can see where your media goes.
 * Set it to false before you share the link widely: every slot that is
 * still empty disappears, and only finished work shows.
 */
export const SHOW_PLACEHOLDERS = false;

export const profile = {
  name: "Mithin Sagar S",
  display: "Mithin Sagar",
  first: "Mithin",
  location: "Chennai, India",
  email: "mithinsagar@gmail.com",
  phone: "+91 63817 90265",
  phoneHref: "tel:+916381790265",
  linkedin: "https://www.linkedin.com/in/mithinsagar",
  instagram: "https://www.instagram.com/mithinsagar11",
  instagramHandle: "@mithinsagar11",
  /** The content and brand résumé (public/Mithin-Sagar-S-Resume.pdf). */
  resume: "/Mithin-Sagar-S-Resume.pdf",
  /** Your engineering portfolio. This site never changes it. */
  engineering: "https://mithinsagar.github.io",
  education: "B.Tech CSE (AI & ML), VIT Chennai",
  graduating: "May 2027",
  languages: ["English", "Tamil", "Hindi"],
  updated: "December 2026",
} as const;

export const hero = {
  eyebrow: "Content · Brand · Creative production",
  headline: ["Stories from", "the stage, cut"],
  headlineAccent: "for the screen.",
  hello: "Hi, I’m Mithin.",
  intro:
    "As Head of Outreach for Student Welfare, I handled the social media pages for VIT Chennai’s international festivals, Vibrance and TechnoVIT. Before that I led visual media at VOICE-IT, the campus radio club. I shoot, edit, design and write, and I check the facts before anything goes out.",
};

/** The credits strip under the hero. Titles exactly as on your résumé. */
export const roles = [
  {
    n: "01",
    title: "Head of Outreach, Student Welfare",
    org: "VIT Chennai",
    period: "2025–26",
    detail: "Social media for Vibrance and TechnoVIT · 25+ member team",
  },
  {
    n: "02",
    title: "Head of Visual Media and Event Management",
    org: "VOICE-IT, VIT Chennai’s campus radio club",
    period: "2024–25",
    detail: "Brief-to-publish workflow for a 40+ member team",
  },
  {
    n: "03",
    title: "Student Convener, TechnoVIT · Organiser, Vibrance",
    org: "VIT Chennai",
    period: "2024–25",
    detail: "Teams, venues and schedules on festival days",
  },
] as const;

export const navItems = [
  { id: "work", label: "Work" },
  { id: "video", label: "Video" },
  { id: "design", label: "Design" },
  { id: "photo", label: "Photo" },
  { id: "writing", label: "Writing" },
  { id: "process", label: "Process" },
  { id: "about", label: "About" },
] as const;
