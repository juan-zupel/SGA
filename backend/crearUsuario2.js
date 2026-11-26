const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const Usuario = require("./models/Usuario");

async function crearUsuario2() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const email = "angel@gmail.com";
        const password = "1234";

        const hash = await bcrypt.hash(password, 10)

        const usuario = new Usuario({
            nombre: "Angel Gómez", 
            email: email, 
            password: hash, 
            rol: "usuario"
        });

        await usuario.save();

        console.log("Usuario creado correctamente");
        console.log("Email: ", email);

    }catch(error) {
        console.error("Error al crear el usuario: ", error.mesage);
    }finally {
        await mongoose.disconnect();
    }
}

crearUsuario2()