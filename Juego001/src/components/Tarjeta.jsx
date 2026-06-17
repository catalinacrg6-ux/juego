function Tarjeta({ personaje }) {

  // Si no hay personaje seleccionado
  if (!personaje) {
    return <h2>👉 Selecciona un personaje</h2>;
  }

  // Color de la barra según la energía
  const colorEnergia =
    personaje.energia > 70
      ? "green"
      : personaje.energia > 40
      ? "orange"
      : "red";

  return (
    <div
      style={{
        border: "2px solid #333",
        borderRadius: "10px",
        padding: "20px",
        width: "300px",
        marginTop: "20px",
        textAlign: "center",
        backgroundColor: "#f4f4f4",
      }}
    >
      <h1>{personaje.emoji}</h1>

      <h2>{personaje.nombre}</h2>

      <p>
        <strong>Arma:</strong> {personaje.arma}
      </p>

      <p>
        <strong>Ataque:</strong> {personaje.ataque}
      </p>

      <p>
        <strong>Energía:</strong> {personaje.energia}%
      </p>

      {/* Barra de energía */}
      <div
        style={{
          width: "100%",
          height: "20px",
          backgroundColor: "#ddd",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${personaje.energia}%`,
            height: "100%",
            backgroundColor: colorEnergia,
            transition: "0.3s",
          }}
        ></div>
      </div>
    </div>
  );
}

export default Tarjeta;