import { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import { ControlPanel } from './components/ControlPanel';
import { LightStage } from './components/LightStage';
import { useLightEngine } from './hooks/useLightEngine';
import { getPresetById } from './presets';
import type { DisplayMode } from './types';
import { hexToHsl } from './utils/color';

const STORAGE_KEY = 'blank-screen-settings';

interface StoredSettings {
  presetId: string;
  mode: DisplayMode;
  bpm: number;
  colorHex: string;
  brightness: number;
}

const defaultSettings: StoredSettings = {
  presetId: 'rainbow',
  mode: 'fill',
  bpm: 120,
  colorHex: '#ff2d75',
  brightness: 100,
};

function loadSettings(): StoredSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSettings;
    return { ...defaultSettings, ...JSON.parse(raw) };
  } catch {
    return defaultSettings;
  }
}

function App() {
  const [settings, setSettings] = useState<StoredSettings>(loadSettings);
  const [paused, setPaused] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const tapTimesRef = useRef<number[]>([]);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'h') {
        setControlsVisible((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const preset = getPresetById(settings.presetId);
  const baseHsl = hexToHsl(settings.colorHex);
  const frame = useLightEngine({ preset, bpm: settings.bpm, baseHsl, paused });

  const update = useCallback((patch: Partial<StoredSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleSelectPreset = (id: string) => {
    const next = getPresetById(id);
    update({ presetId: id, mode: next.defaultMode });
  };

  const handleTapTempo = () => {
    const now = performance.now();
    const taps = tapTimesRef.current.filter((t) => now - t < 2000);
    taps.push(now);
    tapTimesRef.current = taps.slice(-6);

    if (taps.length >= 2) {
      const intervals = taps.slice(1).map((t, i) => t - taps[i]);
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      const bpm = Math.round(60000 / avg);
      update({ bpm: Math.min(220, Math.max(20, bpm)) });
    }
  };

  const handleToggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  };

  const showControlsTemporarily = () => {
    setControlsVisible(true);
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    hideTimeoutRef.current = setTimeout(() => setControlsVisible(false), 4000);
  };

  const hideControls = () => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    setControlsVisible(false);
  };

  return (
    <div className="app">
      <LightStage frame={frame} mode={settings.mode} brightness={settings.brightness} />

      {!controlsVisible && (
        <button className="reveal-btn" onClick={showControlsTemporarily} title="Show controls (H)">
          ☰
        </button>
      )}

      {controlsVisible && (
        <ControlPanel
          activePresetId={settings.presetId}
          onSelectPreset={handleSelectPreset}
          mode={settings.mode}
          onModeChange={(mode) => update({ mode })}
          bpm={settings.bpm}
          onBpmChange={(bpm) => update({ bpm })}
          onTapTempo={handleTapTempo}
          colorHex={settings.colorHex}
          onColorChange={(colorHex) => update({ colorHex })}
          brightness={settings.brightness}
          onBrightnessChange={(brightness) => update({ brightness })}
          paused={paused}
          onTogglePaused={() => setPaused((p) => !p)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          onHide={hideControls}
        />
      )}
    </div>
  );
}

export default App;
