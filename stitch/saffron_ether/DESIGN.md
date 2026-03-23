# Design System Document

## 1. Overview & Creative North Star: "The Ethereal Concierge"

The design system is built upon the "Ethereal Concierge" philosophy. It seeks to bridge the ancient, grounded energy of Indian spirituality with the weightless, cutting-edge precision of AI-driven luxury travel. This is not a standard booking engine; it is a digital sanctuary.

To break the "template" look, this system rejects rigid, boxed-in grids in favor of **Intentional Asymmetry**. We utilize overlapping elements—such as typography bleeding over high-definition imagery—and extreme typographic contrast (Display-Lg vs. Body-Sm) to create an editorial, high-end magazine feel. The goal is to make the user feel as though they are being guided by an invisible, enlightened hand.

---

### 2. Colors: Tonal Depth & The "No-Line" Rule

This system moves away from flat UI by utilizing a rich palette of oranges and golds, supported by a sophisticated neutral foundation.

*   **Primary Deep Orange (#FF8C00):** Represents the sacred fire and sunrise. Use `primary-container` for major CTAs to ensure a glowing, energetic presence.
*   **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning. Structural boundaries must be defined solely by background color shifts. For example, a `surface-container-low` section should sit directly against a `surface` background to create a soft, natural transition.
*   **Surface Hierarchy & Nesting:** Treat the UI as layers of fine paper. 
    *   **Level 0 (Base):** `surface` (#f9f9f9)
    *   **Level 1 (Sections):** `surface-container-low` (#f3f3f4)
    *   **Level 2 (Interactive Cards):** `surface-container-lowest` (#ffffff)
*   **The Glass & Gradient Rule:** For AI-forward elements, use Glassmorphism. Apply `surface-variant` at 60% opacity with a `20px` backdrop-blur. Use a subtle linear gradient (from `primary` to `primary-container`) for primary actions to provide "visual soul."

---

### 3. Typography: The Spiritual Editorial

The typography pairs the modern, high-contrast **Be Vietnam Pro** for displays with the highly legible **Plus Jakarta Sans** for utility and Marathi scripts.

*   **Display (Be Vietnam Pro):** Used for spiritual mantras and destination names. `display-lg` should be used sparingly with tight letter-spacing to create an authoritative, premium look.
*   **Body & Labels (Plus Jakarta Sans/Mukta):** These fonts provide the "grounding" for the interface. Use `body-md` for travel descriptions to ensure the Marathi script remains elegant and readable.
*   **Hierarchy as Identity:** By using `display-md` in `primary` color next to a `label-md` in `tertiary`, we create a high-contrast scale that feels like a luxury travel brochure rather than a generic app.

---

### 4. Elevation & Depth: Tonal Layering

Traditional shadows are replaced by **Ambient Glows** and **Tonal Layering** to maintain a "weightless" spiritual feel.

*   **The Layering Principle:** Avoid elevation shadows where possible. Instead, place a `surface-container-lowest` card on a `surface-container-high` background. This creates "soft lift."
*   **Ambient Shadows:** If an element must float (like the AI Widget), use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(144, 77, 0, 0.06)`. This uses a tinted version of the `primary` color rather than grey, mimicking natural, warm light.
*   **The "Ghost Border" Fallback:** If a container requires a boundary (e.g., inside a busy image), use the `outline-variant` at 15% opacity. Never use 100% opaque lines.
*   **Glassmorphism:** Use for the Floating AI Widget to signify its "ethereal" nature, allowing the high-quality imagery of destinations to bleed through the interface.

---

### 5. Components: Luxury Primitives

#### Floating AI Chat Widget
*   **Style:** Glassmorphic container using `surface-container-lowest` at 70% opacity.
*   **Edge:** A 0.5px "Ghost Border" using `secondary-fixed`.
*   **Interaction:** On trigger, the background should apply a `12px` blur to the underlying content.

#### Animated Mic Button (Voice Search)
*   **Shape:** `full` (9999px) roundedness.
*   **Visual:** A constant, slow "pulse" animation using a `primary-fixed` glow (opacity 0.2 to 0.4).
*   **Color:** `primary-container` background with `on-primary-container` icon.

#### Premium Tour Cards
*   **Structure:** No borders. Use `surface-container-lowest` background.
*   **Imagery:** Aspect ratio 4:5. The image should have a subtle inner vignette to make the `title-lg` (white) pop at the bottom.
*   **Spacing:** Use `spacing-5` (1.7rem) for internal padding to ensure "breathing room."

#### Input Fields
*   **Style:** Minimalist. No bottom line or box. Use a `surface-container-high` background with `xl` (1.5rem) roundedness.
*   **Text:** Marathi labels should use `label-md` in `secondary` color.

---

### 6. Do’s and Don’ts

#### Do
*   **Do** use asymmetrical layouts where text overlaps 20% of an image.
*   **Do** use white space (`spacing-12` and above) to separate major spiritual themes.
*   **Do** ensure the Marathi script (Mukta/Jakarta) has a 1.6x line-height for maximum spiritual "calm."
*   **Do** use gold accents (`secondary`) specifically for interactive icons and success states.

#### Don’t
*   **Don’t** use black (#000000). Use `on-surface` (#1a1c1c) for all dark text.
*   **Don’t** use hard-edged rectangles. Stick to `md` (0.75rem) or `xl` (1.5rem) roundedness.
*   **Don’t** use dividers or lines to separate list items; use `spacing-4` and subtle background shifts.
*   **Don’t** use standard blue for links. Use `primary` (Deep Orange) with a soft underline.