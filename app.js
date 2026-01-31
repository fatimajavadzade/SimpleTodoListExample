const form = document.querySelector(".todo-form");
const input = document.getElementById("todo");
const addTodo = document.getElementById("add-todo");
const todoList = document.getElementById("todo-list");
const container = document.querySelector(".container")

form.addEventListener("submit", formSubmit);
todoList.addEventListener("click",deteListItem)




function formSubmit(event) {
  let todo = input.value.trim().toUpperCase();
  if (todo !== "") {
    addTodoList(todo);
    input.value = "";
  } else {
    alertFunction();
  }

  event.preventDefault();
}

function addTodoList(parmasValue) {
  todoList.innerHTML += `
  <li class="list-item">
    ${parmasValue} 
    <i class="fa-solid fa-xmark"></i>
  </li>`;
}

function alertFunction() {
  let div = document.createElement("div");
  div.className = "error-box";
  div.textContent  = "Bos input !!!"
  container.appendChild(div)
  setTimeout(() => {
    div.remove()
    console.log("aa")
  }, 2000);

}


function deteListItem(e){
    let target = e.target;
    if(target.className === "fa-solid fa-xmark"){
       target.parentElement.remove()
    }
}

