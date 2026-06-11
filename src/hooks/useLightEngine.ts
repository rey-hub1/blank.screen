import { useEffect, useRef, useState } from 'react';
import type { FrameOutput, Preset } from '../types';

interface UseLightEngineOptions {
  preset: Preset;
  bpm: number;
  baseHsl: [number, number, number];
  paused: boolean;
}

export function useLightEngine({ preset, bpm, baseHsl, paused }: UseLightEngineOptions): FrameOutput {
  const [frame, setFrame] = useState<FrameOutput>(() =>
    preset.render({ time: 0, beatMs: 60000 / bpm, baseHsl }),
  );

  const startRef = useRef(0);
  const pausedAtRef = useRef(0);

  useEffect(() => {
    if (paused) return;
    let raf: number;
    const beatMs = 60000 / bpm;

    const tick = (now: number) => {
      const time = now - startRef.current + pausedAtRef.current;
      setFrame(preset.render({ time, beatMs, baseHsl }));
      raf = requestAnimationFrame(tick);
    };

    startRef.current = performance.now();
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [preset, bpm, baseHsl, paused]);

  useEffect(() => {
    if (paused) {
      pausedAtRef.current += performance.now() - startRef.current;
    }
  }, [paused]);

  return frame;
}
