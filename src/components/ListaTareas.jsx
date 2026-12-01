import TareaItem from "./TareaItem.jsx";

// RENDERIZADO CÍCLICO: recorre el arreglo con map y dibuja un TareaItem por cada tarea
export default function ListaTareas({ tareas, onCambiarEstado }) {
  return (
    <ul className="lista">
      {tareas.map((tarea) => (
        <TareaItem
          key={tarea.id}
          tarea={tarea}
          onCambiarEstado={onCambiarEstado}
        />
      ))}
    </ul>
  );
}
