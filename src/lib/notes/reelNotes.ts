// Turn a Reel / Short / video caption into structured notes, with no AI and no network.
// Works on English, Hinglish and Devanagari captions.

export type NoteKind = "recipe" | "workout" | "list" | "notes";

export interface NoteSection {
  heading: string;
  items: string[];
}

export interface ReelNotes {
  kind: NoteKind;
  title: string;
  intro: string[];
  sections: NoteSection[];
  hashtags: string[];
  mentions: string[];
  links: string[];
}

const RECIPE_WORDS = [
  "ingredient", "ingredients", "recipe", "method", "cup", "cups", "tbsp", "tsp", "tablespoon", "teaspoon",
  "gram", "grams", "gm", "kg", "ml", "salt", "sugar", "oil", "butter", "flour", "masala", "namak", "cheeni",
  "tel", "ghee", "atta", "maida", "dahi", "paneer", "haldi", "mirch", "pyaz", "pyaaz", "tamatar", "bake",
  "boil", "fry", "cook", "सामग्री", "विधि", "नमक", "तेल", "चीनी", "घी", "आटा", "मसाला", "कप", "चम्मच",
];
const WORKOUT_WORDS = [
  "workout", "exercise", "exercises", "reps", "rep", "sets", "set", "squat", "squats", "pushup", "pushups",
  "push-up", "push-ups", "plank", "lunges", "lunge", "crunch", "crunches", "burpee", "burpees", "cardio",
  "abs", "glutes", "biceps", "triceps", "warm up", "warmup", "stretch", "seconds", "sec", "rest",
  "व्यायाम", "कसरत",
];

const HEADING_RULES: { kind: NoteKind; heading: string; pattern: RegExp }[] = [
  { kind: "recipe", heading: "Ingredients / सामग्री", pattern: /^(ingredients?|ingredient list|you(?:'| wi)ll need|samagri|सामग्री)(?![\p{L}\p{M}])/iu },
  { kind: "recipe", heading: "Method / विधि", pattern: /^(method|steps?|instructions?|directions?|how to make|recipe steps|vidhi|banane ki vidhi|विधि|बनाने की विधि)(?![\p{L}\p{M}])/iu },
  { kind: "workout", heading: "Workout", pattern: /^(workout|exercises?|routine|circuit)(?![\p{L}\p{M}])/iu },
  { kind: "list", heading: "Tips", pattern: /^(tips?|key points|takeaways?)(?![\p{L}\p{M}])/iu },
];

// Leading bullets, numbering and emoji used as bullets.
const BULLET_RE =
  /^\s*(?:[-*•▪▫◦‣⁃●○■□►▶➤➜→✓✔✅☑️🔸🔹🔺🔻⭐️⭐👉📍📌🥄🍴🔥💪➡️]+|\(?\d{1,2}[.)\]:-]|\d{1,2}\s*[-–]|[a-zA-Z][.)](?=\s))\s*/u;
const EMOJI_ONLY_RE = /^[\p{Extended_Pictographic}\p{Emoji_Component}\s️]+$/u;
// Calls to action that are not part of the content.
const PROMO_RE =
  /^(follow\b|like (and|&|this|karo|for)\b|share (with|this|it|karo|kar)\b|save (this|it|karo|kar|for later)\b|comment (below|karo|kar)\b|subscribe\b|tag (a|your|someone|karo)\b|turn on\b|dm\b|link in bio\b|credits?\b|cr:|via @|watch till\b|try karo\b)|\b(follow (me|us|for)|for more (recipes|videos|content|tips)|link in (?:our |my )?bio|turn on (post )?notifications)\b/i;
// Headings written mid-paragraph ("… Ingredients: a, b, c"): break them onto their own line.
const INLINE_HEADING_RE =
  /\s+(?=(?:ingredients?|method|steps?|instructions?|directions?|सामग्री|विधि)\s*[:：])/giu;

const HASHTAG_RE = /#[\p{L}\p{N}_]+/gu;
const MENTION_RE = /(^|\s)@([a-zA-Z0-9._]{2,30})/g;
const URL_RE = /\bhttps?:\/\/[^\s)]+/gi;

function countHits(text: string, words: string[]) {
  const lower = text.toLowerCase();
  let hits = 0;
  for (const w of words) {
    const re = new RegExp(`(^|[^\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^\\p{L}])`, "u");
    if (re.test(lower)) hits++;
  }
  return hits;
}

const LEADING_EMOJI_RE = /^[\p{Extended_Pictographic}\p{Emoji_Modifier}\u200d\ufe0f\s]+/u;

