const { default: axios } = require("axios")
const Funcionario = require ("../models/funcionario")

exports.cadastrar = async(req,res) => {
    
    try {

        const funcionario = await Funcionario.create(req.body)


        await axios.post(`${process.env.API_BENEFICIOS}/beneficio`,{
            funcionarioId: funcionario.id,
            salario: funcionario.salario,
            cargo: funcionario.cargo 
        })

        await axios.post(`${process.env.API_FOLHA}/folha`,{
            funcionarioId: funcionario.id,
            salario: funcionario.salario
        })

        //s


        res.status(201).json(funcionario)
        


    } catch (error) {
        console.log(error)
        res.status(500).json({mensage:"Erro de Servidor"})
    }

}

exports.listar = async (req, res) => {
    const funcionarios = await Funcionario.findAll()
    res.status(200).json(funcionarios)
}
/*
exports.alterar = async (req, res) => {
    const funcionario = await Funcionario.update()
    res.status(201).json(funcionario)
}
/* */
/*
exports.delete = async (req, res) => {
    const funcionario = await Funcionario.delete()
    res.status(200).json(funcionario)
}
/* */
