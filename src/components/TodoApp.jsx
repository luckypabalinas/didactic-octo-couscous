import { useState } from "react";

export default function TodoApp() {
  // set arrays
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  function addToDo() {
    if (input === "") return;

    // updating state
    setTodos([...todos, input]);
    setInput("");
  }

  function deleteTodo(index) {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  }

  return (
    <>
      <h2>React Todo App</h2>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter task"
        type="text"
      />

      {/* event handlers */}
      <button onClick={addToDo}>Add</button>

      <ul>
        {/* rendering lists */}
        {todos.map((todo, index) => (
          <li key={index} onClick={() => deleteTodo(index)}>
            {todo}
          </li>
        ))}
      </ul>
    </>
  );
}