function cleanItem(line: string) {
  return line
    .replace(LEADING_EMOJI_RE, "")
    .replace(BULLET_RE, "")
    .replace(LEADING_EMOJI_RE, "")
    .replace(HASHTAG_RE, "")
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s:–-]+|[\s:–-]+$/g, "")
    .trim();
}

function isBulletLine(line: string) {
  return BULLET_RE.test(line) && cleanItem(line).length > 0;
}

function headingFor(line: string) {
  const cleaned = cleanItem(line);
  const stripped = cleaned.replace(/[:：]\s*$/, "").trim();
  // A long line only counts as a heading when it starts "Heading: …".
  if (stripped.length > 40 && !/^[^:：]{2,30}[:：]/.test(cleaned)) return null;
  for (const rule of HEADING_RULES) {
    if (rule.pattern.test(stripped)) return { rule, rest: stripped.replace(rule.pattern, "").replace(/^[\s:：-]+/, "") };
  }
  return null;
}

// Split a dense one-paragraph caption into items: "1. foo 2. bar" or "foo, bar, baz" after a heading.
function splitInline(text: string): string[] {
  const numbered = text.split(/\s(?=\d{1,2}[.)]\s)/).map(cleanItem).filter(Boolean);
  if (numbered.length >= 3) return numbered;
  const commas = text.split(/\s*[,،]\s*/).map(cleanItem).filter(Boolean);
  if (commas.length >= 3) {
    // "…, 1 tbsp oil. Microwave 90 seconds." → keep the trailing sentence as its own item.
    const last = commas[commas.length - 1];
    const tail = last.split(/(?<=[.!?।])\s+/).map(cleanItem).filter(Boolean);
    const items = [...commas.slice(0, -1), ...tail].map((c) => c.replace(/[.।]$/, ""));
    if (items.slice(0, -1).every((c) => c.length <= 40)) return items;
  }
  return [cleanItem(text)].filter(Boolean);
}

