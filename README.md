# LapCompare — Laptop Comparison Website

A responsive, vanilla JavaScript web application that enables users to select any two laptop models from dropdown menus and compare their specifications side by side in a dynamically generated DOM table.

---

## Problem Statement

> "Create a webpage where users can compare two laptop models. Use a form with dropdown menus to select two laptops. Use JavaScript arrays and conditions to compare the features. Show the comparison result in a table created dynamically using the DOM."

---

## Project Objectives

1. Provide a clean, intuitive web interface for selecting two laptop models using dropdown menus.
2. Store structured laptop specifications inside a JavaScript array covering multiple brands and categories.
3. Evaluate hardware, portability, and pricing differences using explicit JavaScript conditional statements.
4. Construct the comparison summary, category winners, and specification table dynamically via DOM manipulation (without static HTML tables or hardcoded results).
5. Validate edge cases gracefully (empty selections, single selection, duplicate selection, and repeat comparisons).
6. Deliver a responsive layout across desktop, tablet, and mobile viewports without external frameworks.

---

## Technologies Used

- **HTML5**: Semantic document structure (`header`, `main`, `section`, `form`, `footer`) and accessible form labels/ARIA attributes.
- **CSS3**: CSS custom properties, Flexbox, CSS Grid, responsive media queries, and visual winner/tie highlights.
- **Vanilla JavaScript (ES6+)**: Array methods, modular helper functions, and conditional logic (`if / else if / else`).
- **DOM Manipulation API**: `document.getElementById`, `document.createElement`, `textContent`, `replaceChildren`, and `appendChild`.

---

## Main Features

- **Curated Multi-Brand Catalog**: 14 realistic laptops across 10 brands (Apple, Dell, HP, Lenovo, ASUS, Acer, MSI, Microsoft, Samsung, and LG).
- **Dynamic Dropdowns & Quick Previews**: Both `#laptop1` and `#laptop2` dropdowns populate automatically from the dataset and show quick spec tags on selection.
- **Conditional Feature Comparison**: Evaluates CPU benchmark tier, GPU tier, RAM, storage, battery life, weight, and price—applying higher-is-better or lower-is-better rules per metric.
- **Category Breakdown & Overall Verdict**: Summarizes winners across **Performance**, **Portability & Battery**, and **Value for Money**, plus overall winner or tie detection.
- **Dynamic DOM Result Table**: Generates a responsive comparison table on demand and cleanly replaces old results on re-comparison.
- **Input Validation & Controls**: Detects missing or duplicate selections with clear alerts, and provides **Swap** and **Reset** actions.

---

## How the Laptop Database Works (`js/laptops.js`)

All laptop models live in the `laptops` array inside `js/laptops.js`. Each object stores readable display metadata (`brand`, `model`, `category`, `display`, `os`, `ports`) alongside numeric comparison attributes (`processorScore`, `gpuScore`, `ram`, `storage`, `batteryLife`, `weight`, `price`) so conditional checks compare pure numbers rather than formatted strings.

On `DOMContentLoaded`:
- `populateDropdown()` appends `<option>` nodes to `#laptop1` and `#laptop2` using `document.createElement("option")`.
- `getLaptopById(id)` resolves any laptop object by its unique `id`.
- `getSelectedLaptops()` reads `#laptop1` and `#laptop2` values and returns `{ laptop1Id, laptop2Id, laptop1, laptop2 }`.

---

## How the Comparison Algorithm Works (`js/comparison.js`)

When `#compareBtn` is clicked:
1. `handleCompare()` retrieves `{ laptop1, laptop2 }` via `getSelectedLaptops()`.
2. `validateSelection()` checks whether both laptops are missing, only one is selected, or the same model was selected twice.
3. `evaluateLaptopComparison()` loops through `COMPARISON_SPECS` and calls `compareMetric(val1, val2, higherIsBetter)`:
   - For **Processor**, **Graphics**, **RAM**, **Storage**, and **Battery Life** (`higherIsBetter: true`): higher value wins.
   - For **Weight** and **Price** (`higherIsBetter: false`): lower value wins.
   - Equal values return `"tie"`.
4. Wins are tallied across **Performance**, **Portability & Battery**, and **Value for Money**, and an overall `if / else if / else` check determines the overall winner or an evenly matched tie.

---

## How DOM Manipulation Generates the Table

Inside `renderComparisonResults()`:
1. `container.replaceChildren()` clears any previous validation alert, ready card, or prior comparison table so results never duplicate.
2. Summary banner (`section.comparison-summary`) and category cards (`div.category-grid`) are created via `document.createElement()` and populated safely using `textContent`.
3. A responsive wrapper (`div.table-responsive`) and `<table>` (`thead`, `tbody`, `tr`, `th`, `td`) are created dynamically row by row, applying `.spec-winner` (green highlight + badge) or `.spec-tie` classes based on each row's comparison outcome.

---

## Shared Integration Contract

| Layer | Contract Symbol / ID | Purpose |
| --- | --- | --- |
| HTML (`index.html`) | `#laptop1` | First laptop `<select>` dropdown |
| HTML (`index.html`) | `#laptop2` | Second laptop `<select>` dropdown |
| HTML (`index.html`) | `#compareBtn` | Trigger button for comparison |
| HTML (`index.html`) | `#comparisonResult` | Container where dynamic DOM output renders |
| Database (`js/laptops.js`) | `laptops` | Array of laptop specification objects |
| Database (`js/laptops.js`) | `getLaptopById(id)` | Lookup helper returning laptop object or `null` |
| Database (`js/laptops.js`) | `getSelectedLaptops()` | Returns selected IDs and resolved laptop objects |

---

## Folder Structure

```text
Laptop-Comparison-Website/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── laptops.js
│   └── comparison.js
│
├── assets/
│   ├── logo.svg
│   └── hero-laptop.svg
│
└── README.md
```

---

## Instructions to Run the Project

1. Clone or open the project folder (`d:\AETHERIX - LAPCOMPARE`).
2. Start a local static development server from the project root:
   ```bash
   python -m http.server 8000
   ```
   *(Or use the VS Code **Live Server** extension / `npx serve .`)*
3. Open your browser and visit:
   ```text
   http://localhost:8000
   ```
4. Choose two different laptops from **First Laptop** and **Second Laptop**, then click **Compare Laptops**.

---

## Team Member Contributions

- **Member 1 – Frontend and UI Development**: Built the HTML5 structure (`index.html`), modern responsive CSS3 layout and visual highlighting (`css/style.css`), and vector graphics (`assets/`).
- **Member 2 – Laptop Database and Dropdown Functionality**: Authored the multi-brand laptop catalog array, dynamic dropdown population, selection previews, and lookup contract (`js/laptops.js`).
- **Member 3 – Comparison Algorithm and Dynamic Result Table**: Implemented specification conditions, category scoring, validation alerts, and dynamic DOM table generation (`js/comparison.js`).
- **Member 4 – Integration, Testing, Debugging and Final Delivery**: Established the shared ID and JavaScript contract, verified script loading and state updates, executed end-to-end QA tests across viewports, and compiled `README.md`.
