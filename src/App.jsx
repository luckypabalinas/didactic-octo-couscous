import "./App.css";
import Header from "./components/Header";
import Counter from "./components/Counter";
import TodoApp from "./components/TodoApp";
import Backend from "./components/Backend";

function App() {
  return (
    <>
      <Header title="My Blog" subtitle="Welcome!" version="React App v1.0" />
      <Header
        title="Lucky's React App"
        subtitle="Learning React step by step"
      />

      <Counter />
      <TodoApp />
      <Backend />
    </>
  );
}

export default App;
