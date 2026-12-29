# Tienda Deportiva - Frontend

1. Enciende MySQL y el backend: `node app.js` (puerto 3000).
2. Aquí: `npm install` y luego `npm run dev`.

El proxy de Vite solo sirve en desarrollo. Para producción necesitas CORS en el backend o un proxy inverso.

## Diferencias entre el enunciado y el backend (el frontend sigue al backend)
| Enunciado | Backend real |
|---|---|
| /api/... | sin /api (lo resuelve el proxy) |
| /api/usuarios/registro | /usuario/register, pide también id_usuario |
| cantidad_comprada, precio_producto | unidades_vendidas, precio_unitario |
| GET /ventas/ | GET /ventas/:id_venta (devuelve todas) |
| GET /ventas/mis-compras | No existe |

## Para activar "Mis Compras"
En `routes/ventas.routes.js`, ANTES de `router.get("/:id_venta", ...)`:

```js
const pool = require('../config/db');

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
```

## Problemas del backend que conviene corregir
- GET /usuario/:id_usuario es público y devuelve el hash de la contraseña.
- Facturar confía en precio_total e id_usuario enviados por el cliente, no valida stock y no usa transacción.
- GET /productos oculta los de stock 0, así que el admin tampoco los ve para reponerlos.