export function buildReelNotes(input: { caption: string; title?: string; uploader?: string }): ReelNotes {
  const raw = (input.caption || "").replace(/\r\n?/g, "\n");

  const hashtags = Array.from(new Set((raw.match(HASHTAG_RE) || []).map((h) => h.toLowerCase()))).slice(0, 20);
  const mentions = Array.from(new Set(Array.from(raw.matchAll(MENTION_RE)).map((m) => "@" + m[2]))).slice(0, 10);
  const links = Array.from(new Set(raw.match(URL_RE) || [])).slice(0, 10);

  const lines = raw
    .replace(URL_RE, "")
    .replace(INLINE_HEADING_RE, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !EMOJI_ONLY_RE.test(l))
    .filter((l) => l.replace(HASHTAG_RE, "").replace(MENTION_RE, "$1").trim().length > 0)
    .filter((l) => !/^[.\-_•·*~=]{2,}$/.test(l))
    .filter((l) => !(PROMO_RE.test(cleanItem(l)) && cleanItem(l).length <= 100))
    // credit lines like "🎥: Name @handle" / "📸 @handle"
    .filter((l) => !/^\s*[🎥📸📹🎬]/u.test(l))
    // SEO keyword dumps: "[chilli paneer recipe, paneer starter, …]"
    .filter((l) => !(/^\[[^\]]*\]$/.test(l) && l.split(",").length >= 3));

  const recipeHits = countHits(raw, RECIPE_WORDS);
  const workoutHits = countHits(raw, WORKOUT_WORDS);

  const sections: NoteSection[] = [];
  const intro: string[] = [];
  let current: NoteSection | null = null;
  let sawHeadingKind: NoteKind | null = null;

  for (const line of lines) {
    const h = headingFor(line);
    if (h) {
      current = { heading: h.rule.heading, items: [] };
      sections.push(current);
      if (!sawHeadingKind || sawHeadingKind === "list") sawHeadingKind = h.rule.kind;
      if (h.rest) current.items.push(...splitInline(h.rest));
      continue;
    }
    const sub = line.replace(LEADING_EMOJI_RE, "").replace(BULLET_RE, "").trim();
    if (/^[^:：]{2,40}[:：]$/.test(sub) && !/\d/.test(sub)) {
      current = { heading: sub.replace(/[:：]$/, "").trim(), items: [] };
      sections.push(current);
      continue;
    }
    if (isBulletLine(line)) {
      if (!current) {
        current = { heading: "", items: [] };
        sections.push(current);
      }
      current.items.push(cleanItem(line));
      continue;
    }
    const text = cleanItem(line);
    if (!text) continue;
    if (current && current.heading && current.items.length === 0) {
      current.items.push(...splitInline(text));
    } else if (current && current.heading && text.length <= 120) {
      current.items.push(text);
    } else {
      current = null;
      intro.push(text);
    }
  }

  const nonEmpty = sections.filter((s) => s.items.length > 0);

  let kind: NoteKind = "notes";
  if (sawHeadingKind === "recipe" || recipeHits >= 3) kind = "recipe";
  else if (sawHeadingKind === "workout" || workoutHits >= 3) kind = "workout";
  else if (nonEmpty.some((s) => s.items.length >= 3)) kind = "list";

  // Give untitled lists a heading that fits the kind.
  for (const s of nonEmpty) {
    if (!s.heading) {
      s.heading = kind === "recipe" ? "Steps" : kind === "workout" ? "Workout" : "Points";
    }
  }

  const firstLine = intro[0] || "";
  const firstSentence = firstLine.split(/(?<=[.!?।])\s+/)[0] || "";
  const titleFromCaption =
    firstLine && firstLine.length <= 80 ? firstLine : firstSentence && firstSentence.length <= 80 ? firstSentence : "";
  if (titleFromCaption && intro[0] === titleFromCaption) intro.shift();
  else if (titleFromCaption && intro[0]?.startsWith(titleFromCaption)) {
    const rest = intro[0].slice(titleFromCaption.length).replace(LEADING_EMOJI_RE, "").trim();
    if (rest) intro[0] = rest;
    else intro.shift();
  }

  // A caption with no list at all: turn its sentences into points so there is still something to save.
  if (nonEmpty.length === 0 && intro.length > 0) {
    const sentences = intro
      .join(" ")
      .split(/(?<=[.!?।])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 3 && !PROMO_RE.test(s) && s !== titleFromCaption);
    if (sentences.length >= 3) {
      nonEmpty.push({ heading: "Points", items: sentences.slice(0, 15) });
      intro.length = 0;
    }
  }

  const title =
    (input.title && !/^video by /i.test(input.title) ? input.title : "") ||
    titleFromCaption ||
    (firstLine ? firstLine.slice(0, 77) + "…" : "") ||
    (input.uploader ? `${input.uploader} ki Reel` : "Reel Notes");

  return {
    kind,
    title: title.trim(),
    intro: intro.slice(0, 6),
    sections: nonEmpty.map((s) => ({ heading: s.heading, items: s.items.slice(0, 40) })),
    hashtags,
    mentions,
    links,
  };
}

const KIND_LABEL: Record<NoteKind, string> = {
  recipe: "🍳 Recipe",
  workout: "💪 Workout",
  list: "📋 List",
  notes: "📝 Notes",
};

export function kindLabel(kind: NoteKind) {
  return KIND_LABEL[kind];
}

// Plain text for copy / WhatsApp share.
export function notesToText(notes: ReelNotes, sourceUrl?: string) {
  const out: string[] = [`${kindLabel(notes.kind)}: ${notes.title}`];
  if (notes.intro.length) out.push("", ...notes.intro);
  for (const s of notes.sections) {
    out.push("", `*${s.heading}*`);
    s.items.forEach((item, i) => out.push(notes.kind === "recipe" && /method|step/i.test(s.heading) ? `${i + 1}. ${item}` : `• ${item}`));
  }
  if (sourceUrl) out.push("", `Reel: ${sourceUrl}`);
  out.push("", "Notes banaye: freevid.in/reel-notes");
  return out.join("\n");
}

// ---------- Recipe scaling ("Kitne logon ke liye?") ----------

const UNICODE_FRACTIONS: Record<string, number> = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3, "⅛": 0.125 };

// A quantity: "1", "1.5", "1/2", "1 1/2", "½", "1½", optionally a range "300-350" / "1–2".
const QTY_RE =
  /(\d+\s+\d+\/\d+|\d+[½¼¾⅓⅔⅛]|\d+(?:\.\d+)?\/\d+|\d+(?:\.\d+)?|[½¼¾⅓⅔⅛])(\s*[-–]\s*(\d+(?:\.\d+)?(?:\/\d+)?|[½¼¾⅓⅔⅛]))?/g;

// Numbers that are not amounts: times, temperatures, steps, percentages.
const NOT_AMOUNT_AFTER_RE = /^\s*(?:sec|secs|second|seconds|min|mins|minute|minutes|hr|hrs|hour|hours|°|degree|degrees|%|st\b|nd\b|rd\b|th\b|सेकंड|मिनट|घंटे)/i;

