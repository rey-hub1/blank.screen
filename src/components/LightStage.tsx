import type { CSSProperties } from 'react';
import type { DisplayMode, FrameOutput } from '../types';

interface LightStageProps {
  frame: FrameOutput;
  mode: DisplayMode;
  brightness: number;
}

export function LightStage({ frame, mode, brightness }: LightStageProps) {
  const style: CSSProperties = {
    filter: `brightness(${brightness}%)`,
  };

  if (mode === 'fill') {
    style.background = frame.background;
  } else {
    const [topLeft, topRight, bottomRight, bottomLeft] = frame.edgeColors;
    style.background = [
      `radial-gradient(ellipse at top left, ${topLeft} 0%, transparent 60%)`,
      `radial-gradient(ellipse at top right, ${topRight} 0%, transparent 60%)`,
      `radial-gradient(ellipse at bottom right, ${bottomRight} 0%, transparent 60%)`,
      `radial-gradient(ellipse at bottom left, ${bottomLeft} 0%, transparent 60%)`,
      frame.background,
    ].join(', ');
  }

  return <div className="light-stage" style={style} />;
}
