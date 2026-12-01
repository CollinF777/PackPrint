function placeOrder() {
    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty! Add something before checking out.");
        window.location.href = "products.php";
        return false;
    }

    if (!emailValidator()) {
        return false;
    }

    /*
    The cart is currently living in the browser (might change when we go to react) so we send it along with the form
    placeOrder.php is only using the product id and quantity, it looks up real prices itself
    */
    document.getElementById("cart-data").value = JSON.stringify(cart);
    return true;
}