import { pool } from "../db.js"

export const getProductos = async (req, res) => {
    try {
        const { rows } = await pool.query( "SELECT p.*, c.nombre AS categoria FROM public.productos p LEFT JOIN public.categorias c ON p.categoria_id = c.id ORDER BY p.id ASC"
        )
        res.json(rows)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const getProducto = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { rows } = await pool.query( "SELECT p.*, c.nombre AS categoria FROM public.productos p LEFT JOIN public.categorias c ON p.categoria_id = c.id WHERE p.id = $1",
        [id]
        )
        if (rows.length === 0) {
            return res.status(404).json({ mensaje: "Producto no encontrado" })
        }
        res.json(rows[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const crearProducto = async (req, res) => {
    try {
        const { codigo, nombre, descripcion, precio, stock_minimo, stock_actual, categoria_id, imagen } = req.body

        const existe = await pool.query("SELECT id FROM public.productos WHERE codigo = $1", [codigo])
        if (existe.rows.length > 0) {
            return res.status(400).json({ mensaje: "Ya existe un producto con ese código" })
        }

        const { rows } = await pool.query( "INSERT INTO public.productos (codigo, nombre, descripcion, precio, stock_minimo, stock_actual, categoria_id, imagen) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *",
        [codigo, nombre, descripcion, precio, stock_minimo, stock_actual, categoria_id, imagen]
        )

        const alerta_stock = stock_actual < stock_minimo

        res.status(201).json({ 
            mensaje: "Producto creado exitosamente", 
            producto: rows[0],
            alerta_stock: alerta_stock ? `Stock bajo: ${stock_actual} unidades (mínimo: ${stock_minimo})` : null
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const actualizarProducto = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { codigo, nombre, descripcion, precio, stock_minimo, stock_actual, categoria_id, imagen } = req.body

        const { rows, rowCount } = await pool.query( "UPDATE public.productos SET codigo=$1, nombre=$2, descripcion=$3, precio=$4, stock_minimo=$5, stock_actual=$6, categoria_id=$7, imagen=$8 WHERE id=$9 RETURNING *",
        [codigo, nombre, descripcion, precio, stock_minimo, stock_actual, categoria_id, imagen, id]
        )
        if (rowCount === 0) {
            return res.status(404).json({ mensaje: "Producto no encontrado" })
        }

        const alerta_stock = stock_actual < stock_minimo

        res.json({ 
            mensaje: "Producto actualizado exitosamente", 
            producto: rows[0],
            alerta_stock: alerta_stock ? `Stock bajo: ${stock_actual} unidades (mínimo: ${stock_minimo})` : null
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const eliminarProducto = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        const { rowCount } = await pool.query( "DELETE FROM public.productos WHERE id = $1",
        [id]
        )
        if (rowCount === 0) {
            return res.status(404).json({ mensaje: "Producto no encontrado" })
        }
        res.json({ mensaje: "Producto eliminado correctamente" })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const getProductosBajoStock = async (req, res) => {
    try {
        const { rows } = await pool.query("SELECT p.*, c.nombre AS categoria FROM public.productos p LEFT JOIN public.categorias c ON p.categoria_id = c.id WHERE p.stock_actual < p.stock_minimo ORDER BY p.stock_actual ASC"
        )
        res.json(rows)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}