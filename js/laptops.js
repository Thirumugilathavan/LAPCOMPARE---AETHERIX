/**
 * ============================================================================
 * Member 2: Laptop Database & Dropdown Functionality (js/laptops.js)
 * Contributor: Yazh
 * ============================================================================
 * DISCLAIMER:
 * All laptop specifications and prices (in Indian Rupees / INR) in this file
 * are realistic sample data created for application development and academic
 * demonstration. They do NOT represent live market prices or official OEM quotes.
 *
 * Shared Integration Contract Exports (Global Scope):
 *   - laptops                        : Array of 15 laptop specification objects
 *   - getLaptopById(id)              : Returns matching laptop object or null
 *   - getSelectedLaptops()           : Returns { laptop1Id, laptop2Id, laptop1,
 *                                      laptop2, isValid, error }
 *   - validateLaptopSelections()     : Returns { isValid, error, laptop1, laptop2 }
 *   - formatStorage(gb)              : Formats numeric GB storage cleanly (e.g., 1 TB)
 *   - formatPrice(amount)            : Formats numeric INR price cleanly (e.g., ₹64,990)
 *   - renderSelectionPreview(id,obj) : Updates selection hardware preview card
 * ============================================================================
 */

"use strict";

/**
 * Sample catalog of 15 laptop models across 6 popular brands:
 * HP, Dell, Lenovo, ASUS, Acer, Apple.
 * Numeric fields (ram, storage, batteryLife, weight, price, processorScore,
 * gpuScore) support clean comparison without string-parsing errors.
 * Prices are in Indian Rupees (INR) — sample data only, not live market info.
 */
