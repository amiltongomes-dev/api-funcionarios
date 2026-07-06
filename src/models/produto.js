const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const Produto = sequelize.define("Produto",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    produto:{
        type: DataTypes.STRING,
        allowNull: false
    },
    valor:{
        type: DataTypes.FLOAT,
        allowNull: false
    }
})

module.exports = Produto