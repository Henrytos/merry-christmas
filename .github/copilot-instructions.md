# Copilot instructions

## Project overview

This is a Portuguese-language, single-page Christmas experience. It is implemented with static HTML, CSS, and browser JavaScript in `arvore-keyla/`; there is no package manager, application framework, build step, or server-side code.

Netlify serves `arvore-keyla/` directly. `netlify.toml` sets the build base and publish directory to `arvore-keyla/.`. Pushes to `main` trigger production publishing when the Netlify project is connected, as described in `README.md`.

## Run and validate locally

No build or dependency installation is required.

From the repository root, serve the published directory with:

```sh
python3 -m http.server 8000 --directory arvore-keyla
```

Then open `http://localhost:8000/`.

There is no test runner or lint configuration. Validate changes by loading the page in a browser and checking:

- the opening button starts the animation and audio;
- mouse dragging and touch/pointer dragging rotate the tree;
- tapping the gift area opens the surprise;
- reduced-motion behavior is respected;
- desktop and mobile viewport layouts remain usable;
- the local MP3 tracks start and loop at the expected positions, and generated audio fallbacks work.

## Code layout and runtime flow

- `arvore-keyla/index.html` is the only HTML page and owns the canvas, message, opening button, and surprise panel.
- `arvore-keyla/style.css` contains the full-screen dark presentation and responsive fixed-position overlays.
- `arvore-keyla/script.js` owns the generated scene and interaction loop:
  - point data for the foliage, snow, gifts, ribbon, ornaments, and star;
  - a `requestAnimationFrame` render loop;
  - pointer drag/tap handling;
  - scene and gift projection;
  - local MP3 playback, Web Audio fallbacks, and synthesized Santa voice fallback;
  - the surprise and opening animation state.

The page loads `script.js`. JavaScript uses plain globals and direct DOM access; it does not use modules or bundler imports.

The canvas is a HiDPI-aware 2D canvas. Scene objects are generated once into point arrays, then projected and sorted into view during each frame. Keep new visual elements compatible with the existing frame loop and device-pixel-ratio scaling.

## Repository-specific conventions

- Personal copy is intentionally centralized:
  - change the title and opening message in `script.js` near `const NOME` and `const MENSAGEM`;
  - change gift surprises in `script.js` near `const SURPRESAS`;
  - gift screen positions are configured in `script.js` via `const alvos`;
- Preserve the existing Portuguese UI text and compact browser-oriented style unless a change explicitly requires another language or format.
- Interaction is pointer-based and designed for both mouse and touch: use `pointerdown`, `pointermove`, `pointerup`, and `pointercancel` behavior consistently.
- Audio must remain user-initiated. The opening button starts the local background track at 50 seconds; gift interactions trigger the local flight and opening effects. Do not start audio automatically during page load.
- Keep a fallback when local MP3 playback fails:
  - `script.js` synthesizes the Jingle Bells sequence and other effects;
  - `hoho.mp3` is optional and has a synthetic fallback;
  - generated audio remains available when one of the local MP3 files cannot play.
- Respect `prefers-reduced-motion`: the calm-motion branch in `script.js` disables or reduces continuous animation.
- Keep local audio assets optional or additive unless the change explicitly removes the current fallback behavior.
