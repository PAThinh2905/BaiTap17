function calculateSum() {
    const numbers = [1, 5, 10, 2];
    const sum = numbers.reduce((acc, current) => acc + current, 0);
    document.getElementById("sum-output").textContent = sum;
}
