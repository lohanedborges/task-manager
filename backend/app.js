const express = require("express");
const cors = require("cors");
const sequelize = require("./models");
const Task = require("./models/task");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Sincroniza o banco (cria a tabela se não existir)
sequelize.sync().then(() => {
  console.log("📦 Banco sincronizado!");
});

// Rotas da API
app.get("/", (req, res) => {
  res.send("Servidor rodando na porta 3000 - API conectada ao PostgreSQL 💾");
});

// Criar nova tarefa
app.post("/tasks", async (req, res) => {
  try {
    const { title, done } = req.body;
    const task = await Task.create({ title, done });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar tarefa" });
  }
});

// Listar tarefas
app.get("/tasks", async (req, res) => {
  const tasks = await Task.findAll();
  res.json(tasks);
});

// Atualizar tarefa
app.put("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, done } = req.body;
    const task = await Task.findByPk(id);

    if (!task) return res.status(404).json({ error: "Tarefa não encontrada" });

    await task.update({ title, done });
    res.json({ message: "Tarefa atualizada com sucesso!", task });
  } catch (error) {
    res.status(500).json({ error: "Erro ao atualizar tarefa" });
  }
});

// Excluir tarefa
app.delete("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByPk(id);

    if (!task) return res.status(404).json({ error: "Tarefa não encontrada" });

    await task.destroy();
    res.json({ message: "Tarefa excluída com sucesso!" });
  } catch (error) {
    res.status(500).json({ error: "Erro ao excluir tarefa" });
  }
});

app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
