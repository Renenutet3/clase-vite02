import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import { useState } from "react";

export function TaskForm() {
    const [taskText, setTaskText] = useState("");
    const [taskDescription, setTaskDescription] = useState("");   
    const { data, setData } = useContext(TaskContext);
 
    function createTask(newTask){
        newTask.id = data.length+1;
        setData([...data,newTask])   
    }    
    const handleSubmit = (taskText,taskDescription,e) => {
        e.preventDefault();
        const newTask={ 
            text:taskText,
            completed:false,
            description:taskDescription
        };
        createTask(newTask);
        console.log(newTask);
        setTaskText("");
        setTaskDescription("");    
    }

    return (<>
        <h3 className="text-xl font-bold text-white mb-3">ADD TAREA</h3>
        <form className="bg-neutral-700 p-3 mb-3 max-w-md mx-auto rounded-md"
              onSubmit={(e)=>handleSubmit(taskText,taskDescription,e)}>
            <input type="text" 
                   placeholder="Escribe tu tarea "
                   onChange={(e)=>{
                        setTaskText(e.target.value);                                            
                   }}
                   value={taskText}
                   autoFocus
                   className="bg-slate-300 p-3 w-full mb-3"
            />
            <textarea onChange={(e)=>{
                        setTaskDescription(e.target.value);                        
                      }}
                      placeholder="Escribe la descripcion"
                      value={taskDescription}
                      className="bg-slate-300 p-3 w-full mb-3"
            >
            </textarea>
            <button type="submit"
                    className="bg-blue-600 text-white px-2 py-1 mt-3 rounded-md hover:bg-blue-600">
                Add
            </button>
        </form>
    </>);
}