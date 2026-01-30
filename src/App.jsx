import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  return (
    <TodoProvider>
      <h1>Todo App (useContext)</h1>
      <TodoForm />
      <TodoList />
    </TodoProvider>
  );
}

export default App;
