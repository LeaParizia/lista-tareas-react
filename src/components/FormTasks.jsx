import { useState } from "react";
import ListaTareas from "./ListaTareas";
import { useEffect } from "react";


const FormTasks = () => {
  const [tarea, setTarea] = useState('')

  //localStorage
  
  const tareasLocalStorage = JSON.parse(localStorage.getItem('tareasKey')) || [] //pasa de json a datos que JS sabe manejar

  const [tareas, setTareas] = useState(tareasLocalStorage)

  useEffect (()=>{ //se ejecuta solo en montaje
    console.log('holaaaa')
    //guardar en el localStorage
    localStorage.setItem('tareasKey', JSON.stringify(tareas)) //transformando a JSON el array tareas

  },[tareas])

  const handleSubmit = (e)=>{
    e.preventDefault()

    //agregar validaciones

    if(tarea.length > 20){
      return alert('ingresaste un texto demasiado largo')
    }
    if(tarea.trim().length === 0){
      return alert('debes ingresar algun caracter')
    }

    const regExp = /^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ ]+$/;
    if (!regExp.test(tarea.trim())) {
      return alert(
        "No puedes agregar caracteres especiales, solo letras y números",
      );
    }

    //buscar tarea
    const tareaBuscada = tareas.find((item)=>item.toLocaleLowerCase().trim() === tarea.toLocaleLowerCase().trim())

    //si existe una tarea buscada

    if(tareaBuscada){
      return alert('ya existe una tarea con ese nombre')
    }

    setTareas([...tareas, tarea])
    //limpiar el formulario
    setTarea('')

  }

  const borrarTarea = (nombreTarea)=>{
  const tareasFiltradas = tareas.filter((item)=> item !== nombreTarea)
  
  //actualizar state tareas
  setTareas(tareasFiltradas)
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
      <ListaTareas tareasProps={tareas} borrarTarea={borrarTarea} ></ListaTareas>
    </section>
  );
};

export default FormTasks;
