// SERVICIO: aquí vive TODO el consumo asíncrono de datos.
// Los componentes no saben de dónde vienen los datos, solo llaman a esta función.

const URL_API = "https://jsonplaceholder.typicode.com/todos?_limit=12";

export async function obtenerTareas() {
  // 1. Pedimos los datos a la API (await = esperar la respuesta)
  const respuesta = await fetch(URL_API);

  // 2. Si el servidor responde con error, lanzamos un error
  if (!respuesta.ok) {
    throw new Error("El servidor respondió con error " + respuesta.status);
  }

  // 3. Convertimos la respuesta a JSON
  const datos = await respuesta.json();

  // 4. Adaptamos el JSON de la API a nuestro propio modelo en español
  return datos.map((item) => ({
    id: item.id,
    titulo: item.title,
    completada: item.completed,
  }));
}
