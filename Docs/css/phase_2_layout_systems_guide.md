# Phase 2: Layout Systems — Flexbox & CSS Grid (Student Practical Guide)

This guide covers modern CSS layout techniques: **Flexbox** for one-dimensional layouts (rows or columns) and **CSS Grid** for two-dimensional page structures.

---

## 🛠️ Step 0: Environment Setup in VS Code

1. Open your `css-practice` folder in VS Code.
2. Create two new files:
   * `phase2.html`
   * `phase2.css`
3. Paste the following HTML boilerplate into `phase2.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Phase 2 Practice: Flexbox & CSS Grid</title>
  <link rel="stylesheet" href="phase2.css" />
</head>
<body>
  <main class="page-container">
    <!-- Practice sections will go here -->
  </main>
</body>
</html>
```

4. Open `phase2.html` in Chrome/Firefox and press `F12` to open **DevTools**.

---

## 1. Flexbox (1D Alignment)

### Key Concepts

Flexbox manages layout along a **single axis** (either horizontally as a row, or vertically as a column).

* **Flex Container**: The parent element with `display: flex`.
* **Axes**:
  * **Main Axis**: Controlled by `flex-direction` (`row` default, or `column`).
  * **Cross Axis**: Runs perpendicular to the main axis.
* **Alignment Properties**:
  * `justify-content`: Aligns items along the **Main Axis** (`flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`).
  * `align-items`: Aligns items along the **Cross Axis** (`stretch` default, `flex-start`, `center`, `flex-end`, `baseline`).
  * `flex-wrap`: Controls whether items wrap onto multiple lines when space runs out (`nowrap` default, `wrap`).
  * `gap`: Defines the space between flex items without needing margins.
* **Flex Item Properties**:
  * `flex-grow`: Defines how much an item grows relative to others when extra space is available.
  * `flex-shrink`: Defines how an item shrinks when space is constrained.
  * `flex-basis`: The initial size of an item before growing or shrinking.
  * Short-hand `flex: 1` sets `flex-grow: 1`, `flex-shrink: 1`, `flex-basis: 0%`.

---

### Code to Practice

Add to `phase2.html` inside `<main class="page-container">`:

```html
<section class="lab-card" id="lab-flexbox">
  <h2>1. Flexbox Alignment Labs</h2>

  <h3>A. Navigation Bar (Space-Between)</h3>
  <header class="navbar">
    <div class="logo">BrandLogo</div>
    <nav class="nav-links">
      <a href="#">Home</a>
      <a href="#">Features</a>
      <a href="#">Pricing</a>
    </nav>
    <button class="cta-btn" type="button">Sign In</button>
  </header>

  <h3>B. Card Layout with Flexible Growing Content</h3>
  <div class="card-row">
    <article class="flex-card">
      <h4>Short Title</h4>
      <p>Basic description text.</p>
      <button class="card-btn" type="button">Action</button>
    </article>
    
    <article class="flex-card flex-grow-card">
      <h4>Flex-Grow Card</h4>
      <p>This card has <code>flex: 1</code> applied, so it grows to absorb all available remaining space in the container row.</p>
      <button class="card-btn" type="button">Action</button>
    </article>
  </div>
</section>
```

Add to `phase2.css`:

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background-color: #f8fafc;
  color: #0f172a;
}

.page-container {
  max-width: 960px;
  margin: 24px auto;
  padding: 0 16px;
}

.lab-card {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 24px;
}

/* Flexbox Navigation Bar */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  background-color: #0f172a;
  color: #ffffff;
  padding: 12px 20px;
  border-radius: 6px;
}

