# Spec Sheet: Vectors — Dot & Cross Product (Class 12 Math, 3D)

## 1. Core Concept
Let teachers and students adjust two 3D vectors $\vec{a}$ and $\vec{b}$ in real time to visually contrast:
- **Dot Product ($\vec{a} \cdot \vec{b}$):** Perpendicular **projection shadow** of $\vec{a}$ onto $\vec{b}$, plus the angle $\theta$ arc between them.
- **Cross Product ($\vec{a} \times \vec{b}$):** Translucent **shaded parallelogram** spanned by $\vec{a}$ and $\vec{b}$ (area = $|\vec{a} \times \vec{b}|$) and the resulting perpendicular **normal vector** $\vec{c} = \vec{a} \times \vec{b}$ (or $\vec{b} \times \vec{a}$).

## 2. Controls & Parameters (`>= 44px` touch targets)
- **Mode Toggle Buttons:**
  - `Both` (default) | `Dot Product Only` | `Cross Product Only`
- **Order Swap Button (Cross Product):**
  - `a × b` vs. `b × a` — visibly flips the perpendicular result vector 180° to prove non-commutativity ($\vec{b} \times \vec{a} = -(\vec{a} \times \vec{b})$).
- **Component Sliders (`-4.0` to `+4.0`, step `0.5`):**
  - Vector $\vec{a} = (a_x, a_y, a_z)$ — default `(3, 0, 1)`
  - Vector $\vec{b} = (b_x, b_y, b_z)$ — default `(1, 3, 0)`
- **Quick Presets:**
  - `General 3D` | `Perpendicular (90°)` | `Parallel (0°)` | `Anti-Parallel (180°)`
- **Smartboard Camera Controls:**
  - Orbit / Zoom + **Lock View** toggle (freezes rotation for drawing/annotation) + **Reset Camera**.

## 3. Visual Layout (Three.js 3D Viewport)
- **3D Coordinate Frame:** Clean $X$ (red), $Y$ (green), $Z$ (blue) axes with subtle ground grid on the $XZ$ plane.
- **Color-Coded 3D Arrows (thick cylinders + cones for smartboard clarity):**
  - **Vector $\vec{a}$:** Bright Blue / Cyan
  - **Vector $\vec{b}$:** Amber / Orange
  - **Projection Line (Dot Product):** Dashed vertical/perpendicular drop-line from tip of $\vec{a}$ onto $\vec{b}$, plus highlighted segment along $\vec{b}$ representing $\text{proj}_{\vec{b}}\vec{a}$.
  - **Angle Arc ($\theta$):** Curved arc between $\vec{a}$ and $\vec{b}$.
  - **Parallelogram & Normal Vector (Cross Product):** Semi-transparent emerald parallelogram between $\vec{a}$ and $\vec{b}$, with a bold **Magenta/Green** perpendicular arrow for $\vec{a} \times \vec{b}$ (including a small right-angle square marker at the origin).
- Smoothly adapt background, grid, and labels for **Dark Mode**, **Light Mode**, and **Projector Mode**.

## 4. Live Readout Panel
Display live computed values:
- $|\vec{a}|$, $|\vec{b}|$, and Angle $\theta$ (in degrees)
- **Dot Product:** $\vec{a} \cdot \vec{b}$ and scalar projection $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}$
- **Cross Product:** Component form $(c_x, c_y, c_z)$ and magnitude $|\vec{a} \times \vec{b}|$ (= Parallelogram Area)

## 5. "Try This in Class" (3 Teacher Questions)
1. Click **Perpendicular (90°)**. Why does the projection shadow collapse to a point ($\vec{a}\cdot\vec{b} = 0$) while the parallelogram area is maximized?
2. Click **Parallel (0°)**. Why does the cross product arrow disappear completely ($\vec{a}\times\vec{b} = \vec{0}$)?
3. Click **Swap (`a × b` ↔ `b × a`)** and orbit around the plane. Why do the magnitudes stay equal while the direction flips upside down?