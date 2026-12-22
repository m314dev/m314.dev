// The decision m314ss v0.1.0 makes (align.go: curve, slide, refine, Matched), ported
// line for line so the page can re-run it on the cue starts and speech onsets m314ss
// found in Sintel. Scale is fixed at 1: on this film no frame-rate ratio wins.
// `node src/check.test.mjs` checks it against what the Go library printed.
export const TOL = 0.35;
export const STEP = 0.05;
const STEPS = Math.round(120 / STEP);
export const N = 2 * STEPS + 1;
export const offsetAt = (k: number) => (k - STEPS) * STEP;

const lowerBound = (a: number[], x: number) => {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (a[m] < x) lo = m + 1;
    else hi = m;
  }
  return lo;
};
const hit = (on: number[], t: number) => {
  const i = lowerBound(on, t - TOL);
  return i < on.length && on[i] <= t + TOL;
};

export function curve(cues: number[], on: number[], dur: number) {
  const minJudged = Math.max(20, Math.floor(cues.length / 10));
  const rates = new Float64Array(N);
  for (let k = 0; k < N; k++) {
    const off = offsetAt(k);
    let hits = 0, judged = 0;
    for (const c of cues) {
      const t = c + off;
      if (t < 0 || t >= dur) continue;
      judged++;
      if (hit(on, t)) hits++;
    }
    rates[k] = judged >= minJudged ? hits / judged : NaN;
  }
  return rates;
}

function refine(cues: number[], offset: number, on: number[], dur: number) {
  for (let round = 0; round < 3; round++) {
    const d: number[] = [];
    for (const c of cues) {
      const t = c + offset;
      if (t < 0 || t >= dur) continue;
      let best = Infinity;
      for (let i = lowerBound(on, t - TOL); i < on.length && on[i] <= t + TOL; i++) {
        if (Math.abs(on[i] - t) < Math.abs(best)) best = on[i] - t;
      }
      if (best !== Infinity) d.push(best);
    }
    if (d.length < 20) return offset;
    d.sort((a, b) => a - b);
    offset += d[d.length >> 1];
  }
  return offset;
}

export type Result = { rates: Float64Array; judged: number; offset: number; hit: number; base: number; sd: number; sigma: number; lift: number };

export function slide(cues: number[], on: number[], dur: number): Result {
  const rates = curve(cues, on, dur);
  let best = -1, sum = 0, sumSq = 0, n = 0, first = 0, last = 0, inRun = false;
  for (let k = 0; k < N; k++) {
    const rate = rates[k], off = offsetAt(k), prev = inRun;
    inRun = false;
    if (Number.isNaN(rate)) continue;
    if (rate > best) { best = rate; first = last = off; inRun = true; }
    else if (rate === best && prev) { last = off; inRun = true; }
    sum += rate; sumSq += rate * rate; n++;
  }
  const judged = cues.filter((c) => c >= 0 && c < dur).length;
  if (!n) return { rates, judged, offset: 0, hit: 0, base: 0, sd: 0, sigma: 0, lift: 0 };
  const base = sum / n, sd = Math.sqrt(Math.max(sumSq / n - base * base, 0));
  const offset = refine(cues, (first + last) / 2, on, dur);
  return { rates, judged, offset, hit: best, base, sd, sigma: sd > 0 ? (best - base) / sd : 0, lift: best - base };
}

// what the command line prints, from cmd/m314ss/main.go. One difference: the command line names sigma
// for every rejection, and here the lift gate moves too, so a rejection names the gate that failed.
export function verdict(r: Result, file: string, minSigma: number, minLift: number) {
  const clears = r.sigma >= minSigma;
  const ok = clears && r.lift >= minLift;
  const why = clears
    ? `lift ${Math.floor(r.lift * 100)} pts, need ${Math.round(minLift * 100)}`
    : `sigma ${r.sigma.toFixed(1)}, need ${minSigma.toFixed(1)}`;
  const fix = `${r.offset < 0 ? '-' : '+'}${Math.abs(r.offset).toFixed(2)}s`;
  return {
    ok,
    fix,
    line: ok
      ? `${file.replace(/\.srt$/, '.synced.srt')}  (sigma ${r.sigma.toFixed(1)}, ${fix})`
      : `subtitle does not fit this video (${why})`,
  };
}

// the search drawn as a line: the best rate in each of 600 columns, on a 0 to 80% scale
export const CW = 600, CH = 200;
const TOP = 0.8;
const cy = (rate: number) => CH - 8 - (Math.min(rate, TOP) / TOP) * (CH - 24);
export function chart(r: Result, minSigma: number) {
  const pts: string[] = [];
  for (let x = 0; x < CW; x++) {
    let m = NaN;
    for (let k = Math.floor((x * N) / CW); k < Math.floor(((x + 1) * N) / CW); k++) {
      const v = r.rates[k];
      if (v > m || Number.isNaN(m)) m = v;
    }
    if (!Number.isNaN(m)) pts.push(`${x},${cy(m).toFixed(1)}`);
  }
  return {
    points: pts.join(' '),
    peakX: ((r.offset + 120) / 240) * CW,
    peakY: cy(r.hit),
    baseY: cy(r.base),
    gateY: cy(r.base + minSigma * r.sd),
  };
}

// numbers as the page shows them, with a real minus sign
export const signed = (x: number, digits: number) => `${x < 0 ? '−' : '+'}${Math.abs(x).toFixed(digits)}`;
