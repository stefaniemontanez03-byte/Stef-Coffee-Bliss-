
// @ts-nocheck

// =====================================
// STEF COFFEE BLISS
// COMPLETE JAVASCRIPT
// =====================================


// 1. COFFEE MENU - 20 PRODUCTS

const products = [

    {
        id: 1,
        name: "Espresso",
        price: 80,
        image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Americano",
        price: 90,
        image: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Cappuccino",
        price: 110,
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Cafe Latte",
        price: 120,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Caramel Macchiato",
        price: 140,
        image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Spanish Latte",
        price: 130,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Mocha",
        price: 125,
        image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Vanilla Latte",
        price: 135,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        name: "Iced Coffee",
        price: 100,
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Cold Brew",
        price: 120,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Iced Matcha Latte",
        price: 145,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        name: "Chocolate Frappe",
        price: 150,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 13,
        name: "Coffee Frappe",
        price: 160,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 14,
        name: "Cookies and Cream",
        price: 140,
        image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 15,
        name: "Java Chip Frappe",
        price: 145,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 16,
        name: "Strawberry Frappe",
        price: 130,
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 17,
        name: "Chocolate Cake",
        price: 100,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 18,
        name: "Blueberry Cheesecake",
        price: 130,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 19,
        name: "Croissant",
        price: 85,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 20,
        name: "Donut",
        price: 50,
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=80"
    }

];


// 2. CART

let cart = [];
let isLoggedIn = false;


// 3. NAVIGATION

function showPage(pageName) {

    // Require login before accessing website sections
    if (!isLoggedIn && pageName !== "login") {

        alert("Please login first!");

        pageName = "login";
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
        window.scrollTo(0, 0);
    }

    if (pageName === "cart") {
        displayCart();
    }

}


// Navigation buttons

document.querySelectorAll("[data-page]").forEach(button => {

    button.addEventListener("click", function() {

        showPage(this.dataset.page);

    });

});


// 4. DISPLAY MENU

function displayMenu(items = products) {

    const container = document.getElementById("menuContainer");

    container.innerHTML = "";

    if (items.length === 0) {

        container.textContent = "No menu items found.";

        return;

    }

    items.forEach(product => {

        const card = document.createElement("div");

        card.className = "menu-card";

        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        const name = document.createElement("h3");

        name.textContent = product.name;

        const price = document.createElement("p");

        price.textContent = "₱" + product.price;

        const button = document.createElement("button");

        button.textContent = "Add to Cart 🛒";
        button.dataset.add = product.id;

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(button);

        container.appendChild(card);

    });

}


// 5. ADD TO CART

document.getElementById("menuContainer")
.addEventListener("click", function(event) {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    const id = Number(button.dataset.add);

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCartCount();

    alert(product.name + " successfully added to cart!");

});


// 6. UPDATE CART COUNT

function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cartCount").textContent = count;

}


// 7. DISPLAY CART

function displayCart() {

    const container = document.getElementById("cartItems");

    container.innerHTML = "";

    if (cart.length === 0) {

        const message = document.createElement("h3");

        message.textContent = "Your cart is empty! ☕";

        container.appendChild(message);

    }

    cart.forEach(item => {

        const div = document.createElement("div");

        div.className = "cart-item";

        const details = document.createElement("div");

        const name = document.createElement("h3");

        name.textContent = item.name;

        const price = document.createElement("p");

        price.textContent = "Price: ₱" + item.price;

        const subtotal = document.createElement("p");

        subtotal.textContent =
            "Subtotal: ₱" + (item.price * item.quantity);

        details.appendChild(name);
        details.appendChild(price);
        details.appendChild(subtotal);

        const actions = document.createElement("div");

        actions.className = "cart-actions";

        const minus = document.createElement("button");

        minus.textContent = "−";
        minus.dataset.minus = item.id;

        const quantity = document.createElement("strong");

        quantity.textContent = item.quantity;

        const plus = document.createElement("button");

        plus.textContent = "+";
        plus.dataset.plus = item.id;

        const remove = document.createElement("button");

        remove.textContent = "Remove";
        remove.className = "remove-btn";
        remove.dataset.remove = item.id;

        actions.appendChild(minus);
        actions.appendChild(quantity);
        actions.appendChild(plus);
        actions.appendChild(remove);

        div.appendChild(details);
        div.appendChild(actions);

        container.appendChild(div);

    });

    calculateTotal();

}


