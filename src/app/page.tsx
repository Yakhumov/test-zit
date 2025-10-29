'use client';

import { useEffect, useState } from "react";
import styles from "./page.module.css";

interface ITodo {
  id: string;
  name: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<ITodo[]>([]);
  const [value, setValue] = useState("");

  const addTodo = () => {
    if (value.trim() === "") return;

    const newTodo: ITodo = {
      id: Date.now().toString(),
      name: value.trim(),
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setValue("");
  };

  const toggleTodo = (id: string) => {
    const updatedTodos = todos.map((tod) =>
      tod.id === id ? { ...tod, completed: !tod.completed } : tod
    );
    setTodos(updatedTodos);
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;
  const activeTodos = totalTodos - completedTodos;

 useEffect(() => {
  const savedTodos = JSON.parse(localStorage.getItem("todos") || "[]");
  setTodos(savedTodos);
}, []);

useEffect(() => { 
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);


  return (
    <div className={styles.container}>
      <h1 className={styles.title}>To-Do List</h1>

      <div className={styles.input_container}>
        <input
          className={styles.input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Введите задачу"
          type="text"
        />
        <button
          className={styles.add_button}
          disabled={value.trim() === ""}
          onClick={addTodo}
        >
          Добавить
        </button>
      </div>

      <div className={styles.todo_wrapper}>
        {todos.length === 0 ? (
          <p className={styles.title_desc}>Нет задач — добавьте новую задачу</p>
        ) : (
          <ul>
            {todos.map((todo) => (
              <li key={todo.id} className={styles.todo_item}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                  }}
                >
                  {todo.name}
                </span>
                <button onClick={() => deleteTodo(todo.id)}>❌</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.stats}>
        <p>Всего задач: {totalTodos}</p>
        <p>Выполнено: {completedTodos}</p>
        <p>Активных: {activeTodos}</p>
      </div>
    </div>
  );
}
