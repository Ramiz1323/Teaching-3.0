# Phase 3: Responsive & Modern CSS (Student Practical Guide)

This guide covers modern CSS practices required for dynamic, responsive web apps: **CSS Custom Properties (Variables)**, **Mobile-First Responsive Design with `@media` Queries**, and **Smooth UI Transitions & Micro-interactions**.

---

## 🛠️ Step 0: Environment Setup in VS Code

1. Open your `css-practice` folder in VS Code.
2. Create two new files:
   * `phase3.html`
   * `phase3.css`
3. Paste the following HTML boilerplate into `phase3.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Phase 3 Practice: Responsive & Modern CSS</title>
  <link rel="stylesheet" href="phase3.css" />
</head>
<body class="theme-light">
  <main class="page-container">
    <!-- Practice labs will go here -->
  </main>
</body>
</html>
```

4. Open `phase3.html` in your browser and press `F12` to open **DevTools**.

---

## 1. CSS Custom Properties (Variables)

### Key Concepts

CSS Variables allow you to store reusable values (colors, fonts, spacing, shadows) in one central place. In React, variables make global theme switching (Dark/Light Mode) effortless.

* **Declaring Variables**: Defined using double dashes (e.g., `--primary-color: #2563eb;`).
* **Root Scope (`:root`)**: Declaring variables inside `:root` makes them accessible globally across the entire stylesheet.
* **Consuming Variables**: Retrieved using the `var()` function: `color: var(--primary-color);`.
* **Fallback Values**: Provide a default if a variable isn't defined: `var(--accent-color, #f59e0b)`.
* **Theming with Class Scope**: Override `:root` variables on specific wrapper classes (like `.theme-dark`) to re-theme an entire UI instantly.

### Code to Practice

Add to `phase3.html` inside `<main class="page-container">`:

```html
<section class="lab-card" id="lab-variables">
  <h2>1. CSS Custom Properties (Variables)</h2>
  
  <div class="theme-preview-card">
    <h3>Dynamic Theme Card</h3>
    <p>This card uses CSS variables for background, text, and border colors.</p>
    <button class="theme-btn" type="button">Theme-Aware Button</button>
  </div>
</section>
```

Add to `phase3.css`:

```css
/* 1. Global Design Tokens (Root Variables) */
:root {
  /* Color Palette */
  --bg-page: #f8fafc;
  --bg-card: #ffffff;
  --text-main: #0f172a;
  --text-muted: #475569;
  --primary: #2563eb;
  --primary-hover: #1d4ed8;
  --border-color: #cbd5e1;

  /* Spacing Tokens */
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;

  /* Typography & Effects */
  --radius-main: 8px;
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* Dark Theme Overrides */
.theme-dark {
  --bg-page: #0f172a;
  --bg-card: #1e293b;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --primary: #3b82f6;
  --primary-hover: #60a5fa;
  --border-color: #334155;
  --shadow-sm: 0 4px 6px rgba(0, 0, 0, 0.3);
}

/* Applying Variables */
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background-color: var(--bg-page);
  color: var(--text-main);
}

.page-container {
  max-width: 900px;
  margin: var(--space-lg) auto;
  padding: 0 var(--space-md);
}

.lab-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-main);
  padding: var(--space-lg);
  margin-bottom: var(--space-lg);
  box-shadow: var(--shadow-sm);
}

.theme-preview-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: var(--space-md);
  border-radius: var(--radius-main);
}

.theme-preview-card p {
  color: var(--text-muted);
}

.theme-btn {
  background-color: var(--primary);
  color: #ffffff;
  border: none;
  padding: var(--space-sm) var(--space-md);
  border-radius: 4px;
  cursor: pointer;
}
```

### 🧪 How to Test & Inspect

1. Open **DevTools**, select the `<body>` element.
2. In the Elements panel, double-click `class="theme-light"` and change it to `class="theme-dark"`.
3. Notice how all colors across the card update instantly without rewriting individual rules.

---

## 2. Mobile-First `@media` Queries & Responsive Design

### Key Concepts

Mobile-first responsive design means writing default styles for **small screens first**, then adding `@media` queries with `min-width` to expand layout for tablet and desktop screens.

