let products = [];
let filteredProducts = [];
let selectedCategory = "all";

const productList = document.getElementById("productList");
const productSearch = document.getElementById("productSearch");
const resultCount = document.getElementById("resultCount");
const cartCount = document.getElementById("cartCount");
const categoryButtons = document.querySelectorAll(".category-button");

fetch("products.json")
    .then(response => response.json())
    .then(data => {
        products = data;
        filteredProducts = products;
        displayProducts();
        updateCartCount();
    })
    .catch(error => {
        console.log(error);
        productList.innerHTML = "<p>Products could not be loaded.</p>";
    });


function displayProducts() {

    productList.innerHTML = "";

    if (filteredProducts.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        resultCount.innerText = "0 products found";
        return;
    }

    filteredProducts.forEach(product => {

        let productBox = document.createElement("div");

        productBox.className = "product";

        productBox.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
                <span>
                    <i class="fa-solid fa-heart"></i>
                </span>
            </div>

            <h3>${product.name}</h3>

            <p>PKR ${product.price.toLocaleString()}</p>

            <button 
                class="primary-button"
                onclick="addToCart(${product.id})">
                ADD TO CART
            </button>
        `;

        productList.appendChild(productBox);
    });

    resultCount.innerText =
        `${filteredProducts.length} product${filteredProducts.length > 1 ? "s" : ""} found`;
}


function addToCart(productId) {

    let product = products.find(item => item.id === productId);

    if (!product) {
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingProduct = cart.find(item => item.id === productId);

    if (existingProduct) {

        if (existingProduct.quantity < product.stock) {
            existingProduct.quantity++;
        } else {
            alert("Maximum available stock reached.");
            return;
        }

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(product.name + " added to cart.");

    window.location.href = "cart.html";
}


function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    if (cartCount) {
        cartCount.innerText = totalItems;
        cartCount.setAttribute(
            "aria-label",
            totalItems + " items in cart"
        );
    }
}


categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        applyFilters();
    });
});


productSearch.addEventListener("input", function () {
    applyFilters();
});


function applyFilters() {

    let searchText = productSearch.value.toLowerCase().trim();

    filteredProducts = products.filter(product => {

        let categoryMatch =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        let searchMatch =
            product.name.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;
    });

    displayProducts();
}


document.getElementById("clearSearch").addEventListener("click", function () {

    productSearch.value = "";

    applyFilters();

});


document.getElementById("resetFilters").addEventListener("click", function () {

    selectedCategory = "all";

    productSearch.value = "";

    categoryButtons.forEach(button => {
        button.classList.remove("active");
    });

    document
        .querySelector('[data-category="all"]')
        .classList.add("active");

    applyFilters();

});


document.getElementById("cartToggle").addEventListener("click", function () {
    window.location.href = "cart.html";
});