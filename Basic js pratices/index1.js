

/*const name='MRM';
const age= 22;


document.writeln<br/>(name);
document.writeln(age);

let num="22.2";
num=parseFloat(num);
console.log(typeof(num)); 

 var xyz= function abc(num){
   var result = num*num;
   document.writeln("Result = "+ result+"<br>");
};
abc(5);
abc(12);

 xyz(45);

 function highestscore(arr){
  let max = arr[0];
  for(var i=1;i<arr.length;i++)
  {
    if(arr[i]>max)
    {
      max=arr[i];
    }
  }
   return max
 }

 let abc= [33,22,44,11,55,88,66,99,77];
 
 document.writeln(highestscore(abc));
 

 const user = prompt("Enter your name:");
 const totalIncome = parseFloat(prompt("Enter your income:"));
 const tExpenses = parseInt(prompt("Enter how many expenses:"));
 
 const expenses = [];
 
 for (let i = 0; i < tExpenses; i++) {
   const expense = parseFloat(prompt(`Enter expense #${i + 1}:`));
   expenses.push(expense);
 }
 
 document.writeln(`Hello ${user}!<br>`);
 document.writeln(`Your total income: $${totalIncome}<br>`);
 document.writeln(`Your expenses: ${expenses.join(", ")}<br>`);
 
 const totalExpenses = expenses.reduce((sum, val) => sum + val, 0);
 document.writeln(`Total expenses: $${totalExpenses}<br>`);
 document.writeln(`Remaining balance: $${(totalIncome - totalExpenses).toFixed(2)}`);
 
 function Mrm(name, age, cgpa) {
  this.name = name;
  this.age = age;
  this.cgpa = cgpa;
}

var mrm1 = new Mrm("Md Mahin", 27, 3.33);
var num2 = new Mrm("hhhj", 45, 3.4);

document.writeln(mrm1.age);

var MRM = {
  name : "Md Mahin",
  age : 22,
  cgpa : 3.5,
}
document.writeln(MRM.name); 



var head3= document.createElement("h1");
var text = document.createTextNode("asfghsdfghjk");

var photos = ["images/mrm1.png", "images/mrm2.jpg", "images/mrm3.jpg", "images/mrm4.jpg"];
var image = document.querySelector("img");
var count = 0;

function next() {
    count++;
    if (count >= photos.length) {
        count = 0;
    }
    image.src = photos[count];
}

function prev() {
    count--;
    if (count < 0) {
        count = photos.length - 1;
    }
    image.src = photos[count];
}document.querySelector(".div-1").appendChild(head3.appendChild(text));

function addStyle() {
  var mrm = document.querySelector("#myp");
   mrm.classList.add("para");
}

function removeStyle() {
  var mrm = document.querySelector("#myp");
  mrm.classList.remove("para");
}

document.querySelector("button").addEventListener("click",myFunction);


function myFunction(){
  alert("Hello");
}   


 var len = document.querySelectorAll(".myBut").length;


for (var i = 0; i < len; i++) {
  document.querySelectorAll(".myBut")[i].addEventListener("click", function () {

    var text = this.innerHTML;
    document.querySelector("h1").innerHTML = text + "is clicked";

  });
}



for (var i = 0; i < 4; i++) {
  document.querySelectorAll(".myButt")[i]
    .addEventListener("click", function () {
      var text = this.innerHTML;
      audioPlay(text);
      PlayAnimation(text);
    });
}

function audioPlay(text) {
  switch (text) {
    case "Bird":
      var audio = new Audio("images/bird.wav");
      audio.play();
      break;

    case "Cat":
      var audio = new Audio("images/cat.wav");
      audio.play();
      break;

    case "Cow":
      var audio = new Audio("images/cow.wav"); // Fixed typo
      audio.play();
      break;

    case "Dog":
      var audio = new Audio("images/dog.wav");
      audio.play();
      break;
  }
}

function PlayAnimation(text) {
  var className = text.toLowerCase(); // e.g. "Bird" -> "bird"
  var element = document.querySelector("." + className);

  if (element) {
    element.classList.add("anim");

    setTimeout(function () {
      element.classList.remove("anim");
    }, 1000);
  }
}
  

var count = 0;
document.querySelector("textarea").addEventListener("keypress", function (event) {
  count++;
  var text = event.key;

  document.querySelector("p").innerHTML = "You have pressed " + count;
});


var input = document.querySelector("input");
input.addEventListener('change',chanHand)

function chanHand (e){
  console.log('change');
}



const deparment =document.querySelector("#department");
//console.log(deparment);
deparment.addEventListener('change', mrm);
function mrm(e){
  console.log(e.target.value);
}




const div=document.querySelector("div");
div.addEventListener("click",function(){
 console.log("click is occured");
});

div.addEventListener("dblclick",function(){
  console.log("dblklick is occured");
 });
 

mrm.addEventListener('keydown',function(){
  console.log('keydown');
}) 
mrm.addEventListener('keypress',function(){
  console.log('keypress');
}) 
  var mrm= document.querySelector('textarea');
mrm.addEventListener('keyup',function(e){
  console.log(e.keyCode);
}) 
*/
 
