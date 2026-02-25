import "./Paginacion.css";

export default function Paginacion({ pagina, totalPaginas, onAnterior, onSiguiente }) {
  return (
    <div className="paginacion">
      <button
        className="pag-btn"
        onClick={onAnterior}
        disabled={pagina <= 1}
      >
        Anterior
      </button>

      <span className="pag-info">
        Página {pagina} de {totalPaginas}
      </span>

      <button
        className="pag-btn"
        onClick={onSiguiente}
        disabled={pagina >= totalPaginas}
      >
        Siguiente
      </button>
    </div>
  );
}