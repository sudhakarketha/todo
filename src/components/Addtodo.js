import React, { useState } from 'react';
import './todoform.css'

const AddTodo = ({ addTodo }) => {
    const [newTodo, setNewTodo] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newTodo) {
            addTodo(newTodo);
            setNewTodo('');
        }
    };

    return (
        <div className='form'>
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Add a new task..."
                className='text'
            />
            <button type="submit" > <a href=""></a>Add Todo</button>
        </form>
        </div>
    );
};

export default AddTodo;




// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom'; // Import useNavigate
// import './todoform.css';

// const AddTodo = ({ addTodo }) => {
//     const [newTodo, setNewTodo] = useState('');
//     const navigate = useNavigate(); // Initialize useNavigate

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         if (newTodo) {
//             addTodo(newTodo); // Add todo to the list
//             setNewTodo('');
//             navigate('/todos'); // Redirect to the 'todos' page
//         }
//     };

//     return (
//         <div className='form'>
//             <form onSubmit={handleSubmit}>
//                 <input
//                     type="text"
//                     value={newTodo}
//                     onChange={(e) => setNewTodo(e.target.value)}
//                     placeholder="Add a new task..."
//                     className='text'
//                 />
//                 <button type="submit">Add Todo</button>
//             </form>
//         </div>
//     );
// };

// export default AddTodo;
