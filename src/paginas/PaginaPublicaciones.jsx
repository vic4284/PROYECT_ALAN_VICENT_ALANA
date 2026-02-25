import { useEffect, useMemo, useRef, useState } from "react";
import { obtenerPublicaciones, obtenerUsuarios } from "../api/jsonPlaceholder";
import Cargando from "../componentes/Cargando";
import MensajeError from "../componentes/MensajeError";
import BarraBusqueda from "../componentes/BarraBusqueda";
import FiltroUsuario from "../componentes/FiltroUsuario";
import TablaPublicaciones from "../componentes/TablaPublicaciones";
import Paginacion from "../componentes/Paginacion";
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import "./PaginaPublicaciones.css"; 

const TAM_PAGINA = 10;

export default function PaginaPublicaciones() {
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [publicaciones, setPublicaciones] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  const [busqueda, setBusqueda] = useState("");
  const [usuarioId, setUsuarioId] = useState("");
  const [pagina, setPagina] = useState(1);
const location = useLocation();
const navigate = useNavigate();
const { id } = useParams();
const detalleRef = useRef(null);
  useEffect(() => {
     // Si se recargó la página estando en /pagina-principal/detalle/:id
  // entonces lo mandamos a /pagina-principal para que no se muestre el detalle.
  const esRecarga = performance.getEntriesByType("navigation")[0]?.type === "reload";

  if (esRecarga && id) {
    navigate("/pagina-principal", { replace: true });
  }
    async function cargar() {
      try {
        setCargando(true);
        setError("");
        const [posts, users] = await Promise.all([
          obtenerPublicaciones(),
          obtenerUsuarios(),
        ]);
        setPublicaciones(posts);
        setUsuarios(users);
      } catch (e) {
        setError(e.message || "Error inesperado");
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, []);

  // filtro + búsqueda
  // filtro + búsqueda
const publicacionesFiltradas = useMemo(() => {
  const texto = busqueda.trim().toLowerCase();

  return publicaciones.filter((p) => {
    const coincideUsuario = usuarioId
      ? String(p.userId) === String(usuarioId)
      : true;

    const nombreUsuario = (usuarios.find((u) => u.id === p.userId)?.name || "").toLowerCase();

    const coincideTexto = texto
      ? p.title.toLowerCase().includes(texto) ||
        p.body.toLowerCase().includes(texto) ||
        nombreUsuario.includes(texto)
      : true;

    return coincideUsuario && coincideTexto;
  });
}, [publicaciones, usuarios, busqueda, usuarioId]);
  // paginación
  const totalPaginas = Math.max(1, Math.ceil(publicacionesFiltradas.length / TAM_PAGINA));

  const publicacionesPaginadas = useMemo(() => {
    const inicio = (pagina - 1) * TAM_PAGINA;
    return publicacionesFiltradas.slice(inicio, inicio + TAM_PAGINA);
  }, [publicacionesFiltradas, pagina]);

  // cuando cambia búsqueda o usuario, volver a página 1
  useEffect(() => {
    setPagina(1);
  }, [busqueda, usuarioId]);
 useEffect(() => {
  if (id && detalleRef.current) {
    detalleRef.current.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}, [location.key]);
  if (cargando) return <Cargando />;
  if (error) return <MensajeError mensaje={error} />;

  return (
  <div className="pagina">
    <h1 className="titulo">Página principal</h1>

    <div className="barra-controles">
      <BarraBusqueda valor={busqueda} onChange={setBusqueda} />
      <FiltroUsuario usuarios={usuarios} valor={usuarioId} onChange={setUsuarioId} />
    </div>

    <TablaPublicaciones
  publicaciones={publicacionesPaginadas}
  usuarios={usuarios}
  busqueda={busqueda}
/>

    <Paginacion
  pagina={pagina}
  totalPaginas={totalPaginas}
  onAnterior={() => setPagina((p) => Math.max(1, p - 1))}
  onSiguiente={() => setPagina((p) => Math.min(totalPaginas, p + 1))}
/>

   {id && (
  <div ref={detalleRef} className="detalle-box">
    <Outlet />
  </div>
)}
  </div>
);
}