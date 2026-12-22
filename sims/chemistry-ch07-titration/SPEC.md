# Spec Sheet: Acid–Base Titration & pH Curve (Class 11–12 Chemistry)

## 1. Core Concept
Let teachers and students run a live, interactive **burette-to-flask titration** side-by-side with a real-time **pH vs. Volume of Titrant** graph, showing exact indicator color changes and the **equivalence point**.

## 2. Controls & Parameters
- **Titration Pair Selector (`>= 44px` buttons):**
  - `Strong Acid + Strong Base` (HCl vs. NaOH — equivalence at pH 7.0)
  - `Weak Acid + Strong Base` (CH₃COOH vs. NaOH — equivalence ~pH 8.7)
  - `Strong Acid + Weak Base` (HCl vs. NH₄OH — equivalence ~pH 5.3)
- **Indicator Selector:**
  - `Phenolphthalein` (colorless `< 8.2`, pale pink `8.2–10.0`, deep pink `> 10.0`)
  - `Methyl Orange` (red `< 3.1`, orange `3.1–4.4`, yellow `> 4.4`)
  - `Bromothymol Blue` (yellow `< 6.0`, green `6.0–7.6`, blue `> 7.6`)
- **Burette Controls (`>= 44px` touch targets):**
  - **Add Drop (+0.1 mL)** — precision button near the equivalence point
  - **Add 1.0 mL** — faster step
  - **Auto-Drip Toggle (Play / Pause)** — continuously drips titrant with animated falling droplets
  - **Reset Lab** — empties curve and resets burette to `0.0 mL`
- **Concentration / Volume Sliders:**
  - Acid Volume $V_a$: `10` to `50 mL` (default `25 mL`)
  - Acid Molarity $M_a$: `0.05` to `0.20 M` (default `0.10 M`)
  - Base (Titrant) Molarity $M_b$: `0.05` to `0.20 M` (default `0.10 M`)

## 3. Visual Layout (Two-Panel Responsive)
- **Left Panel — Interactive Lab Setup (HTML5 2D Canvas):**
  - Clean burette with tick markings, live meniscus dropping down as volume increases, stopcock tap, and falling animated droplets.
  - Conical flask below with gentle liquid ripple animation and smooth indicator color transitions.
  - Live digital **pH Meter** readout right beside the flask.
- **Right Panel — Live pH Curve (HTML5 2D Canvas):**
  - Plots **pH (0 to 14)** on the Y-axis vs. **Volume Added (0 to $2 \times V_{eq}$ mL)** on the X-axis.
  - Shaded horizontal band showing the selected **indicator's transition pH range**.
  - Vertical dashed line marking the calculated **equivalence point ($V_{eq}$)**.
  - Live glowing dot tracking the current titration state.

## 4. Live Readout Panel
Display: **Volume Added (mL)**, **Current pH**, **Equivalence Volume ($V_{eq}$)**, **Flask Color Status**, and **Region** (e.g., *Pre-equivalence / Buffer / Equivalence Point / Excess Base*).

## 5. "Try This in Class" (3 Teacher Questions)
1. Run **Strong Acid + Strong Base** with **Phenolphthalein** and notice the sudden jump near `25.0 mL`. Why does a single `0.1 mL` drop turn the entire flask pink?
2. Switch to **Weak Acid + Strong Base** and compare **Methyl Orange** vs. **Phenolphthalein**. Which indicator gives a sharper, more accurate endpoint here?
3. Double the **Acid Molarity ($M_a$)** while keeping $M_b$ the same. What happens to the equivalence volume ($V_{eq}$)?