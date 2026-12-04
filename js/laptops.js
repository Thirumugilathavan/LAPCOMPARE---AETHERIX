/**
 * ============================================================================
 * Member 2: Laptop Database & Dropdown Functionality (js/laptops.js)
 * ============================================================================
 * Shared Integration Contract Exports (Global Scope):
 *   - laptops               : Array of laptop specification objects
 *   - getLaptopById(id)     : Returns matching laptop object or null
 *   - getSelectedLaptops()  : Reads #laptop1 and #laptop2 and returns selections
 *   - formatStorage(gb)     : Formats numeric GB storage cleanly (e.g., 1 TB)
 *   - formatPrice(amount)   : Formats numeric USD price cleanly (e.g., $1,299)
 * ============================================================================
 */

"use strict";

/**
 * Curated catalog of 14 laptop models across 10 brands.
 * Numeric fields (ram, storage, batteryLife, weight, price, processorScore,
 * gpuScore) allow accurate conditional comparison without string-parsing bugs.
 */
const laptops = [
  {
    id: "apple-macbook-air-m3",
    brand: "Apple",
    model: "MacBook Air 13\" (M3)",
    category: "Ultrabook",
    processor: "Apple M3 (8-Core CPU)",
    processorScore: 86,
    gpu: "Apple 10-Core Integrated GPU",
    gpuScore: 68,
    ram: 16,
    storage: 512,
    display: "13.6\" Liquid Retina (2560x1664, 60Hz)",
    batteryLife: 18,
    weight: 1.24,
    price: 1299,
    os: "macOS Sonoma",
    ports: "2x Thunderbolt 4, MagSafe 3, 3.5mm Audio"
  },
  {
    id: "apple-macbook-pro-16-m3pro",
    brand: "Apple",
    model: "MacBook Pro 16\" (M3 Pro)",
    category: "Workstation",
    processor: "Apple M3 Pro (12-Core CPU)",
    processorScore: 95,
    gpu: "Apple 18-Core Integrated GPU",
    gpuScore: 84,
    ram: 36,
    storage: 1024,
    display: "16.2\" Liquid Retina XDR (3456x2234, 120Hz)",
    batteryLife: 22,
    weight: 2.14,
    price: 2499,
    os: "macOS Sonoma",
    ports: "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3"
  },
  {
    id: "dell-xps-13-9340",
    brand: "Dell",
    model: "XPS 13 (9340)",
    category: "Ultrabook",
    processor: "Intel Core Ultra 5 125H",
    processorScore: 80,
    gpu: "Intel Arc Graphics (7-Core)",
    gpuScore: 56,
    ram: 16,
    storage: 1024,
    display: "13.4\" FHD+ InfinityEdge (1920x1200, 120Hz)",
    batteryLife: 15,
    weight: 1.19,
    price: 1299,
    os: "Windows 11 Home",
    ports: "2x Thunderbolt 4 (USB-C)"
  },
  {
    id: "hp-spectre-x360-14",
    brand: "HP",
    model: "Spectre x360 14",
    category: "2-in-1 Convertible",
    processor: "Intel Core Ultra 7 155H",
    processorScore: 85,
    gpu: "Intel Arc Graphics (8-Core)",
    gpuScore: 60,
    ram: 16,
    storage: 512,
    display: "14.0\" 2.8K OLED Touch (2880x1800, 120Hz)",
    batteryLife: 16,
    weight: 1.45,
    price: 1399,
    os: "Windows 11 Home",
    ports: "2x Thunderbolt 4, 1x USB-A, 3.5mm Audio"
  },
  {
    id: "lenovo-thinkpad-x1-carbon-g12",
    brand: "Lenovo",
    model: "ThinkPad X1 Carbon Gen 12",
    category: "Business",
    processor: "Intel Core Ultra 7 155U",
    processorScore: 82,
    gpu: "Intel Integrated Graphics",
    gpuScore: 52,
    ram: 32,
    storage: 1024,
    display: "14.0\" WUXGA Anti-Glare IPS (1920x1200, 60Hz)",
    batteryLife: 14,
    weight: 1.09,
    price: 1649,
    os: "Windows 11 Pro",
    ports: "2x Thunderbolt 4, 2x USB-A, HDMI 2.1, 3.5mm"
  },
  {
    id: "lenovo-legion-5i-gen9",
    brand: "Lenovo",
    model: "Legion 5i (Gen 9)",
    category: "Gaming",
    processor: "Intel Core i7-14650HX",
    processorScore: 92,
    gpu: "NVIDIA GeForce RTX 4060 (8GB)",
    gpuScore: 88,
    ram: 16,
    storage: 1024,
    display: "16.0\" WQXGA IPS (2560x1600, 165Hz)",
    batteryLife: 7,
    weight: 2.30,
    price: 1499,
    os: "Windows 11 Home",
    ports: "2x USB-C, 3x USB-A, HDMI 2.1, RJ45 Ethernet"
  },
  {
    id: "asus-rog-zephyrus-g14",
    brand: "ASUS",
    model: "ROG Zephyrus G14 (2024)",
    category: "Gaming Ultraportable",
    processor: "AMD Ryzen 9 8945HS",
    processorScore: 91,
    gpu: "NVIDIA GeForce RTX 4060 (8GB)",
    gpuScore: 88,
    ram: 16,
    storage: 1024,
    display: "14.0\" 3K ROG Nebula OLED (2880x1800, 120Hz)",
    batteryLife: 10,
    weight: 1.50,
    price: 1599,
    os: "Windows 11 Home",
    ports: "2x USB-C (1x USB4), 2x USB-A, HDMI 2.1, microSD"
  },
  {
    id: "asus-zenbook-14-oled",
    brand: "ASUS",
    model: "Zenbook 14 OLED (UX3405)",
    category: "Ultrabook",
    processor: "Intel Core Ultra 5 125H",
    processorScore: 80,
    gpu: "Intel Arc Graphics (7-Core)",
    gpuScore: 56,
    ram: 16,
    storage: 512,
    display: "14.0\" FHD+ OLED (1920x1200, 60Hz)",
    batteryLife: 15,
    weight: 1.20,
    price: 999,
    os: "Windows 11 Home",
    ports: "2x Thunderbolt 4, 1x USB-A, HDMI 2.1"
  },
  {
    id: "acer-aspire-5-15",
    brand: "Acer",
    model: "Aspire 5 (A515-58M)",
    category: "Budget Everyday",
    processor: "Intel Core i5-1335U",
    processorScore: 70,
    gpu: "Intel Iris Xe Graphics",
    gpuScore: 44,
    ram: 8,
    storage: 512,
    display: "15.6\" Full HD IPS (1920x1080, 60Hz)",
    batteryLife: 9,
    weight: 1.78,
    price: 649,
    os: "Windows 11 Home",
    ports: "1x USB-C (Thunderbolt 4), 2x USB-A, HDMI 2.1"
  },
  {
    id: "acer-swift-go-14",
    brand: "Acer",
    model: "Swift Go 14 (SFG14)",
    category: "Everyday Ultraportable",
    processor: "Intel Core Ultra 7 155H",
    processorScore: 85,
    gpu: "Intel Arc Graphics (8-Core)",
    gpuScore: 60,
    ram: 16,
    storage: 512,
    display: "14.0\" WUXGA IPS Touch (1920x1200, 60Hz)",
    batteryLife: 12,
    weight: 1.32,
    price: 849,
    os: "Windows 11 Home",
    ports: "2x USB-C (USB4), 2x USB-A, HDMI 2.1, microSD"
  },
  {
    id: "msi-katana-15",
    brand: "MSI",
    model: "Katana 15 (B13V)",
    category: "Gaming",
    processor: "Intel Core i7-13620H",
    processorScore: 87,
    gpu: "NVIDIA GeForce RTX 4070 (8GB)",
    gpuScore: 93,
    ram: 16,
    storage: 1024,
    display: "15.6\" FHD IPS-Level (1920x1080, 144Hz)",
    batteryLife: 6,
    weight: 2.25,
    price: 1199,
    os: "Windows 11 Home",
    ports: "1x USB-C, 3x USB-A, HDMI 2.1, RJ45 Ethernet"
  },
  {
    id: "microsoft-surface-laptop-7",
    brand: "Microsoft",
    model: "Surface Laptop 7 (13.8\")",
    category: "Ultrabook",
    processor: "Qualcomm Snapdragon X Elite",
    processorScore: 88,
    gpu: "Qualcomm Adreno Integrated GPU",
    gpuScore: 62,
    ram: 16,
    storage: 512,
    display: "13.8\" PixelSense Flow Touch (2304x1536, 120Hz)",
    batteryLife: 20,
    weight: 1.34,
    price: 1199,
    os: "Windows 11 Home (Copilot+ PC)",
    ports: "2x USB4 (USB-C), 1x USB-A, Surface Connect"
  },
  {
    id: "samsung-galaxy-book4-pro",
    brand: "Samsung",
    model: "Galaxy Book4 Pro (14\")",
    category: "Ultrabook",
    processor: "Intel Core Ultra 7 155H",
    processorScore: 85,
    gpu: "Intel Arc Graphics (8-Core)",
    gpuScore: 60,
    ram: 16,
    storage: 512,
    display: "14.0\" Dynamic AMOLED 2X Touch (2880x1800, 120Hz)",
    batteryLife: 15,
    weight: 1.23,
    price: 1449,
    os: "Windows 11 Home",
    ports: "2x Thunderbolt 4, 1x USB-A, HDMI 2.1, microSD"
  },
  {
    id: "lg-gram-16",
    brand: "LG",
    model: "gram 16 (2024)",
    category: "Ultralight Productivity",
    processor: "Intel Core Ultra 7 155H",
    processorScore: 85,
    gpu: "Intel Arc Graphics (8-Core)",
    gpuScore: 60,
    ram: 32,
    storage: 2048,
    display: "16.0\" WQXGA Anti-Glare IPS (2560x1600, 60Hz)",
    batteryLife: 19,
    weight: 1.19,
    price: 1349,
    os: "Windows 11 Home",
    ports: "2x Thunderbolt 4, 2x USB-A, HDMI, microSD"
  }
];

