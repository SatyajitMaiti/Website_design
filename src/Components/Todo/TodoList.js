import { Link } from "react-router-dom";
const TodoList = ({ todos, deleteTodo,  updateTodo}) => {
  const todoList = todos.length ? (
    todos.map((todo) => {
      return (
        <div className="collection-item" key={todo.id}>
            <p>
            {todo.content}
                <span onClick={() => {deleteTodo(todo.id)}}> Delete</span>
                <span onClick={() => {updateTodo(todo)}}> Update</span>
                <Link to={`/todo/${todo.id}`}> View</Link>
            </p>
             
        </div>
      );
    })
  ) : (
    <p className="center">You have no todo's left, yay!</p>
  );
  return <div className="todos collection">{todoList}</div>;
};

export default TodoList;
