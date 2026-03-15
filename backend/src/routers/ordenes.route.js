import { Router } from "express"
import { getOrdenes, getOrden, crearOrden, cambiarEstado } from "../controllers/ordenes.controller.js"
import { verificarToken, verificarRol } from "../middlewares/auth.js"

const router = Router()

router.get("/ordenes", verificarToken, getOrdenes)
router.get("/ordenes/:id", verificarToken, getOrden)
router.post("/ordenes", verificarToken, crearOrden)
router.patch("/ordenes/:id/estado", verificarToken, verificarRol("administrador"), cambiarEstado)

export default router