.logo {
  font-weight: 700;
  font-size: 1.1rem;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-links a {
  color: #cbd5e1;
  text-decoration: none;
}

.nav-links a:hover {
  color: #ffffff;
}

.cta-btn {
  background-color: #2563eb;
  color: #ffffff;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

/* Flex Card Row */
.card-row {
  display: flex;
  gap: 16px;
  align-items: stretch; /* All cards take equal height */
  margin-top: 12px;
}

.flex-card {
  background-color: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 16px;
  display: flex;
  flex-direction: column; /* Vertical flexbox inside card */
  justify-content: space-between; /* Pushes button to bottom */
}

.flex-grow-card {
  flex: 1; /* Absorbs remaining space */
}

.card-btn {
  margin-top: 12px;
  background: #0f172a;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
}
```

---

### 🧪 How to Test & Inspect (Flexbox)

1. **Activate Flex Overlay**: Open DevTools, select `.navbar` in the Elements panel, and click the **`flex`** badge next to the element in the DOM tree to view axis overlays.
2. **Experiment with Axis Alignment**: In DevTools Styles panel, change `justify-content` on `.navbar` from `space-between` to `center` or `space-around` to see items reposition along the main axis.
3. **Verify Equal Card Heights**: Notice how `align-items: stretch` on `.card-row` ensures both cards match heights automatically, regardless of content length.

---

## 2. CSS Grid (2D Page Structures)

### Key Concepts

CSS Grid manages layout in **two dimensions simultaneously** (rows **and** columns).

* **Grid Container**: Parent element with `display: grid`.
* **Fraction Unit (`fr`)**: Represents a fraction of the available space inside the grid container ($1\text{fr}$ = 1 part of remaining space).
* **Grid Columns & Rows**:
  * `grid-template-columns`: Defines column track sizes (e.g., `200px 1fr 1fr`).
  * `repeat(count, size)`: Helper function to repeat column definitions (e.g., `repeat(3, 1fr)`).
  * `gap`: Defines row and column spacing.
* **Fluid Grids without Media Queries**:
  * `auto-fit`: Fits as many columns into the row as possible, stretching existing columns to fill remaining space.
  * `auto-fill`: Fits as many columns as possible, creating empty column tracks if space remains.
  * `minmax(min, max)`: Defines a size range (e.g., $\text{minmax}(250\text{px}, 1\text{fr})$ guarantees a minimum width of $250\text{px}$ before wrapping).

---

### Code to Practice

Add to `phase2.html`:

```html
<section class="lab-card" id="lab-grid">
  <h2>2. CSS Grid Labs</h2>

  <h3>A. Fixed 3-Column Grid</h3>
  <div class="grid-fixed">
    <div class="grid-item">Column 1</div>
    <div class="grid-item">Column 2</div>
    <div class="grid-item">Column 3</div>
  </div>

  <h3>B. Responsive Auto-Fit Grid (Resize Window!)</h3>
  <div class="grid-autofit">
    <div class="grid-card">Card A</div>
    <div class="grid-card">Card B</div>
    <div class="grid-card">Card C</div>
    <div class="grid-card">Card D</div>
  </div>

  <h3>C. Dashboard Layout with Spanning</h3>
  <div class="dashboard-grid">
    <header class="dash-header">Header (Spans 12 Cols)</header>
    <aside class="dash-sidebar">Sidebar (Spans 3 Cols)</aside>
    <main class="dash-content">Main Content Area (Spans 9 Cols)</main>
  </div>
</section>
```

Add to `phase2.css`:

```css
/* Fixed 3-Column Grid */
.grid-fixed {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.grid-item {
  background-color: #e0f2fe;
  border: 1px solid #7dd3fc;
  padding: 16px;
  text-align: center;
  border-radius: 4px;
}

/* Responsive Auto-Fit Grid (No Media Queries Required!) */
.grid-autofit {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.grid-card {
  background-color: #fef3c7;
  border: 1px solid #fde047;
  padding: 20px;
  text-align: center;
  border-radius: 6px;
  font-weight: 600;
}

/* Dashboard Grid with Column Spanning */
.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 12px;
}

.dash-header {
  grid-column: span 12;
  background-color: #0f172a;
  color: white;
  padding: 12px;
  border-radius: 4px;
}

.dash-sidebar {
  grid-column: span 3;
  background-color: #e2e8f0;
  padding: 16px;
  border-radius: 4px;
  min-height: 120px;
}

.dash-content {
  grid-column: span 9;
  background-color: #f1f5f9;
  border: 1px solid #cbd5e1;
  padding: 16px;
  border-radius: 4px;
  min-height: 120px;
}
```

---

### 🧪 How to Test & Inspect (CSS Grid)

1. **Activate Grid Inspector**: In DevTools Elements panel, click the **`grid`** badge next to `.grid-autofit` or `.dashboard-grid` to display line numbers and track boundaries.
2. **Test Responsiveness**: Resize your browser window. Observe `.grid-autofit`: when container width drops below $400\text{px}$, items wrap into 2 columns, and below $200\text{px}$, they stack into 1 column automatically.

---

## 3. When to Use Flexbox vs. CSS Grid

| Requirement | Preferred Tool | Why? |
| :--- | :--- | :--- |
| **Navbar / Toolbar** | **Flexbox** | 1D horizontal layout; alignment along single axis. |
| **Card Content (Title, Text, Button at bottom)** | **Flexbox** | Vertical direction with `justify-content: space-between`. |
| **Page Layout (Header, Sidebar, Main, Footer)** | **CSS Grid** | 2D layout controlling both row and column placement. |
| **Product / Image Gallery** | **CSS Grid** | Responsive card grid using `repeat(auto-fit, minmax(250px, 1fr))`. |
| **Center an item horizontally & vertically** | **Flexbox** | `display: flex; justify-content: center; align-items: center;` |

---

## 🎯 Phase 2 Final Challenge: Responsive Product Dashboard Card

Combine Flexbox and CSS Grid to build a modern component layout structure: a 2-column responsive dashboard containing product cards.

### Challenge Requirements

1. **Outer Layout**: Use **CSS Grid** (`repeat(auto-fit, minmax(280px, 1fr))`) for the card container array.
2. **Inner Card**: Use **Flexbox** (`flex-direction: column`) inside each card so the content stretches and the action footer stays anchored at the bottom.
3. **Card Header**: Use **Flexbox** (`justify-content: space-between`) for the title and status badge.

---

### Solution Code

#### HTML

```html
<div class="product-grid">
  <!-- Card 1 -->
  <article class="product-card">
    <div class="product-header">
      <h3 class="product-title">Pro Analytics Plan</h3>
      <span class="status-badge badge-active">Active</span>
    </div>
    <p class="product-desc">Full access to real-time telemetry, advanced reporting tools, and unlimited API access.</p>
    <div class="product-footer">
      <span class="price">$49/mo</span>
      <button class="btn-primary" type="button">Manage</button>
    </div>
  </article>

  <!-- Card 2 -->
  <article class="product-card">
    <div class="product-header">
      <h3 class="product-title">Starter Plan</h3>
      <span class="status-badge badge-pending">Pending</span>
    </div>
    <p class="product-desc">Basic metrics tracking for personal projects.</p>
    <div class="product-footer">
      <span class="price">$12/mo</span>
      <button class="btn-primary" type="button">Upgrade</button>
    </div>
  </article>
</div>
```

#### CSS

```css
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.product-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between; /* Keeps footer at bottom */
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.product-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.product-title {
  margin: 0;
  font-size: 1.1rem;
  color: #0f172a;
}

.status-badge {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 12px;
  text-transform: uppercase;
}

.badge-active {
  background-color: #dcfce7;
  color: #15803d;
}

.badge-pending {
  background-color: #fef3c7;
  color: #b45309;
}

.product-desc {
  color: #475569;
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0 0 16px 0;
  flex: 1; /* Pushes footer down if descriptions vary in length */
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #f1f5f9;
  padding-top: 12px;
}

.price {
  font-weight: 700;
  font-size: 1.1rem;
  color: #0f172a;
}

.btn-primary {
  background-color: #2563eb;
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-primary:hover {
  background-color: #1d4ed8;
}
```