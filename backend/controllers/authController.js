const Usuario = require("../models/Usuario")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")


const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                mensaje: "Email o Contraseña inexistentes"
            })
        }

        const usuario = await Usuario
            .findOne({
                email: email.trim()
                    .toLowerCase()
            }).select("+password")

        if (!usuario) {
            return res.status(401).json({
                mensaje: "Email o Contraseña incorrectos"
            })
        }

        const coincide = await bcrypt.compare(password, usuario.password)
        if (!coincide) {
            res.status(401).json({
                mensaje: "Email o Contraseña incorrectos"
            })
        }

        const token = jwt.sign(
            {
                id: usuario._id,                         // permite cargar esta información al token
                rol: usuario.rol
            },
            process.env.JWT_SECRET,                     // permite asignarle una contraseña al token
            {
                expiresIn: process.env.JWT_EXPIRES_IN   // permite asignar un tiempo de expiración al token
            }
        )

        return res.status(200).json({
            mensaje: "Se ha ingresado correctamente",
            token, 
            id: usuario._id,
            nombre: usuario.nombre,
            email: usuario.email,
            rol: usuario.rol
        })

    } catch (error) {
        console.error("Error de login: ", error)
        return res.status(500).json({
            mensaje: "Error interno del servidor"
        })
    }
}

module.exports = { login }