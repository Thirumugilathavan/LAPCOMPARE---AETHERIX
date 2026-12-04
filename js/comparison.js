/**
 * ============================================================================
 * Member 3: Comparison Algorithm & Dynamic DOM Table (js/comparison.js)
 * ============================================================================
 * Depends on Member 2's Shared Integration Contract (js/laptops.js):
 *   - getSelectedLaptops()
 *   - formatStorage(gb)
 *   - formatPrice(amount)
 *   - renderSelectionPreview(previewId, laptop)
 * Depends on Member 1's HTML IDs:
 *   - #laptop1, #laptop2, #compareBtn, #comparisonResult
 * ============================================================================
 */

"use strict";

/**
 * Safely checks whether a specification field has a usable non-empty value.
 * @param {*} value
 * @returns {boolean}
 */
function hasPresentValue(value) {
  return value !== undefined && value !== null && String(value).trim() !== "";
}

/**
 * Extracts total pixel count (width * height) from a resolution string
 * such as "1920 x 1080 (Full HD IPS)" or "2880x1800".
 * @param {*} resolutionText
 * @returns {number|null}
 */
function parseResolutionPixels(resolutionText) {
  if (!hasPresentValue(resolutionText)) {
    return null;
  }
  const match = String(resolutionText).match(/(\d+)\s*[x×]\s*(\d+)/i);
  if (!match) {
    return null;
  }
  const width = Number(match[1]);
  const height = Number(match[2]);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return null;
  }
  return width * height;
}

/**
 * Formats storage capacity safely even if called standalone in tests.
 * @param {number} storageGb
 * @returns {string}
 */
function formatStorageSafe(storageGb) {
  if (typeof formatStorage === "function") {
    return formatStorage(storageGb);
  }
  const num = Number(storageGb);
  if (!Number.isFinite(num) || num <= 0) {
    return "Not Specified";
  }
  if (num >= 1024 && num % 1024 === 0) {
    return `${num / 1024} TB (${num} GB)`;
  }
  return `${num} GB`;
}

/**
 * Formats INR price safely even if called standalone in tests.
 * @param {number} amount
 * @returns {string}
 */
function formatPriceSafe(amount) {
  if (typeof formatPrice === "function") {
    return formatPrice(amount);
  }
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) {
    return "Not Specified";
  }
  return `₹${num.toLocaleString("en-IN")}`;
}

/**
 * Specification definitions driving both comparison logic and table rows.
 * Only objectively measurable specs (RAM, Storage, Resolution, Battery Life,
 * Weight, Price) are scored; descriptive specs (Brand, Model, Processor,
 * Storage Type, Graphics, Display Size, OS, Ports) are displayed neutrally.
 */