const laptops = [
  {
    id: "hp-pavilion-15",
    brand: "HP",
    model: "Pavilion 15 (13th Gen)",
    category: "Everyday Laptop",
    processor: "Intel Core i5-1335U",
    processorScore: 76,
    graphics: "Intel Iris Xe Graphics",
    gpu: "Intel Iris Xe Graphics",
    gpuScore: 46,
    ram: 16,
    storage: 512,
    storageType: "NVMe PCIe Gen 4 SSD",
    displaySize: "15.6 inches",
    resolution: "1920 x 1080 (Full HD IPS)",
    display: "15.6\" Full HD IPS (1920x1080, 60Hz)",
    batteryLife: 8,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 1.75,
    price: 64990,
    ports: "1x USB-C, 2x USB-A, HDMI 2.1, 3.5mm Audio"
  },
  {
    id: "hp-victus-16",
    brand: "HP",
    model: "Victus 16 Gaming",
    category: "Gaming",
    processor: "AMD Ryzen 7 7840HS",
    processorScore: 89,
    graphics: "NVIDIA GeForce RTX 4060 (8 GB)",
    gpu: "NVIDIA GeForce RTX 4060 (8 GB)",
    gpuScore: 88,
    ram: 16,
    storage: 1024,
    storageType: "NVMe PCIe Gen 4 SSD",
    displaySize: "16.1 inches",
    resolution: "1920 x 1080 (Full HD 144Hz)",
    display: "16.1\" Full HD IPS (1920x1080, 144Hz)",
    batteryLife: 6.5,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 2.33,
    price: 109990,
    ports: "1x USB-C, 3x USB-A, HDMI 2.1, RJ45 Ethernet"
  },
  {
    id: "hp-spectre-x360-14",
    brand: "HP",
    model: "Spectre x360 14 OLED",
    category: "2-in-1 Convertible",
    processor: "Intel Core Ultra 7 155H",
    processorScore: 85,
    graphics: "Intel Arc Graphics",
    gpu: "Intel Arc Graphics",
    gpuScore: 60,
    ram: 16,
    storage: 1024,
    storageType: "NVMe PCIe Gen 4 SSD",
    displaySize: "14.0 inches",
    resolution: "2880 x 1800 (2.8K OLED Touch)",
    display: "14.0\" 2.8K OLED Touch (2880x1800, 120Hz)",
    batteryLife: 12,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 1.44,
    price: 149990,
    ports: "2x Thunderbolt 4, 1x USB-A, 3.5mm Audio"
  },
  {
    id: "dell-inspiron-15-3530",
    brand: "Dell",
    model: "Inspiron 15 3530",
    category: "Budget Everyday",
    processor: "Intel Core i5-1335U",
    processorScore: 74,
    graphics: "Intel UHD Graphics",
    gpu: "Intel UHD Graphics",
    gpuScore: 38,
    ram: 16,
    storage: 512,
    storageType: "M.2 PCIe NVMe SSD",
    displaySize: "15.6 inches",
    resolution: "1920 x 1080 (Full HD 120Hz)",
    display: "15.6\" Full HD WVA (1920x1080, 120Hz)",
    batteryLife: 7.5,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 1.66,
    price: 57990,
    ports: "1x USB-C, 2x USB-A, HDMI 1.4, SD Card Reader"
  },
  {
    id: "dell-xps-13-9340",
    brand: "Dell",
    model: "XPS 13 9340",
    category: "Ultrabook",
    processor: "Intel Core Ultra 7 155H",
    processorScore: 85,
    graphics: "Intel Arc Graphics",
    gpu: "Intel Arc Graphics",
    gpuScore: 60,
    ram: 16,
    storage: 1024,
    storageType: "M.2 PCIe Gen 4 NVMe SSD",
    displaySize: "13.4 inches",
    resolution: "1920 x 1200 (FHD+ InfinityEdge)",
    display: "13.4\" FHD+ InfinityEdge (1920x1200, 120Hz)",
    batteryLife: 13,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 1.19,
    price: 159990,
    ports: "2x Thunderbolt 4 (USB-C)"
  },
  {
    id: "lenovo-ideapad-slim-5",
    brand: "Lenovo",
    model: "IdeaPad Slim 5",
    category: "Everyday Ultraportable",
    processor: "AMD Ryzen 5 7530U",
    processorScore: 73,
    graphics: "AMD Radeon Integrated Graphics",
    gpu: "AMD Radeon Integrated Graphics",
    gpuScore: 44,
    ram: 16,
    storage: 512,
    storageType: "M.2 PCIe NVMe SSD",
    displaySize: "14.0 inches",
    resolution: "1920 x 1200 (WUXGA IPS)",
    display: "14.0\" WUXGA IPS (1920x1200, 60Hz)",
    batteryLife: 10,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 1.46,
    price: 54990,
    ports: "2x USB-C, 2x USB-A, HDMI 1.4b, microSD"
  },
  {
    id: "lenovo-legion-5-pro",
    brand: "Lenovo",
    model: "Legion Pro 5",
    category: "Gaming",
    processor: "Intel Core i7-14650HX",
    processorScore: 92,
    graphics: "NVIDIA GeForce RTX 4060 (8 GB)",
    gpu: "NVIDIA GeForce RTX 4060 (8 GB)",
    gpuScore: 88,
    ram: 16,
    storage: 1024,
    storageType: "NVMe PCIe Gen 4 SSD",
    displaySize: "16.0 inches",
    resolution: "2560 x 1600 (WQXGA 165Hz)",
    display: "16.0\" WQXGA IPS (2560x1600, 165Hz)",
    batteryLife: 5.5,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 2.50,
    price: 138990,
    ports: "2x USB-C, 4x USB-A, HDMI 2.1, RJ45 Ethernet"
  },
  {
    id: "lenovo-thinkpad-x1-carbon",
    brand: "Lenovo",
    model: "ThinkPad X1 Carbon Gen 11",
    category: "Business",
    processor: "Intel Core i7-1355U",
    processorScore: 80,
    graphics: "Intel Iris Xe Graphics",
    gpu: "Intel Iris Xe Graphics",
    gpuScore: 48,
    ram: 16,
    storage: 512,
    storageType: "NVMe PCIe Gen 4 SSD",
    displaySize: "14.0 inches",
    resolution: "1920 x 1200 (WUXGA Anti-Glare)",
    display: "14.0\" WUXGA Anti-Glare IPS (1920x1200, 60Hz)",
    batteryLife: 13.5,
    operatingSystem: "Windows 11 Pro",
    os: "Windows 11 Pro",
    weight: 1.12,
    price: 168990,
    ports: "2x Thunderbolt 4, 2x USB-A, HDMI 2.0b, 3.5mm"
  },
  {
    id: "asus-vivobook-16x",
    brand: "ASUS",
    model: "Vivobook 16X Creator",
    category: "Creator",
    processor: "Intel Core i5-12450H",
    processorScore: 78,
    graphics: "NVIDIA GeForce RTX 2050 (4 GB)",
    gpu: "NVIDIA GeForce RTX 2050 (4 GB)",
    gpuScore: 66,
    ram: 16,
    storage: 512,
    storageType: "NVMe PCIe 3.0 SSD",
    displaySize: "16.0 inches",
    resolution: "1920 x 1200 (FHD+ 120Hz)",
    display: "16.0\" FHD+ IPS (1920x1200, 120Hz)",
    batteryLife: 7,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 1.80,
    price: 68990,
    ports: "1x USB-C, 2x USB-A, HDMI 2.1, SD Card Reader"
  },
  {
    id: "asus-zenbook-14-oled",
    brand: "ASUS",
    model: "Zenbook 14 OLED",
    category: "Ultrabook",
    processor: "Intel Core Ultra 5 125H",
    processorScore: 81,
    graphics: "Intel Arc Graphics",
    gpu: "Intel Arc Graphics",
    gpuScore: 56,
    ram: 16,
    storage: 512,
    storageType: "NVMe PCIe Gen 4 SSD",
    displaySize: "14.0 inches",
    resolution: "1920 x 1200 (FHD+ OLED)",
    display: "14.0\" FHD+ OLED (1920x1200, 60Hz)",
    batteryLife: 14,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 1.20,
    price: 94990,
    ports: "2x Thunderbolt 4, 1x USB-A, HDMI 2.1"
  },
  {
    id: "asus-rog-strix-g16",
    brand: "ASUS",
    model: "ROG Strix G16",
    category: "Gaming",
    processor: "Intel Core i7-13650HX",
    processorScore: 90,
    graphics: "NVIDIA GeForce RTX 4060 (8 GB)",
    gpu: "NVIDIA GeForce RTX 4060 (8 GB)",
    gpuScore: 88,
    ram: 16,
    storage: 1024,
    storageType: "NVMe PCIe Gen 4 SSD",
    displaySize: "16.0 inches",
    resolution: "1920 x 1200 (FHD+ 165Hz)",
    display: "16.0\" FHD+ IPS (1920x1200, 165Hz)",
    batteryLife: 5,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 2.50,
    price: 134990,
    ports: "2x USB-C (1x Thunderbolt 4), 2x USB-A, HDMI 2.1, RJ45"
  },
  {
    id: "acer-aspire-5",
    brand: "Acer",
    model: "Aspire 5 (13th Gen)",
    category: "Budget Everyday",
    processor: "Intel Core i5-1335U",
    processorScore: 74,
    graphics: "Intel Iris Xe Graphics",
    gpu: "Intel Iris Xe Graphics",
    gpuScore: 46,
    ram: 16,
    storage: 512,
    storageType: "NVMe PCIe Gen 4 SSD",
    displaySize: "15.6 inches",
    resolution: "1920 x 1080 (Full HD IPS)",
    display: "15.6\" Full HD IPS (1920x1080, 60Hz)",
    batteryLife: 8,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 1.78,
    price: 52990,
    ports: "1x USB-C (Thunderbolt 4), 2x USB-A, HDMI 2.1"
  },
  {
    id: "acer-nitro-v-15",
    brand: "Acer",
    model: "Nitro V 15",
    category: "Budget Gaming",
    processor: "Intel Core i5-13420H",
    processorScore: 80,
    graphics: "NVIDIA GeForce RTX 4050 (6 GB)",
    gpu: "NVIDIA GeForce RTX 4050 (6 GB)",
    gpuScore: 78,
    ram: 16,
    storage: 512,
    storageType: "NVMe PCIe Gen 4 SSD",
    displaySize: "15.6 inches",
    resolution: "1920 x 1080 (Full HD 144Hz)",
    display: "15.6\" Full HD IPS (1920x1080, 144Hz)",
    batteryLife: 6,
    operatingSystem: "Windows 11 Home",
    os: "Windows 11 Home",
    weight: 2.11,
    price: 76990,
    ports: "1x USB-C (Thunderbolt 4), 3x USB-A, HDMI 2.1, RJ45"
  },
  {
    id: "apple-macbook-air-m3",
    brand: "Apple",
    model: "MacBook Air 13 (M3)",
    category: "Ultrabook",
    processor: "Apple M3 (8-Core CPU, 8-Core GPU)",
    processorScore: 86,
    graphics: "Apple 8-Core Integrated GPU",
    gpu: "Apple 8-Core Integrated GPU",
    gpuScore: 66,
    ram: 16,
    storage: 256,
    storageType: "Apple PCIe SSD",
    displaySize: "13.6 inches",
    resolution: "2560 x 1664 (Liquid Retina)",
    display: "13.6\" Liquid Retina (2560x1664, 60Hz)",
    batteryLife: 18,
    operatingSystem: "macOS",
    os: "macOS",
    weight: 1.24,
    price: 114900,
    ports: "2x Thunderbolt 4, MagSafe 3, 3.5mm Audio"
  },
  {
    id: "apple-macbook-pro-14-m3",
    brand: "Apple",
    model: "MacBook Pro 14 (M3 Pro)",
    category: "Workstation",
    processor: "Apple M3 Pro (11-Core CPU, 14-Core GPU)",
    processorScore: 94,
    graphics: "Apple 14-Core Integrated GPU",
    gpu: "Apple 14-Core Integrated GPU",
    gpuScore: 82,
    ram: 18,
    storage: 512,
    storageType: "Apple PCIe SSD",
    displaySize: "14.2 inches",
    resolution: "3024 x 1964 (Liquid Retina XDR)",
    display: "14.2\" Liquid Retina XDR (3024x1964, 120Hz)",
    batteryLife: 18,
    operatingSystem: "macOS",
    os: "macOS",
    weight: 1.61,
    price: 199900,
    ports: "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3"
  }
];

