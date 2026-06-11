import { presets } from '../presets';
import type { DisplayMode } from '../types';

interface ControlPanelProps {
  activePresetId: string;
  onSelectPreset: (id: string) => void;
  mode: DisplayMode;
  onModeChange: (mode: DisplayMode) => void;
  bpm: number;
  onBpmChange: (bpm: number) => void;
  onTapTempo: () => void;
  colorHex: string;
  onColorChange: (hex: string) => void;
  brightness: number;
  onBrightnessChange: (value: number) => void;
  paused: boolean;
  onTogglePaused: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onHide: () => void;
}

export function ControlPanel({
  activePresetId,
  onSelectPreset,
  mode,
  onModeChange,
  bpm,
  onBpmChange,
  onTapTempo,
  colorHex,
  onColorChange,
  brightness,
  onBrightnessChange,
  paused,
  onTogglePaused,
  isFullscreen,
  onToggleFullscreen,
  onHide,
}: ControlPanelProps) {
  return (
    <div className="control-panel">
      <div className="control-panel__header">
        <h1>DJ Light Mode</h1>
        <button className="icon-btn" onClick={onHide} title="Hide controls (H)">
          Hide
        </button>
      </div>

      <section className="control-section">
        <h2>Preset</h2>
        <div className="preset-grid">
          {presets.map((preset) => (
            <button
              key={preset.id}
              className={`preset-btn${preset.id === activePresetId ? ' preset-btn--active' : ''}`}
              onClick={() => onSelectPreset(preset.id)}
              title={preset.description}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </section>

      <section className="control-section">
        <h2>Display Mode</h2>
        <div className="mode-toggle">
          <button
            className={`toggle-btn${mode === 'fill' ? ' toggle-btn--active' : ''}`}
            onClick={() => onModeChange('fill')}
          >
            Full Screen
          </button>
          <button
            className={`toggle-btn${mode === 'edge' ? ' toggle-btn--active' : ''}`}
            onClick={() => onModeChange('edge')}
          >
            Edge / Rumbai
          </button>
        </div>
      </section>

      <section className="control-section">
        <h2>Color</h2>
        <input
          type="color"
          value={colorHex}
          onChange={(e) => onColorChange(e.target.value)}
          className="color-input"
        />
      </section>

      <section className="control-section">
        <h2>Tempo: {bpm} BPM</h2>
        <div className="tempo-row">
          <input
            type="range"
            min={20}
            max={220}
            value={bpm}
            onChange={(e) => onBpmChange(Number(e.target.value))}
          />
          <button className="tap-btn" onClick={onTapTempo}>
            Tap
          </button>
        </div>
      </section>

      <section className="control-section">
        <h2>Brightness: {brightness}%</h2>
        <input
          type="range"
          min={5}
          max={100}
          value={brightness}
          onChange={(e) => onBrightnessChange(Number(e.target.value))}
        />
      </section>

      <section className="control-section control-section--row">
        <button className="action-btn" onClick={onTogglePaused}>
          {paused ? 'Play' : 'Pause'}
        </button>
        <button className="action-btn" onClick={onToggleFullscreen}>
          {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
        </button>
      </section>

      <p className="hint">Tap anywhere or press H to hide/show controls.</p>
    </div>
  );
}