const COMPARISON_SPECS = [
  {
    label: "Brand",
    key: "brand",
    comparable: false,
    category: "info",
    infoVerdict: "Descriptive"
  },
  {
    label: "Model",
    key: "model",
    comparable: false,
    category: "info",
    infoVerdict: "Descriptive"
  },
  {
    label: "Category",
    key: "category",
    comparable: false,
    category: "info",
    infoVerdict: "Descriptive"
  },
  {
    label: "Processor (CPU)",
    key: "processor",
    comparable: false,
    category: "info",
    infoVerdict: "Descriptive (not auto-ranked)"
  },
  {
    label: "RAM",
    key: "ram",
    scoreKey: "ram",
    comparable: true,
    higherIsBetter: true,
    category: "hardware",
    winBadge: "More RAM",
    valueFormatter: (value) => `${Number(value)} GB`,
    diffFormatter: (diff) => `+${diff} GB`
  },
  {
    label: "Storage",
    key: "storage",
    scoreKey: "storage",
    comparable: true,
    higherIsBetter: true,
    category: "hardware",
    winBadge: "Larger Storage",
    valueFormatter: (value) => formatStorageSafe(value),
    diffFormatter: (diff) => `+${formatStorageSafe(diff)}`
  },
  {
    label: "Storage Type",
    key: "storageType",
    comparable: false,
    category: "info",
    infoVerdict: "Descriptive"
  },
  {
    label: "Graphics (GPU)",
    key: "graphics",
    fallbackKey: "gpu",
    comparable: false,
    category: "info",
    infoVerdict: "Descriptive (not auto-ranked)"
  },
  {
    label: "Display Size",
    key: "displaySize",
    fallbackKey: "display",
    comparable: false,
    category: "info",
    infoVerdict: "Descriptive (user preference)"
  },
  {
    label: "Resolution",
    key: "resolution",
    scoreKey: "resolution",
    comparable: true,
    higherIsBetter: true,
    category: "hardware",
    winBadge: "Higher Resolution",
    scoreExtractor: (raw) => parseResolutionPixels(raw),
    noteFormatter: (laptop) => {
      const px = parseResolutionPixels(laptop.resolution);
      return px ? `${(px / 1000000).toFixed(2)} MP total pixels` : "";
    },
    diffFormatter: (diff) => `+${(diff / 1000000).toFixed(2)} MP`
  },
  {
    label: "Battery Life",
    key: "batteryLife",
    scoreKey: "batteryLife",
    comparable: true,
    higherIsBetter: true,
    category: "portability",
    winBadge: "Longer Battery",
    valueFormatter: (value) => `${Number(value)} hrs`,
    diffFormatter: (diff) => `+${Number(diff.toFixed(1))} hrs`
  },
  {
    label: "Operating System",
    key: "operatingSystem",
    fallbackKey: "os",
    comparable: false,
    category: "info",
    infoVerdict: "Descriptive"
  },
  {
    label: "Weight",
    key: "weight",
    scoreKey: "weight",
    comparable: true,
    higherIsBetter: false,
    category: "portability",
    winBadge: "Lighter",
    valueFormatter: (value) => `${Number(value).toFixed(2)} kg`,
    diffFormatter: (diff) => `${diff.toFixed(2)} kg lighter`
  },
  {
    label: "Price (INR)",
    key: "price",
    scoreKey: "price",
    comparable: true,
    higherIsBetter: false,
    category: "value",
    winBadge: "Lower Price",
    valueFormatter: (value) => formatPriceSafe(value),
    diffFormatter: (diff) => `Saves ${formatPriceSafe(diff)}`
  },
  {
    label: "Ports & Connectivity",
    key: "ports",
    comparable: false,
    category: "info",
    infoVerdict: "Descriptive"
  }
];

/**
 * Validates the object returned by getSelectedLaptops().
 * Handles empty, partial (single selection), invalid IDs, and duplicate selections.
 * @param {{ laptop1Id: string, laptop2Id: string, laptop1: object|null, laptop2: object|null }} selection
 * @returns {{ valid: boolean, title?: string, message?: string, severity?: string }}
 */
function validateSelection(selection) {
  if (!selection) {
    return {
      valid: false,
      severity: "error",
      title: "Selection Error",
      message: "Unable to read laptop selections. Please try again."
    };
  }

  const { laptop1Id, laptop2Id, laptop1, laptop2 } = selection;

  if (!laptop1Id && !laptop2Id) {
    return {
      valid: false,
      severity: "warning",
      title: "No Laptops Selected",
      message: "Please select two laptops from the dropdown menus before clicking Compare Laptops."
    };
  }

  if (!laptop1Id) {
    const secondLabel = laptop2 ? `${laptop2.brand} ${laptop2.model}` : "the second laptop";
    return {
      valid: false,
      severity: "warning",
      title: "First Laptop Missing",
      message: `Please select a First Laptop (Model A) to compare against ${secondLabel}.`
    };
  }

  if (!laptop2Id) {
    const firstLabel = laptop1 ? `${laptop1.brand} ${laptop1.model}` : "the first laptop";
    return {
      valid: false,
      severity: "warning",
      title: "Second Laptop Missing",
      message: `Please select a Second Laptop (Model B) to compare against ${firstLabel}.`
    };
  }

  if (!laptop1 || !laptop2) {
    return {
      valid: false,
      severity: "error",
      title: "Invalid Laptop Selection",
      message: "One or more selected laptop IDs could not be found in the catalog. Please choose valid models from the dropdowns."
    };
  }

  if (laptop1.id === laptop2.id) {
    return {
      valid: false,
      severity: "error",
      title: "Duplicate Laptop Selected",
      message: `You selected ${laptop1.brand} ${laptop1.model} in both dropdowns. Please choose two different laptop models to compare.`
    };
  }

  return { valid: true };
}

