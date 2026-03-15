import { Router } from "express"
import { getProveedores, getProveedor, crearProveedor, actualizarProveedor, eliminarProveedor } from "../controllers/proveedores.controller.js"
import { verificarToken, verificarRol } from "../middlewares/auth.js"

const router = Router()

router.get("/proveedores", verificarToken, getProveedores)
router.get("/proveedores/:id", verificarToken, getProveedor)
router.post("/proveedores", verificarToken, verificarRol("administrador"), crearProveedor)
router.put("/proveedores/:id", verificarToken, verificarRol("administrador"), actualizarProveedor)
router.delete("/proveedores/:id", verificarToken, verificarRol("administrador"), eliminarProveedor)

export default router