const SELECTOR_IDS = {
  FIRST_DROPDOWN: "laptop1",
  SECOND_DROPDOWN: "laptop2",
  COMPARE_BUTTON: "compareBtn",
  SWAP_BUTTON: "swapBtn",
  RESET_BUTTON: "resetBtn",
  RESULT_CONTAINER: "comparisonResult"
};

const VALIDATION_ATTR = "data-laptop-validation";

/**
 * Formats storage capacity from GB into a clean readable string.
 * @param {number} storageGb
 * @returns {string}
 */
function formatStorage(storageGb) {
  const numericGb = Number(storageGb);
  if (!Number.isFinite(numericGb) || numericGb <= 0) {
    return "Not Specified";
  }
  if (numericGb >= 1024 && numericGb % 1024 === 0) {
    const tb = numericGb / 1024;
    return `${tb} TB (${numericGb} GB)`;
  }
  return `${numericGb} GB`;
}

/**
 * Formats a numeric INR price into Indian currency format.
 * @param {number} amount
 * @returns {string}
 */
function formatPrice(amount) {
  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    return "Not Specified";
  }
  return `₹${numericAmount.toLocaleString("en-IN")}`;
}

/**
 * Shared Contract Function: Looks up a laptop object by its unique ID.
 * @param {string} id
 * @returns {object|null}
 */
