import { useState } from "react";

import personajes from "./data/personajes";
import Tarjeta from "./components/Tarjeta";

function App() {

  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(null);

  return (
    <div>

      <h1>Personajes del videojuego</h1>

      {personajes.map((personaje) => (
        <button
          key={personaje.nombre}
          onClick={() => setPersonajeSeleccionado(personaje)}
        >
          {personaje.nombre}
        </button>
      ))}

      <Tarjeta personaje={personajeSeleccionado} />

    </div>
  );
}

export default App;