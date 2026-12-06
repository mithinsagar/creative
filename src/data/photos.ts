/* ==================================================================
   PHOTOGRAPHY + TEAM
   Image files and sizes live in media.json (copied from the
   engineering portfolio). Captions and credits live here.

   The main-stage Vibrance frames are dated 18 Feb 2026 in their EXIF
   and were shot on a Sony A7 III with a 70–200mm f/2.8. The Ramya Ram
   set is also Vibrance (Drive folder "Ramya Ram maam Vibrance"). The
   concert set comes from @mspixel.psd, Mithin's photography page.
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

const ramyaCaptions: [string, string, string, boolean?][] = [
  ["ramya-01", "Name in lights", "Her name across the LED wall and a flame jet on cue. Waited for both in one frame.", true],
  ["ramya-02", "Fan of beams", "Shot from the centre line so the beams open out symmetrically behind her."],
  ["ramya-03", "Mid-line", "Warm key on the face, cool spill everywhere else."],
  ["ramya-04", "Reach", "Mic up, sunglasses on, a single blue spot cutting through the haze.", true],
  ["ramya-05", "Both hands up", "The crowd copied this a second later."],
  ["ramya-06", "Under the spots", "Three overhead spots, held in the corners of the frame."],
  ["ramya-07", "Embers", "Low angle into the warm wash, the rig lights reading as embers."],
  ["ramya-08", "Cold fire", "A spark fountain on the downbeat, exposed for the sparks."],
];

const concertCaptions: [string, string, string, boolean?][] = [
  ["concert-01", "VIT Chennai main stage", "The full rig in one frame: the stage, the screen and the performer at the front.", true],
  ["concert-02", "Blue hour", "A single singer under a wash of blue beams."],
  ["concert-03", "Orange room", "Backlit in amber with the beams breaking out of the frame."],
  ["concert-04", "Hands up", "Shot from the pit so the crowd frames the stage."],
  ["concert-05", "Haze", "Smoke, beams and a full crowd, exposed for the stage."],
  ["concert-06", "Sparks", "Spark fountains either side as the chorus lands.", true],
  ["concert-07", "Prism", "Shot through the light so the flare does the framing."],
  ["concert-08", "Neon", "Pink and blue LED panels behind a warm-lit singer."],
  ["concert-09", "Mono", "One frame in black and white, where the beams read as lines."],
  ["concert-10", "Bharatanatyam", "Two dancers mid-move against the projection wall."],
  ["concert-11", "Solo", "A dancer in a held pose, green and red stage light either side."],
];

export const vibranceFrames: Frame[] = vibranceCaptions.map(([id, title, caption, pick]) => ({
  id,
  title,
  caption,
  pick,
  ...photoFiles[id],
}));

const build = (list: [string, string, string, boolean?][]): Frame[] =>
  list.map(([id, title, caption, pick]) => ({ id, title, caption, pick, ...photoFiles[id] }));

export const ramyaFrames = build(ramyaCaptions);
export const concertFrames = build(concertCaptions);

export const filmEdge = {
  vibrance: "VIBRANCE · MAIN STAGE · SONY A7 III · 70–200 F2.8",
  ramya: "VIBRANCE · RAMYA RAM LIVE",
  concerts: "LIVE · CONCERTS AND STAGE SHOWS · @MSPIXEL.PSD",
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