function getLaptopById(id) {
  if (typeof id !== "string") {
    return null;
  }

  const normalizedId = id.trim();
  if (!normalizedId) {
    return null;
  }

  return laptops.find((item) => item.id === normalizedId) || null;
}

/**
 * Displays a validation alert inside #comparisonResult when needed.
 * Tagged with data-laptop-validation="true" so valid selections only clear
 * alerts rendered by this module.
 * @param {string} message
 */
function displayValidationMessage(message) {
  const resultContainer = document.getElementById(SELECTOR_IDS.RESULT_CONTAINER);
  if (!resultContainer) {
    return;
  }

  resultContainer.replaceChildren();

  const alertEl = document.createElement("div");
  alertEl.className = "validation-alert alert-warning";
  alertEl.setAttribute("role", "alert");
  alertEl.setAttribute(VALIDATION_ATTR, "true");

  const badge = document.createElement("span");
  badge.className = "alert-badge";
  badge.setAttribute("aria-hidden", "true");
  badge.textContent = "!";

  const textWrapper = document.createElement("div");
  const titleEl = document.createElement("p");
  titleEl.className = "alert-title";
  titleEl.textContent = "Selection Notice";

  const messageEl = document.createElement("p");
  messageEl.className = "alert-message";
  messageEl.textContent = message;

  textWrapper.appendChild(titleEl);
  textWrapper.appendChild(messageEl);
  alertEl.appendChild(badge);
  alertEl.appendChild(textWrapper);
  resultContainer.appendChild(alertEl);
}

