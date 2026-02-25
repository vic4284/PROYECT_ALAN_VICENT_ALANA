import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PaginaPublicaciones from "./paginas/PaginaPublicaciones";
import PaginaDetalle from "./paginas/PaginaDetalle";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/pagina-principal" replace />} />

        {/* RUTA PADRE: siempre muestra la tabla */}
        <Route path="/pagina-principal" element={<PaginaPublicaciones />}>
          {/* HIJO: aparece debajo (Outlet) */}
          <Route path="detalle/:id" element={<PaginaDetalle />} />
        </Route>

        <Route path="*" element={<div style={{ padding: 20 }}>404 - Página no encontrada</div>} />
      </Routes>
    </BrowserRouter>
  );
}

/*
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PaginaPublicaciones from "./paginas/PaginaPublicaciones";
import PaginaDetalle from "./paginas/PaginaDetalle";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/pagina-principal" replace />} />
        <Route path="/pagina-principal" element={<PaginaPublicaciones />} />
        <Route path="/pagina-principal/detalle/:id" element={<PaginaDetalle />} />
        <Route path="*" element={<div style={{ padding: 20 }}>404 - Página no encontrada</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;*/