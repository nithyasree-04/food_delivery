/* =========================
   FOOD DATA (Multiple restaurants)
   ========================= */
const foods = [
    // PIZZA
    { name: "Margherita Pizza", price: 249, category: "pizza", restaurant: "Pizza Palace", img: "https://images.unsplash.com/photo-1601924582975-7e670e2a9c26" },
    { name: "Farmhouse Pizza", price: 299, category: "pizza", restaurant: "Pizza Palace", img: "https://images.unsplash.com/photo-1548365328-9f547f7a0f45" },
    { name: "Pepperoni Pizza", price: 349, category: "pizza", restaurant: "Italian Oven", img: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143" },

    // BURGER
    { name: "Cheese Burger", price: 199, category: "burger", restaurant: "Burger Hub", img: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
    { name: "Double Patty Burger", price: 249, category: "burger", restaurant: "Burger Hub", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },

    // BIRYANI
    { name: "Chicken Biryani", price: 299, category: "biryani", restaurant: "Biryani Express", img: "https://images.unsplash.com/photo-1628294895950-9805252327bc" },
    { name: "Mutton Biryani", price: 399, category: "biryani", restaurant: "Biryani Express", img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a" },

    // DOSA
    { name: "Masala Dosa", price: 119, category: "dosa", restaurant: "Dosa Corner", img: "https://images.unsplash.com/photo-1589308078055-9180dca1b8f4" },

    // CAKES
    { name: "Chocolate Cake", price: 349, category: "cakes", restaurant: "Cake World", img: "https://images.unsplash.com/photo-1601972599722-cad0e8e2e4c2" },

    // SANDWICH
    { name: "Grilled Sandwich", price: 159, category: "sandwich", restaurant: "Sandwich Club", img: "https://images.unsplash.com/photo-1553909489-cd47e0907980" }
];

/* =========================
   CART
   ========================= */
let cart = [];
let total = 0;

/* =========================
   RENDER FOOD
   ========================= */
function renderFoods(list) {
    const container = document.getElementById("foodCards");
    container.innerHTML = "";

    list.forEach(f => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <img src="${f.img}">
            <h3>${f.restaurant}</h3>
            <p>${f.name}</p>
            <button onclick="addToCart('${f.name}', ${f.price})">Add ₹${f.price}</button>
        `;

        container.appendChild(div);
    });
}

/* =========================
   CATEGORY FILTER
   ========================= */
function filterCategory(cat) {
    document.getElementById("sectionTitle").innerText =
        cat.charAt(0).toUpperCase() + cat.slice(1);

    const filtered = foods.filter(f => f.category === cat);
    renderFoods(filtered);
}

/* =========================
   ADD TO CART
   ========================= */
function addToCart(item, price) {
    cart.push({ item, price });
    total += price;

    document.getElementById("cartSection").style.display = "block";
    renderCart();
}

function renderCart() {
    const list = document.getElementById("cartItems");
    list.innerHTML = "";

    cart.forEach(c => {
        const li = document.createElement("li");
        li.textContent = `${c.item} - ₹${c.price}`;
        list.appendChild(li);
    });

    document.getElementById("total").innerText = total;
}

/* =========================
   PLACE ORDER
   ========================= */
function placeOrder() {
    fetch("http://localhost:8080/order", { method: "POST" })
        .then(res => res.json())
        .then(data => {
            // Save order ID
            localStorage.setItem("orderId", data.orderId);

            // Redirect to payment page
            window.location.href = "payment.html";
        });
}

/* =========================
   CHECK STATUS
   ========================= */
function checkStatus() {
    const id = document.getElementById("orderIdInput").value;
    fetch(`http://localhost:8080/order/status/${id}`)
        .then(res => res.json())
        .then(data => {
            document.getElementById("statusResult").innerText =
                "Order Status: " + data.status;
        });
}

/* =========================
   AUTH UI
   ========================= */
function loadAuthUI() {
    const nav = document.getElementById("navAuth");
    const user = JSON.parse(localStorage.getItem("user"));
    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn && user) {
        nav.innerHTML = `
            <span>👋 Hi, ${user.name}</span>
            <button onclick="logout()">Logout</button>
        `;
    } else {
        nav.innerHTML = `
            <button onclick="location.href='login.html'">Login</button>
            <button onclick="location.href='signup.html'">Sign Up</button>
        `;
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    window.location.reload();
}

loadAuthUI();
