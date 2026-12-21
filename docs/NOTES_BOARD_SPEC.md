# Spec Sheet: Simulate It — Notes / Smartboard Whiteboard

## 1. Top Navigation Switcher (Site-Wide)
Update the slim top mode bar (`>= 44px` touch height) on `index.html`, `graph.html`, and `notes.html` to have three tabs:
- **Normal Simulations** (links to `index.html`)
- **Graph Canvas** (links to `graph.html`)
- **Notes** (links to `notes.html`)

Active tab is clearly highlighted and respects Light Mode, Dark Mode, and Projector Mode.

## 2. Core Features of `notes.html`
- **Drawing Engine:** Full-screen responsive HTML5 `<canvas>` with crisp HiDPI scaling (`devicePixelRatio`) and smooth Pointer Events (`pointerdown`, `pointermove`, `pointerup`) so finger touch, stylus, and mouse drawing all feel natural.
- **Drawing Tools (`>= 44px` touch targets):**
  - **Pen** (smooth opaque ink)
  - **Highlighter** (wide semi-transparent stroke)
  - **Eraser** (cleanly erases strokes)
- **Color Swatches:** 5 quick classroom colors (auto-adapting default ink: dark ink in Light/Projector mode, crisp white/chalk ink in Dark mode, plus Red, Blue, Green, Yellow).
- **Stroke Size Slider:** Adjustable brush/eraser thickness (`2px` to `40px`).
- **Board Background Switcher:**
  - **Blank** (solid clean canvas)
  - **Lined** (subtle notebook lines for writing equations/derivations)
  - **Grid** (graph paper squares for diagrams/plotting)
- **Board Actions:**
  - **Undo** & **Redo** buttons (history stack of canvas states)
  - **Clear Board** button (with quick confirmation so teachers don't wipe notes by accident)
- **Explicitly Excluded:** Do NOT include any "Save as PNG" or image export button.