* **Mobile-First Rule**: Use `min-width` queries (e.g., `@media (min-width: 768px)`). Avoid mixing `max-width` and `min-width` randomly.
* **Viewport Meta Tag**: Always ensure `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` is in `<head>`.
* **Standard Breakpoints**:
  * Mobile default: $< 640\text{px}$
  * Tablet (`sm`/`md`): $\ge 640\text{px}$ or $\ge 768\text{px}$
  * Desktop (`lg`/`xl`): $\ge 1024\text{px}$ or $\ge 1280\text{px}$
* **Fluid Typography & Sizing (`clamp()`)**: Dynamically scales values between a minimum and maximum limit:
  `font-size: clamp(1rem, 2.5vw, 2rem);`

### Code to Practice

Add to `phase3.html`:

```html
<section class="lab-card" id="lab-responsive">
  <h2>2. Mobile-First Responsive Layout</h2>
  <h3 class="fluid-heading">Fluid Heading (Scales with Viewport)</h3>
  
  <div class="responsive-banner">
    <div class="banner-content">
      <h4>Responsive Hero Card</h4>
      <p>Stacked vertically on mobile screens, transformed into a multi-column side-by-side layout on desktop viewports.</p>
    </div>
    <div class="banner-action">
      <button class="action-trigger" type="button">Get Started</button>
    </div>
  </div>
</section>
```

Add to `phase3.css`:

```css
/* Fluid Typography with clamp(min, preferred, max) */
.fluid-heading {
  font-size: clamp(1.2rem, 3vw, 2.2rem);
  color: var(--primary);
  margin-top: 0;
}

/* ---------------------------------------------------- */
/* DEFAULT (MOBILE-FIRST) STYLES (< 768px)               */
/* ---------------------------------------------------- */
.responsive-banner {
  background-color: var(--bg-page);
  border: 1px solid var(--border-color);
  padding: var(--space-md);
  border-radius: var(--radius-main);
  display: flex;
  flex-direction: column; /* Stacked on mobile */
  gap: var(--space-md);
}

.banner-action .action-trigger {
  width: 100%; /* Full width button on mobile */
  background-color: var(--primary);
  color: white;
  border: none;
  padding: 12px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
}

/* ---------------------------------------------------- */
/* TABLET BREAKPOINT (>= 640px)                         */
/* ---------------------------------------------------- */
@media (min-width: 640px) {
  .banner-action .action-trigger {
    width: auto; /* Revert to auto width on tablet */
  }
}

/* ---------------------------------------------------- */
/* DESKTOP BREAKPOINT (>= 768px)                        */
/* ---------------------------------------------------- */
@media (min-width: 768px) {
  .responsive-banner {
    flex-direction: row; /* Horizontal layout on desktop */
    align-items: center;
    justify-content: space-between;
    padding: var(--space-lg);
  }

  .banner-content {
    max-width: 70%;
  }
}
```

### 🧪 How to Test & Inspect

1. In DevTools, click the **Device Toolbar Icon** (`Ctrl+Shift+M` / `Cmd+Shift+M`).
2. Drag the viewport slider from $320\text{px}$ up to $1024\text{px}$.
3. Observe the layout shift automatically from stacked mobile view to side-by-side desktop view at $768\text{px}$.

---

## 3. Transitions & Micro-Interactions

### Key Concepts

Transitions create smooth UI feedback when component states change (such as hover, focus, or state classes applied by React).

* **`transition` Shorthand**: `transition: property duration timing-function delay;`
  Example: `transition: transform 0.2s ease-in-out, background-color 0.3s ease;`
* **Performance-Safe Properties**: Animate `transform` and `opacity`. Avoid animating `width`, `height`, or `margin` directly as they trigger costly layout recalculations (reflows).
* **Common `transform` Operations**:
  * `scale(1.05)`: Grows or shrinks elements smoothly.
  * `translateY(-4px)`: Moves elements up/down (great for card hover effects).
  * `rotate(45deg)`: Rotates icons or loaders.
* **Basic `@keyframes` Animations**: Used for continuous states like loading spinners or entrance fades.

### Code to Practice

Add to `phase3.html`:

