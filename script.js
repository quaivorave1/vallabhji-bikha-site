const fallbackCategories = [
  {
    code: "HSP",
    name: "Hospital Consumables",
    description: "Routine supply categories for clinics, hospitals, and care facilities.",
    items: ["Syringes and needles", "Dressing materials", "Disposable gloves", "Patient-care consumables"],
  },
  {
    code: "SUR",
    name: "Surgical Instruments",
    description: "Catalogue families for theatre and procedure-room requirements.",
    items: ["Forceps and clamps", "Scissors and holders", "Sterilization accessories", "Procedure kits"],
  },
  {
    code: "ORT",
    name: "Orthopedic Supports",
    description: "Support products for rehabilitation, mobility, and patient recovery.",
    items: ["Knee and ankle supports", "Shoulder immobilizers", "Back supports", "Walking aids"],
  },
  {
    code: "EQP",
    name: "Equipment",
    description: "Inquiry-led medical equipment categories that require specification review.",
    items: ["Patient monitors", "Infusion pumps", "OT lights", "Pulse oximeters"],
  },
];

function renderCatalogue(categories) {
  const container = document.querySelector("#catalogue");

  container.innerHTML = categories
    .map(
      (category) => `
        <article class="card">
          <span class="category-code">${category.code}</span>
          <h3>${category.name}</h3>
          <p>${category.description}</p>
          <ul>
            ${category.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
      `,
    )
    .join("");
}

async function loadCatalogue() {
  if (window.location.protocol === "file:") {
    renderCatalogue(fallbackCategories);
    return;
  }

  try {
    const response = await fetch("data/products.json");
    renderCatalogue(await response.json());
  } catch {
    renderCatalogue(fallbackCategories);
  }
}

loadCatalogue();
