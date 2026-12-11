import { useState } from "react";
import ListaTareas from "./ListaTareas";


const FormTasks = () => {
  const [tarea, setTarea] = useState('')
  const [tareas, setTareas] = useState([])

  const handleSubmit = (e)=>{
    e.preventDefault()

    setTareas([...tareas, tarea])
    //limpiar el formulario
    setTarea('')

  }

  return (
    <section className='container'>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="tarea" className="form-label">
            Agregar Tarea
          </label>
          <input
            type="text"
            className="form-control"
            id="tarea"
            placeholder="Ej: Nueva tarea"
            onChange={(e)=> setTarea(e.target.value)}
            value={tarea}
          />
          
        </div>

        <button type="submit" className="btn btn-primary">
          Enviar
        </button>
      </form>
      <ListaTareas></ListaTareas>
    </section>
  );
};

export default FormTasks;
