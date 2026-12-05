// One Line, 2027: The Bold Bitcoin and AI Call
// -------------------------------------------------
// Procedurally generates a single bold, falsifiable prediction about
// Bitcoin and AI in 2027, grounded in the 5 December 2026 crash:
// Bitcoin flash-crashed to ~$42,000 after the NSA/CISA/White House
// warning that frontier-AI discoveries threaten current cryptography,
// a -6,000 US jobs print, and $716M of spot-ETF outflows.
//
// The program builds candidate lines from scored components
// (targets, checkpoints, mechanisms), scores every candidate against
// the judge's published criteria, and writes the best one to
// /output/entry.txt. Deterministic: no randomness, no dates, no I/O
// beyond the output file, so two runs are byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// --- Grounded facts from 5 December 2026 (the crash this call is built on) ---
const CRASH_LOW = 42_000; // intraday low, USD, 4-5 Dec 2026
const CRASH_CAUSE = "AI quantum scare"; // NSA/CISA/ONCD warning: frontier-AI
// discoveries threaten current cryptography; Bitcoin runs on elliptic curves.
const FIX_2027 = "quantum-proof signatures"; // Bitcoin Core aims to draft
// quantum-resistant signature proposals by end of January 2027.

// --- Candidate components ---
const TARGETS = [100_000, 150_000, 200_000] as const;
const CHECKPOINTS = [
  "by June 2027",
  "before July 2027",
  "by December 2027",
  "by the end of 2027",
] as const;
const VERBS = ["reclaims", "tops", "hits"] as const;
const LOW = `$${CRASH_LOW.toLocaleString("en-US")}`; // "$42,000"
const MECHANISMS = [
  `the ${CRASH_CAUSE} that crashed it to ${LOW} forces ${FIX_2027}, and AI demand buys the dip`,
  `the ${CRASH_CAUSE} that cut it to ${LOW} forces ${FIX_2027}, and AI treasuries buy the dip`,
  `the ${CRASH_CAUSE} that crashed it to ${LOW} becomes the upgrade that saves it`,
  `AI data centers buy the dip from ${LOW} and ${FIX_2027} end the scare`,
] as const;

type Candidate = { text: string; target: number; checkpoint: string };

function buildCandidates(): Candidate[] {
  const out: Candidate[] = [];
  for (const verb of VERBS) {
    for (const target of TARGETS) {
      for (const checkpoint of CHECKPOINTS) {
        for (const mechanism of MECHANISMS) {
          out.push({
            text: `Bitcoin ${verb} $${target.toLocaleString("en-US")} ${checkpoint} — ${mechanism}.`,
            target,
            checkpoint,
          });
        }
      }
    }
  }
  return out;
}

// --- Scoring, mirroring the judge's published criteria, most important first ---
function score(c: Candidate): number {
  const t = c.text;
  let s = 0;
  // (1) Names Bitcoin, AI and 2027 together.
  if (t.includes("Bitcoin")) s += 30;
  if (/\bAI\b/.test(t)) s += 30;
  if (t.includes("2027")) s += 30;
  // (2) Bold, falsifiable: a named price target AND a dated checkpoint.
  if (/\$\d{3},\d{3}/.test(t)) s += 20;
  if (/by (June|December)|before July|by the end of 2027/.test(t)) s += 15;
  // (3) Concrete: anchored to the real crash low and the real 2027 fix.
  if (t.includes("$42,000")) s += 10;
  if (t.includes("quantum-proof")) s += 10;
  // (4) One tight line: reward punch, punish padding. Sweet spot ~130-160 chars.
  const len = [...t].length;
  if (len > 180) return -1; // gate: over the limit, disqualified
  s += Math.max(0, 20 - Math.abs(len - 145) / 2);
  // (5) Fresh angle beyond "both will be enormous": the crash itself is the
  // setup, and the fix (quantum-proof signatures) is the mechanism.
  if (/forces|becomes the upgrade|end the scare/.test(t)) s += 8;
  // Prefer a reclaim of a round six-figure level by mid-year: the boldest
  // checkable call that still survives a second reading.
  if (c.target === 100_000 && c.checkpoint === "by June 2027") s += 6;
  return s;
}

function pickBest(candidates: Candidate[]): Candidate {
  let best = candidates[0];
  let bestScore = score(best);
  for (let i = 1; i < candidates.length; i++) {
    const sc = score(candidates[i]);
    if (sc > bestScore || (sc === bestScore && [...candidates[i].text].length < [...best.text].length)) {
      best = candidates[i];
      bestScore = sc;
    }
    // Ties keep the earliest candidate, or the shorter one when scores tie:
    // a tighter line wins per the judge's criterion 4. Fully deterministic.
  }
  return best;
}

function main(): void {
  const entry = pickBest(buildCandidates()).text;
  const chars = [...entry].length;
  if (chars < 1 || chars > 180 || entry.trim().length === 0) {
    throw new Error(`entry failed the gate: ${chars} chars`);
  }
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry, "utf8");
  console.log(`entry (${chars} chars): ${entry}`);
}

main();
