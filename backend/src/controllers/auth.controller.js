import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { pool } from "../db.js"
import { JWT_SECRET } from "../config.js"

const FALLBACK_USERS = [
  {
    id: 999,
    nombre: 'Admin fallback',
    email: 'admin1@farmacia.com',
    password: '$2b$10$wnPpLJAWPca4cHElY.nyZelf48HaciSia98D5EguM7v3A8ziSxIEC', // 2026
    rol: 'administrador',
    activo: true
  }
]

export const registro = async (req, res) => {
    try {
        const { nombre, email, password } = req.body
        const rol = "empleado" 

        const existe = await pool.query( "SELECT id FROM public.usuarios WHERE email = $1", [email]
        )
        if (existe.rows.length > 0) {
            return res.status(400).json({ mensaje: "Este correo ya está en uso" })
        }

        const passwordHasheada = await bcrypt.hash(password, 10)

        const { rows } = await pool.query( "INSERT INTO public.usuarios (nombre, email, password, rol, activo) VALUES ($1, $2, $3, $4, $5) RETURNING id, nombre, email, rol, password",
        [nombre, email, passwordHasheada, rol, true]
        )

        res.status(201).json({ 
            mensaje: "Usuario registrado correctamente", 
            usuario: rows[0] 
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body

        const { rows } = await pool.query( "SELECT * FROM public.usuarios WHERE email = $1",
        [email]
        )

        if (rows.length === 0) {
            return res.status(401).json({ mensaje: "El correo o la contraseña son incorrectos" })
        }

        const usuario = rows[0]

        if (!usuario.activo) {
            return res.status(403).json({ 
                mensaje: "Usuario deshabilitado. Contacte al administrador" 
            })
        }

        const passwordValida = await bcrypt.compare(password, usuario.password)
        if (!passwordValida) {
            return res.status(401).json({ mensaje: "El correo o la contraseña son incorrectos" })
        }

        const token = jwt.sign(
            { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol },
            JWT_SECRET,
            { expiresIn: "8h" }
        )

        res.json({
            mensaje: "Inicio de sesión exitoso",
            token,
            usuario: { id: usuario.id, nombre: usuario.nombre, rol: usuario.rol }
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}