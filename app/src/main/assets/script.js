
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    cart.push({name: name, price: price});
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function displayCart() {
    let list = document.getElementById("cart");
    let total = 0;

    list.innerHTML = "";

    cart.forEach(function(item) {
        let li = document.createElement("li");
        li.innerText = item.name + " - ₹" + item.price;
        list.appendChild(li);

        total += item.price;
    });

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

function placeOrder() {
    if (cart.length === 0) {
        document.getElementById("message").innerText =
            "Please add food items first!";
        return;
    }

    alert("Order placed successfully!");

    cart = [];
    localStorage.removeItem("cart");
    displayCart();

    document.getElementById("message").innerText =
        "Thank you! Your order is confirmed.";
}

displayCart();
