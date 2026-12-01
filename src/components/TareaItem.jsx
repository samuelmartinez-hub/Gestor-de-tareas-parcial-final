// Una sola tarea. Componente reutilizable: se usa una vez por cada tarea.
export default function TareaItem({ tarea, onCambiarEstado }) {
  return (
    <li className={tarea.completada ? "tarea hecha" : "tarea"}>
      <label>
        <input
          type="checkbox"
          checked={tarea.completada}
          onChange={() => onCambiarEstado(tarea.id)}
        />
        <span>{tarea.titulo}</span>
      </label>
      <small>{tarea.completada ? "Completada" : "Pendiente"}</small>
    </li>
  );
}
