let menuData = [];

// =========================
// LOAD MENU
// =========================

fetch("/api/menu")
    .then(response => response.json())
    .then(data => {

        menuData = data;

        displayMenu(menuData);

    })
    .catch(error => {

        console.error("Error loading menu:", error);

    });


// =========================
// DISPLAY MENU
// =========================

function displayMenu(items) {

    const container = document.getElementById("menuContainer");

    container.innerHTML = "";

    items.forEach(item => {

        // Use Cloudinary image if available
        let image = "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085";

        if (
            item.image_url &&
            item.image_url.trim() !== ""
        ) {
            image = item.image_url;
        }

        container.innerHTML += `

        <div class="card">

            <img
                src="${image}"
                alt="${item.name}"
                loading="lazy"
                onerror="this.src='https://images.unsplash.com/photo-1495474472287-4d71bcdd2085'"
            >

            <div class="card-content">

                <h3>${item.name}</h3>

                <p>${item.description || ""}</p>

                <p class="category">
                    ${item.category}
                </p>

                <div class="price">
                    ${Number(item.price).toFixed(2)} ETB
                </div>

            </div>

        </div>

        `;

    });

}



// =========================
// FILTER CATEGORY
// =========================

function filterCategory(category) {

    if (category === "All") {

        displayMenu(menuData);

        return;

    }

    const result = menuData.filter(item => item.category === category);

    displayMenu(result);

}



// =========================
// SEARCH
// =========================

function searchFood() {

    const value = document
        .getElementById("search")
        .value
        .toLowerCase();

    const result = menuData.filter(item =>

        item.name.toLowerCase().includes(value)

    );

    displayMenu(result);

}



// =========================
// SCROLL TO MENU
// =========================

function openMenu() {

    const menu = document.querySelector(".menu");

    if (menu) {

        menu.scrollIntoView({

            behavior: "smooth"

        });

    }

}
function setGridView() {

    document
        .getElementById("menuContainer")
        .className = "grid-view";

}

function setListView() {

    document
        .getElementById("menuContainer")
        .className = "list-view";

}