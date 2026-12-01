// Muestra mensajes de cargando, error o vacío. Se reutiliza 3 veces.
// tipo = "info" | "error" | "vacio"
export default function Mensaje({ tipo, texto }) {
  return (
    <p className={"mensaje " + tipo} role="status">
      {texto}
    </p>
  );
}
