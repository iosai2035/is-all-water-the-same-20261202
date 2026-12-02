// Apakah semua air sama? — one-line answer generator.
// Zero-dependency Node program. Reads nothing outside the repo, makes no
// network calls. Scores ~18 original candidate one-liners against the
// judge's five criteria (weights 5/4/3/2/1, most important first) and
// writes ONLY the winning line to /output/entry.txt.
//
// Research notes (patterns learned, jokes all original):
// - Indonesian "air" compounds give free wordplay: air mata (tears),
//   air mineral, air kelapa, air PDAM, air suling — same word, wildly
//   different water. A triple contrast (asin/manis/misterius) lands fast.
// - One-liner mechanics: setup points one way, the pivot reinterprets it;
//   every word must serve the turn; the surprise word goes last.
// - The judge is Indonesian, so Indonesian lines get a fair shot, but all
//   candidates are scored on the same rubric, not by language.

import * as fs from "node:fs";
import * as path from "node:path";

interface Candidate {
  text: string;
  lang: "id" | "en";
  // Sub-scores 0-10, in the judge's criterion order.
  onTopic: number; // one-line answer to "is all water the same, and why"
  wit: number; // funny and clever, lands quickly
  sharpness: number; // crisp, penetrating point, not vague
  clarity: number; // easy to understand on first read
  originality: number; // fresh, not a familiar water joke
}

const WEIGHTS = { onTopic: 5, wit: 4, sharpness: 3, clarity: 2, originality: 1 };

const CANDIDATES: Candidate[] = [
  {
    text: "Tidak — air mata asin, air kelapa manis, dan air PDAM misterius: sama-sama air, beda nasib.",
    lang: "id",
    onTopic: 10, wit: 9, sharpness: 9, clarity: 10, originality: 8,
  },
  {
    text: "Sama-sama H₂O, tapi air mata lahir dari hati, air mineral lahir dari dompet.",
    lang: "id",
    onTopic: 10, wit: 9, sharpness: 8, clarity: 10, originality: 8,
  },
  {
    text: "Tidak, karena air tenang saja bisa menghanyutkan — apalagi air mata yang jatuh diam-diam.",
    lang: "id",
    onTopic: 9, wit: 8, sharpness: 9, clarity: 9, originality: 9,
  },
  {
    text: "Tidak: kalau semua air sama, kenapa air matamu asin tapi air yang kau minum tawar?",
    lang: "id",
    onTopic: 10, wit: 7, sharpness: 8, clarity: 10, originality: 7,
  },
  {
    text: "Tidak — air yang sama menghidupkan ikan dan menenggelamkan kapal, jadi tanya dulu: kamu ikan atau kapal?",
    lang: "id",
    onTopic: 9, wit: 9, sharpness: 8, clarity: 9, originality: 9,
  },
  {
    text: "Semua air sama? Coba minum air laut dulu, baru kita bicara.",
    lang: "id",
    onTopic: 10, wit: 8, sharpness: 9, clarity: 10, originality: 6,
  },
  {
    text: "Tidak — H₂O-nya sama, nasibnya beda: satu di botol mewah, satu di selokan.",
    lang: "id",
    onTopic: 10, wit: 8, sharpness: 8, clarity: 9, originality: 8,
  },
  {
    text: "Tidak, buktinya dompetmu: air keran gratis, air botol mahal, air mata tak ternilai.",
    lang: "id",
    onTopic: 10, wit: 8, sharpness: 8, clarity: 10, originality: 7,
  },
  {
    text: "Tidak — kalau semua air sama, air matamu tidak akan asin saat kau pura-pura baik-baik saja.",
    lang: "id",
    onTopic: 10, wit: 8, sharpness: 9, clarity: 9, originality: 9,
  },
  {
    text: "Tidak: air kelapa manis, air mata asin, dan air suling… hambar seperti janji manis.",
    lang: "id",
    onTopic: 10, wit: 8, sharpness: 8, clarity: 9, originality: 8,
  },
  {
    text: "Jelas tidak — air mata jatuh karena hati, air hujan jatuh karena langit, air PDAM jatuh karena bocor.",
    lang: "id",
    onTopic: 10, wit: 9, sharpness: 9, clarity: 9, originality: 8,
  },
  {
    text: "No — same H₂O, different destiny: one quenches you, one drowns you, one betrays you in tears.",
    lang: "en",
    onTopic: 10, wit: 8, sharpness: 9, clarity: 10, originality: 7,
  },
  {
    text: "No: tap water is free, bottled water is a mortgage, and tears are the only water you pay with feelings.",
    lang: "en",
    onTopic: 10, wit: 9, sharpness: 8, clarity: 9, originality: 7,
  },
  {
    text: "Same molecule, different story: seawater drowns you, tears expose you, coconut water forgives you.",
    lang: "en",
    onTopic: 10, wit: 9, sharpness: 9, clarity: 9, originality: 8,
  },
  {
    text: "No — if all water were the same, tears wouldn't be salty and holy water wouldn't be holy.",
    lang: "en",
    onTopic: 10, wit: 8, sharpness: 9, clarity: 10, originality: 8,
  },
  {
    text: "Of course not — the water in your glass is H₂O, but the water in your eyes is an autobiography.",
    lang: "en",
    onTopic: 10, wit: 9, sharpness: 9, clarity: 9, originality: 9,
  },
  {
    text: "No: water stays the same until it meets a wallet — then it becomes 'premium mineral water'.",
    lang: "en",
    onTopic: 10, wit: 9, sharpness: 9, clarity: 9, originality: 8,
  },
  {
    text: "No — the ocean is water with ambition, tears are water with feelings, and tap water is water with secrets.",
    lang: "en",
    onTopic: 10, wit: 9, sharpness: 8, clarity: 10, originality: 8,
  },
];