// 8. CART BUTTONS

document.getElementById("cartItems")
.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const plus = button.dataset.plus;
    const minus = button.dataset.minus;
    const remove = button.dataset.remove;

    if (plus !== undefined) {

        const item = cart.find(
            product => product.id === Number(plus)
        );

        if (item) {
            item.quantity++;
        }

    }

    if (minus !== undefined) {

        const item = cart.find(
            product => product.id === Number(minus)
        );

        if (item) {

            item.quantity--;

            if (item.quantity <= 0) {

                cart = cart.filter(
                    product => product.id !== Number(minus)
                );

            }

        }

    }

    if (remove !== undefined) {

        cart = cart.filter(
            product => product.id !== Number(remove)
        );

    }

    displayCart();

    updateCartCount();

});


// 9. CALCULATE TOTAL

function calculateTotal() {

    const total = cart.reduce(
        (sum, item) => sum + (item.price * item.quantity),
        0
    );

    document.getElementById("totalPrice").textContent = total;

    document.getElementById("checkoutTotal").textContent = total;

}


// 10. SEARCH MENU

document.getElementById("searchInput")
.addEventListener("input", function() {

    const keyword = this.value.toLowerCase().trim();

    const filtered = products.filter(product => {

        return product.name.toLowerCase().includes(keyword);

    });

    displayMenu(filtered);

});


// 11. CHECKOUT MODAL

const modal = document.getElementById("checkoutModal");

document.getElementById("checkoutBtn")
.addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add products first.");

        return;

    }

    const summary = document.getElementById("orderSummary");

    summary.innerHTML = "";

    cart.forEach(item => {

        const p = document.createElement("p");

        p.textContent =
            item.name +
            " x " +
            item.quantity +
            " = ₱" +
            (item.price * item.quantity);

        summary.appendChild(p);

    });

    calculateTotal();

    modal.classList.add("show");

});


// 12. CLOSE CHECKOUT

document.getElementById("closeCheckout")
.addEventListener("click", function() {

    modal.classList.remove("show");

});


// Close by clicking outside modal

modal.addEventListener("click", function(event) {

    if (event.target === modal) {

        modal.classList.remove("show");

    }

});


// 13. PLACE ORDER

document.getElementById("checkoutForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    const name =
        document.getElementById("customerName").value.trim();

    const address =
        document.getElementById("customerAddress").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const payment =
        document.getElementById("paymentMethod").value;

    if (!name || !address || !phone || !payment) {

        alert("Please complete all checkout information.");

        return;

    }

    const total = cart.reduce(
        (sum, item) => sum + (item.price * item.quantity),
        0
    );

    alert(
        "THANK YOU FOR YOUR ORDER!\n\n" +
        "Customer: " + name + "\n" +
        "Address: " + address + "\n" +
        "Phone: " + phone + "\n" +
        "Total: ₱" + total + "\n" +
        "Payment: " + payment + "\n\n" +
        "Thank you for choosing Stef Coffee Bliss! ☕"
    );

    cart = [];

    updateCartCount();

    displayCart();

    this.reset();

    modal.classList.remove("show");

    showPage("home");

});


// 14. LOGIN

// 14. LOGIN SYSTEM

document.getElementById("loginForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;

    if (!email || !password) {

        alert("Please enter your email and password.");

        return;
    }

    // Set login status
    isLoggedIn = true;

    document.getElementById("loginMessage").textContent =
        "Login successful! Welcome to Stef Coffee Bliss.";

    alert("Welcome to Stef Coffee Bliss! ☕");

    this.reset();

    // Automatically open Menu after login
    showPage("menu");

});



// 15. INITIALIZE WEBSITE

displayMenu();

displayCart();

updateCartCount();

// Always show login first
showPage("login");

console.log("Stef Coffee Bliss is ready!");


// END OF SCRIPT
