import { Router } from "express"
import { getProductos, getProducto, crearProducto, actualizarProducto, eliminarProducto, getProductosBajoStock } from "../controllers/productos.controller.js"
import { verificarToken, verificarRol } from "../middlewares/auth.js"

const router = Router()

router.get("/productos", verificarToken, getProductos)
router.get("/productos/bajo-stock", verificarToken, getProductosBajoStock)
router.get("/productos/:id", verificarToken, getProducto)
router.post("/productos", verificarToken, verificarRol("administrador"), crearProducto)
router.put("/productos/:id", verificarToken, verificarRol("administrador"), actualizarProducto)
router.delete("/productos/:id", verificarToken, verificarRol("administrador"), eliminarProducto)

export default router