import { useState } from "react";
import "./FiltroUsuario.css";

export default function FiltroUsuario({ usuarios, valor, onChange }) {
  const [abierto, setAbierto] = useState(false);

  const usuarioSeleccionado =
    usuarios.find((u) => String(u.id) === String(valor))?.name ||
    "Todos los usuarios";

  return (
    <div className="filtro-wrapper">
      <div
        className="filtro-display"
        onClick={() => setAbierto(!abierto)}
      >
        {usuarioSeleccionado}
        <span className="flecha">▼</span>
      </div>

      {abierto && (
        <div className="filtro-opciones">
          <div
            className="filtro-item"
            onClick={() => {
              onChange("");
              setAbierto(false);
            }}
          >
            Todos los usuarios
          </div>

          {usuarios.map((u) => (
            <div
              key={u.id}
              className="filtro-item"
              onClick={() => {
                onChange(u.id);
                setAbierto(false);
              }}
            >
              {u.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}