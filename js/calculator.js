/* =====================================================
   JavaScript калькулятора семейного бюджета
===================================================== */

let operations = [];

const type = document.getElementById("type");
const category = document.getElementById("category");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("tableBody");
const incomeTotal = document.getElementById("incomeTotal");
const expenseTotal = document.getElementById("expenseTotal");
const balance = document.getElementById("balance");
const savingPercent = document.getElementById("savingPercent");

loadData();

addBtn.addEventListener("click", function () {
    if (category.value.trim() === "") {
        alert("Введите категорию");
        return;
    }

    if (description.value.trim() === "") {
        alert("Введите описание");
        return;
    }

    if (amount.value === "" || Number(amount.value) <= 0) {
        alert("Введите корректную сумму");
        return;
    }

    const operation = {
        id: Date.now(),
        type: type.value,
        category: category.value,
        description: description.value,
        amount: Number(amount.value),
    };

    operations.push(operation);
    saveData();
    renderTable();
    calculate();
    clearInputs();
});

function clearInputs() {
    category.value = "";
    description.value = "";
    amount.value = "";
    category.focus();
}

function renderTable() {
    tableBody.innerHTML = "";

    operations.forEach(function (item) {
        const tr = document.createElement("tr");

        tr.innerHTML = `
        <td>${item.type === "income" ? "💰 Доход" : "💸 Расход"}</td>
        <td>${item.category}</td>
        <td>${item.description}</td>
        <td>${item.amount.toLocaleString()} ₽</td>
        <td>
        <button class="deleteBtn" onclick="deleteOperation(${item.id})">Удалить</button>
        </td>`;

        tableBody.appendChild(tr);
    });
}

function deleteOperation(id) {
    if (!confirm("Удалить операцию?")) return;

    operations = operations.filter(function (item) {
        return item.id !== id;
    });

    saveData();
    renderTable();
    calculate();
}

function calculate() {
    let income = 0;
    let expense = 0;

    operations.forEach(function (item) {
        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }
    });

    const result = income - expense;
    let percent = 0;

    if (income > 0) {
        percent = (result / income) * 100;
        if (percent < 0) percent = 0;
    }

    incomeTotal.innerHTML = income.toLocaleString() + " ₽";
    expenseTotal.innerHTML = expense.toLocaleString() + " ₽";
    balance.innerHTML = result.toLocaleString() + " ₽";
    savingPercent.innerHTML = percent.toFixed(1) + " %";
}

function saveData() {
    localStorage.setItem("family_budget", JSON.stringify(operations));
}

function loadData() {
    const data = localStorage.getItem("family_budget");
    if (data) {
        operations = JSON.parse(data);
    }
    renderTable();
    calculate();
}
