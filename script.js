//task 0
console.log("Name: Rauan Zhanauov");
console.log("Group: IT-2408");

alert("Hello, JavaScript World!");

//task 1
var name = "Rauan";
var age = 19;
var isStudent = true;

var x = 7, y = 5;
console.log("Sum:", x + y);
console.log("Difference:", x - y);
console.log("Product:", x * y);
console.log("Division:", x / y);

var message = "My name is " + name + ", I am " + age + " years old.";
console.log(message);

//task2
document.getElementById("changebtn").onclick = function() {
  document.getElementById("text").innerText = "quas molestias excepturi sint, qui dolorem eum fugiat,";
};

//task3
document.getElementById("changebckrnd").onclick = function() {
  document.getElementById("conteiner").style.backgroundColor = "lightblue";
};

document.getElementById("changetxtsize").onclick = function() {
  document.getElementById("conteiner").style.fontSize = "24px";
};

//task 4
document.getElementById("createbtn").onclick = function() {
  var list = document.getElementById("list");
  var newItem = document.createElement("li");
  newItem.textContent = "New Item";
  list.appendChild(newItem);
};

document.getElementById("removebtn").onclick = function() {
  var list = document.getElementById("list");
  if (list.lastChild) list.removeChild(list.lastChild);
};

//taks 5
const box = document.getElementById("box");

box.addEventListener("mouseover", () => {
  box.style.backgroundColor = "rgb(219, 14, 14)";
});

box.addEventListener("mouseout", () => {
  box.style.backgroundColor = "rgb(255, 241, 38)";
});

//task6
const input = document.getElementById("inputfield");
const output = document.getElementById("output");

input.addEventListener("keyup", () => {
  output.textContent = input.value;
});

//task 7
document.getElementById("form").addEventListener("submit", function(event) {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error");

  if (!name || !email || !password) {
    event.preventDefault();
    error.textContent = "Please fill out all fields!";
  } else {
    error.textContent = "";
  }
});

//task 8
let tasks = [];

document.getElementById("addTask").onclick = function() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (!taskText) return;

  const li = document.createElement("li");
  li.textContent = taskText;

  li.onclick = function() {
    li.classList.toggle("completed");
  };

  
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.onclick = function() {
    li.remove();
  };

  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);

  tasks.push(taskText);
  input.value = "";
};
