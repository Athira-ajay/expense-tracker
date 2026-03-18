const localStorageTransactions = JSON.parse(localStorage.getItem("transactions"));

if(localStorageTransactions !== null){
transactions = localStorageTransactions;
}

const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");

const text = document.getElementById("text");
const amount = document.getElementById("amount");

const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

let transactions = [];

function addTransaction() {

if(text.value === "" || amount.value === ""){
alert("Please enter description and amount");
return;
}

const transaction = {
id: Date.now(),
text: text.value,
amount: +amount.value
};

transactions.push(transaction);

addTransactionDOM(transaction);
updateValues();

text.value = "";
amount.value = "";

updateLocalStorage();

}

function addTransactionDOM(transaction){

const li = document.createElement("li");

const sign = transaction.amount < 0 ? "-" : "+";

li.classList.add(transaction.amount < 0 ? "minus" : "plus");

li.innerHTML = `
${transaction.text} <span>${sign}₹${Math.abs(transaction.amount)}</span>
<button onclick="removeTransaction(${transaction.id})">x</button>
`;

list.appendChild(li);

}

function updateValues(){

const amounts = transactions.map(t => t.amount);

const total = amounts.reduce((acc,item) => acc + item,0);

const income = amounts
.filter(item => item > 0)
.reduce((acc,item) => acc + item,0);

const expense = amounts
.filter(item => item < 0)
.reduce((acc,item) => acc + item,0);

balance.innerText = `₹${total}`;
money_plus.innerText = `₹${income}`;
money_minus.innerText = `₹${Math.abs(expense)}`;

}

addBtn.addEventListener("click", addTransaction);

function removeTransaction(id){

transactions = transactions.filter(t => t.id !== id);

list.innerHTML = "";

transactions.forEach(addTransactionDOM);

updateValues();

updateLocalStorage();

}

function updateLocalStorage(){
localStorage.setItem("transactions", JSON.stringify(transactions));
}

