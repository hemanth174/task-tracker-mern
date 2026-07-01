import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';

const API_URL = "https://task-tracker-mern-xiir.onrender.com/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [filter, setFilter] = useState('all');

  const fetchTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handleEditSelect = (task) => {
    setTaskToEdit(task);
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const countAll = tasks.length;
  const countPending = tasks.filter(t => !t.completed).length;
  const countCompleted = tasks.filter(t => t.completed).length;

  return (
    <div className="max-w-xl w-full mx-auto px-4 py-12 flex flex-col gap-6">
      <header className="flex justify-between items-center border-b border-slate-800 pb-4">
        <h1 className="text-xl font-bold tracking-tight text-slate-100">
          Task Tracker
        </h1>
        <div className="text-2xs font-semibold text-slate-500 uppercase tracking-widest">
          Personal workspace
        </div>
      </header>

      <section>
        <TaskForm
          fetchTasks={fetchTasks}
          taskToEdit={taskToEdit}
          setTaskToEdit={setTaskToEdit}
          API_URL={API_URL}
        />
      </section>

      {/* Segmented Control Filter Tabs */}
      <nav className="flex p-1 bg-slate-900 border border-slate-800/80 rounded-xl gap-1">
        <button 
          onClick={() => setFilter('all')} 
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 cursor-pointer ${
            filter === 'all'
              ? 'bg-slate-800 text-slate-100 shadow-sm border border-slate-700/50'
              : 'text-slate-400 hover:text-slate-200 border border-transparent'
          }`}
        >
          <span>All</span>
          <span className={`px-1.5 py-0.5 text-2xs font-bold rounded-md ${
            filter === 'all' ? 'bg-slate-950 text-indigo-400 border border-slate-800/60' : 'bg-slate-800/60 text-slate-500'
          }`}>{countAll}</span>
        </button>

        <button 
          onClick={() => setFilter('pending')} 
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 cursor-pointer ${
            filter === 'pending'
              ? 'bg-slate-800 text-slate-100 shadow-sm border border-slate-700/50'
              : 'text-slate-400 hover:text-slate-200 border border-transparent'
          }`}
        >
          <span>Pending</span>
          <span className={`px-1.5 py-0.5 text-2xs font-bold rounded-md ${
            filter === 'pending' ? 'bg-slate-950 text-indigo-400 border border-slate-800/60' : 'bg-slate-800/60 text-slate-500'
          }`}>{countPending}</span>
        </button>

        <button 
          onClick={() => setFilter('completed')} 
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 cursor-pointer ${
            filter === 'completed'
              ? 'bg-slate-800 text-slate-100 shadow-sm border border-slate-700/50'
              : 'text-slate-400 hover:text-slate-200 border border-transparent'
          }`}
        >
          <span>Completed</span>
          <span className={`px-1.5 py-0.5 text-2xs font-bold rounded-md ${
            filter === 'completed' ? 'bg-slate-950 text-indigo-400 border border-slate-800/60' : 'bg-slate-800/60 text-slate-500'
          }`}>{countCompleted}</span>
        </button>
      </nav>

      <main className="flex flex-col gap-3">
        {filteredTasks.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500 border border-dashed border-slate-850 rounded-xl">
            No tasks found.
          </div>
        ) : (
          filteredTasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              deleteTask={deleteTask}
              handleEditSelect={handleEditSelect}
              fetchTasks={fetchTasks}
              API_URL={API_URL}
            />
          ))
        )}
      </main>
    </div>
  );
}

export default App;