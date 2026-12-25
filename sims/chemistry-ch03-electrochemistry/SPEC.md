# Spec Sheet: Galvanic / Daniell Cell (Class 12 Chemistry, Ch. 3: Electrochemistry)

## 1. Core Concept
Visualize a working **Zn–Cu Daniell Cell** in real time: electron flow in the external circuit, ion migration across the **salt bridge**, electrode mass changes, and live **Nernst voltage** as ion concentrations or an opposing external voltage ($E_{\text{ext}}$) change.

## 2. Controls & Parameters
- **Play / Pause & Reset** (`>= 44px` touch buttons): Start/pause redox reactions and reset electrode mass & concentrations.
- **Salt Bridge Toggle (Connected / Removed):** Removing the salt bridge immediately stops electron flow (`I = 0`) and shows why charge buildup halts the cell.
- **External Opposing Voltage ($E_{\text{ext}}$) Slider (`0.00 V` to `2.00 V`, default `0.00 V`):**
  - `E_ext < E_cell` (e.g., `0.00–1.09 V`): Normal **Galvanic Cell** (Zn dissolves, Cu deposits, $e^-$ flow Zn → Cu).
  - `E_ext = E_cell` (`~1.10 V` at standard conditions): **Equilibrium** — current stops (`0 mA`), no reaction.
  - `E_ext > E_cell` (e.g., `1.11–2.00 V`): **Electrolytic Cell (Reversed!)** — Cu dissolves, Zn deposits, $e^-$ flow Cu → Zn.
- **Concentration Sliders (Live Nernst Effect):**
  - `[Zn²⁺]` (Anode beaker): `0.01 M` to `2.00 M` (default `1.00 M`)
  - `[Cu²⁺]` (Cathode beaker): `0.01 M` to `2.00 M` (default `1.00 M`)
- **Quick Presets:** `Standard (1 M / 1 M)` | `Equilibrium (Eext = 1.10 V)` | `Reversed (Eext = 1.50 V)`

## 3. Visual Layout (HTML5 2D Canvas)
- **Two Glass Beakers:**
  - Left: **Zn rod** dipped in colorless **ZnSO₄(aq)** (visually thins slightly as Zn oxidizes into Zn²⁺).
  - Right: **Cu rod** dipped in blue **CuSO₄(aq)** (solution blue intensity fades slightly as Cu²⁺ plates onto the Cu rod; rod thickens).
- **External Circuit:** Wire connecting Zn and Cu rods through a **digital voltmeter** showing live $E_{\text{cell}}$ and a **galvanometer/current arrow** showing exact electron flow direction (`e⁻` dots moving smoothly).
- **U-Tube Salt Bridge (KCl):** Shows `Cl⁻` ions drifting left toward ZnSO₄ and `K⁺` ions drifting right toward CuSO₄ (direction reverses when $E_{\text{ext}} > E_{\text{cell}}$).

## 4. Live Readout Panel
Display:
- **Mode:** `Galvanic` | `Equilibrium` | `Electrolytic (Reversed)`
- **Standard $E^\circ_{\text{cell}}$:** `1.10 V`
- **Live $E_{\text{cell}}$ (Nernst, 298 K):** computed via $E_{\text{cell}} = 1.10 - \frac{0.059}{2}\log_{10}\left(\frac{[\text{Zn}^{2+}]}{[\text{Cu}^{2+}]}\right)$
- **Active Half-Reactions:** Anode oxidation & Cathode reduction (updates automatically when reversed)

## 5. "Try This in Class" (3 Teacher Questions)
1. Click **Remove Salt Bridge** while the cell is running. Why do both the electron flow and voltmeter current immediately drop to zero?
2. Slowly drag **External Voltage ($E_{\text{ext}}$)** from `0.00 V` past `1.10 V`. What happens to the **direction of electron flow**, the **Zn/Cu rod reactions**, and the **salt bridge ions**?
3. Increase **`[Cu²⁺]`** to `2.0 M` and lower **`[Zn²⁺]`** to `0.1 M`. Using the Nernst equation, why does $E_{\text{cell}}$ rise above `1.10 V`?