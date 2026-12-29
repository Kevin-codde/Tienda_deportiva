import { useState } from 'react';
import Modal from './Modal';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function AuthModal() {
  const { modal, cerrarLogin, login } = useAuth();
  const [registro, setRegistro] = useState(false);
  const [msg, setMsg] = useState(null);
  const [cargando, setCargando] = useState(false);

  const enviar = async (e) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.target));
    setCargando(true); setMsg(null);
    try {
      if (registro) {
        await api.registro(datos);
        setRegistro(false);
        setMsg({ tipo: 'ok', texto: 'Cuenta creada. Ya puedes iniciar sesión.' });
      } else await login(datos);
    } catch (err) {
      setMsg({ tipo: 'error', texto: err.message });
    } finally { setCargando(false); }
  };

  return (
    <Modal titulo={registro ? 'Crear cuenta' : 'Iniciar sesión'} onClose={cerrarLogin}>
      {modal.aviso && <p className="aviso error">{modal.aviso}</p>}
      {msg && <p className={`aviso ${msg.tipo}`} role="status">{msg.texto}</p>}
      <form className="form" onSubmit={enviar} key={String(registro)}>
        {registro && <>
          <label>Número de documento<input name="id_usuario" type="number" min="1" required /></label>
          <label>Nombre<input name="nombre_usuario" required /></label>
        </>}
        <label>Correo<input name="email_usuario" type="email" required /></label>
        <label>Contraseña<input name="password_usuario" type="password" required /></label>
        <button className="btn" disabled={cargando}>{cargando ? 'Enviando…' : registro ? 'Crear cuenta' : 'Entrar'}</button>
      </form>
      <button className="btn-texto" onClick={() => { setRegistro(!registro); setMsg(null); }}>
        {registro ? 'Ya tengo cuenta' : 'No tengo cuenta, registrarme'}
      </button>
    </Modal>
  );
}
