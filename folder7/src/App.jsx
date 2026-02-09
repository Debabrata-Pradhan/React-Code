import React, { useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null); 

  const addOrUpdateTask = () => {
    if (input.trim() === '') return;

    if (editIndex !== null) {
      const updatedTasks = tasks.map((task, index) => 
        index === editIndex ? input : task
      );
      setTasks(updatedTasks);
      setEditIndex(null); 
    } else {
      setTasks([...tasks, input]);
    }
    setInput(''); 
  };

  const startEdit = (index) => {
    setInput(tasks[index]); 
    setEditIndex(index);  
  };

  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <>
      <header className=' text-3xl text-center'
      ><h1 className='bg-blue-600 text-amber-50 '>TO-DO List</h1></header>
      <main className='bg-amber-600 h-screen flex-row items-center text-center p-3 text-2xl'>
        <input className='bg-blue-600 p-1 border-2 border-amber-50 flex-row justify-center items-center text-center placeholder-amber-50 text-amber-50  '
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder='Input Task' 
        />
        <button onClick={addOrUpdateTask} className='bg-fuchsia-600 p-1 border-2 border-amber-50 text-amber-50'>
          {editIndex !== null ? 'Update' : 'Add'}
        </button>
        
        <ul className='pt-20  flex flex-col justify-center items-center '>
          {tasks.map((task, index) => (
            <li key={index} className='text-1xl  flex justify-between bg-blue-600 border-2 border-amber-50 rounded-2xl'>
              <span className='text-amber-50 pl-2 pt-1.5'>{task}</span>
              <div className='pl-2 ' >
                <button onClick={() => startEdit(index)} className='bg-fuchsia-600 p-2 border-2 border-amber-50 rounded-2xl text-amber-50 '>Edit</button>
                <button onClick={() => deleteTask(index)}className='bg-fuchsia-600 p-2 border-2 border-amber-50 rounded-2xl text-amber-50' >Delete</button>
              </div>
              
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

export default App;
