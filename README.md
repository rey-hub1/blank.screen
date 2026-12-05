# blank.screen

Turn a monitor into an ambient or DJ light. Pick a preset, set the tempo,
and use the whole screen or just its edges.

[Open blank.screen](https://blank-screen.vercel.app/).

## Features

- **Presets**: Solid Color, Rainbow Cycle, Pulse / Breathing, Strobe, Disco
  Flash, Police Lights, Fire Flicker, and Aurora Rumbai (streaming color
  fringes around the screen edges).
- **Display modes**: Full screen fill or "Edge / Rumbai" mode, which glows
  colorful streamers around the borders with a dark center — great as bias
  lighting behind a TV or monitor.
- **Tempo control**: drag the BPM slider or use Tap Tempo to sync animations
  to the beat.
- **Color picker** for solid/pulse/strobe presets.
- **Brightness control**, **fullscreen toggle**, and a **hide controls**
  mode (press `H` or tap the menu button) for a clean, distraction-free
  light display.
- Settings are saved to `localStorage` and restored on reload.

## Getting started

Use Node.js 20.19 or 22.12 and later.

```bash
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173), pick a preset, choose
Fullscreen, and press `H` to hide the controls.

## Build

```bash
npm run build
```

## License

[MIT](LICENSE).
