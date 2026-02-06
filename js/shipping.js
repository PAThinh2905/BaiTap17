function calculateTotal(subtotal) {
    const shipping = subtotal > 50 ? 0 : 5;
    const total = subtotal + shipping;
    return { total, shipping };
}

function calculate() {
    const subtotal = Number(document.getElementById("subtotal").value);

    if (isNaN(subtotal) || subtotal < 0) {
        alert("Vui lòng nhập số hợp lệ");
        return;
    }

    const result = calculateTotal(subtotal);

    document.getElementById("shipping").textContent = result.shipping + " $";
    document.getElementById("total").textContent = result.total + " $";
}
