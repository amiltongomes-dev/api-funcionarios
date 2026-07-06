const express = require("express")
const router = express.Router()

const controller = require("../controllers/produtoController")

router.get ("/produto", controller.listar)
router.post ("/produto", controller.cadastrar)

module.exports = router