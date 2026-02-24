// ---- Cart Array ----
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ---- Update Cart Count ----
function updateCartCount() {
    document.querySelector(".nav_cart").innerHTML = `
        <i class="fa-solid fa-cart-shopping"></i>
        Cart (${cart.length})
    `;
}
updateCartCount();

// ---- Add to Cart ----
function addToCart(product) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

// ---- Attach Event Listeners ----
document.querySelectorAll(".book-btn").forEach(button => {
    button.addEventListener("click", () => {
        let product = {
            name: button.getAttribute("data-name"),
            price: button.getAttribute("data-price")
        };
        addToCart(product);
    });
});

// ---- Show Cart Items (Optional) ----
document.querySelector(".nav_cart").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        let items = cart.map((item, index) => `${index+1}. ${item.name} - ₹${item.price}`).join("\n");
        alert("Your Cart:\n" + items);
    }
});
// ---- SEARCH FUNCTIONALITY ----
const searchInput = document.querySelector(".search_input");
const productBoxes = document.querySelectorAll(".box");

// Event listener for typing
searchInput.addEventListener("input", () => {
    let query = searchInput.value.toLowerCase(); // jo user likhe

    productBoxes.forEach(box => {
        let productName = box.querySelector("h2").innerText.toLowerCase();

        if (productName.includes(query)) {
            box.style.display = "block"; // match hoga to dikhega
        } else {
            box.style.display = "none"; // match nahi hoga to hide hoga
        }
    });
});

