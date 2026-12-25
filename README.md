# Simulate It

> **Lightweight, zero-build interactive 2D & 3D simulations for Class 11–12 Physics, Chemistry, and Mathematics — designed for classroom smartboards and student self-study.**

[![Live Demo](https://img.shields.io/badge/Live-Vercel-000000?style=flat-square&logo=vercel)](https://your-vercel-url.vercel.app)
[![Tech Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20JS%20%7C%20Three.js-blue?style=flat-square)](#tech-stack)
[![Smartboard Ready](https://img.shields.io/badge/Smartboard-Dark%20%7C%20Light%20%7C%20Projector-success?style=flat-square)](#classroom-features)

---

## Overview

**Simulate It** focuses on concepts that are hard to draw cleanly on a flat chalkboard—3D molecular geometry, sliced crystal lattices, vector cross products, dynamic $P\text{–}V$ diagrams, and real-time particle motion.

Unlike heavy web frameworks, every simulation runs as pure static **HTML5, CSS3, and JavaScript** (using 2D `<canvas>` or **Three.js** only where 3D is needed), keeping load times fast even on older school computers.

---

## Classroom Features

* **3 Display Modes:** Switch smoothly between **Dark Mode**, **Light Mode**, and high-contrast **Projector Mode**.
* **Touch-Friendly UI:** All interactive buttons, toggles, and sliders use `44px+` touch targets for smartboards and tablets.
* **Lock View (3D Sims):** Freeze camera rotation so teachers can annotate directly over a 3D model without accidentally spinning it.
* **Integrated Teaching Tools:** Built-in **Graph Canvas** and **Smartboard Notes** alongside the simulations.
* **"Try This in Class":** Every simulation includes guided conceptual questions for classroom discussion.
* **Zero-Build Architecture:** No bundler, no `node_modules`—open, edit, and deploy instantly.

---

## Simulations Library

### Physics
| Simulation | Class | Key Visuals |
| :--- | :---: | :--- |
| **Thermodynamic Processes & $P\text{–}V$ Diagram** | 11 | Piston–cylinder particle motion, Isothermal / Adiabatic / Isobaric / Isochoric curves, shaded Work ($W$), and First Law bars ($\Delta U = Q - W$). |
| **Carnot Heat Engine & Efficiency Cycle** | 11 | Synchronized 4-stroke engine, hot/cold reservoirs, closed $P\text{–}V$ loop, and live efficiency ($\eta = 1 - T_C/T_H$). |
| **P–N Junction Diode & Rectifiers** | 12 | Forward/reverse bias depletion zone, charge carriers, and Half-Wave / Full-Wave rectifier waveforms. |
| **Photoelectric Effect** | 12 | Photon collisions, threshold frequency, stopping potential, and kinetic energy visualization. |
| **Young’s Double-Slit Experiment (YDSE)** | 12 | Live interference fringes, wavelength/slit-width controls, and intensity pattern. |
| **Rutherford Scattering** | 12 | Alpha-particle deflection around a gold nucleus in 3D/2D. |

### Chemistry
| Simulation | Class | Key Visuals |
| :--- | :---: | :--- |
| **VSEPR Theory & Molecular Shapes** | 11 | Interactive 3D molecular geometries, lone-pair repulsion, and bond angles. |
| **Acid–Base Titration & pH Curve** | 11 | Live burette dripping, flask indicator color change (Phenolphthalein / Methyl Orange / Bromothymol Blue), and real-time pH vs. volume curve. |
| **Crystal Lattice & Unit Cells** | 12 | 3D SC, BCC, and FCC unit cells with orbit/slicing controls. |
| **Galvanic / Daniell Cell (Zn–Cu)** | 12 | Electron flow, salt bridge ion migration, electrode mass change, live Nernst voltage, and opposing voltage reversal ($E_{\text{ext}}$). |

### Mathematics
| Simulation | Class | Key Visuals |
| :--- | :---: | :--- |
| **Vectors: Dot & Cross Product (3D)** | 12 | Adjustable 3D vectors, projection shadow ($\vec{a}\cdot\vec{b}$), shaded parallelogram area, normal vector ($\vec{a}\times\vec{b}$), and $\vec{a}\times\vec{b}$ vs. $\vec{b}\times\vec{a}$ flip. |

---

## Tech Stack

* **Markup & Styling:** HTML5, CSS3 (shared design tokens in `assets/css/classroom.css`)
* **Logic & Graphics:** Vanilla JavaScript, HTML5 2D `<canvas>`, **Three.js** + `OrbitControls`
* **Data-Driven Catalog:** `data/sims.json` powers the landing page cards dynamically
* **Hosting:** Static deployment on **Vercel**

---

## Project Structure

```text
Simulate-it/
├── index.html                          # Fast, minimalist landing page (no Three.js)
├── data/
│   └── sims.json                       # Simulation catalog & metadata
├── assets/
│   ├── css/
│   │   └── classroom.css               # Shared Dark / Light / Projector theme & layout
│   └── js/
│       └── classroom.js                # Shared UI helpers, theme toggle & controls
├── docs/
│   └── DESIGN.md                       # UI & smartboard design guidelines
└── sims/
    ├── chemistry-ch03-electrochemistry/
    │   ├── SPEC.md
    │   └── index.html
    ├── chemistry-ch07-titration/
    │   ├── SPEC.md
    │   └── index.html
    ├── math-ch10-vectors-products/
    │   ├── SPEC.md
    │   └── index.html
    ├── physics-ch12-carnot-engine/
    │   ├── SPEC.md
    │   └── index.html
    └── physics-ch12-thermodynamics/
        ├── SPEC.md
        └── index.html
