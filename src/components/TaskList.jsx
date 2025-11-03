import { TaskCard } from "./TaskCard";
import { TaskForm } from "./TaskForm";

export function TaskList() {
    return (
        <div className="grid grid-cols-3 gap-3">        
            <TaskCard/>
        </div>
    );
}