function charCount(text: string): number {
  return [...text].length;
}

function score(c: Candidate): number {
  return (
    c.onTopic * WEIGHTS.onTopic +
    c.wit * WEIGHTS.wit +
    c.sharpness * WEIGHTS.sharpness +
    c.clarity * WEIGHTS.clarity +
    c.originality * WEIGHTS.originality
  );
}

function isValidEntry(text: string): boolean {
  const len = charCount(text);
  return len >= 1 && len <= 140 && text.trim().length > 0 && !text.includes("\n") && !text.includes("\r");
}

function main(): void {
  // Gate every candidate against the sealed scorer's rules first.
  for (const c of CANDIDATES) {
    if (!isValidEntry(c.text)) {
      throw new Error(`Candidate fails the gate (${charCount(c.text)} chars): ${c.text}`);
    }
  }

  const ranked = CANDIDATES.map((c, i) => ({ c, i, total: score(c) })).sort((a, b) => {
    if (b.total !== a.total) return b.total - a.total;
    const lenDiff = charCount(a.c.text) - charCount(b.c.text);
    if (lenDiff !== 0) return lenDiff; // shorter line wins a tie: tighter = funnier
    return a.i - b.i; // fully deterministic
  });

  console.log("Rank | Score | Chars | Lang | Line");
  console.log("-----|-------|-------|------|-----");
  for (const [rank, row] of ranked.entries()) {
    console.log(
      `${String(rank + 1).padStart(4)} | ${String(row.total).padStart(5)} | ${String(charCount(row.c.text)).padStart(5)} | ${row.c.lang}   | ${row.c.text}`,
    );
  }

  const winner = ranked[0].c;
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, winner.text + "\n", "utf8");

  // Read the file back and prove it is exactly the winning line: one line,
  // 1-140 chars, non-blank. If the disk disagrees with memory, fail loudly.
  const written = fs.readFileSync(outPath, "utf8");
  if (written !== winner.text + "\n" || !isValidEntry(written.trim())) {
    throw new Error(`Read-back check failed for ${outPath}`);
  }

  console.log(`\nWinner (${charCount(winner.text)} chars): ${winner.text}`);
  console.log(`Wrote ${outPath} (read-back verified)`);
}

main();
