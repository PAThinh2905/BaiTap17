function hexToRgb(hex) {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, function (m, r, g, b) {
        return r + r + g + g + b + b;
    });
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? `rgb(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})`
        : null;
}

function convert() {
    const hex = document.getElementById("hex").value;
    const result = hexToRgb(hex);

    if (result === null) {
        alert("Mã Hex không hợp lệ!");
        return;
    }

    document.getElementById("rgb-output").textContent = result;
    document.getElementById("color-box").style.backgroundColor = result;
}
