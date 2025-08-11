
import React, { useState } from 'react';
// import TodoList from './TodoList';
import AddTodo from './Addtodo';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  
  const addTodo = (todo) => {
    setTodos([...todos, { id: Date.now(), text: todo }]);
  };

  // const deleteTodo = (id) => {
  //   setTodos(todos.filter(todo => todo.id !== id));
  // };

  return (
    <div>
      <h1>Todo App</h1>
      <AddTodo addTodo={addTodo} />
      {/* <TodoList todos={todos} deleteTodo={deleteTodo} /> */}
    </div>
  );
};

export default TodoApp;
