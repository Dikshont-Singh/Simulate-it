# Spec Sheet: Crystal Lattice & Unit Cells (Class 12 Chemistry, 3D)

## 1. Core Concept
Let teachers and students explore the 3 cubic unit cells (**SC**, **BCC**, **FCC**) in interactive 3D, toggle between **full spheres**, **ball-and-stick**, and **unit-cell sliced view** (showing the exact `1/8`, `1/2`, and `1` fractions inside the cube), and view live **coordination number**, **effective atoms ($Z$)**, and **packing efficiency**.

## 2. Controls & Parameters (`>= 44px` touch targets)
- **Lattice Type Selector:**
  - `Simple Cubic (SC)` — 8 corner atoms ($Z = 1$, $a = 2r$, Efficiency `52.4%`)
  - `Body-Centered (BCC)` — 8 corners + 1 center ($Z = 2$, $a = \frac{4r}{\sqrt{3}}$, Efficiency `68.0%`)
  - `Face-Centered (FCC)` — 8 corners + 6 faces ($Z = 4$, $a = 2\sqrt{2}\,r$, Efficiency `74.0%`)
- **View Mode Selector:**
  - `Ball & Stick` (small translucent atoms so internal edges & diagonals are clear)
  - `Space-Filling (Full Spheres)` (touching spheres at exact radius $r$)
  - `Sliced Unit Cell` (clips spheres cleanly at the 6 cube boundary planes so students literally see the `1/8` corner wedges, `1/2` face hemispheres, and full `1` body atom)
- **Visual Overlays (Toggles):**
  - `Show Lattice Box` (wireframe cube edges)
  - `Show Diagonal` (highlights edge `a`, body diagonal `√3 a` in BCC, or face diagonal `√2 a` in FCC)
- **Smartboard Camera Controls:**
  - Orbit / Zoom + **Lock View** toggle + **Reset Camera**

## 3. Visual Layout (Three.js 3D Viewport)
- **Color-Coded Atoms:**
  - **Corner atoms (`1/8`):** Cyan / Sky Blue
  - **Body-center atom (`1`):** Amber / Orange (BCC)
  - **Face-center atoms (`1/2`):** Emerald / Green (FCC)
- **Unit Cell Cube:** Crisp wireframe edges centered at `(0, 0, 0)` with side length `a = 2.0`.
- **Sliced View Implementation:** Use `THREE.Plane` local/renderer clipping (6 axis-aligned planes at `±a/2`) so slicing is instant and runs smoothly even on older classroom GPUs.
- Respect **Dark Mode**, **Light Mode**, and **Projector Mode** dynamically.

## 4. Live Readout Panel
Display live calculated/reference properties for the selected lattice:
- **Effective Atoms per Unit Cell ($Z$):** with exact fraction breakdown (e.g., `8 × 1/8 + 6 × 1/2 = 4`)
- **Coordination Number:** `6` (SC) | `8` (BCC) | `12` (FCC)
- **Edge Length vs. Radius:** `a = 2r` | `4r/√3` | `2√2r`
- **Packing Efficiency (%):** `52.4%` | `68.0%` | `74.0%` (plus Empty Void `%`)

## 5. "Try This in Class" (3 Teacher Questions)
1. Switch to **Sliced Unit Cell** in **Simple Cubic (SC)**. How many corner wedges do you see inside the box, and why do they add up to exactly **1 full atom**?
2. Switch to **BCC** and turn on **Show Diagonal**. Why do the spheres touch along the **body diagonal ($\sqrt{3}a = 4r$)** instead of along the cube edge?
3. Compare **Packing Efficiency** across SC (`52.4%`), BCC (`68.0%`), and FCC (`74.0%`). Which structure wastes the least empty space?
