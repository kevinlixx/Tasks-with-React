import React from 'react';
import './todoCounter.css';
import { TodoContext } from '../TodoContext';

function TodoCounter(){
  const {
    totalTodos,
    completedTodos
  }= React.useContext(TodoContext);

  const allDone = totalTodos > 0 && completedTodos === totalTodos;
  const mensaje = allDone
  ? "¡Felicitaciones, completaste todos los TODOs!"
  : "Has completado " + completedTodos + " de " + totalTodos + " TODOs";
  return (
    <h1 className="TodoCounter">
      {mensaje}
    </h1>
);
}

export {TodoCounter};
