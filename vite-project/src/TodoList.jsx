import { useState } from "react";
export default function TodoList() {

    let [todos, setTodos] = useState(["sample task"]);
    let [newTodo, setNewTodo] = useState([""]);

    let newTask = () => {
        
        
            if(newTodo!= ""){
            setTodos([...todos, newTodo]);
            console.log(newTodo);
            setNewTodo("")

            }
            else{
                console.log("todo cannot be empty")
                return {...todos};
            }

        }

    let updateTask = (event) => {
        console.log(event.target.value);
        setNewTodo(event.target.value);
    }





    return (
        <>

            <input
                placeholder="Enter new Task"
                type="text"
                value={newTodo}
                onChange={updateTask}
            ></input>
            <br />
            <br />
            <button onClick={newTask}>Add Task</button>
            <h1>TODO - APP</h1>
            <br></br>
            <br></br>
            <hr />
            <ul>
                {
                    todos.map((todo) => {
                        return (
                            <li>{todo}</li>
                        )
                    })
                }

            </ul>

        </>



    );
}