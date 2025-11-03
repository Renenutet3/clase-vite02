import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

export function TaskCard() {
    const { data, setData } = useContext(TaskContext);

    if(data.length === 0){
        return(<>
            <p className="text-xl font-bold text-white p-3">No hay tareas</p>
        </>);
    }

    const deleteTask = (id) => {
        setData(data.filter(t => t.id !== id));
    };
    return(<>        
        {data.map(t => (
            <div key={t.id} className="bg-gray-900 text-white p-3 rounded-md">
                <h3 className="text-xl font-bold capitalize">ID:{t.id}, Texto:{t.text}</h3>
                <p className="text-gray-500 text-sm">Descripcion:{t.description}</p>
                <p className="text-gray-500 text-sm">Estado:{String(t.completed)}</p>
                <button className="bg-red-500 text-white px-2 py-1 mt-3 rounded-md hover:bg-red-600" 
                        onClick={(e) => deleteTask(t.id)}>
                    Eliminar                    
                </button>
            </div>
        ))}
    </>);
}