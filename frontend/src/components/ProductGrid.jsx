import { useCart } from '../context/CartContext';
import { imagenDe } from '../data/imagenes';
import { cop } from '../utils';

function ProductCard({ p }) {
  const { items, cambiar } = useCart();
  const enCarrito = items.find((i) => i.id_producto === p.id_producto)?.cantidad || 0;
  const stock = p.stock_producto;
  return (
    <article className="card">
      <img src={imagenDe(p.id_producto)} alt={p.nombre_producto} loading="lazy"
        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/placeholder.svg'; }} />
      <div className="card-info">
        <h3>{p.nombre_producto}</h3>
        <p className="desc">{p.descripcion_producto}</p>
        <div className="fila">
          {p.talla_producto && <span className="badge">Talla {p.talla_producto}</span>}
          <span className={stock < 5 ? 'alerta' : 'tenue'}>
            {stock === 0 ? 'Agotado' : stock < 5 ? `¡Últimas unidades! (${stock})` : `${stock} disponibles`}
          </span>
        </div>
        <strong className="precio">{cop(p.precio_producto)}</strong>
        <button className="btn" disabled={stock === 0 || enCarrito >= stock} onClick={() => cambiar(p, 1)}>
          {stock > 0 && enCarrito >= stock ? 'Máximo en el carrito' : 'Añadir al Carrito'}
        </button>
      </div>
    </article>
  );
}

export default function ProductGrid({ productos, busqueda, cargando, error }) {
  const q = busqueda.trim().toLowerCase();
  const lista = productos.filter((p) => `${p.nombre_producto} ${p.descripcion_producto}`.toLowerCase().includes(q));
  return (
    <section id="catalogo">
      <h2>Catálogo</h2>
      {cargando && <p>Cargando productos…</p>}
      {error && <p className="aviso error">{error}</p>}
      {!cargando && !error && !lista.length && <p>{q ? 'Ningún producto coincide con tu búsqueda.' : 'No hay productos disponibles.'}</p>}
      <div className="grid">{lista.map((p) => <ProductCard key={p.id_producto} p={p} />)}</div>
    </section>
  );
}
