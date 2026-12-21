# Spec Sheet: Diode as a Rectifier (NCERT Class 12 Physics, Ch. 14)

## 1. Core Concept
Show clearly how **1 diode (Half-Wave)**, **2 diodes (Center-Tap Full-Wave)**, and **4 diodes (Bridge Full-Wave)** convert a sinusoidal **AC input** into **pulsating DC output**, and how a **filter capacitor** smooths the output ripple.

## 2. Physics Parameters & Equations
- **Diode Count / Rectifier Type Selector:**
  - **1 Diode — Half-Wave Rectifier:** Only positive half-cycle conducts; negative half-cycle is blocked (`0 V`).
  - **2 Diodes — Full-Wave (Center-Tap Transformer):** D₁ conducts on positive half-cycle, D₂ conducts on negative half-cycle (same direction through load $R_L$).
  - **4 Diodes — Full-Wave Bridge Rectifier:** D₁+D₃ conduct on positive half-cycle, D₂+D₄ conduct on negative half-cycle.
- **AC Input Amplitude ($V_m$):** Slider from `2 V` to `20 V`, default `10 V`.
- **AC Frequency ($f$):** Slider from `0.5 Hz` to `5.0 Hz` (slow visual frequency so students can trace current flow live), default `1.5 Hz`.
- **Load Resistance ($R_L$):** Slider from `100 Ω` to `2000 Ω`, default `500 Ω`.
- **Filter Capacitor ($C$):** Toggle **ON / OFF** + Capacitance slider (`0 µF` to `1000 µF`) to show ripple smoothing across the load resistor.
- **Diode Drop Option:** Toggle **Ideal ($0\text{ V}$)** vs **Practical Silicon ($0.7\text{ V}$ per conducting diode)** — noticeable in Bridge mode ($1.4\text{ V}$ drop across two series diodes).
- **Key Formulas (Displayed Live):**
  - Input AC: $v_{\text{in}}(t) = V_m \sin(2\pi f t)$
  - Half-Wave Average DC: $V_{\text{dc}} = \frac{V_m}{\pi}$ (ideal), Ripple Frequency $= f$
  - Full-Wave Average DC: $V_{\text{dc}} = \frac{2V_m}{\pi}$ (ideal), Ripple Frequency $= 2f$

## 3. Visual Rules
- **Interactive Circuit Diagram (Top/Main View — crisp SVG or Canvas/Three.js):**
  - Clearly draws the transformer/AC source, active diodes (`D1`, `D2`, `D3`, `D4`), Load Resistor $R_L$, and optional Capacitor $C$ in parallel with $R_L$.
  - **Conducting diodes glow green** with animated current dots moving along the active wire path in real time.
  - **Reverse-biased (blocked) diodes dim red/gray** so students immediately see which path is ON during each half-cycle.
- **Live Dual Oscilloscope Graph (Bottom/Side View):**
  - **Top trace (Blue):** Input AC sine wave $v_{\text{in}}(t)$.
  - **Bottom trace (Amber/Green):** Output DC waveform $v_{\text{out}}(t)$ across $R_L$, showing the blocked flat gaps (1 diode), inverted positive humps (2 or 4 diodes), and smoothed capacitor discharge curve when the filter is ON.
  - Include a **Speed** control (`0.1×`, `0.25×`, `0.5×`, `1×`, `2×`) independent of the AC Frequency (`f`) slider so teachers can slow down diode switching at high frequencies without changing physical readings (`f`, `Ripple`, `V_dc`, `τ = R_L C`).
  - **Do NOT add a Pause button here** — the `Pause / Resume` button is reserved specifically for `sims/physics-ch12-rutherford/` (and YDSE's `Pause Waves`).

## 4. Simulation-Specific Controls (Do NOT Copy to Other Sims)
- **`Speed` selector (`#speed-select`):** Rectifier-only option placed at the bottom of the circuit stage next to `Lock View` and `Reset View`. Adjusts visual playback speed (`0.1×`–`2×`) independently of the AC Frequency (`f`) slider so diode switching and polarity flips remain easy to watch even at `5.0 Hz`.
- **No Pause button:** Intentionally omitted from this simulation.

## 5. "Try This in Class" (3 Teacher Questions)
1. Switch from **1 Diode (Half-Wave)** to **2 Diodes (Full-Wave)**. What happens to the negative half-cycles and the output ripple frequency?
2. Switch to **4 Diodes (Bridge)** and toggle **Practical Silicon (`0.7 V` drop)**. Why is the output peak `1.4 V` lower than the input peak?
3. Turn ON the **Filter Capacitor (`C`)** and increase its value. How does the output waveform change?
