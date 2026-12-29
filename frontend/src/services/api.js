const BASE = '/api';
let alExpirar = () => {};
export const setAlExpirar = (fn) => { alExpirar = fn; };
 
export const limpiarSesion = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
};
 
async function request(path, { method = 'GET', body, auth = false, tolerar403 = false } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (auth) headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
 
  const res = await fetch(BASE + path, { method, headers, body: body && JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
 
  if (!res.ok) {
    // El 401 del login (clave errada) no es una sesión expirada: por eso se exige auth
    if (auth && (res.status === 401 || (res.status === 403 && !tolerar403))) {
      limpiarSesion();
      alExpirar();
    }
    // El backend usa nombres distintos para el mensaje de error
    const error = new Error(data.error || data.mess || data.messege || data.message || data.mensaje || data.err || `Error ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return data;
}
 
export const api = {
  login: (body) => request('/usuario/login', { method: 'POST', body }),
  registro: (body) => request('/usuario/register', { method: 'POST', body }),
  productos: () => request('/productos'),
  crearProducto: (body) => request('/productos/crear', { method: 'POST', body, auth: true }),
  actualizarProducto: (id, body) => request(`/productos/actualizar/${id}`, { method: 'PUT', body, auth: true }),
  eliminarProducto: (id) => request(`/productos/eliminar/${id}`, { method: 'DELETE', auth: true }),
  facturar: (body) => request('/ventas/facturar', { method: 'POST', body, auth: true }),
  ventas: () => request('/ventas/todas', { auth: true }),
  detalle: (id) => request(`/ventas/detalle/${id}`, { auth: true, tolerar403: true }),
  misCompras: () => request('/ventas/mis-compras', { auth: true, tolerar403: true }),
};
 