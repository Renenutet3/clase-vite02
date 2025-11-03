import { createContext } from "react";
import { tasks } from "../data/tasks";
import { useState, useEffect } from "react";

export const TaskContext = createContext();

export function TaskContextProvider(props) {
    const [data, setData] = useState([]);
    useEffect(() => {
        setData(tasks);
    }, []);

    return (
        <TaskContext.Provider value={{
            data,
            setData
        }}>
            {props.children}
        </TaskContext.Provider>
    );
}