/**
 * Formats storage capacity from GB into a clean readable string.
 * @param {number} storageGb
 * @returns {string}
 */
function formatStorage(storageGb) {
  if (storageGb >= 1024 && storageGb % 1024 === 0) {
    const tb = storageGb / 1024;
    return `${tb} TB (${storageGb} GB)`;
  }
  return `${storageGb} GB`;
}

/**
 * Formats a numeric USD price into currency format.
 * @param {number} amount
 * @returns {string}
 */
function formatPrice(amount) {
  return `$${Number(amount).toLocaleString("en-US")}`;
}

/**
 * Shared Contract Function: Looks up a laptop object by its unique ID.
 * @param {string} id
 * @returns {object|null}
 */
function getLaptopById(id) {
  if (!id) {
    return null;
  }
  const normalizedId = String(id).trim();
  return laptops.find((item) => item.id === normalizedId) || null;
}

/**
 * Shared Contract Function: Reads #laptop1 and #laptop2 dropdowns and resolves
 * the corresponding laptop objects from the database.
 * @returns {{ laptop1Id: string, laptop2Id: string, laptop1: object|null, laptop2: object|null }}
 */
function getSelectedLaptops() {
  const select1 = document.getElementById("laptop1");
  const select2 = document.getElementById("laptop2");

  const laptop1Id = select1 ? select1.value.trim() : "";
  const laptop2Id = select2 ? select2.value.trim() : "";

  return {
    laptop1Id,
    laptop2Id,
    laptop1: getLaptopById(laptop1Id),
    laptop2: getLaptopById(laptop2Id)
  };
}

