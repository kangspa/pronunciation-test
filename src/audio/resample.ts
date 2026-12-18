// Windowed-sinc resampler. Workers have no OfflineAudioContext, so the
// 44.1 kHz separation output is brought down to 16 kHz here.

const HALF_TAPS = 16;
// Above this many distinct sub-sample offsets the weight table stops paying
// for itself, so odd rate pairs compute their weights per sample instead.
const MAX_PHASES = 4096;

function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

export function resample(input: Float32Array, fromRate: number, toRate: number): Float32Array {
  if (fromRate === toRate) return input.slice();
  const ratio = toRate / fromRate;
  const outLength = Math.floor(input.length * ratio);
  const out = new Float32Array(outLength);
  // Low-pass at the lower Nyquist to avoid aliasing when downsampling.
  const cutoff = Math.min(1, ratio) * 0.95;
  const radius = HALF_TAPS / cutoff;
  // Weight of an input sample `d` samples away from the output position.
  const weight = (d: number) => {
    const x = d * cutoff;
    const sinc = x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x);
    return sinc * (0.5 + 0.5 * Math.cos((Math.PI * d) / radius));
  };
  // Direct form; also handles the ends, where part of the window falls outside the input.
  const direct = (i: number) => {
    const center = i / ratio;
    const start = Math.max(0, Math.ceil(center - radius));
    const end = Math.min(input.length - 1, Math.floor(center + radius));
    let sum = 0;
    let wsum = 0;
    for (let j = start; j <= end; j++) {
      const w = weight(j - center);
      sum += input[j] * w;
      wsum += w;
    }
    return wsum > 0 ? sum / wsum : 0;
  };

  const integral = Number.isInteger(fromRate) && Number.isInteger(toRate);
  const g = integral ? gcd(fromRate, toRate) : 1;
  // Output i sits at input position i * step / phases, so its fractional
  // offset repeats every `phases` outputs (160 for 44.1 kHz -> 16 kHz).
  const phases = toRate / g;
  const step = fromRate / g;
  if (!integral || phases > MAX_PHASES) {
    for (let i = 0; i < outLength; i++) out[i] = direct(i);
    return out;
  }

  // Normalised weights per phase, so the inner loop has no trig calls.
  const first = new Int32Array(phases);
  const count = new Int32Array(phases);
  const offset = new Int32Array(phases);
  const taps: Array<number> = [];
  for (let p = 0; p < phases; p++) {
    const frac = p / phases;
    const lo = Math.ceil(frac - radius);
    const hi = Math.floor(frac + radius);
    const ws: Array<number> = [];
    for (let k = lo; k <= hi; k++) ws.push(weight(k - frac));
    const wsum = ws.reduce((a, b) => a + b, 0);
    first[p] = lo;
    count[p] = ws.length;
    offset[p] = taps.length;
    for (const w of ws) taps.push(w / wsum);
  }
  const table = Float64Array.from(taps);

  const last = input.length - 1;
  for (let i = 0; i < outLength; i++) {
    const pos = i * step;
    const base = Math.floor(pos / phases);
    const p = pos - base * phases;
    const start = base + first[p];
    const n = count[p];
    if (start < 0 || start + n - 1 > last) {
      out[i] = direct(i);
      continue;
    }
    let sum = 0;
    const o = offset[p];
    for (let k = 0; k < n; k++) sum += input[start + k] * table[o + k];
    out[i] = sum;
  }
  return out;
}
