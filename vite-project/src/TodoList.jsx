import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
export default function TodoList() {



    let [todos, setTodos] = useState([{ task: "sample task", id: uuidv4(), isDone: false }]);
    let [newTodo, setNewTodo] = useState([""]);

    let newTask = () => {


        if (newTodo.length != 0) {

            setTodos((prevTodos) => {

                return [...prevTodos, { task: newTodo, id: uuidv4(), isDone: false }];

            });
            console.log(newTodo);
            setNewTodo("")

        }
        else {
            console.log("todo cannot be empty")
            return { ...todos };
        }

    }

    let updateTask = (event) => {
        console.log(event.target.value);
        setNewTodo(event.target.value);
    }


    let deleteTodo = (id) => {
        console.log("Task to be deleted");

        setTodos(
            todos.filter((todo) => id != todo.id
            )

        )


    }

    let updateTodo = (id) => {
        console.log("Task to be updated");

        todos.forEach(todo => {
            if (id == todo.id) {
                todo.task = todo.task.toUpperCase();
                setTodos([...todos]);
                return;
            }

            return;
        });
    }


    let markAsDone = (id) => {


        todos.forEach(todo => {
            if (id == todo.id) {

                todo.isDone = true;

                setTodos([...todos]);
                return;
            }

            return;
        });






    }

    let deleteAll = () => {
        // console.log("delete all");
        setTodos([]);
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
                            <>

                                <li key={todo.id}>
                                    <span style={{ textDecoration: (todo.isDone) ? "line-through" : "none" }}> {todo.task} </span>
                                    &nbsp; &nbsp;
                                    {/* <span> {todo.id} </span>
                               &nbsp; &nbsp;  */}

                                    <button
                                        onClick={() => deleteTodo(todo.id)}
                                    >Detele</button>
                                    &nbsp; &nbsp;
                                    <button
                                        onClick={() => updateTodo(todo.id)}
                                    >Update</button>
                                    &nbsp; &nbsp;
                                    <button
                                        onClick={() => markAsDone(todo.id)}
                                    >markAsDone</button>
                                </li>
                                &nbsp; &nbsp;
                                <br />
                                &nbsp; &nbsp;



                            </>

                        )
                    })
                }

            </ul>
            <button onClick={deleteAll}>Detele All</button>

        </>



    );
}

