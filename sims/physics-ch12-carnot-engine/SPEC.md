# Spec Sheet: Carnot Heat Engine & Efficiency Cycle (Class 11)

## 1. Core Concept
Animate the 4-stroke **Carnot Cycle** continuously—showing a gas piston moving between a **Hot Source ($T_H$)**, an **Insulated Pad**, and a **Cold Sink ($T_C$)**—synchronized with the live **$P\text{–}V$ loop** and **efficiency bar** ($\eta = 1 - T_C/T_H$).

## 2. The 4 Synchronized Strokes
1. **Stroke 1 — Isothermal Expansion ($A \to B$):** Cylinder sits on **Hot Reservoir ($T_H$)**. Absorbs heat $Q_H$, gas expands slowly, particles stay hot.
2. **Stroke 2 — Adiabatic Expansion ($B \to C$):** Cylinder moves to **Insulated Pad** ($Q = 0$). Gas expands further and cools from $T_H$ down to $T_C$.
3. **Stroke 3 — Isothermal Compression ($C \to D$):** Cylinder sits on **Cold Sink ($T_C$)**. Rejects heat $Q_C$, gas is compressed slowly, particles stay cool.
4. **Stroke 4 — Adiabatic Compression ($D \to A$):** Cylinder returns to **Insulated Pad** ($Q = 0$). Gas compresses and heats back up from $T_C$ to $T_H$.

## 3. Controls & Parameters (`>= 44px` touch targets)
- **Play / Pause** & **Reset** buttons.
- **Step Stroke (`1` → `2` → `3` → `4`)** button so teachers can freeze and explain each stage one at a time.
- **Speed Slider:** `0.25x` to `2.0x`.
- **Temperature Sliders:**
  - Hot Source **$T_H$**: `400 K` to `900 K` (default `600 K`)
  - Cold Sink **$T_C$**: `200 K` to `500 K` (default `300 K`, clamped so $T_C < T_H - 50\text{ K}$)

## 4. Visual Layout (Two-Panel Responsive)
- **Left Panel — Animated Carnot Engine (HTML5 2D Canvas):**
  - Cylinder with movable piston and ~45 bouncing gas particles whose color/speed shifts smoothly between red-orange ($T_H$) and cool blue ($T_C$).
  - Visual base below the cylinder swaps automatically per stroke: glowing **Hot Source ($T_H$)** with upward $Q_H$ arrows, **Hatched Insulated Pad** ($Q = 0$), or **Cold Sink ($T_C$)** with downward $Q_C$ arrows.
  - Compact horizontal badge highlighting the active stroke (`1. Isothermal Exp` ... `4. Adiabatic Comp`).
- **Right Panel — Live P–V Cycle Diagram (HTML5 2D Canvas):**
  - Full closed Carnot loop ($A \to B \to C \to D \to A$) with shaded interior labeled **Net Work ($W$)**.
  - Glowing dot traveling around the exact loop in sync with the piston.
  - Color-coded curves: red/orange for Isothermal Expansion ($A\to B$), amber/slate for Adiabatic ($B\to C$, $D\to A$), blue for Isothermal Compression ($C\to D$).

## 5. Live Readout & Energy Split
- **Efficiency ($\eta$):** `50.0%` (updates live from $1 - T_C/T_H$)
- **Energy per Cycle (assuming $n = 1\text{ mol}$, $V_B/V_A = 2.0$, $\gamma = 5/3$):** Heat In **$Q_H$**, Work Out **$W$**, Heat Rejected **$Q_C$** (shown as both numbers and compact proportional bar).

## 6. "Try This in Class" (3 Teacher Questions)
1. Raise **$T_H$** from `600 K` to `800 K` while keeping **$T_C = 300\text{ K}$**. What happens to the **enclosed area** on the $P\text{–}V$ loop and the **efficiency**?
2. Click **Step Stroke** to stop on Stroke 2 (**Adiabatic Expansion**). Why do the gas particles slow down and turn cooler even though no heat leaves the cylinder?
3. Why can no Carnot engine operating at room temperature ($T_C \approx 300\text{ K}$) ever achieve `100%` efficiency?