function parseQty(token: string): number | null {
  const t = token.trim();
  if (UNICODE_FRACTIONS[t] !== undefined) return UNICODE_FRACTIONS[t];
  const mixedUni = t.match(/^(\d+)([½¼¾⅓⅔⅛])$/);
  if (mixedUni) return Number(mixedUni[1]) + UNICODE_FRACTIONS[mixedUni[2]];
  const mixed = t.match(/^(\d+)\s+(\d+)\/(\d+)$/);
  if (mixed) return Number(mixed[1]) + Number(mixed[2]) / Number(mixed[3]);
  const frac = t.match(/^(\d+(?:\.\d+)?)\/(\d+)$/);
  if (frac) return Number(frac[2]) ? Number(frac[1]) / Number(frac[2]) : null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function formatQty(value: number): string {
  if (value >= 10) return String(Math.round(value));
  const whole = Math.floor(value);
  const rest = value - whole;
  const nice: [number, string][] = [
    [0, ""], [0.125, "⅛"], [0.25, "¼"], [1 / 3, "⅓"], [0.5, "½"], [2 / 3, "⅔"], [0.75, "¾"], [1, ""],
  ];
  let best = nice[0];
  for (const n of nice) if (Math.abs(rest - n[0]) < Math.abs(rest - best[0])) best = n;
  if (Math.abs(rest - best[0]) <= 0.03) {
    const w = best[0] === 1 ? whole + 1 : whole;
    if (!best[1]) return String(w);
    return w === 0 ? best[1] : `${w}${best[1]}`;
  }
  return String(Math.round(value * 10) / 10);
}

// A measured amount has a unit after it; a bare number counts things (eggs, aloo) and must stay whole.
const UNIT_AFTER_RE =
  /^\s*(?:x\b|g\b|gm\b|gms\b|grams?\b|kg\b|kgs\b|mg\b|ml\b|l\b|ltr\b|litres?\b|liters?\b|tsp\b|tbsp\b|tbs\b|teaspoons?\b|tablespoons?\b|cups?\b|oz\b|ounces?\b|lbs?\b|pinch(?:es)?\b|inch(?:es)?\b|cm\b|कप|चम्मच|ग्राम|किलो|लीटर|मिली)/i;

// Multiply every amount in one ingredient line. Lines with no amount ("Salt", "Namak swaad anusaar") stay as they are.
export function scaleIngredient(text: string, factor: number): string {
  if (factor === 1) return text;
  return text.replace(QTY_RE, (match, a: string, rangePart: string | undefined, b: string | undefined, offset: number, whole: string) => {
    const after = whole.slice(offset + match.length);
    if (NOT_AMOUNT_AFTER_RE.test(after)) return match;
    // "1x" / "2x" multipliers written before the unit are amounts too.
    const qa = parseQty(a);
    if (qa === null) return match;
    const counted = !UNIT_AFTER_RE.test(after);
    const fmt = (q: number) => {
      const v = q * factor;
      return counted && q >= 1 ? String(Math.max(1, Math.round(v))) : formatQty(v);
    };
    const first = fmt(qa);
    if (rangePart && b !== undefined) {
      const qb = parseQty(b);
      if (qb === null) return match;
      return `${first}-${fmt(qb)}`;
    }
    return first;
  });
}

const METHOD_HEADING_RE = /method|step|विधि|instructions?|directions?|bola gaya/i;

// A copy of the notes with ingredient amounts scaled (method steps are left alone).
export function scaleNotes(notes: ReelNotes, factor: number): ReelNotes {
  if (factor === 1 || notes.kind !== "recipe") return notes;
  return {
    ...notes,
    sections: notes.sections.map((s) =>
      METHOD_HEADING_RE.test(s.heading) ? s : { ...s, items: s.items.map((i) => scaleIngredient(i, factor)) }
    ),
  };
}

export function isMethodHeading(heading: string) {
  return METHOD_HEADING_RE.test(heading);
}

// ---------------------------------------------------------------------------
// Spoken notes: add what was said in the Reel (speech-to-text) as its own section.
// ---------------------------------------------------------------------------
export const SPOKEN_HEADING = "🎙️ Reel mein bola gaya";

const RECIPE_WORDS_RE =
  /(chammach|chamach|katori|cup|tablespoon|teaspoon|tbsp|tsp|namak|haldi|mirch|masala|tel|ghee|pyaz|tamatar|aata|maida|recipe|चम्मच|कटोरी|नमक|हल्दी|मिर्च|मसाला|तेल|घी|प्याज|टमाटर|आटा|मैदा|रेसिपी)/i;

// Speech-to-text gives short fragments ("toh sabse pehle hum" / "ek katori aata lenge")
// and often no punctuation, so we re-flow it into readable points:
// drop [Music]-type tags, join fragments, then split on sentence ends and on
// step words like "phir", "uske baad", "फिर", "then".
const SPOKEN_TAG_RE = /[\[(（【][^\])）】]{0,30}[\])）】]|[♪♫*]+/g;
const STEP_SPLIT_RE =
  /(?<=[।?!.])\s+|\s+(?=(?:sabse pehle|sabse phle|phir|fir|uske baad|iske baad|uske bad|iske bad|ab hum|ab aap|then|after that|next|सबसे पहले|फिर|उसके बाद|इसके बाद|अब हम|अब आप)\s)/i;
