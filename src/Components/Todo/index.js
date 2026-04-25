
import { useState } from "react";
import TodoList from "./TodoList";
import TodoAdd from "./TodoAdd";

const TodoApp = () => {

  const [todos, setTodos] = useState([
    { id: 1, content: "buy some milk" },
    { id: 2, content: "play mario kart" }
  ]);

  const [updateTodoData, setUpdateTodoData] = useState({});

  const deleteTodo = (id) => {
    const newtodos = todos.filter(todo => {
      return todo.id !== id;
    });
    setTodos(newtodos);
  }

  const addTodo = (todo) => {
    todo.id = Math.random();
    let newtodos = [...todos, todo];
    setTodos(newtodos);
  }

  const updateTodo = (todo)=>{
    console.log(todo);
    setUpdateTodoData(todo)
    // Find the index of the todo with the specified id
    
  }

  const doTodoUpdate = (updatedContent)=>{

    console.log(updatedContent);

    const todoIndex = todos.findIndex(todo => todo.id === updatedContent.id);

    // // Make a copy of the todos array to avoid mutating the state directly
    const updatedTodos = [...todos];

    // // Update the content of the todo at the found index
    updatedTodos[todoIndex] = { ...updatedTodos[todoIndex], content: updatedContent.content };

    // // Set the state with the updated todos
    setTodos(updatedTodos);

    setUpdateTodoData({})

  }

  return (
    <div className="todo-app container">
      <h1 className="center blue-text">Todo's</h1>
      <TodoList deleteTodo={deleteTodo} updateTodo={updateTodo} todos={todos} />
      <TodoAdd updateTodoData={updateTodoData} addNew={addTodo} doTodoUpdate={doTodoUpdate} />
    </div>
  );
}

export default TodoApp;