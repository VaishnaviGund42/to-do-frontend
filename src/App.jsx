import React, { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';
import imgDelete from "./assets/delete.png";

function App() {

  const[todos, setTodos] = useState([]);
  const[newTodo, setNewTodo] = useState('');

  const configuredApiUrl = import.meta.env.VITE_API_URL;
  const API_URL = configuredApiUrl || (import.meta.env.DEV ? 'http://localhost:3000' : '');

  const loadTodos = async () => {
  if (!API_URL) {
    console.error('VITE_API_URL is not configured for production.');
    return;
  }
  console.log('loading todos...');

  const response =  await axios.get(`${API_URL}/todos`);
  console.log(response.data);
  setTodos(response.data);
};

useEffect(() => {
    loadTodos();
  }, []);


  const addData = async () => {
    if (!API_URL || !newTodo.trim()) {
      return;
    }
    const response = await axios.post(`${API_URL}/todos`, { title: newTodo });
    setNewTodo('');
    loadTodos();
   
  }

 const deleteData = async (todo) => {
  if (!API_URL) {
    return;
  }
  await axios.delete(`${API_URL}/todos`, {
    data: { id: todo.id }
  });

  loadTodos();
};
 

  return (
    <div className='todo-item-container'>
      <h1>TODO List</h1>
      {!API_URL && (
        <p className='api-warning'>
          Backend URL is missing. Set <code>VITE_API_URL</code> in your frontend environment.
        </p>
      )}

      <div className='todo-list'>
        {todos.map((todo, index) => {
          return (
            <div key={index} className='todo-card'>
              <p>{todo.title}</p>
              <img src={imgDelete} alt="delete" className='delete-icon' onClick={() => deleteData(todo)} />
            </div>
          );
        })}
      </div>

      <div className='todo-controls'>
        <input
          type='text'
          placeholder='Enter a new todo...'
          className='input-todo'
          value={newTodo}
          onChange={(e) => {
            setNewTodo(e.target.value);
          }}
        />
        <button className='button-todo' onClick={addData}>
          Add todo
        </button>
      </div>
    </div>
  );
}

export default App