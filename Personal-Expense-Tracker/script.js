let total = 0;

function addExpense() {
    let name = document.getElementById("expense").value;
    let amount = Number(document.getElementById("amount").value);

    if (name === "" || amount <= 0) {
        alert("Please enter valid details");
        return;
    }

    let list = document.getElementById("list");

    let item = document.createElement("li");
    item.textContent = name + " - ₹" + amount;

    list.appendChild(item);

    total = total + amount;

    document.getElementById("total").textContent = total;

    document.getElementById("expense").value = "";
    document.getElementById("amount").value = "";
}
