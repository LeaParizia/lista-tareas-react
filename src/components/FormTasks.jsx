import React from "react";
import ListaTareas from "./ListaTareas";

const FormTasks = () => {
  return (
    <section className='container'>
      <form>
        <div className="mb-3">
          <label htmlFor="tarea" className="form-label">
            Agregar Tarea
          </label>
          <input
            type="text"
            className="form-control"
            id="tarea"
            placeholder="Ej: Nueva tarea"
          />
          
        </div>

        <button type="submit" className="btn-solid theme-primary">
          Enviar
        </button>
      </form>
      <ListaTareas></ListaTareas>
    </section>
  );
};

export default FormTasks;
