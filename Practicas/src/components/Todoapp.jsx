import React from "react";
import "./styles/Todoapp.css";
import { useState } from "react";

function Todoapp() {
  let [contador, setContador] = useState(0);
  return (
    <div className="container">
      <div className="contador">
        <h1>Contador</h1>
        <p>Puntos: {contador}</p>
        <div className="boton">
          <button onClick={() => setContador(contador + 1)}>+</button>
          <button onClick={() => setContador(contador - 1)}>-</button>
        </div>
      </div>
    </div>
  );
}

export default Todoapp;