/**
 * Clears any validation alert created by this module.
 */
function clearValidationMessage() {
  const resultContainer = document.getElementById(SELECTOR_IDS.RESULT_CONTAINER);
  if (!resultContainer) {
    return;
  }

  const existingAlert = resultContainer.querySelector(`[${VALIDATION_ATTR}="true"]`);
  if (existingAlert) {
    existingAlert.remove();
    if (resultContainer.children.length === 0 && typeof renderReadyState === "function") {
      renderReadyState(resultContainer);
    }
  }
}

/**
 * Populates a <select> dropdown with all laptops from the array while
 * keeping or creating its placeholder option.
 * @param {HTMLSelectElement|null} selectElement
 * @param {string} [placeholderText="-- Select a Laptop --"]
 */
function populateDropdown(selectElement, placeholderText) {
  if (!selectElement) {
    return;
  }

  const defaultLabel = placeholderText || "-- Select a Laptop --";
  let placeholderOption = null;

  if (selectElement.options.length > 0 && selectElement.options[0].value === "") {
    placeholderOption = selectElement.options[0];
  }

  selectElement.replaceChildren();

  if (!placeholderOption) {
    placeholderOption = document.createElement("option");
    placeholderOption.value = "";
    placeholderOption.textContent = defaultLabel;
  }
  selectElement.appendChild(placeholderOption);

  laptops.forEach((laptop) => {
    const option = document.createElement("option");
    option.value = laptop.id;
    option.textContent = `${laptop.brand} ${laptop.model} — ${formatPrice(laptop.price)}`;
    selectElement.appendChild(option);
  });
}

/**
 * Synchronizes option availability across both dropdowns so the laptop selected
 * in one dropdown cannot be picked in the other, while keeping DOM <option>
 * elements intact for swap/reset compatibility and restoring valid selections.
 * @param {HTMLSelectElement} laptop1Select
 * @param {HTMLSelectElement} laptop2Select
 */
function syncDropdownAvailability(laptop1Select, laptop2Select) {
  if (!laptop1Select || !laptop2Select) {
    return;
  }

  const rawId1 = laptop1Select.value.trim();
  const rawId2 = laptop2Select.value.trim();

  const validId1 = getLaptopById(rawId1) ? rawId1 : "";
  const validId2 = getLaptopById(rawId2) ? rawId2 : "";

  Array.from(laptop1Select.options).forEach((option) => {
    if (!option.value) {
      option.disabled = false;
      return;
    }
    option.disabled = Boolean(validId2 && option.value === validId2);
  });

  Array.from(laptop2Select.options).forEach((option) => {
    if (!option.value) {
      option.disabled = false;
      return;
    }
    option.disabled = Boolean(validId1 && option.value === validId1);
  });

  laptop1Select.value = validId1 && validId1 !== validId2 ? validId1 : "";
  laptop2Select.value = validId2 && validId2 !== validId1 ? validId2 : "";
}

/**
 * Updates the quick hardware preview box inside a laptop selection card
 * using pure DOM manipulation.
 * @param {string} previewElementId
 * @param {object|null} laptop
 */
