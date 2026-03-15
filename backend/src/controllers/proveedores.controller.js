import { pool } from "../db.js"

export const getProveedores = async (req, res) => {
    try {
        const { rows } = await pool.query( "SELECT * FROM public.proveedores ORDER BY id ASC"
        )
        res.json(rows)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const getProveedor = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { rows } = await pool.query( "SELECT * FROM public.proveedores WHERE id = $1",
        [id]
        )
        if (rows.length === 0) {
            return res.status(404).json({ mensaje: "Proveedor no encontrado" })
        }
        res.json(rows[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const crearProveedor = async (req, res) => {
    try {
        const { nombre, contacto, telefono, email, direccion } = req.body

        const { rows } = await pool.query(  "INSERT INTO public.proveedores (nombre, contacto, telefono, email, direccion) VALUES ($1, $2, $3, $4, $5) RETURNING *",
        [nombre, contacto, telefono, email, direccion]
        )
        res.status(201).json({ mensaje: "Proveedor creado exitosamente", proveedor: rows[0] })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const actualizarProveedor = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { nombre, contacto, telefono, email, direccion } = req.body

        const { rows, rowCount } = await pool.query( "UPDATE public.proveedores SET nombre=$1, contacto=$2, telefono=$3, email=$4, direccion=$5 WHERE id=$6 RETURNING *",
        [nombre, contacto, telefono, email, direccion, id]
        )
        if (rowCount === 0) {
            return res.status(404).json({ mensaje: "Proveedor no encontrado" })
        }
        res.json({ mensaje: "Proveedor actualizado exitosamente", proveedor: rows[0] })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const eliminarProveedor = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { rowCount } = await pool.query( "DELETE FROM public.proveedores WHERE id = $1",
        [id]
        )
        if (rowCount === 0) {
            return res.status(404).json({ mensaje: "Proveedor no encontrado" })
        }
        res.json({ mensaje: "Proveedor eliminado correctamente" })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}