// Tres botones para filtrar. Avisa al padre con la función onCambiar.
const opciones = [
  { valor: "todas", texto: "Todas" },
  { valor: "pendientes", texto: "Pendientes" },
  { valor: "completadas", texto: "Completadas" },
];

export default function Filtros({ filtro, onCambiar }) {
  return (
    <nav className="filtros" aria-label="Filtrar tareas">
      {opciones.map((op) => (
        <button
          key={op.valor}
          className={filtro === op.valor ? "activo" : ""}
          onClick={() => onCambiar(op.valor)}
        >
          {op.texto}
        </button>
      ))}
    </nav>
  );
}
