import type { Preset } from './types';
import { hsl, stepRandom } from './utils/color';

export const presets: Preset[] = [
  {
    id: 'solid',
    name: 'Solid Color',
    description: 'Steady single color, great as a continuous light source.',
    defaultMode: 'fill',
    render: ({ baseHsl }) => {
      const [h, s, l] = baseHsl;
      const color = hsl(h, s, l);
      return { background: color, edgeColors: [color, color, color, color] };
    },
  },
  {
    id: 'rainbow',
    name: 'Rainbow Cycle',
    description: 'Smooth continuous hue rotation across the full spectrum.',
    defaultMode: 'fill',
    render: ({ time, beatMs }) => {
      const period = beatMs * 8;
      const hue = (time / period) * 360;
      const c1 = hsl(hue, 100, 50);
      return {
        background: c1,
        edgeColors: [
          hsl(hue, 100, 55),
          hsl(hue + 90, 100, 55),
          hsl(hue + 180, 100, 55),
          hsl(hue + 270, 100, 55),
        ],
      };
    },
  },
  {
    id: 'pulse',
    name: 'Pulse / Breathing',
    description: 'Gentle breathing brightness on your chosen color.',
    defaultMode: 'fill',
    render: ({ time, beatMs, baseHsl }) => {
      const [h, s] = baseHsl;
      const period = beatMs * 2;
      const phase = (time % period) / period;
      const l = 12 + 38 * (0.5 + 0.5 * Math.sin(phase * Math.PI * 2));
      const color = hsl(h, s, l);
      return { background: color, edgeColors: [color, color, color, color] };
    },
  },
  {
    id: 'strobe',
    name: 'Strobe',
    description: 'Sharp on/off flashes synced to the beat.',
    defaultMode: 'fill',
    render: ({ time, beatMs, baseHsl }) => {
      const [h, s, l] = baseHsl;
      const phase = (time % beatMs) / beatMs;
      const on = phase < 0.18;
      const color = on ? hsl(h, s, Math.max(l, 85)) : hsl(h, s, 4);
      return { background: color, edgeColors: [color, color, color, color] };
    },
  },
  {
    id: 'disco',
    name: 'Disco Flash',
    description: 'Random color flashes on every beat across the corners.',
    defaultMode: 'edge',
    render: ({ time, beatMs }) => {
      const beat = Math.floor(time / beatMs);
      const center = hsl(stepRandom(beat, 1) * 360, 90, 50);
      const edges: [string, string, string, string] = [
        hsl(stepRandom(beat, 11) * 360, 95, 55),
        hsl(stepRandom(beat, 22) * 360, 95, 55),
        hsl(stepRandom(beat, 33) * 360, 95, 55),
        hsl(stepRandom(beat, 44) * 360, 95, 55),
      ];
      return { background: center, edgeColors: edges };
    },
  },
  {
    id: 'police',
    name: 'Police Lights',
    description: 'Alternating red and blue flashes, top vs bottom.',
    defaultMode: 'edge',
    render: ({ time, beatMs }) => {
      const period = beatMs / 2;
      const phase = Math.floor(time / period) % 2;
      const red = hsl(0, 100, 50);
      const blue = hsl(220, 100, 55);
      const off = hsl(0, 0, 2);
      const a = phase === 0 ? red : off;
      const b = phase === 0 ? off : blue;
      return {
        background: phase === 0 ? red : blue,
        edgeColors: [a, a, b, b],
      };
    },
  },
  {
    id: 'fire',
    name: 'Fire Flicker',
    description: 'Warm, organic flickering flames.',
    defaultMode: 'fill',
    render: ({ time }) => {
      const flicker =
        Math.sin(time / 60) * 0.3 +
        Math.sin(time / 130 + 2) * 0.4 +
        Math.sin(time / 47 + 5) * 0.3;
      const hue = 22 + flicker * 8;
      const light = 42 + flicker * 14;
      const color = hsl(hue, 95, light);
      const edgeColor = hsl(hue - 6, 95, Math.max(light - 8, 10));
      return {
        background: color,
        edgeColors: [edgeColor, edgeColor, edgeColor, edgeColor],
      };
    },
  },
  {
    id: 'aurora',
    name: 'Aurora Rumbai',
    description: 'Slow streaming color fringes drifting around the edges.',
    defaultMode: 'edge',
    render: ({ time, beatMs }) => {
      const period = beatMs * 6;
      const base = (time / period) * 360;
      return {
        background: hsl(base, 80, 18),
        edgeColors: [
          hsl(base, 90, 55),
          hsl(base + 60, 90, 55),
          hsl(base + 180, 90, 55),
          hsl(base + 240, 90, 55),
        ],
      };
    },
  },
];

export const getPresetById = (id: string): Preset =>
  presets.find((p) => p.id === id) ?? presets[0];
