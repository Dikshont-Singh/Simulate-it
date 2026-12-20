# Spec Sheet: Photoelectric Effect (NCERT Class 12 Physics, Ch. 11)

## 1. Core Concept
Show clearly that **photon frequency ($\nu$)** determines *whether* electrons are ejected and *how fast* they move, while **light intensity** determines *how many* electrons are ejected per second (photoelectric current).

## 2. Physics Parameters & Equations
- **Target Metal (Dropdown):**
  - **Sodium (Na):** Work function $\phi_0 = 2.3\text{ eV}$ ($\lambda_0 \approx 539\text{ nm}$, green)
  - **Potassium (K):** Work function $\phi_0 = 2.2\text{ eV}$ ($\lambda_0 \approx 563\text{ nm}$, yellow-green)
  - **Zinc (Zn):** Work function $\phi_0 = 4.3\text{ eV}$ ($\lambda_0 \approx 288\text{ nm}$, UV)
  - **Copper (Cu):** Work function $\phi_0 = 4.7\text{ eV}$ ($\lambda_0 \approx 264\text{ nm}$, UV)
- **Light Wavelength / Frequency ($\lambda$ / $\nu$):** Slider from `200 nm` (UV) to `750 nm` (Red). Convert to photon energy using:
  $$E = \frac{1240}{\lambda\text{ (nm)}}\text{ eV}$$
- **Light Intensity ($I$):** Slider from `0%` to `100%` (controls number of incoming photons per second).
- **Accelerating / Retarding Voltage ($V$):** Slider from `-4.0 V` to `+4.0 V` (step `0.1 V`).
- **Einstein's Photoelectric Equation:**
  $$K_{\max} = E - \phi_0 = eV_0$$
  - If $E < \phi_0$: zero electrons emitted, current = `0 mA`.
  - If $E \ge \phi_0$: electrons eject with speed proportional to $\sqrt{K_{\max}}$. If $V \le -V_0$ (stopping potential), all electrons turn back before reaching the collector plate.

## 3. Visual Rules
- **Apparatus:** Translucent glass vacuum tube containing a left **Emitter Metal Plate (Cathode)** and right **Collector Plate (Anode)** connected by wires to an external battery and live ammeter (`mA`).
- **Incoming Photons:** Glowing spheres moving from an adjustable light source down onto the Emitter Plate. Color shifts continuously with wavelength (Violet/UV glow for short $\lambda$, Blue → Green → Yellow → Red for longer $\lambda$).
- **Photoelectrons:** Bright cyan spheres emerging from the Emitter Plate and flying toward the Collector Plate when $E \ge \phi_0$.
- **Retarding Voltage Effect:** When $V < 0$, electrons visibly slow down and curve/turn back toward the emitter plate if they lack enough kinetic energy.

## 4. "Try This in Class" (3 Teacher Questions)
1. Set metal to **Sodium** and light to **Red (`650 nm`)**. Push **Intensity to 100%**. Why is the current still `0 mA`?
2. Slide wavelength down to **Blue (`450 nm`)**. Now slowly drag Voltage into the negative side until current hits `0 mA`. What is this voltage called?
3. Switch metal from **Sodium** to **Copper** at `450 nm`. Why did emission suddenly stop?