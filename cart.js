let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartProducts = document.getElementById("cartProducts");
const totalItems = document.getElementById("totalItems");
const cartSubtotal = document.getElementById("cartSubtotal");


function displayCart() {

    cartProducts.innerHTML = "";

    if (cart.length === 0) {

        cartProducts.innerHTML = `
            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <h2>Your Cart Is Empty</h2>

                <p>
                    You have not added any products to your cart yet.
                </p>

                <a href="products.html" class="shop-button">
                    CONTINUE SHOPPING
                </a>

            </div>
        `;

        totalItems.innerText = "0";
        cartSubtotal.innerText = "PKR 0";

        return;
    }


    cart.forEach(item => {

        let itemTotal = item.price * item.quantity;

        let cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-details">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    PKR ${item.price.toLocaleString()}
                </p>

                <div class="quantity">

                    <button
                        onclick="decreaseQuantity(${item.id})">
                        -
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="increaseQuantity(${item.id})">
                        +
                    </button>

                </div>

            </div>

            <div>

                <strong>
                    PKR ${itemTotal.toLocaleString()}
                </strong>

                <br><br>

                <button
                    class="remove-button"
                    onclick="removeFromCart(${item.id})">

                    REMOVE

                </button>

            </div>

        `;

        cartProducts.appendChild(cartItem);

    });


    updateSummary();
}


function increaseQuantity(id) {

    let item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    }

    saveCart();
}


function decreaseQuantity(id) {

    let item = cart.find(product => product.id === id);

    if (!item) {
        return;
    }

    if (item.quantity > 1) {

        item.quantity--;

    } else {

        cart = cart.filter(product => product.id !== id);

    }

    saveCart();
}


function removeFromCart(id) {

    cart = cart.filter(product => product.id !== id);

    saveCart();
}


function clearCart() {

    cart = [];

    localStorage.removeItem("cart");

    displayCart();
}


function updateSummary() {

    let items = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    let subtotal = cart.reduce(
        (total, item) => total + (item.price * item.quantity),
        0
    );

    totalItems.innerText = items;

    cartSubtotal.innerText =
        "PKR " + subtotal.toLocaleString();
}


function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    displayCart();
}


displayCart();