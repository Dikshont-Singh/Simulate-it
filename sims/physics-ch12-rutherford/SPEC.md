# Spec Sheet: Rutherford α-Particle Scattering (NCERT Class 12 Physics, Ch. 12)

## 1. Core Concept
Demonstrate how alpha particles scatter off a dense, positively charged nucleus in Single Shot mode (exact unscreened Coulomb trajectories) and Continuous Beam mode (electron-cloud screened model showing most pass straight through).

## 2. Continuous Beam Distribution
- **70% pass straight (`0.00°`)** through screened empty atomic space (`b = 64–112 fm`).
- **27% deflect at an angle** (`b = 10–42 fm`).
- **3% retrace their path (`~174°–178°`)** (`b = 0.35–0.80 fm`).

## 3. Simulation-Specific Controls (Do NOT Copy to Other Sims)
- **`⏸ Pause` / `▶ Resume` button (`#pause-motion-btn`):** Placed next to `Reset View` (with `Lock View` shifted directly above). This button is **specific to Rutherford**:
  - Freezes particle spawning, motion, and trail fading so traces stay visible.
  - Hides all particle spheres so **only the paths** are shown.
  - Color-codes paths while paused (adapting to Light / Dark / Projector modes):
    - **Straight path:** Green (`#16A34A` / `#22C55E` / `#008000`)
    - **Deflected path:** Blue (`#2563EB` / `#60A5FA` / `#0055FF`)
    - **Retraced path:** Red (`#DC2626` / `#F43F5E` / `#E60026`)
  - Displays the matching color legend row only while paused.
  - Resuming restores particle spheres and uniform α-particle trail color.
