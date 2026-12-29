import { useState } from 'react';
import Modal from './Modal';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';
import { ahoraMySQL, cop } from '../utils';

export default function CartDrawer({ recargar }) {
  const { user, abrirLogin } = useAuth();
  const { items, cambiar, quitar, vaciar, total, setAbierto } = useCart();
  const [msg, setMsg] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const comprar = async () => {
    if (!user) { setAbierto(false); return abrirLogin('Inicia sesión para finalizar tu compra.'); }
    setEnviando(true); setMsg(null);
    try {
      // El backend no valida stock al facturar: se revisa justo antes
      const actuales = await api.productos();
      const falta = items.find((i) => !actuales.some((p) => p.id_producto === i.id_producto && p.stock_producto >= i.cantidad));
      if (falta) throw new Error(`Ya no hay suficiente stock de ${falta.nombre_producto}. Ajusta tu carrito.`);

      const { id_factura } = await api.facturar({
        id_usuario: user.id,
        precio_total: total,
        fecha_venta: ahoraMySQL(),
        productos: items.map((i) => ({
          id_producto: i.id_producto,
          unidades_vendidas: i.cantidad,
          precio_unitario: Number(i.precio_producto),
        })),
      });
      vaciar();
      setMsg({ tipo: 'ok', texto: `Compra registrada. Factura #${id_factura}.` });
      recargar();
    } catch (err) {
      setMsg({ tipo: 'error', texto: err.message });
    } finally { setEnviando(false); }
  };

  return (
    <Modal titulo="Tu carrito" className="drawer" onClose={() => setAbierto(false)}>
      {msg && <p className={`aviso ${msg.tipo}`} role="status">{msg.texto}</p>}
      {!items.length && <p className="tenue">Tu carrito está vacío.</p>}
      <ul className="lista">
        {items.map((i) => (
          <li key={i.id_producto}>
            <div><b>{i.nombre_producto}</b><br />{cop(i.cantidad * i.precio_producto)}</div>
            <div className="fila">
              <button className="btn-sec" aria-label="Restar" onClick={() => cambiar(i, -1)}>−</button>
              <span>{i.cantidad}</span>
              <button className="btn-sec" aria-label="Sumar" disabled={i.cantidad >= i.stock_producto} onClick={() => cambiar(i, 1)}>+</button>
              <button className="btn-texto" onClick={() => quitar(i.id_producto)}>Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="fila"><span>Subtotal</span><span>{cop(total)}</span></div>
      <div className="fila precio"><span>Total</span><span>{cop(total)}</span></div>
      <button className="btn" disabled={!items.length || enviando} onClick={comprar}>
        {enviando ? 'Procesando…' : 'Finalizar Compra'}
      </button>
    </Modal>
  );
}