//var nrn=document.querySelector("input");
//nrn.addEventListener("blur",function(e){
  // nrn.style.backgroundColor="transparent";
  //   nrn.style.padding="0rem";
  //nrn.value= e.target.value.toUpperCase();
//})
// nrn.addEventListener("focus",function(){
//   // console.log("focus");
//     nrn.style.backgroundColor="blue";
//     nrn.style.padding="2rem";
//})
// nrn.addEventListener("focusin",function(){
//   console.log("focusin");
// })
// nrn.addEventListener("focusout",function(){
//   console.log("focusout");
// })

// const div = document.querySelector("div");
// const p = document.querySelector("p");
// p.addEventListener("dragstart",function(e){
//   e.dataTransfer.setData("Text",e.target.id);

// });

// div.addEventListener("dragover",function(e){
//   e.preventDefault();

// }); 

// div.addEventListener("drop",function(e){
//   let id = e.dataTransfer.getData("Text");
//   div.appendChild(document.getElementById(id));
//   e.preventDefault();
// })


//Bugget tracer


// const startBudget = document.querySelector("#startBudget");
// startBudget.addEventListener('click',getExpenses);

// function getExpenses(){
//   const numExpenses = document.querySelector("#expenses").value;
//   const eid= document.querySelector("#expensesInput");
//   eid.innerHTML ='';
  

//   for(let i=0;i<numExpenses;i++){
//     let elabel= document.childElement("label");
//     elabel.textContentent =`Enter expenses ${i}:`;
    
//     let einput = document.childElement('input');
//     einput.type = "number";
//     einput.classList.add("expensevalue");


//   }

// }


const budgetResultElement = document.getElementById('budgetResult');
const clearBudgetElement = document.getElementById('clearBudget');
const startBudgetElement = document.getElementById('startBudget');
const calculateBudgetElement = document.getElementById('calculateBudget');
const numberOfExpensesElement = document.getElementById('numExpenses');
const userNameElement = document.getElementById('userName');
const incomeElement = document.getElementById('income');
const expenseInputsDiv = document.getElementById('expenseInputs');

// Attach all event listensers
startBudgetElement.addEventListener('click', getExpenses);
calculateBudgetElement.addEventListener('click', startCalculateBudget);
clearBudgetElement.addEventListener('click', clearBudget);
incomeElement.addEventListener('input', validateForm);
userNameElement.addEventListener('input', validateForm);
numberOfExpensesElement.addEventListener('input', validateForm);

// Disable calculate button initially
startBudgetElement.disabled = true;
// calculateBudgetElement.disabled = true;

// function to validate form inputs
function validateForm() {
  const incomeValid = parseFloat(incomeElement.value) > 0;
  const userNameValid = userNameElement.value.trim().length > 0;
  const numberOfExpensesValid = parseInt(numberOfExpensesElement.value) >= 0;

  console.log(numberOfExpensesValid);

  startBudgetElement.disabled = !(
    incomeValid &&
    userNameValid &&
    numberOfExpensesValid
  );
}

// function to save budget data to localstorage
function saveBudgetToLocal(userBudget) {
  localStorage.setItem('userBudget', JSON.stringify(userBudget));
}

// function to retrieve budget data from localstorage
function getBudgetFromLocal() {
  const savedBudget = localStorage.getItem('userBudget');
  return savedBudget ? JSON.parse(savedBudget) : null;
}

// function to clear budget data from localstorage
function clearBudgetFromLocal() {
  localStorage.removeItem('userBudget');
  alert('🗑 Budget data cleared from local storage.');
}

// // Function to get user input
// function getUserInput(promptMessage, isNumber = false) {
//   const userInput = prompt(promptMessage);
//   return isNumber ? parseFloat(userInput) : userInput;
// }

