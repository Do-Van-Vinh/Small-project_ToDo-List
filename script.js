const task_input = document.getElementById("task--input");
const task_add_btn = document.querySelector(".task--add-btn");
const todo_list = document.querySelector(".todo__list");
const task_list = document.querySelector(".task--list");
const empty_image = document.querySelector(".empty-image");
const progress = document.querySelector(".progress");
const progress_completed = document.querySelector(".progress_completed");

function toggle_empty_image() {
  empty_image.style.display =
    task_list.children.length === 0 ? "block" : "none";
  todo_list.style.width = task_list.children.length > 0 ? "100%" : "50%";
}

function update_process(check_completed = true) {
  const total_task = task_list.children.length;
  const completed_task = task_list.querySelectorAll(
    ".task--checkbox:checked"
  ).length;

  progress.style.width = total_task
    ? `${(completed_task / total_task) * 100}%`
    : "0%";
  progress_completed.textContent = `${completed_task}/${total_task}`;
}

function save_total_task() {
  const save_tasks = Array.from(task_list.querySelectorAll("ul")).map(
    (task_content) => ({
      text: task_content.querySelector("span").textContent,
      completed: task_content.querySelector(".task--checkbox").checked,
    })
  );
  localStorage.setItem("tasks", JSON.stringify(save_tasks));
}

function load_total_task() {
  const load_tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  load_tasks.forEach(({ text, completed }) => add_task(text, completed, false));
  toggle_empty_image();
  update_process();
}

function add_task(text, completed = false, check_completed = true) {
  const task_text = text || task_input.value.trim();
  if (!task_text) {
    return;
  }

  const task_content = document.createElement("ul");
  task_content.innerHTML = `
  <input type="checkbox" class="task--checkbox" ${completed ? "checked" : ""}>
  <span>${task_text}</span>
  <div class="task--edit">
    <button class="edit-btn"></button>
    <button class="delete-btn"></button>
  </div>
  `;

  const edit_btn = task_content.querySelector(".edit-btn");
  const task_checkbox = task_content.querySelector(".task--checkbox");
  const delete_btn = task_content.querySelector(".delete-btn");

  task_checkbox.addEventListener("change", () => {
    const is_checked = task_checkbox.checked;
    task_content.classList.toggle("completed");
    edit_btn.style.opacity = is_checked ? "0.5" : "1";
    edit_btn.style.pointerEvents = is_checked ? "none" : "auto";
    update_process();
    save_total_task();
  });

  edit_btn.addEventListener("click", () => {
    if (!task_checkbox.checked) {
      task_input.value = task_content.querySelector("span").textContent;
      task_content.remove();
      toggle_empty_image();
      update_process(false);
      save_total_task();
    }
  });

  delete_btn.addEventListener("click", () => {
    task_content.remove();
    task_input.value = "";
    toggle_empty_image();
    update_process();
    save_total_task();
  });

  task_list.appendChild(task_content);
  task_input.value = "";
  toggle_empty_image();
  update_process(check_completed);
  save_total_task();
}

task_add_btn.addEventListener("click", () => add_task());
task_input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    add_task();
  }
});

load_total_task();
