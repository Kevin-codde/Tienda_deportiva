import { createContext, useContext, useState } from 'react';

const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [abierto, setAbierto] = useState(false);

  const cambiar = (producto, delta) => setItems((prev) => {
    const actual = prev.find((i) => i.id_producto === producto.id_producto);
    const cantidad = Math.min((actual?.cantidad || 0) + delta, producto.stock_producto);
    if (cantidad <= 0) return prev.filter((i) => i.id_producto !== producto.id_producto);
    if (!actual) return [...prev, { ...producto, cantidad }];
    return prev.map((i) => (i === actual ? { ...i, cantidad } : i));
  });
  const quitar = (id) => setItems((p) => p.filter((i) => i.id_producto !== id));
  const vaciar = () => setItems([]);

  const unidades = items.reduce((s, i) => s + i.cantidad, 0);
  const total = items.reduce((s, i) => s + i.cantidad * Number(i.precio_producto), 0);

  return (
    <Ctx.Provider value={{ items, cambiar, quitar, vaciar, unidades, total, abierto, setAbierto }}>
      {children}
    </Ctx.Provider>
  );
}
