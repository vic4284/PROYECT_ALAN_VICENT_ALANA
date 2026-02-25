import "./BarraBusqueda.css";

export default function BarraBusqueda({ valor, onChange }) {
  const limpiar = () => onChange("");

  return (
    <div className="busqueda-wrap">
      <input
        className="busqueda-input"
        type="text"
        placeholder="Buscar por título, contenido o nombre de usuario..."
        value={valor}
        onChange={(e) => onChange(e.target.value)}
      />

      {valor?.length > 0 && (
        <button
          type="button"
          className="busqueda-clear"
          onClick={limpiar}
          aria-label="Limpiar búsqueda"
          title="Limpiar"
        >
          ✕
        </button>
      )}
    </div>
  );
}