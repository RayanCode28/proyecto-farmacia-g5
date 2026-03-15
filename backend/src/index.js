import express from "express"
import cors from "cors"
import morgan from "morgan"
import helmet from "helmet"
import { PORT } from "./config.js"
import authRouter from "./routers/auth.route.js"
import usuariosRouter from "./routers/usuarios.route.js"
import productosRouter from "./routers/productos.route.js"
import proveedoresRouter from "./routers/proveedores.route.js"
import ordenesRouter from "./routers/ordenes.route.js"
import dashboardRouter from "./routers/dashboard.route.js"

const app = express()

app.use(cors())
app.use(morgan("dev"))
app.use(helmet())

//middelwares
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.use(authRouter)
app.use("/usuarios", usuariosRouter)
app.use(productosRouter)
app.use(proveedoresRouter)
app.use(ordenesRouter)
app.use(dashboardRouter)

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:' + PORT)
});