const express = require("express")
const routesFuncionario = require("./routes/funcionarioRouter")
const routesProduto = require("./routes/protudoRouter")
const sequelize = require("./config/database")

const app = express()

app.use(express.json())
app.use(routesFuncionario)
app.use(routesProduto)

sequelize.sync()

module.exports = app