```html
<section class="lab-card" id="lab-transitions">
  <h2>3. Transitions &amp; Micro-Interactions</h2>

  <div class="interactive-grid">
    <!-- Hover Card -->
    <div class="interactive-card">
      <h4>Elevating Card</h4>
      <p>Hover over this card to see smooth elevation scaling.</p>
    </div>

    <!-- Spinner Loading State -->
    <div class="interactive-card spinner-card">
      <div class="loading-spinner"></div>
      <p>Continuous keyframe animation</p>
    </div>
  </div>
</section>
```

Add to `phase3.css`:

```css
.interactive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-md);
}

/* Card Hover Elevation */
.interactive-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  padding: var(--space-md);
  border-radius: var(--radius-main);
  
  /* Transition declaration */
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), 
              box-shadow 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
}

.interactive-card:hover {
  transform: translateY(-6px) scale(1.01);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
  border-color: var(--primary);
}

/* Loading Spinner with @keyframes */
.spinner-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--border-color);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
```

### 🧪 How to Test & Inspect

1. Hover your mouse over the "Elevating Card". Note the smooth upward movement (`translateY`) without jerky frames.
2. In DevTools Styles tab, click the **`:hov`** button and toggle `:hover` on `.interactive-card` to inspect styles during the hover state.

---

## 🎯 Phase 3 Final Challenge: Theme-Aware Interactive Pricing Card

Combine CSS Variables, Mobile-First `@media` queries, and smooth transitions into a production-ready component.

### Challenge Requirements

1. Use **CSS Variables** for all colors, spacing, and transition speeds.
2. Ensure the card button uses **Mobile-First styling** (full width on small screens, auto-width on desktop screens $\ge 640\text{px}$).
3. Add a smooth **hover effect** (`transform`, `box-shadow`) and accessible `:focus-visible` states.

### Solution Code

#### HTML

```html
<div class="pricing-card highlighted-plan">
  <div class="plan-header">
    <span class="plan-badge">Most Popular</span>
    <h3 class="plan-name">Developer Pro</h3>
    <div class="plan-price">$29<span>/month</span></div>
  </div>

  <ul class="plan-features">
    <li>✓ Unlimited React Components</li>
    <li>✓ CSS Modules &amp; Tailwind Ready</li>
    <li>✓ 24/7 Priority Support</li>
  </ul>

  <button class="plan-cta" type="button">Subscribe Now</button>
</div>
```

#### CSS

```css
/* Pricing Card Container */
.pricing-card {
  --card-accent: var(--primary);
  background-color: var(--bg-card);
  border: 2px solid var(--border-color);
  border-radius: 12px;
  padding: var(--space-lg);
  max-width: 360px;
  margin: var(--space-lg) auto;
  position: relative;
  
  /* Smooth Transition */
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
}

.pricing-card.highlighted-plan {
  border-color: var(--card-accent);
}

/* Hover Interaction */
.pricing-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.15);
}

/* Header & Badges */
.plan-badge {
  position: absolute;
  top: -12px;
  right: 20px;
  background-color: var(--card-accent);
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  padding: 4px 12px;
  border-radius: 12px;
}

.plan-name {
  margin: 0;
  font-size: 1.25rem;
  color: var(--text-main);
}

.plan-price {
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-main);
  margin: var(--space-sm) 0;
}

.plan-price span {
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--text-muted);
}

/* Features List */
.plan-features {
  list-style: none;
  padding: 0;
  margin: var(--space-md) 0;
}

.plan-features li {
  color: var(--text-muted);
  font-size: 0.95rem;
  padding: 6px 0;
  border-bottom: 1px dashed var(--border-color);
}

/* Mobile-First Button */
.plan-cta {
  width: 100%; /* Mobile default: full width */
  background-color: var(--card-accent);
  color: white;
  border: none;
  padding: 12px 20px;
  font-weight: 700;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease, outline-offset 0.1s ease;
}

.plan-cta:hover {
  background-color: var(--primary-hover);
}

.plan-cta:focus-visible {
  outline: 3px solid var(--primary);
  outline-offset: 3px;
}

/* Desktop Breakpoint */
@media (min-width: 640px) {
  .plan-cta {
    width: auto;
    display: inline-block;
  }
}
```