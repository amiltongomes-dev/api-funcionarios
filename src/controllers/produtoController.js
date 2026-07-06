const Produto = require("../models/produto")

exports.cadastrar = async (req,res) => {
    const produto = await Produto.create(req.body)
    res.status(201).json(produto)
}

exports.listar = async(req, res) =>{
    const produtos = await Produto.findAll()
    res.status(200).json(produtos)
}
