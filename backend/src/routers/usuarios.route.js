import { Router } from "express"
import { verificarToken, verificarRol } from "../middlewares/auth.js"
import { crearUsuario, listarUsuarios, getUsuario, cambiarEstadoUsuario } from "../controllers/usuarios.controller.js"

const router = Router()

// Solo administradores
router.get("/", verificarToken, verificarRol("administrador"), listarUsuarios)
router.get("/:id", verificarToken, verificarRol("administrador"), getUsuario)
router.post("/", verificarToken, verificarRol("administrador"), crearUsuario)
router.patch("/:id/estado", verificarToken, verificarRol("administrador"), cambiarEstadoUsuario)

export default router