/**
 * Compares two numeric metrics using explicit JavaScript conditions.
 * @param {number} val1
 * @param {number} val2
 * @param {boolean} higherIsBetter
 * @returns {"laptop1" | "laptop2" | "tie" | "unavailable"}
 */
function compareMetric(val1, val2, higherIsBetter) {
  if (!Number.isFinite(val1) || !Number.isFinite(val2)) {
    return "unavailable";
  }

  if (val1 === val2) {
    return "tie";
  } else if (higherIsBetter) {
    if (val1 > val2) {
      return "laptop1";
    } else {
      return "laptop2";
    }
  } else {
    if (val1 < val2) {
      return "laptop1";
    } else {
      return "laptop2";
    }
  }
}

/**
 * Safely retrieves a spec's raw value with optional fallback property name.
 * @param {object} laptop
 * @param {object} spec
 * @returns {*}
 */
function getSpecRawValue(laptop, spec) {
  if (!laptop) {
    return undefined;
  }
  const primary = laptop[spec.key];
  if (hasPresentValue(primary)) {
    return primary;
  }
  if (spec.fallbackKey && hasPresentValue(laptop[spec.fallbackKey])) {
    return laptop[spec.fallbackKey];
  }
  return undefined;
}

/**
 * Resolves a numeric metric value for comparison, returning null if missing.
 * @param {object} laptop
 * @param {object} spec
 * @returns {number|null}
 */
function getComparableNumericValue(laptop, spec) {
  if (!laptop) {
    return null;
  }
  const raw = spec.scoreKey === spec.key ? getSpecRawValue(laptop, spec) : laptop[spec.scoreKey];
  if (typeof spec.scoreExtractor === "function") {
    return spec.scoreExtractor(raw, laptop);
  }
  if (!hasPresentValue(raw)) {
    return null;
  }
  const num = Number(raw);
  if (!Number.isFinite(num) || num <= 0) {
    return null;
  }
  return num;
}

/**
 * Resolves the winner name, tally, and detail text for a given category.
 * @param {string} categoryLabel
 * @param {number} wins1
 * @param {number} wins2
 * @param {number} ties
 * @param {object} laptop1
 * @param {object} laptop2
 * @returns {{ name: string, winnerKey: "laptop1"|"laptop2"|"tie", winnerLabel: string, detail: string }}
 */
function buildCategoryOutcome(categoryLabel, wins1, wins2, ties, laptop1, laptop2) {
  const name1 = `${laptop1.brand} ${laptop1.model}`;
  const name2 = `${laptop2.brand} ${laptop2.model}`;

  if (wins1 > wins2) {
    return {
      name: categoryLabel,
      winnerKey: "laptop1",
      winnerLabel: name1,
      detail: `Won ${wins1} vs ${wins2}${ties > 0 ? ` (${ties} tied)` : ""}`
    };
  } else if (wins2 > wins1) {
    return {
      name: categoryLabel,
      winnerKey: "laptop2",
      winnerLabel: name2,
      detail: `Won ${wins2} vs ${wins1}${ties > 0 ? ` (${ties} tied)` : ""}`
    };
  } else {
    return {
      name: categoryLabel,
      winnerKey: "tie",
      winnerLabel: "Tie — Evenly Matched",
      detail: `Split ${wins1}–${wins2}${ties > 0 ? ` (${ties} tied)` : ""}`
    };
  }
}

