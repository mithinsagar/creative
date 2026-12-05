/* ==================================================================
   PHOTOGRAPHY + TEAM
   Image files and sizes live in media.json (copied from the
   engineering portfolio). Captions and credits live here.

   The Vibrance frames are dated 18 Feb 2026 in their EXIF and were
   shot on a Sony A7 III with a 70–200mm f/2.8, which is what the
   film-edge text says. The "live" set has no event name yet.
   ================================================================== */

import media from "./media.json";

export type Img = { src: string; w: number; h: number; lqip: string };

const photoFiles = media.photos as Record<string, Img>;
const teamFiles = media.team as Record<string, Img>;

export type Frame = Img & { id: string; title: string; caption: string; pick?: boolean };

const vibranceCaptions: [string, string, string, boolean?][] = [
  ["stage-04", "Ignition", "Flame jets on the downbeat. Metered for the fire and let the rest fall away.", true],
  ["stage-01", "Closing act", "Three performers holding the front of the stage as the wash goes red."],
  ["stage-02", "Into the haze", "Backlit through smoke. The one frame that night where the light did all the work.", true],
  ["stage-03", "Mandala", "Classical set against the projection wall, caught between two beats of a turn."],
  ["stage-05", "Lift", "Caught at the top of the arc."],
  ["stage-06", "Monochrome wall", "Warm subject, cold projection. The contrast was already in the room."],
  ["stage-07", "Amber", "House lights and a single warm key."],
  ["stage-08", "Blue set", "Cool backdrop, hot floor. Shot wide to keep the stage design."],
  ["stage-09", "Smoke and beam", "Exposure pulled down until only the outline survived.", true],
  ["stage-10", "Front row", "The moment the crowd noise arrives, before the next line starts."],
];

const liveCaptions: [string, string, string][] = [
  ["live-01", "Beam", "A silhouette held against the wash while the beams did the composing."],
  ["live-03", "Pyro", "Metered for the flame bar and let everything under it fall away."],
  ["live-04", "The room", "Crowd, stage, crowd: three frames laid out to describe a night better than one."],
  ["live-05", "Set", "One performer across a set, cut down to the three moments worth keeping."],
];

export const vibranceFrames: Frame[] = vibranceCaptions.map(([id, title, caption, pick]) => ({
  id,
  title,
  caption,
  pick,
  ...photoFiles[id],
}));

export const liveFrames: Frame[] = liveCaptions.map(([id, title, caption]) => ({
  id,
  title,
  caption,
  ...photoFiles[id],
}));

export const filmEdge = {
  vibrance: "VIBRANCE · DAY 1 · SONY A7 III · 70–200 F2.8",
  /** TO ADD: name the event(s) these were shot at. */
  live: "LIVE · VIT CHENNAI",
};

/* ---------------- team and outreach prints ---------------- */

export type Print = Img & {
  id: string;
  caption: string;
  where: string;
  /** I’m in these, so I didn’t take them. Add the photographer’s name. */
  credit?: string;
};

const printList: Omit<Print, keyof Img>[] = [
  { id: "outreach-right", caption: "With the TechnoVIT team at the valedictory, my year as Student Convener", where: "TechnoVIT" },
  { id: "voiceit-main", caption: "The VOICE-IT team at Abracadabra", where: "VOICE-IT" },
  { id: "outreach-left", caption: "On the radio during an event", where: "Student Welfare outreach" },
  { id: "outreach-main", caption: "Receiving a certificate of appreciation", where: "VIT Chennai" },
  { id: "voiceit-left", caption: "On the mic for VOICE-IT", where: "VOICE-IT" },
  { id: "voiceit-right", caption: "From a VOICE-IT shoot", where: "VOICE-IT" },
];

export const prints: Print[] = printList.map((p) => ({ ...p, ...teamFiles[p.id] }));

export function teamImage(id: string) {
  return teamFiles[id];
}
export function photoImage(id: string) {
  return photoFiles[id];
}

/** Outreach photos you still have to send: delegate visits, meetings, set-up. */
export const outreachSlots = [
  { id: "delegates", label: "International delegate visit", hint: "A photo from a delegate visit or international meeting you managed." },
  { id: "setup", label: "Festival set-up or control desk", hint: "Your team at work before or during a festival day." },
];
