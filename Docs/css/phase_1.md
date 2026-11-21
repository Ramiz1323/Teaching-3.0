# Phase 1: Core CSS Foundations (Student Practical Guide)

This guide is designed for hands-on practice. Create one `index.html` file and one `style.css` file in VS Code, then follow each section step-by-step.

---

## 🛠️ Step 0: Environment Setup in VS Code

1. Create a new folder on your computer named `css-phase1`.
2. Open the folder in VS Code (`File > Open Folder...`).
3. Create two files inside the folder:
   - `index.html`
   - `style.css`
4. Paste the following HTML boilerplate into `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Phase 1 Practice: Core CSS Foundations</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="container">
    <!-- Lab sections will go here -->
  </main>
</body>
</html>
```

5. Open `index.html` in your browser (double-click the file or use VS Code extension *Live Server*).
6. Open **Chrome/Firefox DevTools** by pressing `F12` or right-clicking anywhere on the page and choosing **Inspect**.

---

## 1. Selectors, Specificity & Cascade

### Key Concepts
- **Element Selector (`p`)**: Targets all HTML elements of that type (Lowest specificity).
- **Class Selector (`.btn`)**: Reusable styling block (Medium specificity).
- **ID Selector (`#header`)**: Unique element identifier (High specificity—use sparingly).
- **Combinators**:
  - `A > B` (Direct Child): Targets `B` only if it is immediately inside `A`.
  - `A + B` (Next Sibling): Targets `B` immediately after `A`.
  - `A ~ B` (Subsequent Sibling): Targets any `B` that comes after `A` under the same parent.
- **Pseudo-classes**:
  - `:hover` triggers on mouseover.
  - `:focus-visible` triggers when navigating via keyboard (`Tab` key).
  - `:disabled` targets elements with the `disabled` HTML attribute.
- **Specificity Rule**: An `ID` beats a `Class`, and a `Class` beats an `Element`. If two rules have identical specificity, the rule written **later in the stylesheet** wins (Cascade).

### Code to Practice

Add to `index.html` inside `<main class="container">`:
```html
<section class="lab-card" id="lab-selectors">
  <h2>1. Selectors &amp; Specificity</h2>
  <p class="description">Standard description text.</p>
  <p id="highlighted" class="description">Highlighted text with class AND id.</p>

  <div class="badge-container">
    <span class="tag">Direct Child Tag</span>
    <div>
      <span class="tag">Nested Tag</span>
    </div>
  </div>

  <div class="button-group">
    <button class="action-btn" type="button">Active Button</button>
    <button class="action-btn" type="button" disabled>Disabled Button</button>
  </div>
</section>
```

Add to `style.css`:
```css
/* Base styles */
.lab-card {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 24px;
}

/* Specificity Battle: Class vs ID */
.description {
  color: #2563eb; /* Blue */
  font-weight: 500;
}

#highlighted {
  color: #dc2626; /* Red: Wins over .description because ID specificity is higher */
}

/* Direct Child Combinator */
.badge-container > .tag {
  background-color: #dcfce7;
  color: #166534;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.85rem;
}

/* Pseudo-classes & States */
.action-btn {
  background-color: #0f172a;
  color: #ffffff;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 12px;
}

.action-btn:hover:not(:disabled) {
  background-color: #334155;
}

.action-btn:focus-visible {
  outline: 3px solid #f59e0b;
  outline-offset: 2px;
}

.action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### 🧪 How to Test & Inspect
1. **Inspect Elements**: Right-click `#highlighted` and open the **Styles** tab in DevTools. Notice how `.description` has a strike-through (`color: #2563eb`), proving `#highlighted` overrode it due to higher specificity.
2. **Test Direct Child**: Notice how "Direct Child Tag" is styled green, but "Nested Tag" is not, because it is wrapped inside an extra `<div>`.
3. **Test Accessibility State**: Click the page, press `Tab` to navigate to the button. Observe the gold ring triggered by `:focus-visible`.

---

## 2. The Box Model & `box-sizing`

### Key Concepts
Every element in CSS is a rectangular box made of four layers:
1. **Content**: The text/image inside.
2. **Padding**: Transparent inner space surrounding the content.
3. **Border**: The frame line around padding and content.
4. **Margin**: Transparent outer space pushing adjacent elements away.