/**
 * Populates a <select> dropdown with all laptops from the array while
 * keeping its initial placeholder option intact.
 * @param {HTMLSelectElement|null} selectElement
 */
function populateDropdown(selectElement) {
  if (!selectElement) {
    return;
  }

  // Keep only the first placeholder option if already populated
  while (selectElement.options.length > 1) {
    selectElement.remove(1);
  }

  laptops.forEach((laptop) => {
    const option = document.createElement("option");
    option.value = laptop.id;
    option.textContent = `${laptop.brand} ${laptop.model} — ${formatPrice(laptop.price)}`;
    selectElement.appendChild(option);
  });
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
 * Initializes both laptop dropdowns and attaches change listeners for previews.
 */
function initLaptopDatabaseUI() {
  const select1 = document.getElementById("laptop1");
  const select2 = document.getElementById("laptop2");
  const countStat = document.getElementById("catalogCountStat");

  if (countStat) {
    countStat.textContent = String(laptops.length);
  }

  populateDropdown(select1);
  populateDropdown(select2);

  if (select1) {
    select1.addEventListener("change", () => {
      renderSelectionPreview("preview1", getLaptopById(select1.value));
    });
  }

  if (select2) {
    select2.addEventListener("change", () => {
      renderSelectionPreview("preview2", getLaptopById(select2.value));
    });
  }
}

document.addEventListener("DOMContentLoaded", initLaptopDatabaseUI);
