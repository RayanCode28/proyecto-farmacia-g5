import { Router } from "express"
import { getDashboard } from "../controllers/dashboard.controller.js"
import { verificarToken } from "../middlewares/auth.js"

const router = Router()

router.get("/dashboard", verificarToken, getDashboard)

export default router