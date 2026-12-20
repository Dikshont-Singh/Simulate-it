# Spec Sheet: Young's Double Slit Experiment (NCERT Class 12 Physics, Ch. 10)

## 1. Core Concept
Show how coherent light waves from two slits ($S_1$ and $S_2$) interfere constructively and destructively on a screen, and how **wavelength ($\lambda$)**, **slit separation ($d$)**, and **screen distance ($D$)** directly control the **fringe width ($\beta$)**.

## 2. Physics Parameters & Equations
- **Wavelength ($\lambda$):** Slider from `400 nm` (Violet) to `700 nm` (Red), default `550 nm` (Green).
- **Slit Separation ($d$):** Slider from `0.2 mm` to `2.0 mm`, default `0.5 mm`.
- **Screen Distance ($D$):** Slider from `0.5 m` to `3.0 m`, default `1.5 m`.
- **Fringe Width ($\beta$):**
  $$\beta = \frac{\lambda D}{d}$$
- **Path Difference & Intensity at Screen Position $y$:**
  $$\Delta x = \frac{y \cdot d}{D}, \qquad \phi = \frac{2\pi \Delta x}{\lambda}$$
  $$I(y) = I_{\max} \cos^2\left(\frac{\phi}{2}\right)$$
  - Bright fringes (maxima) occur where $\Delta x = n\lambda$ ($n = 0, \pm 1, \pm 2, \dots$).
  - Dark fringes (minima) occur where $\Delta x = (2n + 1)\frac{\lambda}{2}$.

## 3. Visual Rules
- **Light Source & Double-Slit Barrier (Left):** Monochromatic glowing light wave hitting a vertical opaque barrier with two clearly visible narrow slits ($S_1$ and $S_2$). Color dynamically matches $\lambda$ (Violet → Blue → Green → Yellow → Red).
- **3D Wave Propagation (Middle):** Animated expanding circular/cylindrical wavefront arcs (or subtle glowing wave ripples) emerging from both $S_1$ and $S_2$ and overlapping in the space between the barrier and the screen.
- **Observation Screen (Right):** Moves physically closer or farther as the user drags **Screen Distance ($D$)**. Displays a crisp live procedural texture (canvas texture) showing alternating bright colored fringes and dark bands corresponding exactly to $I(y)$.
- **2D Intensity Graph Overlay:** A compact canvas showing the $\cos^2$ intensity distribution curve alongside the live screen so students can connect the bright bands directly to the wave peaks.

## 4. "Try This in Class" (3 Teacher Questions)
1. Change the light color from **Red (`650 nm`)** to **Violet (`420 nm`)**. Do the bright fringes get wider or narrower?
2. Double the **Slit Separation ($d$)**. According to $\beta = \frac{\lambda D}{d}$, what happens to the spacing between fringes?
3. Move the **Screen Distance ($D$)** closer to the slits. Why do the fringes pack tighter together while the central maximum stays bright?