// Recibe números por PROPS y los muestra con interpolación {}
export default function Contadores({ total, pendientes, completadas }) {
  return (
    <section className="contadores" aria-label="Resumen de tareas">
      <div>
        <strong>{total}</strong>
        <span>Total</span>
      </div>
      <div>
        <strong>{pendientes}</strong>
        <span>Pendientes</span>
      </div>
      <div>
        <strong>{completadas}</strong>
        <span>Completadas</span>
      </div>
    </section>
  );
}
