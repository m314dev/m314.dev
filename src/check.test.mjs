// Checks the port in check.ts against what m314ss v0.1.0 itself returned for the
// same data (stored in m314ss-sintel.json). Run: node src/check.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { slide, verdict } from './check.ts';

const run = JSON.parse(readFileSync(new URL('./data/m314ss-sintel.json', import.meta.url)));
for (const key of ['own', 'other']) {
  const s = run[key];
  const r = slide(s.cues, run.onsets, run.duration);
  assert.ok(Math.abs(r.sigma - s.sigma) < 0.01, `${key} sigma ${r.sigma} vs ${s.sigma}`);
  assert.ok(Math.abs(r.lift - s.lift) < 0.001, `${key} lift ${r.lift} vs ${s.lift}`);
  assert.ok(Math.abs(r.offset - s.offset) < 0.01, `${key} offset ${r.offset} vs ${s.offset}`);
  console.log(key, verdict(r, s.file, run.minSigma, run.minLift).line);
}
// pushed 30 s late, the own subtitle is found 30 s early
const pushed = slide(run.own.cues.map((c) => c + 30), run.onsets, run.duration);
console.log('own +30s', verdict(pushed, run.own.file, run.minSigma, run.minLift).line);

// a rejection names the gate that failed, never one that passed
const other = slide(run.other.cues, run.onsets, run.duration);
assert.match(verdict(other, run.other.file, 4, 0.25).line, /lift 18 pts, need 25/);
assert.match(verdict(other, run.other.file, 6.5, 0.05).line, /sigma 4\.4, need 6\.5/);
