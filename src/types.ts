export type DisplayMode = 'fill' | 'edge';

export interface FrameInput {
  /** elapsed time in milliseconds since the engine started */
  time: number;
  /** duration of one "beat" in milliseconds, derived from BPM */
  beatMs: number;
  /** primary color picked by the user, as an "h s% l%" triplet */
  baseHsl: [number, number, number];
}

export interface FrameOutput {
  /** CSS background value applied to the full-screen stage */
  background: string;
  /** four corner colors used by edge ("rumbai") mode, css color strings */
  edgeColors: [string, string, string, string];
}

export interface Preset {
  id: string;
  name: string;
  description: string;
  /** whether this preset looks best as a full fill or an edge/fringe glow */
  defaultMode: DisplayMode;
  render: (input: FrameInput) => FrameOutput;
}