/**
 * Evaluates all specifications between two laptops and computes row outcomes,
 * category winners, and overall winner/tie summary.
 * @param {object} laptop1
 * @param {object} laptop2
 * @returns {object}
 */
function evaluateLaptopComparison(laptop1, laptop2) {
  let score1 = 0;
  let score2 = 0;
  let totalTies = 0;

  const categoryTallies = {
    hardware: { wins1: 0, wins2: 0, ties: 0 },
    portability: { wins1: 0, wins2: 0, ties: 0 },
    value: { wins1: 0, wins2: 0, ties: 0 }
  };

  const winningSpecs1 = [];
  const winningSpecs2 = [];

  const rowResults = COMPARISON_SPECS.map((spec) => {
    const raw1 = getSpecRawValue(laptop1, spec);
    const raw2 = getSpecRawValue(laptop2, spec);

    const displayVal1 = hasPresentValue(raw1)
      ? spec.valueFormatter
        ? spec.valueFormatter(raw1)
        : String(raw1)
      : "Not Specified";

    const displayVal2 = hasPresentValue(raw2)
      ? spec.valueFormatter
        ? spec.valueFormatter(raw2)
        : String(raw2)
      : "Not Specified";

    const note1 = spec.noteFormatter && hasPresentValue(raw1) ? spec.noteFormatter(laptop1) : "";
    const note2 = spec.noteFormatter && hasPresentValue(raw2) ? spec.noteFormatter(laptop2) : "";

    if (!spec.comparable) {
      return {
        spec,
        displayVal1,
        displayVal2,
        note1,
        note2,
        outcome: "info",
        verdict: spec.infoVerdict || "Informational"
      };
    }

    const num1 = getComparableNumericValue(laptop1, spec);
    const num2 = getComparableNumericValue(laptop2, spec);

    if (num1 === null || num2 === null) {
      return {
        spec,
        displayVal1,
        displayVal2,
        note1,
        note2,
        outcome: "unavailable",
        verdict: "Missing specification data"
      };
    }

    const outcome = compareMetric(num1, num2, spec.higherIsBetter);
    const diff = Math.abs(num1 - num2);
    const diffText = spec.diffFormatter ? spec.diffFormatter(diff) : "";

    let verdict = "Equal on both laptops";

    if (outcome === "laptop1") {
      score1 += 1;
      winningSpecs1.push(spec.label);
      if (categoryTallies[spec.category]) {
        categoryTallies[spec.category].wins1 += 1;
      }
      verdict = `${laptop1.brand} ${laptop1.model} (${diffText})`;
    } else if (outcome === "laptop2") {
      score2 += 1;
      winningSpecs2.push(spec.label);
      if (categoryTallies[spec.category]) {
        categoryTallies[spec.category].wins2 += 1;
      }
      verdict = `${laptop2.brand} ${laptop2.model} (${diffText})`;
    } else {
      totalTies += 1;
      if (categoryTallies[spec.category]) {
        categoryTallies[spec.category].ties += 1;
      }
    }

    return {
      spec,
      displayVal1,
      displayVal2,
      note1,
      note2,
      outcome,
      verdict
    };
  });

  const categories = [
    buildCategoryOutcome(
      "Hardware & Display",
      categoryTallies.hardware.wins1,
      categoryTallies.hardware.wins2,
      categoryTallies.hardware.ties,
      laptop1,
      laptop2
    ),
    buildCategoryOutcome(
      "Portability & Battery",
      categoryTallies.portability.wins1,
      categoryTallies.portability.wins2,
      categoryTallies.portability.ties,
      laptop1,
      laptop2
    ),
    buildCategoryOutcome(
      "Value for Money",
      categoryTallies.value.wins1,
      categoryTallies.value.wins2,
      categoryTallies.value.ties,
      laptop1,
      laptop2
    )
  ];

  let overallWinner = "tie";
  let summaryTitle = "Overall Result: Tie — Both Laptops Are Evenly Matched";
  let summaryDescription = "";
  const totalCompared = score1 + score2 + totalTies;

  if (score1 > score2) {
    overallWinner = "laptop1";
    summaryTitle = `Overall Winner (Based on Specs): ${laptop1.brand} ${laptop1.model}`;
    summaryDescription = `${laptop1.brand} ${laptop1.model} leads in ${score1} of ${totalCompared} comparable specs (${winningSpecs1.join(", ")}), while ${laptop2.brand} ${laptop2.model} takes ${score2}${winningSpecs2.length ? ` (${winningSpecs2.join(", ")})` : ""}.`;
  } else if (score2 > score1) {
    overallWinner = "laptop2";
    summaryTitle = `Overall Winner (Based on Specs): ${laptop2.brand} ${laptop2.model}`;
    summaryDescription = `${laptop2.brand} ${laptop2.model} leads in ${score2} of ${totalCompared} comparable specs (${winningSpecs2.join(", ")}), while ${laptop1.brand} ${laptop1.model} takes ${score1}${winningSpecs1.length ? ` (${winningSpecs1.join(", ")})` : ""}.`;
  } else {
    summaryDescription = `Both laptops scored ${score1} specification win${score1 === 1 ? "" : "s"} each${totalTies > 0 ? ` with ${totalTies} tied spec${totalTies === 1 ? "" : "s"}` : ""}. ${laptop1.brand} ${laptop1.model} leads in ${winningSpecs1.join(", ") || "none"}, whereas ${laptop2.brand} ${laptop2.model} leads in ${winningSpecs2.join(", ") || "none"}.`;
  }

  return {
    score1,
    score2,
    totalTies,
    overallWinner,
    summaryTitle,
    summaryDescription,
    categories,
    rowResults
  };
}

