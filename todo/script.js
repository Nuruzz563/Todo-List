const inputbox = document.querySelector("#inputbox");
const addbtn = document.querySelector("#addbtn");
const todolist = document.querySelector(".Todolist");

let editTodo = null;

const addTodo = () => {
  const inputText = inputbox.value.trim();

  console.log(inputText);

  if (inputText.length <= 0) {
    alert("You must be writte something");
    return false;

    //create p and li tag
  }
  if (addbtn.value === "Update") {
    editTodo.previousElementSibling.innerHTML = inputText;
    addbtn.value = "Add";
    inputbox.value = "";
  } else {
    const li = document.createElement("li");
    const p = document.createElement("p");

    p.innerHTML = inputText;

    li.appendChild(p);

    const Edit = document.createElement("button");
    Edit.innerHTML = "Edit";
    Edit.classList.add("btn", "editBtn");

    li.appendChild(Edit);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Remove";
    deleteBtn.classList.add("btn", "deletebtn");

    li.appendChild(deleteBtn);

    todolist.appendChild(li);
    saveLocalStorage(inputText);
  }
};

const updateTodo = (e) => {
  console.log(e);
  if (e.target.innerHTML === "Remove") {
    // todolist.removeChild(e.target.parentElement).innerHTML;
    // removeLocalStorage(todolist);
    const li = e.target.parentElement;
    const deletedText = li.querySelector("p").innerText;

    li.remove();

    removeLocalStorage(deletedText);
  }
  if (e.target.innerHTML === "Edit") {
    inputbox.value = e.target.previousElementSibling.innerHTML;
    inputbox.focus();
    addbtn.value = "Update";
    editTodo = e.target;
  }
};

const saveLocalStorage = (todo) => {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
};

const getLocalStorage = () => {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
    todos.forEach((element) => {
      const li = document.createElement("li");
      const p = document.createElement("p");

      li.appendChild(p);
      p.innerHTML = element;

      const Edit = document.createElement("button");
      Edit.innerHTML = "Edit";
      Edit.classList.add("btn", "editBtn");

      li.appendChild(Edit);

      const deleteBtn = document.createElement("button");
      deleteBtn.innerHTML = "Remove";
      deleteBtn.classList.add("btn", "deletebtn");

      li.appendChild(deleteBtn);

      todolist.appendChild(li);
    });
  }
};

// const removeLocalStorage=(todoText)=>{
//     let todos;
//     if(JSON.parse(localStorage.getItem("todos")===null)){
//         todos=[];
//     }
//    todos.filter(todo=>

//      todo!==todoText

//    );

//     localStorage.setItem("todos",JSON.stringify(todos))
// }
const removeLocalStorage = (todoText) => {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];

  todos = todos.filter((todo) => todo !== todoText);

  localStorage.setItem("todos", JSON.stringify(todos));
};
document.addEventListener("DOMContentLoaded", getLocalStorage);
addbtn.addEventListener("click", addTodo);
todolist.addEventListener("click", updateTodo);
