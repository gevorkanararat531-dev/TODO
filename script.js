// const addProductEl = document.querySelector(".addProduct");

// addProductEl.addEventListener("click", function () {
//   const nameProductEl = document.querySelector(".nameProduct");

//   const priceProductEl = document.querySelector(".priceProduct");

//   const productEl = document.createElement("div");
//   productEl.classList.add("product");

//   productEl.addEventListener("click", function () {
//     this.style.background = "red";
//   });

//   const titleProductEl = document.createElement("h2");
//   titleProductEl.classList.add("title-product");
//   titleProductEl.textContent = nameProductEl.value;

//   const constProductEl = document.createElement("p");
//   constProductEl.classList.add("constProduct");
//   constProductEl.textContent = priceProductEl.value;

//   const buyProductEl = document.createElement("button");
//   buyProductEl.classList.add("buy__cneaker");
//   buyProductEl.textContent = "добавить в корзину";

//   //   buyProductEl.addEventListener("click", function (event) {
//   //     event.stopPropagation();
//   //     alert("товар добавлен");
//   //     console.log(event);
//   //   });

//   productEl.append(titleProductEl);
//   productEl.append(constProductEl);
//   productEl.append(buyProductEl);

//   productEl.addEventListener("click", function (event) {
//     const target = event.target;
//   });
//   const productsEl = document.querySelector(".products");
//   productsEl.append(productEl);
// });

// const productsEl = document.querySelector(".products");
// productsEl.addEventListener("click", function (event) {
//   const target = evevnt.target;

//   if (target.classList.container("product")) {
//     target.style.background = "red";
//   }
// });z

const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const addBtnEl = document.querySelector(".task__add");

addBtnEl.addEventListener("click", function () {
  const taskName = prompt("ведите наазвание задачи");

  const task = {
    name: taskName,
    isDone: false,
  };

  tasks.push(task);

  localStorage.setItem("tasks", JSON.stringify(tasks));
  console.log(tasks);

  renderTasks(tasks);
});

function renderTasks(tasks) {
  const tasksEl = document.querySelector(".tasks");
  tasksEl.replaceChildren();

  tasks.forEach((task, i) => {
    const taskEl = document.createElement("div");
    taskEl.classList.add("task");

    const checkBoxEl = document.createElement("input");
    checkBoxEl.classList.add("tasc_checkbox");
    checkBoxEl.type = "checkbox";

    checkBoxEl.addEventListener("click", () => {
      if (checkBoxEl.checked == true) {
        taskName.classList.add("done");
        task.isDone = true;
        localStorage.setItem("tasks", JSON.stringify(tasks));
      } else {
        taskName.classList.remove("done");
        task.isDone = false;
        localStorage.setItem("tasks", JSON.stringify(tasks));
      }
    });

    const taskName = document.createElement("h3");
    taskName.classList.add("task__name");

    taskName.textContent = task.name;

    if (task.isDone == true) {
      taskName.classList.add("done");
      checkBoxEl.checked = true;
    }

    const delBtnEl = document.createElement("img");
    delBtnEl.classList.add("task__del");
    delBtnEl.src = "./trash-can.png";

    delBtnEl.addEventListener("click", (event) => {
      delete tasks[i];
      renderTasks(tasks);
    });
    delBtnEl.addEventListener("click", (event) => {
      tasks.splice(i, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks(tasks);
    });

    taskEl.append(checkBoxEl);
    taskEl.append(taskName);
    taskEl.append(delBtnEl);

    const tasksEl = document.querySelector(".tasks");
    tasksEl.append(taskEl);
  });
}

const searchInputEl = document.querySelector(".searshTask");
searchInputEl.addEventListener("input", () => {
  const searchValue = searchInputEl.value.toLowerCase();
  const searchTasks = tasks.filter((task) =>
    task.name.toLowerCase().startsWith(searchValue),
  );
  console.log();
  renderTasks(searchTasks);
});

const softTasksEl = document.querySelector(".softTasks");
softTasksEl.addEventListener("change", () => {
  const completedTasks = tasks.filter((task) => task.isDone == true);
  const notCompletedTasks = tasks.filter((task) => task.isDone == false);

  if (softTasksEl.value == "completed") {
    renderTasks(completedTasks);
  } else if (softTasksEl.value == "uncompleted") {
    renderTasks(notCompletedTasks);
  } else {
    renderTasks(tasks);
    softTasksEl.value = "ALL";
  }
});
renderTasks(tasks);