function renderSelectionPreview(previewElementId, laptop) {
  const container = document.getElementById(previewElementId);
  if (!container) {
    return;
  }

  container.replaceChildren();

  if (!laptop) {
    container.classList.remove("has-selection");
    container.classList.add("is-empty");
    const placeholder = document.createElement("p");
    placeholder.className = "preview-placeholder";
    placeholder.textContent = "Choose a model above to preview key hardware details.";
    container.appendChild(placeholder);
    return;
  }

  container.classList.remove("is-empty");
  container.classList.add("has-selection");

  const topRow = document.createElement("div");
  topRow.className = "preview-top";

  const brandSpan = document.createElement("span");
  brandSpan.className = "preview-brand";
  brandSpan.textContent = `${laptop.brand} · ${laptop.category}`;

  const priceSpan = document.createElement("span");
  priceSpan.className = "preview-price";
  priceSpan.textContent = formatPrice(laptop.price);

  topRow.appendChild(brandSpan);
  topRow.appendChild(priceSpan);

  const tagsRow = document.createElement("div");
  tagsRow.className = "preview-tags";

  const quickSpecs = [
    `${laptop.ram} GB RAM`,
    formatStorage(laptop.storage),
    `${laptop.batteryLife}h Battery`,
    `${laptop.weight.toFixed(2)} kg`
  ];

  quickSpecs.forEach((label) => {
    const tag = document.createElement("span");
    tag.className = "preview-tag";
    tag.textContent = label;
    tagsRow.appendChild(tag);
  });

  container.appendChild(topRow);
  container.appendChild(tagsRow);
}

/**
 * Validates #laptop1 and #laptop2 against all required edge cases:
 * both empty, first missing, second missing, invalid IDs, and duplicates.
 * @returns {{ isValid: boolean, error: string|null, laptop1: object|null, laptop2: object|null }}
 */
function validateLaptopSelections() {
  const select1 = document.getElementById(SELECTOR_IDS.FIRST_DROPDOWN);
  const select2 = document.getElementById(SELECTOR_IDS.SECOND_DROPDOWN);

  if (!select1 || !select2) {
    return {
      isValid: false,
      error: "Laptop selection dropdowns (#laptop1 and #laptop2) were not found.",
      laptop1: null,
      laptop2: null
    };
  }

  const id1 = select1.value.trim();
  const id2 = select2.value.trim();

  if (!id1 && !id2) {
    return {
      isValid: false,
      error: "Please select two laptops to compare.",
      laptop1: null,
      laptop2: null
    };
  }

  if (!id1) {
    return {
      isValid: false,
      error: "Please select the first laptop.",
      laptop1: null,
      laptop2: getLaptopById(id2)
    };
  }

  if (!id2) {
    return {
      isValid: false,
      error: "Please select the second laptop.",
      laptop1: getLaptopById(id1),
      laptop2: null
    };
  }

  const laptop1 = getLaptopById(id1);
  const laptop2 = getLaptopById(id2);

  if (!laptop1 && !laptop2) {
    return {
      isValid: false,
      error: "Invalid laptop IDs selected for both dropdowns.",
      laptop1: null,
      laptop2: null
    };
  }

  if (!laptop1) {
    return {
      isValid: false,
      error: "Invalid laptop ID selected for the first laptop.",
      laptop1: null,
      laptop2
    };
  }

  if (!laptop2) {
    return {
      isValid: false,
      error: "Invalid laptop ID selected for the second laptop.",
      laptop1,
      laptop2: null
    };
  }

  if (laptop1.id === laptop2.id) {
    return {
      isValid: false,
      error: "You cannot compare the same laptop twice. Please select two different laptops.",
      laptop1,
      laptop2
    };
  }

  return {
    isValid: true,
    error: null,
    laptop1,
    laptop2
  };
}

/**
 * Shared Contract Function: Reads #laptop1 and #laptop2 dropdowns and resolves
 * the corresponding laptop objects from the database.
 * Preserves { laptop1Id, laptop2Id, laptop1, laptop2 } for comparison.js.
 * @returns {{ laptop1Id: string, laptop2Id: string, laptop1: object|null, laptop2: object|null, isValid: boolean, error: string|null }}
 */
