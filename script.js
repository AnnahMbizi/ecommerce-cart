// Shopping cart data
let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

// Get the HTML elements
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const fontPreference = document.getElementById("fontPreference");
const welcomeMessage = document.getElementById("welcomeMessage");

// Save the cart in localStorage
function saveCart() {
    localStorage.setItem("shoppingCart", JSON.stringify(cart));
}

// Display the cart and calculate the total
function displayCart() {
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    } else {
        cart.forEach(function (item, index) {
            const itemElement = document.createElement("p");

            itemElement.textContent =
                item.name + " - R" + item.price +
                " x " + item.quantity;

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.onclick = function () {
                removeFromCart(index);
            };

            itemElement.appendChild(removeButton);
            cartItems.appendChild(itemElement);

            total += item.price * item.quantity;
        });
    }

    totalPrice.textContent = "R" + total.toFixed(2);
}

// Add a product to the cart
function addToCart(name, price) {
    const existingItem = cart.find(function (item) {
        return item.name === name;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            quantity: 1
        });
    }

    saveCart();
    displayCart();

    alert(name + " has been added to your cart.");
}

// Remove one product from the cart
function removeFromCart(index) {
    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

// Clear the shopping cart
function clearCart() {
    cart = [];

    localStorage.removeItem("shoppingCart");

    displayCart();
}

// Save the font preference for this session
function changeFont() {
    const selectedFont = fontPreference.value;

    sessionStorage.setItem("fontPreference", selectedFont);

    document.body.style.fontFamily = selectedFont;
}

// Apply the saved font when the page loads
function loadFontPreference() {
    const savedFont = sessionStorage.getItem("fontPreference");

    if (savedFont) {
        fontPreference.value = savedFont;
        document.body.style.fontFamily = savedFont;
    }
}

fontPreference.addEventListener("change", changeFont);

// Cookie functions
function setCookie(name, value, days) {
    const date = new Date();

    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));

    document.cookie =
        name + "=" + encodeURIComponent(value) +
        "; expires=" + date.toUTCString() +
        "; path=; SameSite=Lax";
}

function getCookie(name) {
    const cookieName = name + "=";

    const cookies = document.cookie.split(";");

    for (let i = 0; i < cookies.length; i++) {
        let cookie = cookies[i].trim();

        if (cookie.indexOf(cookieName) === 0) {
            return decodeURIComponent(
                cookie.substring(cookieName.length)
            );
        }
    }

    return "";
}

// Welcome the user using their saved cookie
function welcomeUser() {
    let username = getCookie("username");

    if (!username) {
        username = prompt("Welcome to STJ Fragrance! Please enter your name:");

        if (username && username.trim() !== "") {
            username = username.trim();
            setCookie("username", username, 30);
        }
    }

    if (username) {
        welcomeMessage.textContent = "Welcome back, " + username + "!";
    } else {
        welcomeMessage.textContent = "Welcome to STJ Fragrance!";
    }
}

// Reset saved preferences
function resetPreferences() {
    const answer = confirm(
        "Are you sure you want to reset your saved name and font preference?"
    );

    if (answer) {
        document.cookie =
            "username=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";

        sessionStorage.removeItem("fontPreference");

        document.body.style.fontFamily = "Arial, sans-serif";
        fontPreference.value = "Arial";

        welcomeMessage.textContent = "Welcome to STJ Fragrance!";

        alert("Your saved preferences have been reset.");
    }
}

// Add a reset preferences button to the page
const resetButton = document.createElement("button");

resetButton.textContent = "Reset Saved Preferences";
resetButton.onclick = resetPreferences;

document.querySelector("main").appendChild(resetButton);

// Show a caching message
const cacheMessage = document.createElement("p");

cacheMessage.textContent =
    "Product page resources will be cached to improve loading speed.";

document.querySelector("main").appendChild(cacheMessage);

// Register the service worker
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js")
        .then(function () {
            cacheMessage.textContent =
                "Caching is enabled. Your product page resources can load faster on future visits.";
        })
        .catch(function (error) {
            cacheMessage.textContent =
                "Caching could not be enabled: " + error.message;
        });
}

// Load saved information when the page opens
displayCart();
loadFontPreference();
welcomeUser();