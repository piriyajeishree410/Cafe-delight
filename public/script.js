// public/script.js
const grid = document.querySelector(".row.justify-content-center");

async function loadMenu() {
  try {
    const res = await fetch("/api/menu");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = await res.json();

    // Clear existing cards (if any)
    grid.innerHTML = "";

    // Render cards from API data
    for (const item of items) {
      const col = document.createElement("div");
      col.className = "col-md-4 mb-3";

      col.innerHTML = `
        <div class="card bg-dark text-light p-3 shadow-sm border border-info">
          <h3>${item.name}</h3>
          <p class="mb-1">$${item.price.toFixed(2)}</p>
          <small class="text-secondary">${(item.tags || []).join(", ")}</small>
          <button class="btn btn-info order-btn mt-2" data-id="${item._id}">Order Now</button>
        </div>
      `;
      grid.appendChild(col);
    }

    // Attach events after rendering
    document.querySelectorAll(".order-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        alert(`Order placed for item: ${id} ☕`);
        // (Later: POST /api/orders)
      });
    });
  } catch (err) {
    console.error("Failed to load menu:", err);
  }
}
loadMenu();
