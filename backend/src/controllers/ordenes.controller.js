import { pool } from "../db.js"

export const getOrdenes = async (req, res) => {
    try {
        const { rows } = await pool.query( "SELECT o.*, p.nombre AS proveedor, u.nombre AS usuario FROM public.ordenes_compra o JOIN public.proveedores p ON o.proveedor_id = p.id JOIN public.usuarios u ON o.usuario_id = u.id ORDER BY o.fecha DESC"
        )
        res.json(rows)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const getOrden = async (req, res) => {
    try {
        const id = parseInt(req.params.id)

        const { rows } = await pool.query( "SELECT o.*, p.nombre AS proveedor, u.nombre AS usuario FROM public.ordenes_compra o JOIN public.proveedores p ON o.proveedor_id = p.id JOIN public.usuarios u ON o.usuario_id = u.id WHERE o.id = $1",
        [id]
        )
        if (rows.length === 0) {
            return res.status(404).json({ mensaje: "Orden de compra no encontrada" })
        }

        const { rows: detalle } = await pool.query( "SELECT d.*, pr.nombre AS producto FROM public.detalle_orden d JOIN public.productos pr ON d.producto_id = pr.id WHERE d.orden_id = $1",
        [id]
        )

        res.json({ ...rows[0], detalle })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const crearOrden = async (req, res) => {
    const client = await pool.connect()
    try {
        const { proveedor_id, productos } = req.body
        const usuario_id = req.usuario.id

        if (!productos || productos.length === 0) {
            return res.status(400).json({ mensaje: "Debe agregar al menos un producto" })
        }

        await client.query("BEGIN")

        const { rows } = await client.query( "INSERT INTO public.ordenes_compra (proveedor_id, usuario_id, estado) VALUES ($1, $2, 'pendiente') RETURNING *",
        [proveedor_id, usuario_id]
        )
        const orden = rows[0]

        for (const item of productos) {
            await client.query( "INSERT INTO public.detalle_orden (orden_id, producto_id, cantidad, precio) VALUES ($1, $2, $3, $4)",
            [orden.id, item.producto_id, item.cantidad, item.precio]
            )
        }

        await client.query("COMMIT")

        res.status(201).json({ mensaje: "Orden de compra creada exitosamente", orden })
    } catch (error) {
        await client.query("ROLLBACK")
        res.status(500).json({ error: error.message })
    } finally {
        client.release()
    }
}

export const cambiarEstado = async (req, res) => {
    const client = await pool.connect()
    try {
        const id = parseInt(req.params.id)
        const { estado } = req.body

        const estadosValidos = ["pendiente", "completada", "cancelada"]
        if (!estadosValidos.includes(estado)) {
            return res.status(400).json({ mensaje: "Estado no válido" })
        }

        const { rows: ordenActual } = await client.query( "SELECT * FROM public.ordenes_compra WHERE id = $1",
        [id]
        )
        if (ordenActual.length === 0) {
            return res.status(404).json({ mensaje: "Orden no encontrada" })
        }

        if (ordenActual[0].estado === "completada") {
            return res.status(400).json({ mensaje: "Esta orden ya fue completada y no puede modificarse" })
        }

        await client.query("BEGIN")

// Si se completa la orden, actualizar stock de productos
        if (estado === "completada") {
            const { rows: detalle } = await client.query( "SELECT * FROM public.detalle_orden WHERE orden_id = $1",
            [id]
            )
            for (const item of detalle) {
                await client.query( "UPDATE public.productos SET stock_actual = stock_actual + $1 WHERE id = $2",
                [item.cantidad, item.producto_id]
                )
            }
        }

        const { rows } = await client.query( "UPDATE public.ordenes_compra SET estado = $1 WHERE id = $2 RETURNING *",
            [estado, id]
        )

        await client.query("COMMIT")

        res.json({ mensaje: `Orden marcada como ${estado}`, orden: rows[0] })
    } catch (error) {
        await client.query("ROLLBACK")
        res.status(500).json({ error: error.message })
    } finally {
        client.release()
    }
}