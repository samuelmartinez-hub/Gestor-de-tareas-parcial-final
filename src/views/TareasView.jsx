import { useState, useEffect } from "react";
import { obtenerTareas } from "../services/tareasService.js";
import Contadores from "../components/Contadores.jsx";
import Filtros from "../components/Filtros.jsx";
import ListaTareas from "../components/ListaTareas.jsx";
import Mensaje from "../components/Mensaje.jsx";

export default function TareasView() {
  // ESTADOS (useState): cuando cambian, React vuelve a dibujar la pantalla
  const [tareas, setTareas] = useState([]);       // datos de la API
  const [cargando, setCargando] = useState(true); // estado "cargando"
  const [error, setError] = useState(null);       // estado "error"
  const [filtro, setFiltro] = useState("todas");  // filtro elegido

  // Función que pide los datos y actualiza los estados
  async function cargarTareas() {
    setCargando(true);
    setError(null);
    try {
      const datos = await obtenerTareas();
      setTareas(datos);
    } catch (e) {
      setError("No se pudieron cargar las tareas. Revisa tu conexión.");
    } finally {
      setCargando(false);
    }
  }

  // CICLO DE VIDA (useEffect con []): se ejecuta una sola vez al montar el componente
  useEffect(() => {
    cargarTareas();
  }, []);

  // Cambia una tarea entre pendiente y completada (solo en la interfaz)
  function cambiarEstado(id) {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  }

  // DATOS DERIVADOS: se calculan a partir de "tareas", no se guardan aparte
  const total = tareas.length;
  const completadas = tareas.filter((t) => t.completada).length;
  const pendientes = total - completadas;

  const tareasFiltradas = tareas.filter((t) => {
    if (filtro === "pendientes") return !t.completada;
    if (filtro === "completadas") return t.completada;
    return true; // "todas"
  });

  return (
    <div className="contenedor">
      <header>
        <h1>Gestor de tareas</h1>
        <button onClick={cargarTareas} disabled={cargando}>
          Recargar
        </button>
      </header>

      <main>
        {/* RENDERIZADO CONDICIONAL: solo se muestra una de estas opciones */}
        {cargando && <Mensaje tipo="info" texto="Cargando tareas..." />}

        {error && <Mensaje tipo="error" texto={error} />}

        {!cargando && !error && (
          <>
            <Contadores
              total={total}
              pendientes={pendientes}
              completadas={completadas}
            />
            <Filtros filtro={filtro} onCambiar={setFiltro} />

            {tareasFiltradas.length === 0 ? (
              <Mensaje tipo="vacio" texto="No hay tareas en esta categoría." />
            ) : (
              <ListaTareas
                tareas={tareasFiltradas}
                onCambiarEstado={cambiarEstado}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
