// Seletores
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const clearAllBtn = document.getElementById("clearAllBtn");
const logList = document.getElementById("logList");

// Mensagem de feedback
const messageBox = document.createElement("div");
messageBox.className = "message";
document.body.appendChild(messageBox);

// Carregar tarefas do localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Exibir mensagens
function showMessage(text, type = "success") {
  messageBox.textContent = text;
  messageBox.className = `message ${type}`;
  messageBox.style.opacity = "1";

  setTimeout(() => {
    messageBox.style.opacity = "0";
  }, 2000);
}

// Salvar no localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Atualizar contador
function updateTaskCount() {
  if (tasks.length === 0) {
    taskCount.textContent = "Nenhuma tarefa adicionada ainda.";
  } else if (tasks.length === 1) {
    taskCount.textContent = "Você tem 1 tarefa pendente.";
  } else {
    taskCount.textContent = `Você tem ${tasks.length} tarefas pendentes.`;
  }
}

// Registrar histórico de ações
function addLog(action) {
  const now = new Date();
  const time = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const li = document.createElement("li");
  li.textContent = `${time} — ${action}`;
  logList.prepend(li);
}

// Renderizar lista
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Editar";
    editBtn.classList.add("edit-btn");
    editBtn.onclick = () => editTask(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Excluir";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.onclick = () => deleteTask(index);

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  updateTaskCount();
}

function addTask() {
  const task = taskInput.value.trim();

  if (!task) {
    showMessage("⚠️ Digite uma tarefa antes de adicionar.", "error");
    return;
  }

  // 🔍 Verificar duplicidade (case insensitive)
  const isDuplicate = tasks.some(t => t.toLowerCase() === task.toLowerCase());
  if (isDuplicate) {
    showMessage("🚫 Já existe uma tarefa com este título!", "error");
    return;
  }

  tasks.push(task);
  taskInput.value = "";
  saveTasks();
  renderTasks();
  showMessage("✅ Tarefa adicionada com sucesso!");
  addLog(`Tarefa adicionada: "${task}"`);
}


// Editar tarefa
function editTask(index) {
  const newTask = prompt("Editar tarefa:", tasks[index]);
  if (newTask !== null && newTask.trim() !== "") {
    // 🔍 Verificar duplicidade ao editar
    const isDuplicate = tasks.some(
      (t, i) => i !== index && t.toLowerCase() === newTask.toLowerCase()
    );

    if (isDuplicate) {
      showMessage("🚫 Já existe uma tarefa com este título!", "error");
      return;
    }

    tasks[index] = newTask.trim();
    saveTasks();
    renderTasks();
    showMessage("✏️ Tarefa editada!");
  }
}

// Excluir tarefa
function deleteTask(index) {
  if (confirm("Tem certeza que deseja excluir esta tarefa?")) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
    showMessage("🗑️ Tarefa excluída!");
  }
}

// Excluir todas
function clearAllTasks() {
  if (tasks.length === 0) {
    showMessage("⚠️ Não há tarefas para excluir.", "error");
    return;
  }

  if (confirm("Deseja realmente excluir todas as tarefas?")) {
    tasks = [];
    saveTasks();
    renderTasks();
    showMessage("🧹 Todas as tarefas foram removidas!");
  }
}

// Eventos
addTaskBtn.addEventListener("click", addTask);
clearAllBtn.addEventListener("click", clearAllTasks);

// Inicializar
renderTasks();
