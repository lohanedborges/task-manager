const { Sequelize } = require("sequelize");

// Conexão com banco local SQLite (sem precisar instalar nada)
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database.sqlite", // cria o arquivo automaticamente
  logging: false
});

sequelize
  .authenticate()
  .then(() => console.log("💾 Banco SQLite conectado com sucesso!"))
  .catch((err) => console.error("❌ Erro ao conectar ao banco:", err));

module.exports = sequelize;
