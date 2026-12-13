const expenseName = document.querySelector('#expense-name');
const expenseAmount = document.querySelector('#expense-amount'); 
const addTransaction = document.querySelector('#add-transaction');
const displayExpenses = document.querySelector('#display-expenses');
const expenseInput = document.querySelector('.expense-input');


const expenses = JSON.parse(localStorage.getItem('expenses')) || [];


function displayAllExpenses () {

    displayExpenses.innerHTML = '';
    for (let i = 0; i < expenses.length; i++) {
        const expense = expenses[i];

        const DeleteElement = document.createElement('button');
        DeleteElement.textContent = 'Delete'
        DeleteElement.classList.add('delete-button')
        const amountElement = document.createElement('p');
        amountElement.textContent = expense.amount;
        amountElement.classList.add('transaction-amount');
        const nameElement = document.createElement('p');
        nameElement.textContent = expense.name;
        nameElement.classList.add('transaction-name');
        const containerElement = document.createElement('div');
        containerElement.classList.add('transaction')
        containerElement.appendChild(nameElement);
        containerElement.appendChild(amountElement);
        containerElement.appendChild(DeleteElement);
        displayExpenses.appendChild(containerElement);


        DeleteElement.addEventListener('click', function() {
            const objectIndex = expenses.indexOf(expense);
            expenses.splice(objectIndex, 1);
            displayAllExpenses();
            localStorage.setItem('expenses', JSON.stringify(expenses));
        })



    }
}

displayAllExpenses();


expenseInput.addEventListener('submit', function(event) {

    event.preventDefault()
    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value.trim());


    const expense = {
        amount: amount,
        name: name
    }

    expenses.push(expense)
    localStorage.setItem('expenses', JSON.stringify(expenses));
    displayAllExpenses();

    expenseAmount.value = '';
    expenseName.value = '';
});