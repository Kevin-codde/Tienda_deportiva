import { useEffect, useState } from 'react';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { cop, fecha } from '../utils';

export default function MisCompras({ productos }) {
  const { user } = useAuth();
  const [ventas, setVentas] = useState(null);
  const [detalle, setDetalle] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.misCompras()
      // Filtro solo visual: la protección real debe estar en el backend
      .then((filas) => setVentas(filas.filter((v) => String(v.id_usuario) === String(user.id))))
      .catch((e) => setError([403, 404].includes(e.status) ? 'El servidor todavía no permite consultar tu historial.' : e.message));
  }, [user.id]);

  const verDetalle = async (id) => {
    setError('');
    try { setDetalle({ id, filas: await api.detalle(id) }); } catch (e) { setError(e.message); }
  };
  const nombre = (f) => f.nombre_producto
    || productos.find((p) => p.id_producto === f.id_producto)?.nombre_producto
    || `Producto #${f.id_producto}`;

  return (
    <section>
      <h2>Mis Compras</h2>
      {error && <p className="aviso error">{error}</p>}
      {!ventas && !error && <p>Cargando…</p>}
      {ventas?.length === 0 && <p>Aún no tienes compras. Elige algo en el catálogo.</p>}
      <ul className="lista">
        {ventas?.map((v) => (
          <li key={v.id_venta}>
            <span>Factura #{v.id_venta}, {fecha(v.fecha_venta)}</span>
            <strong>{cop(v.precio_total)}</strong>
            <button className="btn-sec" onClick={() => verDetalle(v.id_venta)}>Ver Detalle</button>
          </li>
        ))}
      </ul>
      {detalle && (
        <Modal titulo={`Factura #${detalle.id}`} onClose={() => setDetalle(null)}>
          <ul className="lista">{detalle.filas.map((f, i) => (
            <li key={i}><span>{nombre(f)} × {f.unidades_vendidas} a {cop(f.precio_unitario)}</span><strong>{cop(f.subtotal)}</strong></li>
          ))}</ul>
        </Modal>
      )}
    </section>
  );
}