```
+-----------------------------------+
|               MARGIN              |
|   +---------------------------+   |
|   |          BORDER           |   |
|   |   +-------------------+   |   |
|   |   |      PADDING      |   |   |
|   |   |   +-----------+   |   |   |
|   |   |   |  CONTENT  |   |   |   |
|   |   |   +-----------+   |   |   |
|   |   +-------------------+   |   |
|   +---------------------------+   |
+-----------------------------------+
```

- **`box-sizing: border-box`**: By default (`content-box`), adding `padding` or `border` expands the element's actual visual size beyond `width`. Setting `border-box` forces padding and border to fit *inside* the defined width.
- **Margin Collapsing**: Vertical margins between adjacent elements collapse into a single margin equal to the **largest single margin**, not the sum of both.

### Code to Practice

Add to `index.html`:
```html
<section class="lab-card" id="lab-boxmodel">
  <h2>2. The Box Model</h2>
  
  <div class="box-target">Box Sizing Target</div>

  <div class="margin-demo-1">Top Element (Margin Bottom: 30px)</div>
  <div class="margin-demo-2">Bottom Element (Margin Top: 20px)</div>
</section>
```

Add to `style.css`:
```css
/* Global Reset - Universal Best Practice */
* {
  box-sizing: border-box;
}

.box-target {
  width: 200px;
  padding: 20px;
  border: 5px solid #0284c7;
  background-color: #e0f2fe;
}

.margin-demo-1 {
  margin-bottom: 30px;
  background-color: #fef3c7;
  padding: 10px;
}

.margin-demo-2 {
  margin-top: 20px;
  background-color: #fde68a;
  padding: 10px;
}
```

### 🧪 How to Test & Inspect
1. **Verify Box Dimensions**: Inspect `.box-target` in DevTools and look at the bottom visual box model diagram. The total calculated width is exactly `200px` (`150px content + 40px padding + 10px border`).
2. **Observe Margin Collapsing**: Inspect the distance between `.margin-demo-1` and `.margin-demo-2`. The distance between them is `30px` (the larger value), not `50px` ($30\text{px} + 20\text{px}$).

---

## 3. Display Types & Positioning

### Key Concepts
- **`display` properties**:
  - `block`: Takes full width available, starts on a new line. Respects `width`, `height`, and vertical margins.
  - `inline`: Flows within text. Ignores `width`, `height`, and top/bottom margins.
  - `inline-block`: Flows inline with adjacent elements **and** respects `width`, `height`, and padding/margins.
  - `none`: Completely removes element from document flow.
- **`position` properties**:
  - `static` (Default): Standard document flow.
  - `relative`: Keeps original space in document flow, but can be visually offset using `top`/`left`. Serves as an anchor container for `absolute` children.
  - `absolute`: Removed from normal flow. Positions relative to the nearest parent with `position: relative` (or non-static).
  - `fixed`: Anchored relative to the browser viewport. Stays in place during scrolling.
  - `sticky`: Acts as `relative` until scroll position reaches a specified threshold (e.g., `top: 0`), then sticks.
- **`z-index`**: Controls vertical stacking order. Works **only** on positioned elements (`relative`, `absolute`, `fixed`, `sticky`).

### Code to Practice

Add to `index.html`:
```html
<section class="lab-card" id="lab-positioning">
  <h2>3. Display &amp; Positioning</h2>

  <div class="display-demo">
    <span class="inline-span">Inline Span</span>
    <span class="inline-block-span">Inline-Block Span</span>
  </div>

  <div class="relative-parent">
    <span>Parent (position: relative)</span>
    <div class="absolute-badge">Badge (position: absolute)</div>
  </div>
</section>
```

Add to `style.css`:
```css
.display-demo {
  margin-bottom: 20px;
}

.inline-span {
  background-color: #fed7aa;
  width: 150px; /* Will be IGNORED */
  height: 50px; /* Will be IGNORED */
  padding: 5px;
}

.inline-block-span {
  display: inline-block;
  background-color: #fdba74;
  width: 150px; /* Respected */
  padding: 5px;
  text-align: center;
}

.relative-parent {
  position: relative;
  background-color: #f1f5f9;
  border: 2px dashed #94a3b8;
  padding: 30px 15px 15px 15px;
  border-radius: 6px;
}

.absolute-badge {
  position: absolute;
  top: -10px;
  right: 10px;
  background-color: #ef4444;
  color: white;
  padding: 2px 10px;
  font-size: 0.75rem;
  border-radius: 12px;
  font-weight: bold;
}
```

