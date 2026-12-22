# Simulate It — Design & Classroom Rules

Every simulation (Physics, Chemistry, or Math) follows these standards so teachers never have to re-learn the interface between chapters.

## 1. Fixed Layout Corners
- **Top-Left:** `← Back to Simulate It` button linking to `../../index.html`.
- **Top-Right:** `Projector Mode` toggle button (persists via `localStorage`).
- **Bottom / Side Panel:** Large touch-friendly sliders and live readout meter.
- **Collapsible Card:** `"Try This in Class"` panel with exactly 3 classroom practice questions.

## 2. Smartboard & Touch Targets
- All sliders, buttons, and toggles must have a minimum height/touch target of **44px**.
- Never rely on hover-only tooltips—every label must be readable without a mouse.
- Support both mouse drag and single-finger touch orbit (`OrbitControls`).

## 3. Projector Mode Palette
Classrooms often have glare and dim projectors. When `body.projector-mode` is active:
- **Background:** Pure white (`#FFFFFF`) or high-contrast dark (`#0A0A0A`), never muddy grays.
- **Text:** Minimum `18px` body text, bold labels, minimum `7:1` contrast ratio.
- **3D Lines & Vectors:** Increase mesh/line thickness and use saturated primary colors (blue `#0055FF`, red `#E60026`, amber `#FFB000`).

## 4. Hardware Performance Budget
- Target **60 FPS** on integrated graphics (typical Indian school lab PCs / smartboards).
- Prefer procedural Three.js geometry (boxes, spheres, cylinders, tubes) over heavy external `.glb` models.
- Keep each simulation under **150 KB** (excluding CDN library).