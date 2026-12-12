import ItemTarea from "./ItemTarea";

const ListaTareas = (props) => {
  
  return (
    <ul className="list-group my-4">
      {
        props.tareasProps.map((elementoTarea, indice)=> <ItemTarea key={indice} tareaMostrar={elementoTarea}></ItemTarea> )
      }
      
    </ul>
  );
};

export default ListaTareas;
