// Inicializa express
const express = require("express");

// Inicializa una variable que contiene la función encargada de validar el rol del usuario y otorgar/denegar permisos en base al mismo
const { verificarToken } = require("../middlewares/authMiddleware");

// Trae todas las funciones desde "materias.controller"
const {obtenerMaterias, obtenerMateriaUnica, crearMateria, eliminarMateria, modificarMateria} = require("../controllers/materias.controller");

// Crea un "mini-router"
const routerM = express.Router();

// Asigna que acciones se llevaran a cabo al llamar a ciertos metodos en ciertas rutas 
// (Ej: si se hace una solicitud "GET" a esta ruta se hace esto)
routerM.get("/", verificarToken, obtenerMaterias);
routerM.get("/:id", verificarToken, obtenerMateriaUnica);
routerM.post("/", verificarToken, crearMateria),
routerM.put("/:id", verificarToken, modificarMateria);
routerM.delete("/:id", verificarToken, eliminarMateria);

// Se exportan las acciones asignadas a cada
module.exports = routerM