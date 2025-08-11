import React, { useState } from 'react';
import TodoList from './TodoList';

const TodoMessage = () => {

     const [todos, setTodos] = useState([]);
      
    //   const addTodo = (todo) => {
    //     setTodos([...todos, { id: Date.now(), text: todo }]);
    //   };
    
      const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
      };
  return (
    <>
    <div>TodoMessage</div>
          <TodoList todos={todos} deleteTodo={deleteTodo} />

          </>
    
  )
}

export default TodoMessage