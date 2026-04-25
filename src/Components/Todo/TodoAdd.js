import React, { useEffect, useState } from "react";

const TodoAdd = ({ addNew, updateTodoData, doTodoUpdate }) => {

    console.log(Object.keys(updateTodoData).length, 'test');

  const [todo, setTodo] = useState("");
  const [isUpdate, setIsUpdate] = useState(Object.keys(updateTodoData).length);

  const frmHandler = (e) => {
    e.preventDefault();
    console.log(todo);
    addNew({ content: todo });

    setTodo("");
  };

  const inputHandler = (e) => {
    setTodo(e.target.value);
  };


  const frmUpdateHandler = (e)=>{
    e.preventDefault();
    let newTodo = {id: updateTodoData.id, content: todo}
    doTodoUpdate(newTodo)
    //console.log(todo);


  }

  useEffect(()=>{
    setIsUpdate(Object.keys(updateTodoData).length)
    setTodo(updateTodoData.content);
  }, [updateTodoData])

  return (
    <div>
      { isUpdate ? (
        <form onSubmit={frmUpdateHandler}>
          <label>Update todo:</label>
          <input type="text" name="todo" value={todo} onChange={(e) => inputHandler(e)} />

          <button type="submit" name="action">
            Upadte
          </button>
        </form>
      ) : (
        <form onSubmit={frmHandler}>
          <label>Add new todo:</label>
          <input type="text" name="todo" value={todo} onChange={(e) => inputHandler(e)} />

          <button type="submit" name="action">
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default TodoAdd;
