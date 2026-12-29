import { useEffect, useState } from 'react';
import Modal from '../components/Modal';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { cop, fecha } from '../utils';

const CAMPOS = [
  ['nombre_producto', 'Nombre', 'text'],
  ['descripcion_producto', 'Descripción', 'text'],
  ['precio_producto', 'Precio (COP)', 'number'],
  ['stock_producto', 'Stock', 'number'],
  ['talla_producto', 'Talla', 'text'],
];

export default function AdminPanel({ productos, recargar, mostrarEspera }) {
  const { user } = useAuth();
  const [form, setForm] = useState(null); // null | {} nuevo | producto
  const [msg, setMsg] = useState(null);
  const [tab, setTab] = useState('productos');
  const [ventas, setVentas] = useState(null);
  const [detalle, setDetalle] = useState(null);
  const fallo = (e) => setMsg({ tipo: 'error', texto: e.message });

  useEffect(() => {
    if (tab === 'ventas') api.ventas().then(setVentas).catch(fallo);
  }, [tab]);

  const verDetalle = async (id) => {
    try { setDetalle({ id, filas: await api.detalle(id) }); } catch (e) { fallo(e); }
  };

  const guardar = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    d.precio_producto = Number(d.precio_producto);
    d.stock_producto = Number(d.stock_producto);
    try {
      if (form.id_producto) await api.actualizarProducto(form.id_producto, d);
      else await api.crearProducto({ ...d, id_usuario: user.id });
      setForm(null); setMsg({ tipo: 'ok', texto: 'Producto guardado.' }); recargar();
    } catch (err) { setForm(null); fallo(err); }
  };

  const eliminar = async (p) => {
    if (!window.confirm(`¿Eliminar "${p.nombre_producto}"?`)) return;
    try {
      await api.eliminarProducto(p.id_producto);
      setMsg({ tipo: 'ok', texto: 'Producto eliminado.' }); recargar();
    } catch (e) {
      fallo(e.status === 409 ? new Error('No se puede eliminar: este producto ya tiene ventas registradas.') : e);
    }
  };

  return (
    <section>
      <h2>Panel Admin</h2>
      <div className="tabs">
        {[['productos', 'Gestionar Productos'], ['ventas', 'Historial de Ventas']].map(([id, t]) => (
          <button key={id} className={`enlace ${tab === id ? 'activo' : ''}`} onClick={() => { if (id !== tab) mostrarEspera(); setTab(id); setMsg(null); }}>{t}</button>
        ))}
      </div>
      {msg && <p className={`aviso ${msg.tipo}`} role="status">{msg.texto}</p>}

      {tab === 'productos' ? <>

      
        <button className="btn" onClick={() => setForm({})}>Nuevo Producto</button>
        <div className="tabla"><table>
          <thead><tr><th>ID</th>{CAMPOS.map(([k, t]) => <th key={k}>{t}</th>)}<th>Acciones</th></tr></thead>
          <tbody>{productos.map((p) => (
            <tr key={p.id_producto}>
              <td>{p.id_producto}</td>
              {CAMPOS.map(([k]) => <td key={k}>{k === 'precio_producto' ? cop(p[k]) : p[k]}</td>)}
              <td className="acciones">
                <button className="btn-sec" onClick={() => setForm(p)}>Editar</button>
                <button className="btn-sec peligro" onClick={() => eliminar(p)}>Eliminar</button>
              </td>
            </tr>
          ))}</tbody>
        </table></div>
      </> : <ul className="lista">
        {!ventas && !msg && <li>Cargando…</li>}
        {ventas?.length === 0 && <li>Todavía no hay ventas.</li>}
        {ventas?.map((v) => (
          <li key={v.id_venta}>
            <span>Factura #{v.id_venta}, {fecha(v.fecha_venta)}, cliente {v.id_usuario}</span>
            <strong>{cop(v.precio_total)}</strong>
            <button className="btn-sec" onClick={() => verDetalle(v.id_venta)}>Ver Detalle</button>
          </li>
        ))}
      </ul>}

      {form && (
        <Modal titulo={form.id_producto ? 'Editar producto' : 'Nuevo producto'} onClose={() => setForm(null)}>
          <form className="form" onSubmit={guardar}>
            {CAMPOS.map(([k, t, type]) => (
              <label key={k}>{t}<input name={k} type={type} required={k !== 'talla_producto'}
                min={k === 'precio_producto' ? 1 : 0} step={k === 'precio_producto' ? '0.01' : 1} defaultValue={form[k] ?? ''} /></label>
            ))}
            <button className="btn">Guardar producto</button>
          </form>
        </Modal>
      )}
      {detalle && (
        <Modal titulo={`Factura #${detalle.id}`} onClose={() => setDetalle(null)}>
          <ul className="lista">{detalle.filas.map((f, i) => (
            <li key={i}><span>{f.nombre_producto || `Producto #${f.id_producto}`} × {f.unidades_vendidas} a {cop(f.precio_unitario)}</span><strong>{cop(f.subtotal)}</strong></li>
          ))}</ul>
        </Modal>
      )}
    </section>
  );
}