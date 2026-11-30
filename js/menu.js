document.addEventListener("DOMContentLoaded", function () {
    const foodGrid = document.getElementById("foodGrid");
    const categoryButtons = document.querySelectorAll(".category-btn");
    const searchInput = document.getElementById("foodSearch");
    const noResults = document.getElementById("noResults");
    const resultsLine = document.getElementById("resultsLine");
    const modal = document.getElementById("foodModal");
    let selectedCategory = "All";

    function displayFood(items) {
        foodGrid.innerHTML = "";

        items.forEach(function (food) {
            const card = document.createElement("article");
            card.className = "food-card";
            const dietClass = food.type === "Veg" ? "" : "non-veg";
            card.innerHTML = `
                <div class="food-card-image">
                    <img src="${food.image}" alt="${food.name}">
                    <span class="diet-label ${dietClass}">${food.type}</span>
                    <span class="availability-label">${food.available ? "Available" : "Sold out"}</span>
                </div>
                <div class="food-card-body">
                    <div class="food-card-top">
                        <h3>${food.name}</h3>
                        <span class="food-price">₹${food.price}</span>
                    </div>
                    <p>${food.description}</p>
                    <div class="food-card-bottom">
                        <span class="food-category">${food.category}</span>
                        <button class="details-btn" data-id="${food.id}">View Details</button>
                    </div>
                </div>`;
            foodGrid.appendChild(card);
        });

        noResults.hidden = items.length !== 0;
        resultsLine.textContent = `Showing ${items.length} ${items.length === 1 ? "item" : "items"}`;
    }

    function filterFood() {
        const searchText = searchInput.value.toLowerCase().trim();
        const filteredItems = window.foodItems.filter(function (food) {
            const matchesCategory = selectedCategory === "All" || food.category === selectedCategory;
            const matchesSearch = food.name.toLowerCase().includes(searchText);
            return matchesCategory && matchesSearch;
        });
        displayFood(filteredItems);
    }

    categoryButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            categoryButtons.forEach(btn => btn.classList.remove("selected"));
            button.classList.add("selected");
            selectedCategory = button.dataset.category;
            filterFood();
        });
    });

    searchInput.addEventListener("input", filterFood);

    foodGrid.addEventListener("click", function (event) {
        const detailsButton = event.target.closest(".details-btn");
        if (!detailsButton) return;

        const food = window.foodItems.find(item => item.id === Number(detailsButton.dataset.id));
        if (!food) return;

        document.getElementById("modalImage").src = food.image;
        document.getElementById("modalImage").alt = food.name;
        document.getElementById("modalName").textContent = food.name;
        document.getElementById("modalCategory").textContent = food.category;
        document.getElementById("modalDescription").textContent = food.description;
        document.getElementById("modalPrice").textContent = `₹${food.price}`;
        document.getElementById("modalDiet").textContent = food.type;
        document.getElementById("modalSpice").textContent = food.spice;
        modal.classList.add("show");
        modal.setAttribute("aria-hidden", "false");
    });

    function closeModal() {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
    }

    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", closeModal);
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeModal();
    });

    displayFood(window.foodItems);
});
