// რიცხვების მიმატება

const numbers = document.getElementById("numberChange");

const plusOne = document.createElement("button");
plusOne.textContent = "+1";

const minusOne = document.createElement("button");
minusOne.textContent = "-1";
const resetAll = document.createElement("button");
resetAll.textContent = "Reset";
const counterText = document.createElement("p");
counterText.textContent = "0";

numbers.append(plusOne, minusOne, resetAll);
numbers.appendChild(counterText);

plusOne.classList.add("btn");
minusOne.classList.add("btn");
resetAll.classList.add("reset");
counterText.classList.add("counter-text");
plusOne.addEventListener("click", function () {
  counterText.textContent = Number(counterText.textContent) + 1;
});

minusOne.addEventListener("click", function () {
  counterText.textContent = Number(counterText.textContent) - 1;
});

resetAll.addEventListener("click", function () {
  counterText.textContent = "0";
});

//ფერადი ყუთი
const colors = document.getElementById("colors");
const colorDiv = document.createElement("div");
colorDiv.classList.add("div-color");

const historyTitle = document.createElement("h3");
historyTitle.textContent = "ისტორია";
historyTitle.style.marginTop = "10px";

const historyBox = document.createElement("div");
historyBox.classList.add("history-div");

const redBtn = document.createElement("button");
redBtn.textContent = "Red";
redBtn.classList.add("btnClr");
redBtn.classList.add("redbtnClr");

const orangeBtn = document.createElement("button");
orangeBtn.textContent = "Orange";
orangeBtn.classList.add("btnClr");
orangeBtn.classList.add("orangeClr");

const greenBtn = document.createElement("button");
greenBtn.textContent = "Green";
greenBtn.classList.add("btnClr");
greenBtn.classList.add("greenbtnClr");

const yellowBtn = document.createElement("button");
yellowBtn.textContent = "Yellow";
yellowBtn.classList.add("btnClr");
yellowBtn.classList.add("yellowbtnClr");

const violetBtn = document.createElement("button");
violetBtn.textContent = "Violet";
violetBtn.classList.add("btnClr");
violetBtn.classList.add("violetbtnClr");

colors.appendChild(colorDiv);
colors.append(redBtn, orangeBtn, greenBtn, yellowBtn, violetBtn);
colors.append(historyTitle, historyBox);

function addHistory(color) {
  const box = document.createElement("div");
  box.classList.add("littleBox");
  box.style.backgroundColor = color;
  historyBox.appendChild(box);
}

redBtn.addEventListener("click", function () {
  colorDiv.style.backgroundColor = "red";
  addHistory("red");
});
orangeBtn.addEventListener("click", function () {
  colorDiv.style.backgroundColor = "orange";
  addHistory("orange");
});
greenBtn.addEventListener("click", function () {
  colorDiv.style.backgroundColor = "green";
  addHistory("green");
});
yellowBtn.addEventListener("click", function () {
  colorDiv.style.backgroundColor = "yellow";
  addHistory("yellow");
});
violetBtn.addEventListener("click", function () {
  colorDiv.style.backgroundColor = "violet";
  addHistory("violet");
});

//todo
const todo = document.getElementById("todo");
const input = document.createElement("input");
input.classList.add("todoInput");
input.type = "text";
input.placeholder = "Enter Text...";

const addBtn = document.createElement("button");
addBtn.textContent = "Add";
addBtn.classList.add("todoAdd");

const list = document.createElement("ol");
list.classList.add("todoList");
todo.append(input, addBtn, list);

addBtn.addEventListener("click", function () {
  const text = input.value;
  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);
  input.value = "";
});
