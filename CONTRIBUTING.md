# Contributing to Student Hope

Thank you for helping replace rote memorization with interactive 3D learning. Follow these steps to add a new Physics, Chemistry, or Math simulation.

## How to Add a New Chapter

1. **Copy the template folder:**
   Duplicate `sims/_template/` and rename it using the format `<subject>-ch<number>-<topic>` (example: `sims/physics-ch10-wave-optics/`).
2. **Write the spec first (`SPEC.md`):**
   Document the NCERT chapter, core formulas, slider ranges, and 3 `"Try This in Class"` teacher questions before writing simulation code.
3. **Build the simulation (`index.html`):**
   - Load shared classroom styles (`../../assets/css/classroom.css`) and helpers (`../../assets/js/classroom.js`).
   - Follow all smartboard and Projector Mode rules in `docs/DESIGN.md`.
   - Keep touch targets at least `44px` tall and avoid heavy external `.glb` models.
4. **Register it in `data/sims.json`:**
   Add your entry to `data/sims.json` with `"status": "live"` so it appears automatically on the homepage.
5. **Test & open a Pull Request:**
   - Open `index.html` directly in Chrome or Edge (no build step required).
   - Verify mouse drag, touch orbit, and **Projector Mode** contrast.
   - Submit a PR with a brief description and a screenshot of the working simulation.