### 🧪 How to Test & Inspect
1. **Compare Display Behavior**: Observe how `.inline-span` ignores `width: 150px` while `.inline-block-span` applies it cleanly.
2. **Test Absolute Positioning Anchor**: Inspect `.absolute-badge`. It anchors to `.relative-parent`'s top-right corner.
3. **Experiment**: Temporarily remove `position: relative` from `.relative-parent` in DevTools. Notice how `.absolute-badge` jumps all the way to the top-right corner of the window.

---

## 4. Units & Typography

### Key Concepts
- **Absolute Unit (`px`)**: Static pixel count. Does not adjust automatically if users change font size settings in their browser.
- **Root Relative Unit (`rem`)**: Relative to the root `<html>` font size (default $1\text{rem} = 16\text{px}$). Always use `rem` for typography and spacing for accessibility.
- **Parent Relative Unit (`em`)**: Relative to the `font-size` of its **immediate parent element** ($1.2\text{em} \text{ where parent is } 20\text{px} = 24\text{px}$).
- **Text Truncation**: A standard CSS recipe to cut off overflowing single-line text with an ellipsis (`...`).

### Code to Practice

Add to `index.html`:
```html
<section class="lab-card" id="lab-typography">
  <h2>4. Units &amp; Typography</h2>

  <p class="rem-text">This text is 1.25rem (20px when root is 16px).</p>

  <div class="em-parent">
    Parent Font Size: 20px
    <p class="em-child">Child Text with 1.2em (24px)</p>
  </div>

  <h3>Text Truncation Demo</h3>
  <div class="truncate-box">
    This is an exceptionally long string of text designed to test how single-line CSS truncation gracefully handles overflow.
  </div>
</section>
```

Add to `style.css`:
```css
/* Setting base root font size explicitly */
html {
  font-size: 16px;
}

.rem-text {
  font-size: 1.25rem; /* 1.25 * 16px = 20px */
  line-height: 1.5;
  color: #334155;
}

.em-parent {
  font-size: 20px;
  background-color: #f8fafc;
  padding: 10px;
  border-left: 4px solid #6366f1;
}

.em-child {
  font-size: 1.2em; /* 1.2 * 20px = 24px */
  color: #4338ca;
  margin: 4px 0 0 0;
}

/* Single line text ellipsis recipe */
.truncate-box {
  max-width: 280px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  background-color: #f1f5f9;
  padding: 8px 12px;
  border-radius: 4px;
  border: 1px solid #cbd5e1;
}
```

### 🧪 How to Test & Inspect
1. **Test Root Scaling**: Change `html { font-size: 16px; }` to `font-size: 18px;` in your CSS. Notice how `.rem-text` automatically resizes proportionally.
2. **Inspect Ellipsis**: Inspect `.truncate-box` in DevTools. Uncheck `white-space: nowrap` and observe the text wrap onto multiple lines instead of clipping.

---

## 🎯 Phase 1 Final Challenge: Notification Banner

Apply all Phase 1 skills to build a self-contained **Notification Banner Component**.

### Challenge Requirements
1. The container must have `position: relative`, `border-radius`, background styling, and padding.
2. A close button (`×`) must be placed in the top-right corner using `position: absolute`.
3. The button must have hover (`:hover`) and keyboard focus (`:focus-visible`) visual indicators.
4. The banner title must use `rem` units, and the description text must truncate with an ellipsis (`...`) if the screen width shrinks.

### Solution Code

#### HTML
```html
<div class="toast-notification">
  <button class="toast-close" aria-label="Close notification">&times;</button>
  <h4 class="toast-title">System Alert</h4>
  <p class="toast-message">Your account synchronization was completed successfully across all devices.</p>
</div>
```

#### CSS
```css
.toast-notification {
  position: relative;
  background-color: #eff6ff;
  border: 1px solid #bfdbfe;
  border-left: 5px solid #2563eb;
  border-radius: 8px;
  padding: 14px 40px 14px 16px;
  max-width: 400px;
  margin: 20px 0;
}

.toast-title {
  margin: 0 0 4px 0;
  font-size: 1rem;
  color: #1e40af;
}

.toast-message {
  margin: 0;
  font-size: 0.875rem;
  color: #1e3a8a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.toast-close {
  position: absolute;
  top: 10px;
  right: 12px;
  background: transparent;
  border: none;
  font-size: 1.25rem;
  color: #64748b;
  cursor: pointer;
  line-height: 1;
  padding: 4px;
  border-radius: 4px;
}

.toast-close:hover {
  color: #0f172a;
  background-color: #dbeafe;
}

.toast-close:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 1px;
}
```