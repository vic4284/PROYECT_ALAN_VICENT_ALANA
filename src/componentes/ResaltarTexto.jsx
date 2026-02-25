export default function ResaltarTexto({ texto = "", busqueda = "" }) {
  const q = (busqueda || "").trim();
  if (!q) return texto;

  // escapamos caracteres raros para regex
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${safe})`, "gi");

  const partes = String(texto).split(regex);

  return (
    <>
      {partes.map((p, i) =>
        regex.test(p) ? (
          <mark key={i} className="resaltado">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}