/**
 * Renders a validation alert banner inside #comparisonResult using DOM APIs.
 * @param {HTMLElement} container
 * @param {{ severity: string, title: string, message: string }} validation
 */
function renderValidationMessage(container, validation) {
  container.replaceChildren();

  const alertBox = document.createElement("div");
  alertBox.className = `validation-alert ${validation.severity === "error" ? "alert-error" : "alert-warning"}`;
  alertBox.setAttribute("role", "alert");

  const badge = document.createElement("span");
  badge.className = "alert-badge";
  badge.setAttribute("aria-hidden", "true");
  badge.textContent = "!";

  const textWrapper = document.createElement("div");

  const titleEl = document.createElement("p");
  titleEl.className = "alert-title";
  titleEl.textContent = validation.title;

  const messageEl = document.createElement("p");
  messageEl.className = "alert-message";
  messageEl.textContent = validation.message;

  textWrapper.appendChild(titleEl);
  textWrapper.appendChild(messageEl);

  alertBox.appendChild(badge);
  alertBox.appendChild(textWrapper);
  container.appendChild(alertBox);
}

/**
 * Helper to construct a table body cell for a laptop specification value.
 * @param {string} valueText
 * @param {string} noteText
 * @param {"winner"|"tie"|"neutral"|"info"} state
 * @param {string} badgeText
 * @returns {HTMLTableCellElement}
 */
function createSpecValueCell(valueText, noteText, state, badgeText) {
  const td = document.createElement("td");
  td.className = "spec-value-cell";

  if (state === "winner") {
    td.classList.add("spec-winner");
  } else if (state === "tie") {
    td.classList.add("spec-tie");
  }

  const valueSpan = document.createElement("span");
  valueSpan.className = "cell-value";
  valueSpan.textContent = valueText;
  td.appendChild(valueSpan);

  if (noteText) {
    const noteSpan = document.createElement("span");
    noteSpan.className = "cell-note";
    noteSpan.textContent = noteText;
    td.appendChild(noteSpan);
  }

  if (state === "winner" && badgeText) {
    const badge = document.createElement("span");
    badge.className = "result-badge badge-winner";
    badge.textContent = badgeText;
    td.appendChild(badge);
  } else if (state === "tie") {
    const badge = document.createElement("span");
    badge.className = "result-badge badge-tie";
    badge.textContent = "Tie";
    td.appendChild(badge);
  }

  return td;
}

