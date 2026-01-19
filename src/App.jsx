import "./App.css";
import { useState } from "react";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
	const [filter, setFilter] = useState("all");

  const addTodo = () => {
    if (!text) return;

    setTodos([...todos, { id: Date.now(), text }]);
    setText("");
  };

 	const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

	const filteredTodos = todos.filter(todo => {
		if (filter === "active") return !todo.completed;
		if (filter === "completed") return todo.completed;
		return true;
	});


  return (
    <div>
      <h1>Todo</h1>

      <input
       	value={text ?? ""}
        onChange={(e) => setText(e.target.value)}
        placeholder="Todoを入力"
      />

      <button onClick={addTodo}>追加</button>

			<div>
        <button onClick={() => setFilter("all")}>全て</button>
        <button onClick={() => setFilter("active")}>未完了</button>
        <button onClick={() => setFilter("completed")}>完了</button>
      </div>

      <TodoList todos={filteredTodos} onDelete={deleteTodo} onToggle={toggleTodo} />
    </div>
  );
}

export default App;

