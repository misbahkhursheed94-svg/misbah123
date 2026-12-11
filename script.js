
const products = [

    {
        id: 1,
        name: "Classic Black Shirt",
        category: "Men",
        price: 1999,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
    },

    {
        id: 2,
        name: "Elegant Women Dress",
        category: "Women",
        price: 2499,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600"
    },

    {
        id: 3,
        name: "Premium Casual Wear",
        category: "Men",
        price: 1799,
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600"
    },

    {
        id: 4,
        name: "Luxury Summer Dress",
        category: "Women",
        price: 2999,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600"
    },

    {
        id: 5,
        name: "Modern White Shirt",
        category: "Men",
        price: 1499,
        image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600"
    },

    {
        id: 6,
        name: "Floral Fashion Dress",
        category: "Women",
        price: 2299,
        image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=600"
    },

    {
        id: 7,
        name: "Classic Men's Outfit",
        category: "Men",
        price: 2699,
        image: "https://images.unsplash.com/photo-1618354691229-88d47f285158?w=600"
    },

    {
        id: 8,
        name: "Premium Women Outfit",
        category: "Women",
        price: 2799,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
    }

];


// SHOPPING CART

let cart = [];

const grid = document.getElementById("product-grid");


// DISPLAY PRODUCTS

function displayProducts(category = "All") {

    const filtered = category === "All"
        ? products
        : products.filter(product => product.category === category);

    grid.innerHTML = filtered.map(product => `

        <div class="product-card">

            <div class="product-image">

                <!-- SEO 6: IMAGE OPTIMIZATION -->
                <img
                    src="${product.image}"
                    alt="${product.name} - Premium ${product.category} Clothing by VELORA"
                    loading="lazy"
                >

            </div>

            <div class="product-info">

                <small>${product.category.toUpperCase()}</small>

                <h3>${product.name}</h3>

                <p class="price">
                    Rs. ${product.price.toLocaleString("en-PK")}
                </p>

                <button class="add-btn"
                    onclick="addToCart(${product.id})">

                    ADD TO BAG +

                </button>

            </div>

        </div>

    `).join("");

}


// FILTER PRODUCTS

function filterProducts(category, button) {

    document.querySelectorAll(".filter").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayProducts(category);

}


// ADD TO CART

function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    alert("Product added to your bag!");

}


// UPDATE CART

function updateCart() {

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cart-count").textContent = count;

    document.getElementById("total").textContent =
        total.toLocaleString("en-PK");


    document.getElementById("cart-items").innerHTML = cart.length

        ? cart.map(item => `

            <div class="cart-item">

                <div>

                    <strong>${item.name}</strong>

                    <p>
                        Rs. ${item.price.toLocaleString("en-PK")}
                        × ${item.quantity}
                    </p>

                    <button class="remove-btn"
                        onclick="removeItem(${item.id})">

                        Remove

                    </button>

                </div>

                <strong>
                    Rs. ${(item.price * item.quantity).toLocaleString("en-PK")}
                </strong>

            </div>

        `).join("")

        : "<p>Your shopping bag is empty.</p>";

}


// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// TOGGLE CART

function toggleCart() {

    document.getElementById("cart").classList.toggle("show");

}


// WHATSAPP CHECKOUT

function checkout() {

    if (cart.length === 0) {

        alert("Your shopping bag is empty!");

        return;

    }

    // Replace with your WhatsApp number
    const phone = "923302365245";

    let message = "Hello VELORA! I want to place an order:\n\n";


    cart.forEach(item => {

        message +=
            `${item.name} x ${item.quantity} = Rs. ${item.price * item.quantity}\n`;

    });


    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );


    message += `\nTotal: Rs. ${total}`;

    message += "\nPlease confirm my order.";


    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );

}


// LOAD WEBSITE

displayProducts();

updateCart();

