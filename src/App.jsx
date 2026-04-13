import React, { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';
import imgDelete from "./assets/delete.png";

function App() {

  const[todos, setTodos] = useState([]);
  const[newTodo, setNewTodo] = useState('');



  const loadTodos = async () => {
  console.log('loading todos...');

  const response =  await axios.get('http://localhost:3000/todos');
  console.log(response.data);
  setTodos(response.data);
};

useEffect(() => {
    loadTodos();
  }, []);


  const addData = async () => {
    const response = await axios.post('http://localhost:3000/todos', { title: newTodo });
    setNewTodo('');
    loadTodos();
   
  }

 const deleteData = async (todo) => {
  await axios.delete("http://localhost:3000/todos", {
    data: { id: todo.id }
  });

  loadTodos();
};
 

  return (
    <div className='todo-item-container'>
      <h1>TODO List</h1>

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