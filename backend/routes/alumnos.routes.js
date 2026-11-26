// Inicializa express
const express = require("express");

// Inicializa una variable que contiene la función encargada de validar el rol del usuario y otorgar/denegar permisos en base al mismo
const { verificarToken } = require("../middlewares/authMiddleware");

// Trae una funcion encargada de verificar el rol de cada usuario y restringir el uso de ciertas funciones en caso de ser necesario
const { verificarRol } = require("../middlewares/rolMiddleware")

// Trae todas las funciones desde "alumnos.controller"
const { obtenerAlumnos, obtenerAlumnoUnico, crearAlumno, modificarAlumno, eliminarAlumno } = require("../controllers/alumnos.controller");

// Crea un "mini-router"
const routerA = express.Router();

// Asigna que acciones se llevaran a cabo al llamar a ciertos metodos en ciertas rutas 
// (Ej: si se hace una solicitud "GET" a esta ruta se hace "ésto")
routerA.get("/", verificarToken, obtenerAlumnos);
routerA.get("/:id", verificarToken, obtenerAlumnoUnico);
routerA.post("/", verificarToken, verificarRol("admin"), crearAlumno),
routerA.put("/:id", verificarToken, verificarRol("admin"), modificarAlumno);
routerA.delete("/:id", verificarToken, verificarRol("admin"), eliminarAlumno);

// Se exportan las acciones asignadas a cada
module.exports = routerA