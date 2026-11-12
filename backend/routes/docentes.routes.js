// Inicializa express
const express = require("express");

// Inicializa una variable que contiene la función encargada de validar el rol del usuario y otorgar/denegar permisos en base al mismo
const { verificarToken } = require("../middlewares/authMiddleware");

// Trae todas las funciones desde "docentes.controller"
const {obtenerDocentes, obtenerDocenteUnico, crearDocente, eliminarDocente, modificarDocente} = require("../controllers/docentes.controller");

// Crea un "mini-router"
const routerD = express.Router();

// Asigna que acciones se llevaran a cabo al llamar a ciertos metodos en ciertas rutas 
// (Ej: si se hace una solicitud "GET" a esta ruta se hace esto)
routerD.get("/", verificarToken, obtenerDocentes);
routerD.get("/:id", verificarToken, obtenerDocenteUnico);
routerD.post("/", verificarToken, crearDocente),
routerD.put("/:id", verificarToken, modificarDocente);
routerD.delete("/:id", verificarToken, eliminarDocente);

// Se exportan las acciones asignadas a cada
module.exports = routerD