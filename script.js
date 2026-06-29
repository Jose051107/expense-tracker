let balance = 0;
let totalIncome = 0;
let totalExpense = 0;

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

// Calculate totals
transactions.forEach(function(transaction) {

    if (transaction.type === "income") {
        balance += transaction.amount;
        totalIncome += transaction.amount;
    } else {
        balance -= transaction.amount;
        totalExpense += transaction.amount;
    }

});

// Display totals
document.getElementById("balance").textContent = balance;
document.getElementById("income").textContent = totalIncome;
document.getElementById("expense").textContent = totalExpense;

// Display saved transactions
transactions.forEach(function(transaction) {
    createTransactionElement(transaction);
});

function createTransactionElement(transaction) {

    let li = document.createElement("li");

    li.textContent =
        transaction.description +
        " - ₹" +
        transaction.amount +
        " (" +
        transaction.date +
        ") ";

    let deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function() {

        if (transaction.type === "income") {
            balance -= transaction.amount;
            totalIncome -= transaction.amount;
        } else {
            balance += transaction.amount;
            totalExpense -= transaction.amount;
        }

        document.getElementById("balance").textContent =
            balance;

        document.getElementById("income").textContent =
            totalIncome;

        document.getElementById("expense").textContent =
            totalExpense;

        transactions = transactions.filter(function(t) {
            return !(
                t.description === transaction.description &&
                t.amount === transaction.amount &&
                t.type === transaction.type &&
                t.date === transaction.date
            );
        });

        localStorage.setItem(
            "transactions",
            JSON.stringify(transactions)
        );

        li.remove();
    };

    li.appendChild(deleteBtn);

    document.getElementById("list")
            .appendChild(li);
}

function addTransaction() {

    let description =
        document.getElementById("desc").value;

    let amount =
        Number(document.getElementById("amount").value);

    let type =
        document.getElementById("type").value;

    let date =
        document.getElementById("date").value;

    if (
        description === "" ||
        amount <= 0 ||
        date === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    let transaction = {
        description,
        amount,
        type,
        date
    };

    transactions.push(transaction);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    createTransactionElement(transaction);

    if (type === "income") {
        balance += amount;
        totalIncome += amount;
    } else {
        balance -= amount;
        totalExpense += amount;
    }

    document.getElementById("balance").textContent =
        balance;

    document.getElementById("income").textContent =
        totalIncome;

    document.getElementById("expense").textContent =
        totalExpense;

    document.getElementById("desc").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";
}

function searchTransaction() {

    let input =
        document.getElementById("search")
                .value
                .toLowerCase();

    let items =
        document.querySelectorAll("#list li");

    items.forEach(function(item) {

        if (
            item.textContent
                .toLowerCase()
                .includes(input)
        ) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }

    });
}

function toggleMode() {
    document.body.classList.toggle("dark");
}