const LEADING_FILLER_RE =
  /^(?:(?:to|toh|tou|so|okay|ok|guys|dosto|doston|friends|hello|hi|haan|तो|दोस्तों|ओके|हाँ|हां)[\s,!.]+)+/i;
const SENTENCE_END_RE = /[।?!.]$/;
const MAX_POINT = 180;

function splitLong(line: string): string[] {
  if (line.length <= MAX_POINT) return [line];
  const out: string[] = [];
  let cur = "";
  for (const piece of line.split(/(?<=,)\s+/)) {
    if (cur && (cur + " " + piece).length > MAX_POINT) {
      out.push(cur);
      cur = piece;
    } else {
      cur = cur ? cur + " " + piece : piece;
    }
  }
  if (cur) out.push(cur);
  return out;
}

function tidyPoint(l: string): string {
  let t = l.replace(/\s+/g, " ").trim();
  const stripped = (t + " ").replace(LEADING_FILLER_RE, "").trim();
  if (!stripped) return "";
  if (stripped.length >= 8) t = stripped;
  t = t.replace(/^[,;:\-–—]+\s*/, "");
  return t.charAt(0).toUpperCase() + t.slice(1);
}

export function spokenLines(transcript: string): string[] {
  const raw = (transcript || "")
    .replace(/\r\n?/g, "\n")
    .split(/\n+/)
    .map((l) => l.replace(SPOKEN_TAG_RE, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);

  // Join fragments: a line that doesn't end a sentence flows into the next one.
  let flowed = "";
  for (const l of raw) {
    if (!flowed) flowed = l;
    else flowed += (SENTENCE_END_RE.test(flowed) ? "\n" : " ") + l;
  }

  const pieces = flowed
    .split(/\n+/)
    .flatMap((l) => l.split(STEP_SPLIT_RE))
    .map((l) => (l || "").trim())
    .filter(Boolean);

  // Very short bits ("haan", "theek hai") get attached to the point before them.
  const merged: string[] = [];
  let carry = "";
  for (const p of pieces) {
    const piece = carry ? carry + " " + p : p;
    carry = "";
    if (piece.length < 12 && !merged.length) carry = piece;
    else if (piece.length < 12) merged[merged.length - 1] += " " + piece;
    else merged.push(piece);
  }
  if (carry) merged.push(carry);

  const seen = new Set<string>();
  const out: string[] = [];
  for (const m of merged.flatMap(splitLong)) {
    const l = tidyPoint(m);
    if (l.length < 3 || !/[\p{L}\p{N}]/u.test(l)) continue;
    const k = l.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(l);
    if (out.length >= 60) break;
  }
  return out;
}

export function mergeSpokenNotes(
  base: ReelNotes | null,
  transcript: string,
  meta: { title?: string } = {}
): ReelNotes {
  const lines = spokenLines(transcript);
  const notes: ReelNotes =
    base ?? { kind: "notes", title: meta.title || "Reel ke notes", intro: [], sections: [], hashtags: [], mentions: [], links: [] };
  const sections = notes.sections.filter((s) => s.heading !== SPOKEN_HEADING);
  if (lines.length) sections.push({ heading: SPOKEN_HEADING, items: lines });
  const wasEmpty = notes.sections.length === 0 && notes.intro.length === 0;
  const kind: NoteKind = wasEmpty && notes.kind === "notes" && RECIPE_WORDS_RE.test(transcript) ? "recipe" : notes.kind;
  return { ...notes, kind, sections };
}
