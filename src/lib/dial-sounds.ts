// Synthesized counting sound for the About page's year dial, built from noise
// at runtime so there are no audio files to ship:
// - tick: a dry, quiet click for each small mark that passes under the gold
//   line, like a ratchet on a turning wheel;
// - year: a firmer, slightly lower click with a short woody body when the
//   count reaches a new year.
// Like the bookshelf, everything is noise shaped by a filter and an envelope;
// the pitched part of the year click is short and low, never a note.
// Shares the page's one AudioContext (lib/audio-context.ts), so the page-wide
// mute and volume reach it too.

import { getAudioContext, playerGain, retainAudioContext } from "@/lib/audio-context";

const LEVEL = 0.22;
// A fast glide passes many marks a second. Clicks closer together than this
// are dropped, so a quick sweep is a ratchet texture rather than a buzz.
const MIN_TICK_GAP = 0.028; // seconds

const noise = new WeakMap<AudioContext, AudioBuffer>();

function whiteNoise(ctx: AudioContext) {
  let buffer = noise.get(ctx);
  if (buffer) return buffer;
  const length = Math.ceil(ctx.sampleRate * 0.08);
  buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  noise.set(ctx, buffer);
  return buffer;
}

/** A burst of band-passed noise: `freq` sets how bright, `decay` how long. */
function click(ctx: AudioContext, out: AudioNode, at: number, freq: number, gain: number, decay: number) {
  const src = ctx.createBufferSource();
  src.buffer = whiteNoise(ctx);
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = freq;
  band.Q.value = 1.4;
  const env = ctx.createGain();
  env.gain.setValueAtTime(0, at);
  env.gain.linearRampToValueAtTime(gain, at + 0.0015);
  env.gain.exponentialRampToValueAtTime(0.0001, at + decay);
  src.connect(band).connect(env).connect(out);
  src.start(at);
  src.stop(at + decay + 0.02);
}

export type DialSounds = {
  /** A small mark passed the line. */
  tick(): void;
  /** The count reached a new year. */
  year(): void;
  /** Ask the browser to allow sound; call from a click or key press. */
  wake(): void;
  dispose(): void;
};

export function createDialSounds(): DialSounds {
  const release = retainAudioContext();
  let lastTick = 0;

  const ready = () => {
    const ctx = getAudioContext();
    // until the visitor has clicked or tapped something, browsers keep the
    // context suspended; scrolling alone does not count, so stay silent
    if (!ctx || ctx.state !== "running") return null;
    return { ctx, out: playerGain(ctx, "dial", LEVEL) };
  };

  return {
    tick() {
      const r = ready();
      if (!r) return;
      const now = r.ctx.currentTime;
      if (now - lastTick < MIN_TICK_GAP) return;
      lastTick = now;
      click(r.ctx, r.out, now, 5200, 0.35, 0.018);
    },
    year() {
      const r = ready();
      if (!r) return;
      const now = r.ctx.currentTime;
      lastTick = now;
      click(r.ctx, r.out, now, 2600, 1, 0.05);
      // a short, low body under the click, so the year lands with some weight
      const body = r.ctx.createOscillator();
      body.type = "sine";
      body.frequency.setValueAtTime(420, now);
      body.frequency.exponentialRampToValueAtTime(220, now + 0.06);
      const env = r.ctx.createGain();
      env.gain.setValueAtTime(0, now);
      env.gain.linearRampToValueAtTime(0.35, now + 0.003);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      body.connect(env).connect(r.out);
      body.start(now);
      body.stop(now + 0.1);
    },
    wake() {
      getAudioContext();
    },
    dispose: release,
  };
}
