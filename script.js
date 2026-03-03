// 1) Get the HTML elements we will use
const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

// 2) When the form is submitted, add a new task
form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page from refreshing

  // 3) Get the text from the input (and remove extra spaces)
  const text = input.value.trim();
  if (!text) return; // ignore empty tasks

  // 4) Create a new <li> item and put the task text inside it
  const li = document.createElement("li");
  li.textContent = text;

  // 5) Create a "Delete" button and add it to the <li>
  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className = "delete";
  li.appendChild(delBtn);

  // 6) Add the <li> to the list on the page
  list.appendChild(li);

  // 7) Clear the input so we can type the next task
  input.value = "";
  input.focus();
});

// 8) Delete a task when its delete button is clicked
list.addEventListener("click", (e) => {
  if (e.target.matches("button.delete")) e.target.parentElement.remove();
});

