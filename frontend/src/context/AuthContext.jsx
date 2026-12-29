import { createContext, useContext, useEffect, useState } from 'react';
import { api, limpiarSesion, setAlExpirar } from '../services/api';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

const leerUsuario = () => {
  try {
    return localStorage.getItem('token') ? JSON.parse(localStorage.getItem('usuario')) : null;
  } catch { return null; }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(leerUsuario);
  const [modal, setModal] = useState(null); // null | { aviso }

  const [espera, setEspera] = useState('');

  useEffect(() => {
    setAlExpirar(() => { setUser(null); setModal({ aviso: 'Sesión expirada. Inicia sesión de nuevo.' }); });
  }, []);

  const login = async (credenciales) => {
    setEspera('Iniciando sesión');
    try {
    // Mínimo 1 s para que la animación se alcance a ver
    const [{ token, usuario }] = await Promise.all([api.login(credenciales), new Promise((r) => setTimeout(r, 1000))]);
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuario));
    setUser(usuario);
    setModal(null);
    } finally { setEspera(''); }
  };
  const logout = () => { limpiarSesion(); setUser(null); };

  return (
    <Ctx.Provider value={{ espera, user, isAdmin: user?.rol === 'admin', login, logout, modal,
      abrirLogin: (aviso = '') => setModal({ aviso }), cerrarLogin: () => setModal(null) }}>
      {children}
    </Ctx.Provider>
  );
}