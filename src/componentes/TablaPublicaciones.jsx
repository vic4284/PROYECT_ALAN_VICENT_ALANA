import { Link } from "react-router-dom";
import "./TablaPublicaciones.css";
import ResaltarTexto from "./ResaltarTexto";
export default function TablaPublicaciones({ publicaciones, usuarios, busqueda }) {
  return (
    <table className="tabla">
      <thead>
        <tr>
          <th>ID</th>
          <th>Título</th>
          <th>Usuario</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
  {publicaciones.map((post) => {
    const usuario = usuarios.find(u => u.id === post.userId);

    return (
      <tr key={post.id}>
        <td>{post.id}</td>
        <td><ResaltarTexto texto={post.title} busqueda={busqueda} /></td>
        <td><ResaltarTexto texto={usuario?.name || ""} busqueda={busqueda} /></td>
        <td>
         <Link className="btn-detalle" to={`detalle/${post.id}`}>VER DETALLE</Link>
        </td>
      </tr>
    );
  })}
</tbody>
    </table>
  );
}

