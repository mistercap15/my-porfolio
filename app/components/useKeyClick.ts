import { useEffect, useRef, useState } from "react";

// A short switch impact followed by a softer keycap rebound.
function strike(context: AudioContext, pitch: number) {
  const duration = 0.095;
  const buffer = context.createBuffer(
    1,
    Math.ceil(context.sampleRate * duration),
    context.sampleRate,
  );
  const samples = buffer.getChannelData(0);
  let previous = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i / buffer.sampleRate;
    const noise = Math.random() * 2 - 1;
    const attack = (noise - previous) * Math.exp(-t * 580);
    previous = noise;
    const ring = (frequency: number, time: number) =>
      Math.sin(2 * Math.PI * frequency * pitch * time);
    const body = (ring(365, t) + 0.52 * ring(1140, t)) * Math.exp(-t * 135);
    const u = t - 0.036;
    const release = u < 0 ? 0 : (noise + ring(790, u)) * Math.exp(-u * 225);
    samples[i] = 0.16 * attack + 0.115 * body + 0.068 * release;
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);
  source.start();
}

export function useKeyClick() {
  const audio = useRef<AudioContext | null>(null);
  const [muted, setMuted] = useState(false);
  useEffect(
    () => () => {
      void audio.current?.close();
      audio.current = null;
    },
    [],
  );
  function click(key: number) {
    if (muted || !window.AudioContext) return;
    try {
      const context = (audio.current ??= new AudioContext({
        latencyHint: "interactive",
      }));
      const pitch = 0.93 + key * 0.013;
      if (context.state === "running") strike(context, pitch);
      else
        void context
          .resume()
          .then(() => {
            if (context.state === "running") strike(context, pitch);
          })
          .catch(() => {});
    } catch {
      // Audio may be unavailable in an embedded browser. Keys still navigate.
    }
  }
  return { muted, toggle: () => setMuted((value) => !value), click };
}
