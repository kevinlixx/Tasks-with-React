import React from 'react';
import { TodoContext } from '../TodoContext';
import './createTodoButton.css';

function CreateTodoButton(){
  const {setOpenModal} = React.useContext(TodoContext);
  return(
    <button
    className="CreateTodoButton"
    onClick={
      () => {
          setOpenModal(prevState => !prevState);
        }
      }
    > + </button>
  );
}

export {CreateTodoButton};
