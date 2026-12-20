# Spec Sheet: PN Junction Diode (NCERT Class 12 Physics, Ch. 14)

## 1. Core Concept
Show how an external bias voltage changes the **depletion layer width**, **carrier movement** (electrons & holes), and **current flow** across a silicon PN junction.

## 2. Physics Parameters & Equations
- **Material default:** Silicon ($V_b \approx 0.7\text{ V}$). Optional toggle for Germanium ($V_b \approx 0.3\text{ V}$).
- **Applied Voltage ($V$):** Slider from `-5.0 V` (Reverse Bias) to `+3.0 V` (Forward Bias), step `0.1 V`.
- **Temperature ($T$):** Slider from `250 K` to `400 K`, default `300 K`.
- **Current model (simplified Shockley equation for visualization):**
  $$I = I_s \left( e^{\frac{V}{\eta V_T}} - 1 \right)$$
  where $V_T = \frac{kT}{q}$. Clamp displayed forward current cleanly (e.g., `0 mA` to `100 mA`) so the graph stays readable.

## 3. Visual Rules
- **P-Type (Left):** Warm reddish tint with moving hollow/white **holes**.
- **N-Type (Right):** Cool blue tint with moving solid cyan **free electrons**.
- **Depletion Layer (Center):** Translucent yellow zone containing fixed `-` acceptor ions (P-side) and `+` donor ions (N-side).
- **Forward Bias ($V > 0$):** Battery `+` connects to P-side, `-` to N-side. Depletion width shrinks linearly until $V \ge 0.7\text{ V}$, then carriers cross continuously and the current meter lights up.
- **Reverse Bias ($V < 0$):** Battery `-` connects to P-side, `+` to N-side. Carriers pull away from the center, depletion width widens, and current stays near `0 mA`.

## 4. "Try This in Class" (3 Teacher Questions)
1. Set voltage to **`+0.3 V` (Silicon)**. Why is the current still almost zero even though the diode is forward biased?
2. Switch to **Reverse Bias (`-3.0 V`)**. What happens to the width of the yellow depletion layer, and why does current stop?
3. Keep voltage at **`+0.8 V`** and raise **Temperature**. Why do carriers move faster and why does current rise slightly?