import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  obtenerComentariosPorPublicacion,
  obtenerPublicacionPorId,
} from "../api/jsonPlaceholder";
import Cargando from "../componentes/Cargando";
import MensajeError from "../componentes/MensajeError";
import { obtenerUsuarioPorId } from "../api/jsonPlaceholder";
import "./PaginaDetalle.css";
export default function PaginaDetalle() {
  const { id } = useParams();

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [publicacion, setPublicacion] = useState(null);
  const [comentarios, setComentarios] = useState([]);
  const [usuario, setUsuario] = useState(null);
  useEffect(() => {
    async function cargar() {
      try {
        setCargando(true);
        setError("");
        const post = await obtenerPublicacionPorId(id);
        const [comms, user] = await Promise.all([
          obtenerComentariosPorPublicacion(id),
          obtenerUsuarioPorId(post.userId),
        ]);

        setPublicacion(post);
        setComentarios(comms);
        setUsuario(user);
      } catch (e) {
        setError(e.message || "Error inesperado");
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, [id]);

  if (cargando) return <Cargando />;
  if (error) return <MensajeError mensaje={error} />;

  return (
  <div className="detalle">
    <div className="detalle-header">
      <div>
        <h2 className="detalle-titulo">{publicacion.title}</h2>
        <p className="detalle-body">{publicacion.body}</p>
        <div className="detalle-meta">Usuario: {usuario?.name}</div>
      </div>

      <Link className="detalle-cerrar" to="/pagina-principal">
        CERRAR
      </Link>
    </div>

    <hr className="detalle-sep" />

    <h3 className="comentarios-titulo">Comentarios</h3>

    {comentarios.map((c) => (
      <div key={c.id} className="comentario">
        <div className="comentario-nombre">{c.name}</div>
        <p className="comentario-texto">{c.body}</p>
        <div className="comentario-mail">{c.email}</div>
      </div>
    ))}
  </div>
);
}