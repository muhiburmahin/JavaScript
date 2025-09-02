const budgetResultElement = document.getElementById('budgetResult');
const clearBudgetElement = document.getElementById('clearBudget');
const startBudgetElement = document.getElementById('startBudget');
const calculateBudgetElement = document.getElementById('calculateBudget');
const numberOfExpensesElement = document.getElementById('numExpenses');
const userNameElement = document.getElementById('userName');
const incomeElement = document.getElementById('income');
const expenseInputsDiv = document.getElementById('expenseInputs');

startBudgetElement.addEventListener('click', getExpenses);
calculateBudgetElement.addEventListener('click', startCalculateBudget);
clearBudgetElement.addEventListener('click', clearBudget);

function getExpenses() {
    const numberOfExpenses = parseInt(numberOfExpensesElement.value);
    expenseInputsDiv.innerHTML = '';

    if (isNaN(numberOfExpenses) || numberOfExpenses <= 0) {
        alert('Enter a valid number of expenses.');
        return;
    }

    for (let i = 1; i <= numberOfExpenses; i++) {
        const expenseLabel = document.createElement('label');
        expenseLabel.textContent = `Enter expense ${i}: `;

        const expenseInput = document.createElement('input');
        expenseInput.type = 'number';
        expenseInput.classList.add('expenseValue');

        expenseInputsDiv.appendChild(expenseLabel);
        expenseInputsDiv.appendChild(expenseInput);
        expenseInputsDiv.appendChild(document.createElement('br'));
    }

    calculateBudgetElement.style.display = 'inline-block';
    clearBudgetElement.style.display = 'inline-block';
}

function startCalculateBudget() {
    const expenses = document.getElementsByClassName('expenseValue');
    let totalExpenses = 0;

    for (let expense of expenses) {
        const expenseValue = parseFloat(expense.value);
        if (!isNaN(expenseValue) && expenseValue >= 0) {
            totalExpenses += expenseValue;
        }
    }

    const income = parseFloat(incomeElement.value);
    const tax = income * 0.1;
    const netIncome = income - tax;
    const balance = netIncome - totalExpenses;
    const savings = balance * 0.2;

    budgetResultElement.innerHTML = `
        <p>User: ${userNameElement.value}</p>
        <p>Income: $${income}</p>
        <p>Total Expenses: $${totalExpenses}</p>
        <p>Tax (10%): $${tax}</p>
        <p>Net Income After Tax: $${netIncome}</p>
        <p>Remaining Balance: $${balance}</p>
        <p>Savings (20%): $${savings}</p>
    `;
}

function clearBudget() {
    expenseInputsDiv.innerHTML = '';
    budgetResultElement.innerHTML = '';
    calculateBudgetElement.style.display = 'none';
    clearBudgetElement.style.display = 'none';
}
