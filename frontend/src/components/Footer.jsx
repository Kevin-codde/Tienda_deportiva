import { useAuth } from '../context/AuthContext';

export default function Footer({ irA }) {
  const { user, abrirLogin } = useAuth();
  return (
    <footer className="footer">
      <div className="footer-cols">
        <div>
          <h3 className="footer-logo">⚡ Tienda Deportiva</h3>
          <p>Equipamiento para entrenar, competir y superar tus marcas. Desde Cali para toda la gente que no para.</p>
        </div>
        <div>
          <h3>Explora</h3>
          <button className="enlace" onClick={() => irA('catalogo')}>Catálogo</button>
          <button className="enlace" onClick={() => (user ? irA('compras') : abrirLogin('Inicia sesión para ver tus compras.'))}>Mis Compras</button>
        </div>
        <div>
          <h3>Contacto</h3>
          <address>
            Calle 5 # 00-00, Cali, Colombia<br />
            +57 602 000 0000<br />
            contacto@tiendadeportiva.example
          </address>
        </div>
        <div>
          <h3>Horario de atención</h3>
          <p>Lunes a sábado: 9:00 a. m. a 7:00 p. m.<br />Domingos y festivos: 10:00 a. m. a 3:00 p. m.</p>
        </div>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} Tienda Deportiva. Datos de la tienda ficticios.</span>
        <span>Desarrollado por <a href="https://github.com/Kevin-codde" target="_blank" rel="noopener noreferrer">Kevin-codde en GitHub</a></span>
      </div>
    </footer>
  );
}