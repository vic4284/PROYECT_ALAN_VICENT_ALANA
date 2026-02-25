const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function obtenerPublicaciones() {
  const res = await fetch(`${BASE_URL}/posts`);
  if (!res.ok) throw new Error("Error al obtener publicaciones");
  return res.json();
}

export async function obtenerUsuarios() {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error("Error al obtener usuarios");
  return res.json();
}

export async function obtenerPublicacionPorId(id) {
  const res = await fetch(`${BASE_URL}/posts/${id}`);
  if (!res.ok) throw new Error("Error al obtener la publicación");
  return res.json();
}

export async function obtenerComentariosPorPublicacion(id) {
  const res = await fetch(`${BASE_URL}/posts/${id}/comments`);
  if (!res.ok) throw new Error("Error al obtener comentarios");
  return res.json();
}

export async function obtenerUsuarioPorId(id) {
  const resp = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!resp.ok) throw new Error("No se pudo obtener el usuario");
  return await resp.json();
}