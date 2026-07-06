const express = require("express")

const app = express()

app.use(express.json())

//banco de dados em memoria
const funcionarios = []

//rota para cadastro
app.post("/funcionarios", (req, res) => {
    const {nome, cargo} = req.body

    const funcionarios = {
        nome, 
        cargo
    }
    funcionarios.push(funcionarios)
    res.status(201).json(funcionarios)
})

//rota para listar os funcionarios
app.get("/funcionarios", (req,res) => {
    res.status(200).json(funcionarios)
})

module.exports = app