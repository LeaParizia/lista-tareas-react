 import { LuTrash2 } from "react-icons/lu";

 const ItemTarea = (props) => {

   return <li className="list-group-item d-flex justify-content-between align-items-center">{props.tareaMostrar}

   <button 
   className="btn btn-danger" 
   onClick={() => props.borrarTarea(props.tareaMostrar)} 
   >
     <LuTrash2 />
     </button>

   </li>;

};

export default ItemTarea;
