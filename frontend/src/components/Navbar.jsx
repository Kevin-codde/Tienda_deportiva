import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar({ vista, irA, busqueda, buscar }) {
  const { user, isAdmin, logout, abrirLogin } = useAuth();
  const { unidades, setAbierto } = useCart();
  const [menu, setMenu] = useState(false);

  const enlace = (id, texto) => (
    <button className={`enlace ${vista === id ? 'activo' : ''}`} onClick={() => { irA(id); setMenu(false); }}>{texto}</button>
  );

  return (
    <header className="navbar">
      <button className="hamburguesa btn-texto" aria-label="Menú" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
      <button className="logo btn-texto" onClick={() => irA('catalogo')}>⚡ Tienda Deportiva</button>
      <input className="buscador" type="search" placeholder="Buscar productos" aria-label="Buscar productos"
        value={busqueda} onChange={(e) => buscar(e.target.value)} />
      <nav className={menu ? 'abierto' : ''}>
        {enlace('catalogo', 'Catálogo')}
        {user && enlace('compras', 'Mis Compras')}
        {isAdmin && enlace('admin', 'Panel Admin')}
        {user
          ? <button className="enlace" onClick={() => { logout(); irA('catalogo'); setMenu(false); }}>Cerrar sesión ({user.nombre})</button>
          : <button className="enlace" onClick={() => { abrirLogin(); setMenu(false); }}>Iniciar sesión</button>}
      </nav>
      <button className="btn carrito-btn" onClick={() => setAbierto(true)}>Carrito <span>{unidades}</span></button>
    </header>
  );
}