# Spec Sheet: Simulate It — 2D & 3D Graph Canvas

## 1. Top Navigation Switcher (Site-Wide)
Place a slim, touch-friendly (>= 44px height) mode bar at the very top of both `index.html` and `graph.html`:
- **Normal Simulations** (links to `index.html`)
- **Graph Canvas** (links to `graph.html`)
Active tab is clearly highlighted and respects Light Mode, Dark Mode, and Projector Mode.

## 2. Core Features of `graph.html`
- **Mode Switch Toggle:** Prominent **2D Canvas** | **3D Canvas** toggle button.
- **Equation Input Panel:**
  - Support multiple equations simultaneously (with color picker swatches, visibility eye toggle, and delete button).
  - Support safe expression parsing via **math.js (CDN)** so users can type natural equations like:
    - 2D explicit: `y = sin(x)`, `y = x^2 - 2`, `y = 2*x + 1`
    - 2D implicit / shapes: `x^2 + y^2 = 25` (circle), `x^2/16 + y^2/9 = 1` (ellipse), `x^2 - y^2 = 4` (hyperbola)
    - 3D surfaces: `z = sin(sqrt(x^2 + y^2))`, `z = x^2 + y^2`, `z = x^2 - y^2`, `z = cos(x) * sin(y)`
- **Predefined Shape Equations (One-Tap Presets):**
  - **2D Presets:** Line (`y = mx + c`), Circle (`x² + y² = r²`), Parabola (`y = ax² + bx + c`), Ellipse (`x²/a² + y²/b² = 1`), Sine Wave (`y = A sin(kx)`).
  - **3D Presets:** Paraboloid (`z = x² + y²`), Saddle (`z = x² - y²`), Ripple Wave (`z = sin(√(x² + y²))`), Plane (`z = 0.5x + 0.5y`).
- **Interactive Parameter Sliders:**
  - Whenever a preset (or equation using `a`, `b`, `c`, `m`, `r`) is loaded, display live touch-friendly sliders (`>= 44px`) to change values in real time.
- **Smartboard Controls:**
  - **2D Mode:** Pan (touch/mouse drag), Zoom (`+` / `-` / wheel), Reset View, Toggle Grid, and **Lock View** button.
  - **3D Mode:** Full Three.js `OrbitControls` (rotate/zoom), Reset Camera, Toggle Axes/Wireframe, and **Lock View** button (so teachers don't accidentally spin the 3D surface).
