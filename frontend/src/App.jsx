import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import AuthModal from './components/AuthModal';
import Loader from './components/Loader';
import Footer from './components/Footer';
import AdminPanel from './views/AdminPanel';
import MisCompras from './views/MisCompras';
import { useAuth } from './context/AuthContext';
import { useCart } from './context/CartContext';
import { api } from './services/api';

export default function App() {
  const { user, isAdmin, modal, espera } = useAuth();
  const { abierto } = useCart();
  const [vista, setVista] = useState('catalogo');
  const [busqueda, setBusqueda] = useState('');
  const [transicion, setTransicion] = useState(false);

  useEffect(() => {
    if (!transicion) return;
    const t = setTimeout(() => setTransicion(false), 800);
    return () => clearTimeout(t);
  }, [transicion]);
  const mostrarEspera = () => setTransicion(true);
  const irA = (destino) => {
    if (destino === vista) return;
    mostrarEspera();
    setVista(destino);
    window.scrollTo(0, 0);
  };
  // Buscar no muestra la espera para no interrumpir la escritura
  const buscar = (texto) => { setBusqueda(texto); setVista('catalogo'); };
  const [estado, setEstado] = useState({ productos: [], cargando: true, error: '' });

  const recargar = useCallback(() => {
    api.productos()
      .then((productos) => setEstado({ productos, cargando: false, error: '' }))
      .catch(() => setEstado((e) => ({ ...e, cargando: false, error: 'No se pudo cargar el catálogo. Revisa que el backend esté encendido.' })));
  }, []);
  useEffect(recargar, [recargar]);

  // Protege las vistas si no hay sesión o rol
  const actual = (vista === 'admin' && !isAdmin) || (vista === 'compras' && !user) ? 'catalogo' : vista;

  return (
    <>
      <Navbar vista={actual} irA={irA} busqueda={busqueda} buscar={buscar} />
      <main>
        {actual === 'catalogo' && <>{!busqueda && <Hero />}<ProductGrid {...estado} busqueda={busqueda} /></>}
        {actual === 'admin' && <AdminPanel productos={estado.productos} recargar={recargar} mostrarEspera={mostrarEspera} />}
        {actual === 'compras' && <MisCompras key={user.id} productos={estado.productos} />}
      </main>
      <Footer irA={irA} />
      {abierto && <CartDrawer recargar={recargar} />}
      {modal && <AuthModal />}
      {(espera || transicion) && <Loader texto={espera || 'Cargando'} />}
    </>
  );
}