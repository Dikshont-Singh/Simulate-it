# Spec Sheet: VSEPR Theory & Molecular Shapes (NCERT Class 11 Chemistry, Ch. 4)

## 1. Core Concept
Show clearly in 3D how **Bonding Pairs (BP)** and **Lone Pairs (LP)** around a central atom arrange themselves to minimize electrostatic repulsion, and how lone-pair lobes compress **bond angles**.

## 2. Controls & Parameters
- **Bonding Pairs (BP):** Selector / stepper from `2` to `6`, default `4`.
- **Lone Pairs (LP):** Selector / stepper from `0` to `3`, constrained so **Steric Number ($BP + LP$) stays between `2` and `6`**.
- **Real-Molecule Presets (One-Tap Buttons):**
  - `BeCl₂` (2 BP, 0 LP — Linear, 180°)
  - `BF₃` (3 BP, 0 LP — Trigonal Planar, 120°)
  - `CH₄` (4 BP, 0 LP — Tetrahedral, 109.5°)
  - `NH₃` (3 BP, 1 LP — Trigonal Pyramidal, ~107°)
  - `H₂O` (2 BP, 2 LP — Bent, ~104.5°)
  - `PCl₅` (5 BP, 0 LP — Trigonal Bipyramidal, 90° / 120°)
  - `SF₆` (6 BP, 0 LP — Octahedral, 90°)
- **Visual Toggles:**
  - **Show Lone-Pair Lobes** (ON/OFF) — translucent glowing teardrop/oval lobes representing non-bonding electron clouds.
  - **Show Bond Angles** (ON/OFF) — crisp arc lines and degree labels between bonded atoms.
  - **Show Electron Geometry Ghost** (ON/OFF) — subtle wireframe connecting outer vertices (e.g., tetrahedron, trigonal bipyramid, octahedron).

## 3. Supported Geometries & Live Readout
Display live: **Steric Number ($BP+LP$)**, **Electron Geometry**, **Molecular Shape**, **Hybridization ($sp, sp^2, sp^3, sp^3d, sp^3d^2$)**, and **Approximate Bond Angle(s)**.
- SN = 2: (2,0) Linear (180°)
- SN = 3: (3,0) Trigonal Planar (120°) | (2,1) Bent (~117°)
- SN = 4: (4,0) Tetrahedral (109.5°) | (3,1) Trigonal Pyramidal (~107°) | (2,2) Bent (~104.5°)
- SN = 5: (5,0) Trigonal Bipyramidal (90°, 120°) | (4,1) See-saw (~89°, ~118°) | (3,2) T-shaped (~89°) | (2,3) Linear (180°)
- SN = 6: (6,0) Octahedral (90°) | (5,1) Square Pyramidal (~89°) | (4,2) Square Planar (90°)

## 4. Visual Rules (Three.js)
- **Central Atom (A):** Distinct medium-large metallic/glossy sphere at origin.
- **Bonded Atoms (X):** Crisp colored spheres connected by smooth cylindrical bonds.
- **Lone-Pair Lobes (E):** Translucent glowing amber/purple pear-shaped or elliptical lobes pointing away from the central atom, with subtle floating electron dots inside.
- **Smooth Morphing:** When BP, LP, or a preset is tapped, animate atom/bond positions smoothly to their new 3D coordinates.
- **Smartboard Controls:** Include **Lock View** (`controls.enabled = false`), **Reset Camera**, **Dark / Light Mode**, and **Projector Mode**.

## 5. "Try This in Class" (3 Teacher Questions)
1. Click **CH₄**, then **NH₃**, then **H₂O** in order. All three have Steric Number 4 (`sp³`), so why does the bond angle shrink from `109.5°` to `~107°` to `~104.5°`?
2. Switch to **PCl₅** (5 BP, 0 LP) and inspect the **axial** (`90°`) vs **equatorial** (`120°`) bonds. Where do lone pairs prefer to sit in **SF₄** (4 BP, 1 LP)?
3. Toggle **Show Lone-Pair Lobes** OFF on **H₂O** and **XeF₂** (2 BP, 3 LP). Why is **H₂O** bent while **XeF₂** is linear?