function getExpenses() {
  const numberOfExpenses = numberOfExpensesElement.value;
  expenseInputsDiv.innerHTML = '';

  if (isNaN(numberOfExpenses) || numberOfExpenses < 0) {
    alert('⚠️ Enter a valid number of expenses.');
    return;
  }

  for (let i = 1; i <= numberOfExpenses; i++) {
    let expenseLabel = document.createElement('label');
    expenseLabel.textContent = `Enter expense ${i}: `;

    let expenseInput = document.createElement('input');
    expenseInput.type = 'number';
    expenseInput.classList.add('expenseValue');

    expenseInputsDiv.appendChild(expenseLabel);
    expenseInputsDiv.appendChild(expenseInput);
    expenseInputsDiv.appendChild(document.createElement('br'));
  }

  document.getElementById('calculateBudget').style.display = 'inline-block';
  clearBudgetElement.style.display = 'inline-block';
}

function clearBudget() {
  clearBudgetFromLocal();
  budgetResultElement.innerHTML = '';
}

function startCalculateBudget() {
  let userBudget = {
    userName: userNameElement.value,
    income: parseFloat(incomeElement.value),
    expenses: [],
    numberOfExpenses: parseInt(numberOfExpensesElement.value),
    totalExpenses: 0,
    tax: 0,
    netIncome: 0,
    balance: 0,
    savings: 0,
    finalStatus: 0,
  };

  let expenseInputs = document.getElementsByClassName('expenseValue');
  for (let i = 0; i < expenseInputs.length; i++) {
    let expense = parseFloat(expenseInputs[i].value);
    userBudget.expenses.push(isNaN(expense) || expense < 0 ? 0 : expense);
  }

  calculateBudget(userBudget);
  saveBudgetToLocal(userBudget);
  displayResults(userBudget);
}

function calculateTotalExpenses(expenses) {
  // Calculate total expenses using the array
  let totalExpenses = 0;
  for (let index = 0; index < expenses.length; index++) {
    totalExpenses += expenses[index];
  }
  return totalExpenses;
}

function calculateTax(income, taxRate) {
  return income * taxRate;
}
function calculateNetIncome(income, tax) {
  return income - tax;
}
function calculateBalance(netIcome, totalExpenses) {
  return netIcome - totalExpenses;
}
function calculateSavings(balance, savingPercentage) {
  return balance * savingPercentage;
}
function getFinancialStatus(savings) {
  let finalStatus = '';
  if (savings >= 1000) {
    finalStatus = '💰 Excellent! You are saving well!';
  } else if (savings >= 500) {
    finalStatus = '✅ Good! You have a decent savings amount.';
  } else if (savings >= 100) {
    finalStatus = '⚠️ Needs Improvement. Consider reducing expenses.';
  } else {
    finalStatus = '🚨 Critical! Your savings are too low!';
  }
  return finalStatus;
}

function displayResults(userBudget) {
  budgetResultElement.innerHTML = `
   <p>👤 User: ${userBudget.userName}</p>
        <p>💰 Income: $${userBudget.income}</p>
        <p>💸 Expenses: $${userBudget.totalExpenses}</p>
        <p>📉 Tax (10%): $${userBudget.tax}</p>
        <p>💲 Net Income After Tax: $${userBudget.netIncome}</p>
        <p>🟢 Balance: $${userBudget.balance}</p>
        <p>💾 Savings (20% of balance): $${userBudget.savings}</p>
        <p>${userBudget.finalStatus}</p>  
  `;

  // const overspendingMessage = checkOverSpending(userBudget);
  // if (overspendingMessage) {
  //   console.log(overspendingMessage);
  // }

  // console.log('📝 Expense Breakdown:');
  // for (let index = 0; index < userBudget.expenses.length; index++) {
  //   console.log(`Expense ${index + 1} : $${userBudget.expenses[index]}`);
  // }
}

// function checkOverSpending(userBudget) {
//   // Check if expenses exceed income
//   return userBudget.totalExpenses > userBudget.income
//     ? '⚠️ Warning: You are spending more than your income!'
//     : '';
// }

// function to calculate financial details
function calculateBudget(userBudget) {
  userBudget.totalExpenses = calculateTotalExpenses(userBudget.expenses);
  // Tax deduction (10% of income)
  userBudget.tax = calculateTax(userBudget.income, 0.1);

  // Net income after the tax
  userBudget.netIncome = calculateNetIncome(userBudget.income, userBudget.tax);

  // Calculate remaining balance
  userBudget.balance = calculateBalance(
    userBudget.netIncome,
    userBudget.totalExpenses
  );

  // Savings (20% of remaining balance)
  userBudget.savings = calculateSavings(userBudget.balance, 0.2);

  // Determine the financial health status
  userBudget.finalStatus = getFinancialStatus(userBudget.savings);
  // saveBudgetToLocal(userBudget);
}

function runBudgetTracker() {
  const savedBudget = getBudgetFromLocal();
  if (savedBudget) {
    displayResults(savedBudget);
  }
}

window.addEventListener('load', runBudgetTracker);

```

<br/> <br/>