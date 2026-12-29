export const cop = (v) =>
  new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(Number(v) || 0);

export const fecha = (v) => (v ? new Date(v).toLocaleDateString('es-CO', { dateStyle: 'medium' }) : '');

// Formato que acepta MySQL, en hora local
export const ahoraMySQL = () => {
  const d = new Date();
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 19).replace('T', ' ');
};