/**
 * Dynamically creates and appends the full comparison summary, category grid,
 * and comparison table inside #comparisonResult via pure DOM manipulation.
 * @param {HTMLElement} container
 * @param {object} laptop1
 * @param {object} laptop2
 * @param {object} analysis
 */
function renderComparisonResults(container, laptop1, laptop2, analysis) {
  // Replace previous comparison output cleanly so results never duplicate
  container.replaceChildren();

  // 1. Overall Summary Banner
  const summarySection = document.createElement("section");
  summarySection.className = `comparison-summary ${analysis.overallWinner === "tie" ? "is-tie" : ""}`;

  const summaryHeader = document.createElement("div");
  summaryHeader.className = "summary-header";

  const titleGroup = document.createElement("div");

  const eyebrow = document.createElement("span");
  eyebrow.className = "summary-eyebrow";
  eyebrow.textContent = "Comparison Summary";

  const summaryHeading = document.createElement("h3");
  summaryHeading.className = "summary-title";
  summaryHeading.textContent = analysis.summaryTitle;

  titleGroup.appendChild(eyebrow);
  titleGroup.appendChild(summaryHeading);

  const scorePill = document.createElement("div");
  scorePill.className = "score-pill";
  scorePill.textContent = `Score: ${analysis.score1} – ${analysis.score2} (${analysis.totalTies} Tie${analysis.totalTies === 1 ? "" : "s"})`;

  summaryHeader.appendChild(titleGroup);
  summaryHeader.appendChild(scorePill);

  const summaryDesc = document.createElement("p");
  summaryDesc.className = "summary-description";
  summaryDesc.textContent = analysis.summaryDescription;

  const disclaimer = document.createElement("p");
  disclaimer.className = "summary-disclaimer";
  disclaimer.textContent =
    "Note: This verdict is based strictly on the 6 objectively comparable specifications (RAM, Storage, Resolution, Battery Life, Weight, and Price in INR), not independent benchmark testing.";

  summarySection.appendChild(summaryHeader);
  summarySection.appendChild(summaryDesc);
  summarySection.appendChild(disclaimer);
  container.appendChild(summarySection);

  // 2. Category Breakdown Cards
  const categoryGrid = document.createElement("div");
  categoryGrid.className = "category-grid";

  analysis.categories.forEach((cat) => {
    const card = document.createElement("article");
    card.className = "category-card";

    const nameEl = document.createElement("h4");
    nameEl.className = "category-name";
    nameEl.textContent = cat.name;

    const winnerEl = document.createElement("p");
    winnerEl.className = `category-winner ${cat.winnerKey !== "tie" ? "is-winner" : ""}`;
    winnerEl.textContent = cat.winnerLabel;

    const detailEl = document.createElement("p");
    detailEl.className = "category-detail";
    detailEl.textContent = cat.detail;

    card.appendChild(nameEl);
    card.appendChild(winnerEl);
    card.appendChild(detailEl);
    categoryGrid.appendChild(card);
  });

  container.appendChild(categoryGrid);

  // 3. Dynamic Comparison Table Card
  const tableCard = document.createElement("div");
  tableCard.className = "table-card";

  const tableHeaderBar = document.createElement("div");
  tableHeaderBar.className = "table-card-header";

  const tableTitle = document.createElement("h3");
  tableTitle.className = "table-card-title";
  tableTitle.textContent = "Detailed Specification Comparison";

  const legend = document.createElement("div");
  legend.className = "table-legend";

  const winLegend = document.createElement("span");
  winLegend.className = "legend-item";
  const winDot = document.createElement("span");
  winDot.className = "legend-dot win";
  winLegend.appendChild(winDot);
  winLegend.appendChild(document.createTextNode("Better Spec"));

  const tieLegend = document.createElement("span");
  tieLegend.className = "legend-item";
  const tieDot = document.createElement("span");
  tieDot.className = "legend-dot tie";
  tieLegend.appendChild(tieDot);
  tieLegend.appendChild(document.createTextNode("Equal / Tie"));

  legend.appendChild(winLegend);
  legend.appendChild(tieLegend);

  tableHeaderBar.appendChild(tableTitle);
  tableHeaderBar.appendChild(legend);
  tableCard.appendChild(tableHeaderBar);

  const responsiveWrapper = document.createElement("div");
  responsiveWrapper.className = "table-responsive";

  const table = document.createElement("table");
  table.className = "comparison-table";

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  const headers = [
    { title: "Specification", sub: "Hardware Metric" },
    { title: `${laptop1.brand} ${laptop1.model}`, sub: "First Laptop (Model A)" },
    { title: `${laptop2.brand} ${laptop2.model}`, sub: "Second Laptop (Model B)" },
    { title: "Comparison Verdict", sub: "Condition Result" }
  ];

  headers.forEach((col) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.appendChild(document.createTextNode(col.title));
    const subSpan = document.createElement("span");
    subSpan.className = "th-subtext";
    subSpan.textContent = col.sub;
    th.appendChild(subSpan);
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  analysis.rowResults.forEach((row) => {
    const tr = document.createElement("tr");

    // Specification name cell
    const nameTd = document.createElement("td");
    nameTd.className = "spec-name-cell";
    nameTd.textContent = row.spec.label;
    tr.appendChild(nameTd);

    // Determine visual highlight states for Laptop 1 and Laptop 2 cells
    let state1 = "neutral";
    let state2 = "neutral";

    if (row.outcome === "laptop1") {
      state1 = "winner";
    } else if (row.outcome === "laptop2") {
      state2 = "winner";
    } else if (row.outcome === "tie") {
      state1 = "tie";
      state2 = "tie";
    }

    tr.appendChild(
      createSpecValueCell(
        row.displayVal1,
        row.note1,
        state1,
        state1 === "winner" ? row.spec.winBadge : ""
      )
    );

    tr.appendChild(
      createSpecValueCell(
        row.displayVal2,
        row.note2,
        state2,
        state2 === "winner" ? row.spec.winBadge : ""
      )
    );

    // Verdict cell
    const verdictTd = document.createElement("td");
    verdictTd.className = "spec-verdict-cell";

    const verdictSpan = document.createElement("span");
    verdictSpan.className = `verdict-text ${
      row.outcome === "laptop1" || row.outcome === "laptop2" ? "is-winner" : ""
    }`;
    verdictSpan.textContent = row.verdict;
    verdictTd.appendChild(verdictSpan);
    tr.appendChild(verdictTd);

    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  responsiveWrapper.appendChild(table);
  tableCard.appendChild(responsiveWrapper);
  container.appendChild(tableCard);
}

/**
 * Restores the initial empty-state message inside #comparisonResult.
 * @param {HTMLElement} container
 */
function renderReadyState(container) {
  container.replaceChildren();

  const emptyCard = document.createElement("div");
  emptyCard.className = "empty-result-card";

  const titleEl = document.createElement("p");
  titleEl.className = "empty-result-title";
  titleEl.textContent = "Ready to Compare";

  const textEl = document.createElement("p");
  textEl.className = "empty-result-text";
  textEl.textContent =
    "Select two laptops above and click Compare Laptops. The comparison summary, category winners, and specification table will be dynamically generated here.";

  emptyCard.appendChild(titleEl);
  emptyCard.appendChild(textEl);
  container.appendChild(emptyCard);
}

/**
 * Main handler triggered when the user clicks #compareBtn or submits the form.
 */
function handleCompare() {
  const resultContainer = document.getElementById("comparisonResult");
  if (!resultContainer) {
    return;
  }

  if (typeof getSelectedLaptops !== "function") {
    renderValidationMessage(resultContainer, {
      severity: "error",
      title: "Integration Error",
      message: "Laptop database module (js/laptops.js) did not load properly."
    });
    return;
  }

  const selection = getSelectedLaptops();
  const validation = validateSelection(selection);

  if (!validation.valid) {
    renderValidationMessage(resultContainer, validation);
    return;
  }

  const analysis = evaluateLaptopComparison(selection.laptop1, selection.laptop2);
  renderComparisonResults(resultContainer, selection.laptop1, selection.laptop2, analysis);
}

/**
 * Swaps the selected options in #laptop1 and #laptop2 and refreshes previews.
 */
function handleSwap() {
  const select1 = document.getElementById("laptop1");
  const select2 = document.getElementById("laptop2");
  if (!select1 || !select2) {
    return;
  }

  const tempValue = select1.value;
  select1.value = select2.value;
  select2.value = tempValue;

  if (typeof syncDropdownAvailability === "function") {
    syncDropdownAvailability(select1, select2);
  }

  if (typeof renderSelectionPreview === "function" && typeof getLaptopById === "function") {
    renderSelectionPreview("preview1", getLaptopById(select1.value));
    renderSelectionPreview("preview2", getLaptopById(select2.value));
  }

  const resultContainer = document.getElementById("comparisonResult");
  if (resultContainer && resultContainer.querySelector(".comparison-table")) {
    handleCompare();
  }
}

/**
 * Clears both dropdowns, selection previews, and comparison results.
 */
function handleReset() {
  const select1 = document.getElementById("laptop1");
  const select2 = document.getElementById("laptop2");
  const resultContainer = document.getElementById("comparisonResult");

  if (select1) {
    select1.value = "";
  }
  if (select2) {
    select2.value = "";
  }

  if (typeof syncDropdownAvailability === "function" && select1 && select2) {
    syncDropdownAvailability(select1, select2);
  }

  if (typeof renderSelectionPreview === "function") {
    renderSelectionPreview("preview1", null);
    renderSelectionPreview("preview2", null);
  }

  if (resultContainer) {
    renderReadyState(resultContainer);
  }
}

/**
 * Sets up responsive mobile navigation toggle behavior.
 */
function initNavigationToggle() {
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (!navToggle || !primaryNav || navToggle.dataset.navInitialized) {
    return;
  }

  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  navToggle.dataset.navInitialized = "true";
}

/**
 * Binds all comparison, swap, reset, and navigation event listeners on load.
 */
function initComparisonModule() {
  const compareBtn = document.getElementById("compareBtn");
  const comparisonForm = document.getElementById("comparisonForm");
  const swapBtn = document.getElementById("swapBtn");
  const resetBtn = document.getElementById("resetBtn");

  if (compareBtn && !compareBtn.dataset.comparisonInitialized) {
    compareBtn.addEventListener("click", handleCompare);
    compareBtn.dataset.comparisonInitialized = "true";
  }

  if (comparisonForm && !comparisonForm.dataset.comparisonInitialized) {
    comparisonForm.addEventListener("submit", (event) => {
      event.preventDefault();
      handleCompare();
    });
    comparisonForm.dataset.comparisonInitialized = "true";
  }

  if (swapBtn && !swapBtn.dataset.comparisonInitialized) {
    swapBtn.addEventListener("click", handleSwap);
    swapBtn.dataset.comparisonInitialized = "true";
  }

  if (resetBtn && !resetBtn.dataset.comparisonInitialized) {
    resetBtn.addEventListener("click", handleReset);
    resetBtn.dataset.comparisonInitialized = "true";
  }

  initNavigationToggle();
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initComparisonModule);
  } else {
    initComparisonModule();
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    COMPARISON_SPECS,
    parseResolutionPixels,
    validateSelection,
    compareMetric,
    evaluateLaptopComparison,
    renderComparisonResults,
    renderValidationMessage,
    renderReadyState,
    handleCompare,
    handleSwap,
    handleReset,
    initComparisonModule
  };
}
