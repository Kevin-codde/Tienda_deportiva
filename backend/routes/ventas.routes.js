const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { verificarToken } = require('../middlewares/auth.middleware');
const { isAdmin } = require('../middlewares/rol.middleware');
const { registrarVenta } = require('../controllers/ventas.controller');

router.post('/facturar', verificarToken, registrarVenta);

// Solo las ventas del usuario del token
router.get('/mis-compras', verificarToken, async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM Ventas WHERE id_usuario = ? ORDER BY fecha_venta DESC',
      [req.user.id_usuario]
    );
    res.json(rows);
  } catch {
    res.status(500).json({ error: 'Error al obtener tus compras' });
  }
});

// Todas las ventas: solo admin
router.get('/todas', verificarToken, isAdmin, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Ventas ORDER BY fecha_venta DESC');
    res.json(rows);
  } catch {
    res.status(500).json({ error: 'Error al obtener ventas' });
  }
});

// Detalle: el admin ve cualquiera; el usuario solo las suyas
router.get('/detalle/:id_venta', verificarToken, async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT d.*, p.nombre_producto
         FROM Detalle_ventas d
         JOIN Ventas v ON v.id_venta = d.id_venta
         JOIN Productos p ON p.id_producto = d.id_producto
        WHERE d.id_venta = ? AND (v.id_usuario = ? OR ?)`,
      [req.params.id_venta, req.user.id_usuario, req.user.rol_usuario === 'admin']
    );
    if (!rows.length) return res.status(404).json({ mensaje: 'Factura no encontrada' });
    res.json(rows);
  } catch {
    res.status(500).json({ error: 'Error al obtener el detalle' });
  }
});

module.exports = router;