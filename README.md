# LapCompare — Laptop Comparison Website

A responsive, vanilla JavaScript web application that enables users to select any two laptop models from dropdown menus and compare their specifications side by side in a dynamically generated DOM table.

---

## Problem Statement

> "Create a webpage where users can compare two laptop models. Use a form with dropdown menus to select two laptops. Use JavaScript arrays and conditions to compare the features. Show the comparison result in a table created dynamically using the DOM."

---

## Project Objectives

1. Provide a clean, accessible web interface for selecting two laptop models using dropdown menus.
2. Store structured laptop specifications inside a JavaScript array covering multiple brands and categories.
3. Evaluate objectively comparable hardware, portability, display resolution, and INR pricing differences using explicit JavaScript conditional statements.
4. Construct the comparison summary, category winners, and specification table dynamically via DOM manipulation (without static HTML tables or hardcoded results).
5. Validate edge cases gracefully (empty selections, single selection, invalid IDs, duplicate selection prevention, swap/reset controls, and repeat comparisons).
6. Deliver a responsive layout across desktop, tablet, and mobile viewports using only HTML5, CSS3, and Vanilla JavaScript.

---

## Technologies Used

- **HTML5**: Semantic document structure (`header`, `main`, `section`, `form`, `footer`), skip-to-content link, and accessible form labels/ARIA attributes.
- **CSS3**: CSS custom properties, Flexbox, CSS Grid, responsive media queries, and visual winner/tie highlights.
- **Vanilla JavaScript (ES6+)**: Array methods, modular helper functions, resolution pixel parsing, and conditional logic (`if / else if / else`).
- **DOM Manipulation API**: `document.getElementById`, `document.createElement`, `textContent`, `replaceChildren`, and `appendChild`.

---

## Project Folder Structure

```text
LAPCOMPARE---AETHERIX/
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

## Team Contribution Breakdown

- **Member 1 (Yasini — `feature/yasini-laptop-comparison`)**: Built and enhanced the responsive frontend in `index.html` and `css/style.css`, including navigation, hero section, 3-step comparison instructions, selection cards, key specifications strip, contact section, and footer.
- **Member 2 (Yazh — `feature/yazh-laptop-comparison`)**: Authored the 15-laptop INR dataset, dynamic dropdown population, duplicate-selection prevention, selection preview cards, INR/storage formatters, and lookup contract (`getLaptopById`, `getSelectedLaptops`) in `js/laptops.js`.
- **Member 3 & Member 4 (Thirumugil — `thirumugil` base + Final Integration on `feature/final-laptop-comparison-integration`)**: Implemented the conditional comparison algorithm and dynamic DOM table rendering in `js/comparison.js`, created custom SVG assets (`assets/logo.svg`, `assets/hero-laptop.svg`), aligned all shared IDs and modules, resolved specification & edge-case gaps, executed automated DOM and headless browser QA tests, and finalized documentation.

---

## Laptop Data Structure (`js/laptops.js`)

All 15 sample laptop models across 6 brands (HP, Dell, Lenovo, ASUS, Acer, Apple) live in the `laptops` array inside `js/laptops.js`.

> **Data Disclaimer**: All laptop specifications and prices (in Indian Rupees / INR) are realistic sample data created for academic demonstration. They do not represent live retail prices or official OEM quotes.

Each laptop object includes:

- **Identity & Descriptive Fields**: `id`, `brand`, `model`, `category`, `processor`, `storageType`, `graphics`, `displaySize`, `operatingSystem`, `ports`
- **Comparable Numeric / Parsed Fields**: `ram` (GB), `storage` (GB), `resolution` (parsed to total pixel count), `batteryLife` (hours), `weight` (kg), `price` (INR)

On initialization (`DOMContentLoaded` / `defer`):
- `populateDropdown()` appends `<option>` nodes to `#laptop1` and `#laptop2`.
- `syncDropdownAvailability()` disables the currently selected model in the paired dropdown to prevent duplicate selection.
- `getLaptopById(id)` resolves any laptop object by its unique `id`.
- `getSelectedLaptops()` reads `#laptop1` and `#laptop2` and returns `{ laptop1Id, laptop2Id, laptop1, laptop2, isValid, error }`.

---

## How the Comparison Logic Works (`js/comparison.js`)

