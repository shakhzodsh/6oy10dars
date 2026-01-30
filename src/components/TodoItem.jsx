import { useState } from "react";
import { useTodo } from "../context/TodoContext";

const TodoItem = ({ todo }) => {
  const { deleteTodo, toggleTodo, editTodo } = useTodo();
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(todo.text);

  const save = () => {
    editTodo(todo.id, text);
    setEdit(false);
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
      />

      {edit ? (
        <input value={text} onChange={(e) => setText(e.target.value)} />
      ) : (
        <span style={{ textDecoration: todo.completed ? "line-through" : "" }}>
          {todo.text}
        </span>
      )}

      {edit ? (
        <button onClick={save}>Save</button>
      ) : (
        <button onClick={() => setEdit(true)}>Edit</button>
      )}

      <button onClick={() => deleteTodo(todo.id)}>Delete</button>
    </li>
  );
};

export default TodoItem;