function getSelectedLaptops() {
  const select1 = document.getElementById(SELECTOR_IDS.FIRST_DROPDOWN);
  const select2 = document.getElementById(SELECTOR_IDS.SECOND_DROPDOWN);

  const laptop1Id = select1 ? select1.value.trim() : "";
  const laptop2Id = select2 ? select2.value.trim() : "";
  const validation = validateLaptopSelections();

  return {
    laptop1Id,
    laptop2Id,
    laptop1: getLaptopById(laptop1Id),
    laptop2: getLaptopById(laptop2Id),
    isValid: validation.isValid,
    error: validation.error
  };
}

/**
 * Handles dropdown change events: blocks invalid/duplicate IDs, updates
 * available choices in the paired dropdown, and refreshes hardware previews.
 * @param {HTMLSelectElement} changedSelect
 * @param {HTMLSelectElement} otherSelect
 * @param {string} dropdownLabel
 */
function handleDropdownChange(changedSelect, otherSelect, dropdownLabel) {
  const changedValue = changedSelect.value.trim();
  const otherValue = otherSelect.value.trim();

  if (changedValue !== "" && !getLaptopById(changedValue)) {
    changedSelect.value = "";
    populateDropdown(changedSelect, dropdownLabel === "first" ? "-- Select First Laptop --" : "-- Select Second Laptop --");
    displayValidationMessage(
      `Invalid laptop ID selected for the ${dropdownLabel} laptop. Please choose a valid model.`
    );
  } else if (changedValue !== "" && changedValue === otherValue) {
    changedSelect.value = "";
    displayValidationMessage(
      "You cannot select the same laptop in both dropdowns. Please choose two different laptops."
    );
  } else {
    clearValidationMessage();
  }

  const select1 = document.getElementById(SELECTOR_IDS.FIRST_DROPDOWN);
  const select2 = document.getElementById(SELECTOR_IDS.SECOND_DROPDOWN);
  syncDropdownAvailability(select1, select2);

  if (select1 && select2) {
    renderSelectionPreview("preview1", getLaptopById(select1.value));
    renderSelectionPreview("preview2", getLaptopById(select2.value));
  }
}

/**
 * Initializes both laptop dropdowns and attaches change/swap/reset listeners.
 */
function initLaptopDatabaseUI() {
  const select1 = document.getElementById(SELECTOR_IDS.FIRST_DROPDOWN);
  const select2 = document.getElementById(SELECTOR_IDS.SECOND_DROPDOWN);
  const swapBtn = document.getElementById(SELECTOR_IDS.SWAP_BUTTON);
  const resetBtn = document.getElementById(SELECTOR_IDS.RESET_BUTTON);
  const countStat = document.getElementById("catalogCountStat");

  if (countStat) {
    countStat.textContent = String(laptops.length);
  }

  populateDropdown(select1, "-- Select First Laptop --");
  populateDropdown(select2, "-- Select Second Laptop --");
  syncDropdownAvailability(select1, select2);

  if (select1 && !select1.dataset.laptopsInitialized) {
    select1.addEventListener("change", () => {
      handleDropdownChange(select1, select2, "first");
    });
    select1.dataset.laptopsInitialized = "true";
  }

  if (select2 && !select2.dataset.laptopsInitialized) {
    select2.addEventListener("change", () => {
      handleDropdownChange(select2, select1, "second");
    });
    select2.dataset.laptopsInitialized = "true";
  }

  if (swapBtn && !swapBtn.dataset.laptopsSyncInitialized) {
    swapBtn.addEventListener("click", () => {
      // Run right after comparison.js handleSwap() updates select1/select2 values
      setTimeout(() => {
        syncDropdownAvailability(select1, select2);
      }, 0);
    });
    swapBtn.dataset.laptopsSyncInitialized = "true";
  }

  if (resetBtn && !resetBtn.dataset.laptopsSyncInitialized) {
    resetBtn.addEventListener("click", () => {
      setTimeout(() => {
        syncDropdownAvailability(select1, select2);
      }, 0);
    });
    resetBtn.dataset.laptopsSyncInitialized = "true";
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLaptopDatabaseUI);
  } else {
    initLaptopDatabaseUI();
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    laptops,
    getLaptopById,
    getSelectedLaptops,
    validateLaptopSelections,
    formatStorage,
    formatPrice,
    renderSelectionPreview,
    syncDropdownAvailability,
    initLaptopDatabaseUI
  };
}
