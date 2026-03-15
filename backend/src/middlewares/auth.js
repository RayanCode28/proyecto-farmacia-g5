import jwt from "jsonwebtoken"
import { JWT_SECRET } from "../config.js"

export const verificarToken = (req, res, next) => {
    const llaveApi = req.headers["authorization"]

    if (!llaveApi) {
        return res.status(401).json({ mensaje: "Acceso restringido. Inicie sesión primero" })
    }

    const token = llaveApi.split(" ")[1]

    if (!token) {
        return res.status(401).json({ mensaje: "El token no se envió correctamente" })
    }

    try {
        const descifrado = jwt.verify(token, JWT_SECRET)
        req.usuario = descifrado
        next()
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ mensaje: "El token ha expirado. Inicie sesión nuevamente" })
        }
        return res.status(403).json({ mensaje: "El token no es válido o expiró" })
    }
}

export const verificarRol = (...roles) => {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(401).json({ mensaje: "No autenticado. Inicie sesión primero" })
        }
        if (!roles.includes(req.usuario.rol)) {
            return res.status(403).json({ mensaje: "No tienes permisos para realizar esta acción" })
        }
        next()
    }
}