When `#compareBtn` is clicked (or `#comparisonForm` is submitted):
1. `handleCompare()` retrieves `{ laptop1, laptop2 }` via `getSelectedLaptops()`.
2. `validateSelection()` checks for missing selections, invalid IDs, or duplicate selections and renders a `role="alert"` banner if invalid.
3. `evaluateLaptopComparison()` evaluates 15 specification rows across all 13 core categories (`Brand`, `Model`, `Processor`, `RAM`, `Storage`, `Storage Type`, `Graphics`, `Display Size`, `Resolution`, `Battery Life`, `Operating System`, `Weight`, `Price (INR)`, plus `Category` and `Ports & Connectivity`):
   - **6 Objectively Comparable Specifications**:
     - **RAM** (`higherIsBetter: true`): higher capacity wins.
     - **Storage** (`higherIsBetter: true`): higher capacity wins.
     - **Resolution** (`higherIsBetter: true`): higher pixel count (`width × height`) wins.
     - **Battery Life** (`higherIsBetter: true`): longer endurance wins.
     - **Weight** (`higherIsBetter: false`): lighter weight wins for portability.
     - **Price (INR)** (`higherIsBetter: false`): lower price wins for affordability.
   - **Descriptive Specifications**: `Brand`, `Model`, `Category`, `Processor (CPU)`, `Storage Type`, `Graphics (GPU)`, `Display Size`, `Operating System`, and `Ports & Connectivity` are displayed neutrally without alphabetical/numerical sorting or arbitrary benchmark rankings.
4. Wins are tallied across **Hardware & Display**, **Portability & Battery**, and **Value for Money**, and an overall `if / else if / else` check determines the specification-based winner or an evenly matched tie.
5. Every result banner clearly states that the verdict is based strictly on the 6 objectively comparable specifications, **not independent benchmark testing**.
6. `renderComparisonResults()` calls `container.replaceChildren()` first so repeat comparisons cleanly replace previous tables with zero duplication.

---

## Functional Features

- **15-Model Multi-Brand Catalog** with INR (`₹`) pricing and quick hardware preview cards.
- **Dynamic Dropdowns & Duplicate Prevention** that keep paired dropdown availability synchronized on change, swap, and reset.
- **Swap & Reset Controls** (`#swapBtn`, `#resetBtn`) to reverse selections or restore the ready state.
- **Dynamic DOM Comparison Table** with `.spec-winner` (green) and `.spec-tie` visual indicators.
- **Responsive Navigation & Mobile Layout** with hamburger menu toggle (`#navToggle`) and horizontally scrollable table wrapper (`.table-responsive`).

---

## How to Run Locally

1. Clone or open the repository folder (`LAPCOMPARE---AETHERIX`).
2. Start a local static server from the project root:
   ```bash
   python -m http.server 8000
   ```
   *(Or use VS Code Live Server / `npx serve .`)*
3. Open your browser and visit:
   ```text
   http://localhost:8000/
   ```
4. Select two different laptops from **First Laptop** and **Second Laptop**, then click **Compare Laptops**.

---

## Testing Performed

The integrated application on `feature/final-laptop-comparison-integration` was verified using:

- **JavaScript Syntax Checks**: `node --check js/laptops.js` and `node --check js/comparison.js` (passed with exit code 0).
- **Automated Unit & Mock-DOM Integration Suite**: Verified 15 unique laptops, all required fields, dropdown population, duplicate prevention, empty/partial/invalid selection alerts, all 15 comparison rows, tie logic, missing-value safety, re-comparison replacement, swap, and reset.
- **Real Headless Microsoft Edge End-to-End Test (CDP)**: Served over local HTTP and tested at desktop (`1280×800`) and mobile (`375×812`) viewports — verified asset loading (`logo.svg`, `hero-laptop.svg`), dropdown sync, comparison table rendering, re-comparison replacement, swap/reset, mobile menu toggle, zero horizontal page overflow, zero console errors, and zero HTTP 4xx/5xx responses.

---

## Known Limitations

- **Sample Data Only**: Laptop prices (INR) and specifications are static sample entries in `js/laptops.js`, not fetched from a live retail or manufacturer API.
- **No CPU/GPU Benchmark Ranking**: Processor and graphics cards are shown descriptively rather than scored, as reliable cross-generation performance ranking requires workload-specific benchmark suites.
- **Static Client-Side App**: Comparisons are not saved to a backend database or URL query parameters across page reloads.
- **Modern Browser Requirement**: Uses ES6+ syntax and DOM APIs (`replaceChildren`, `Number.isFinite`) intended for modern evergreen browsers.
