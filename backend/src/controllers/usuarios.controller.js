import bcrypt from "bcrypt"
import { pool } from "../db.js"

export const crearUsuario = async (req, res) => {
    try {
        const { nombre, email, password, rol, activo } = req.body

        const rolesPermitidos = ['empleado', 'administrador']
        const rolAsignado = rolesPermitidos.includes(rol) ? rol : 'empleado'

        const existe = await pool.query( "SELECT id FROM public.usuarios WHERE email = $1", [email]
        )
        if (existe.rows.length > 0) {
            return res.status(400).json({ mensaje: "Este correo ya está en uso" })
        }

        const passwordHasheada = await bcrypt.hash(password, 10)

        const { rows } = await pool.query( "INSERT INTO public.usuarios (nombre, email, password, rol, activo) VALUES ($1, $2, $3, $4, $5) RETURNING id, nombre, email, rol, activo, password",
        [nombre, email, passwordHasheada, rolAsignado, activo ?? true]
        )

        res.status(201).json({ 
            mensaje: "Usuario creado correctamente", 
            usuario: rows[0] 
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const listarUsuarios = async (req, res) => {
    try {
        const { rows } = await pool.query( "SELECT id, nombre, email, rol, activo, created_at FROM public.usuarios ORDER BY id"
        )
        res.json(rows)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const getUsuario = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { rows } = await pool.query(
            "SELECT id, nombre, email, rol, activo, created_at FROM public.usuarios WHERE id = $1",
            [id]
        )
        if (rows.length === 0) {
            return res.status(404).json({ mensaje: "Usuario no encontrado" })
        }
        res.json(rows[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const cambiarEstadoUsuario = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { activo } = req.body

        if (typeof activo !== "boolean") {
            return res.status(400).json({ mensaje: "El campo activo debe ser true o false" })
        }

        const { rows, rowCount } = await pool.query( "UPDATE public.usuarios SET activo = $1 WHERE id = $2 RETURNING id, nombre, email, rol, activo",
        [activo, id]
        )
        if (rowCount === 0) {
            return res.status(404).json({ mensaje: "Usuario no encontrado" })
        }

        const estado = activo ? "activado" : "desactivado"
        res.json({ mensaje: `Usuario ${estado} correctamente`, usuario: rows[0] })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}