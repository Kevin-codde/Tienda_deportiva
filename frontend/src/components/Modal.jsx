import { useEffect, useRef } from 'react';

// <dialog> nativo: atrapa el foco y cierra con Escape
export default function Modal({ titulo, onClose, className = '', children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog ref={ref} className={`modal ${className}`} onCancel={(e) => { e.preventDefault(); onClose(); }}
      onMouseDown={(e) => e.target === ref.current && onClose()}>
      <div className="modal-body">
        <header className="fila">
          <h2>{titulo}</h2>
          <button className="btn-texto" onClick={onClose} aria-label="Cerrar">✕</button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
