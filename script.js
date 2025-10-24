let filterMode = "all"; // "all", "crossed", or "uncrossed"

// Load saved items on page load
window.onload = function() {
    loadItems();
    applyFilter();
};

// Add a new item
function addItem() {
    const input = document.getElementById("search");
    const list = document.getElementById("items");
    const itemText = input.value.trim();

    if (itemText === "") return;

    const newItem = document.createElement("p");
    newItem.textContent = itemText;
    newItem.classList.add("item");

    newItem.onclick = function() {
        newItem.classList.toggle("crossed");
        saveItems(); // update storage after toggling
        applyFilter();
    };

    list.appendChild(newItem);
    input.value = "";

    saveItems();
    applyFilter();
}

// Clear all items
function clearItems() {
    document.getElementById("items").innerHTML = "";
    localStorage.removeItem("groceryList");
}

// Toggle filter mode
function toggleFilter() {
    const button = document.getElementById("filter");

    if (filterMode === "all") {
        filterMode = "uncrossed";
        button.textContent = "Show: Uncrossed";
    } else if (filterMode === "uncrossed") {
        filterMode = "crossed";
        button.textContent = "Show: Crossed";
    } else {
        filterMode = "all";
        button.textContent = "Show: All";
    }

    applyFilter();
}

// Apply filter to visible items
function applyFilter() {
    const items = document.querySelectorAll("#items .item");

    items.forEach(item => {
        if (filterMode === "all") {
            item.style.display = "block";
        } else if (filterMode === "crossed") {
            item.style.display = item.classList.contains("crossed") ? "block" : "none";
        } else if (filterMode === "uncrossed") {
            item.style.display = item.classList.contains("crossed") ? "none" : "block";
        }
    });
}

// Save items to localStorage
function saveItems() {
    const items = document.querySelectorAll("#items .item");
    const data = [];

    items.forEach(item => {
        data.push({
            text: item.textContent,
            crossed: item.classList.contains("crossed")
        });
    });

    localStorage.setItem("groceryList", JSON.stringify(data));
}

// Load items from localStorage
function loadItems() {
    const saved = JSON.parse(localStorage.getItem("groceryList") || "[]");
    const list = document.getElementById("items");

    saved.forEach(obj => {
        const item = document.createElement("p");
        item.textContent = obj.text;
        item.classList.add("item");
        if (obj.crossed) item.classList.add("crossed");

        item.onclick = function() {
            item.classList.toggle("crossed");
            saveItems();
            applyFilter();
        };

        list.appendChild(item);
    });
}
