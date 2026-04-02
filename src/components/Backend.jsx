import { useEffect, useState } from "react";

export default function Backend() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const API = "http://localhost:5000/todos";

  // GET todos
  const fetchTodos = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setTodos(data));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // ADD todo
  const addTodo = () => {
    if (!text) return;

    fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    })
      .then((res) => res.json())
      .then((newTodo) => {
        setTodos([...todos, newTodo]);
        setText("");
      });
  };

  // DELETE todo
  const deleteTodo = (id) => {
    fetch(`${API}/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        setTodos(todos.filter((t) => t.id !== id));
      });
  };

  // UPDATE todo
  const updateTodo = (id) => {
    const newText = prompt("Enter new text:");

    if (!newText) return;

    fetch(`${API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: newText }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTodos(todos.map((t) => (t.id === id ? updated.data : t)));
      });
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Todo App 🔥</h1>

      {/* Input */}
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={addTodo}>Add</button>

      {/* List */}
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            {t.text}

            <button onClick={() => updateTodo(t.id)}>✏️</button>
            <button onClick={() => deleteTodo(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
