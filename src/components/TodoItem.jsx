import "./TodoItem.css"

function TodoItem({ todo, onToggle, onDelete }) {
	return (
    <li className={todo.completed ? "done" : ""}>
			<input
				type="checkbox"
				checked={todo.completed}
				onChange={() => onToggle(todo.id)}
			/>
      {todo.text}
      <button onClick={() => onDelete(todo.id)}>削除</button>
    </li>
	);
}

export default TodoItem;