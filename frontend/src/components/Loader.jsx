import { useEffect, useRef } from 'react';

// Es un <dialog> para quedar por encima de cualquier modal abierto
export default function Loader({ texto }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog ref={ref} className="loader" onCancel={(e) => e.preventDefault()} aria-label={texto}>
      <div className="aro"><span>⚡</span></div>
      <p>{texto}</p>
      <div className="barra" />
    </dialog>
  );
}