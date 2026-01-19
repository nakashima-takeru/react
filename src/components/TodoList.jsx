import TodoItem from "./TodoItem";
import "./TodoList.css";

function TodoList({ todos ,onToggle ,onDelete }) {
  return (
    <ul className="todoList">
      {todos.map(todo => (
				<TodoItem key={todo.id} todo={todo} onDelete={onDelete} onToggle={onToggle}/>
      ))}
    </ul>
  );
}

export default TodoList;