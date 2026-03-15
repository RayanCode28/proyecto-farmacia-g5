import { pool } from "../db.js"

export const getDashboard = async (req, res) => {
    try {
        const totalProductos = await pool.query( "SELECT COUNT(*) AS total FROM public.productos"
        )
        const totalProveedores = await pool.query( "SELECT COUNT(*) AS total FROM public.proveedores"
        )
        const totalOrdenes = await pool.query( "SELECT COUNT(*) AS total FROM public.ordenes_compra"
        )
        const ordenesPendientes = await pool.query( "SELECT COUNT(*) AS total FROM public.ordenes_compra WHERE estado = 'pendiente'"
        )
        const ordenesCompletadas = await pool.query( "SELECT COUNT(*) AS total FROM public.ordenes_compra WHERE estado = 'completada'"
        )
        const ordenesCanceladas = await pool.query( "SELECT COUNT(*) AS total FROM public.ordenes_compra WHERE estado = 'cancelada'"
        )
        const productosBajoStock = await pool.query( "SELECT p.*, c.nombre AS categoria FROM public.productos p LEFT JOIN public.categorias c ON p.categoria_id = c.id WHERE p.stock_actual < p.stock_minimo ORDER BY p.stock_actual ASC"
        )
        const ordenesPorMes = await pool.query( "SELECT TO_CHAR(fecha, 'YYYY-MM') AS mes, COUNT(*) AS total FROM public.ordenes_compra GROUP BY mes ORDER BY mes ASC"
        )

        res.json({
            totales: {
                productos: parseInt(totalProductos.rows[0].total),
                proveedores: parseInt(totalProveedores.rows[0].total),
                ordenes: parseInt(totalOrdenes.rows[0].total),
                ordenes_pendientes: parseInt(ordenesPendientes.rows[0].total),
                ordenes_completadas: parseInt(ordenesCompletadas.rows[0].total),
                ordenes_canceladas: parseInt(ordenesCanceladas.rows[0].total)
            },
            productos_bajo_stock: productosBajoStock.rows,
            ordenes_por_mes: ordenesPorMes.rows
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}