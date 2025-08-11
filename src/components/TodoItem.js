import React from 'react';
import './todoform.css'

const TodoItem = ({ todo, deleteTodo }) => {
    return (
        <li className='addtext' >
            <span className="text-todo">{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)} className='delete'>Delete</button>
        </li>
    );
};

export default TodoItem;
