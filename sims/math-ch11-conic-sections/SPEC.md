# Spec Sheet: Conic Sections — 3D Cone Slicer (Class 11 Math, Ch. 11)

> Draft notes / WIP spec sheet created with the folder scaffold. Expand when ready to build.

## 1. Core Concept
Slice a 3D double right circular cone with an adjustable plane to reveal the **4 conic sections** — **Circle**, **Ellipse**, **Parabola**, and **Hyperbola** — synchronized with a live 2D cross-section curve, standard equation, and eccentricity ($e$).

## 2. Planned Controls (`>= 44px` touch targets)
- **Quick Presets:** `Circle` | `Ellipse` | `Parabola` | `Hyperbola`
- **Plane Angle ($\beta$) Slider** vs. Cone Generator Angle ($\alpha$)
- **Plane Height / Offset Slider**
- **Camera:** Orbit, Zoom, Lock View, Reset Camera

## 3. Planned Equations & Readouts
- Circle: $e = 0$, $x^2 + y^2 = r^2$
- Ellipse: $0 < e < 1$, $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$
- Parabola: $e = 1$, $y^2 = 4ax$
- Hyperbola: $e > 1$, $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$
