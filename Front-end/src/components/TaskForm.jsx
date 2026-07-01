import React, { useState, useEffect } from 'react';
import axios from 'axios';

function TaskForm({ fetchTasks, taskToEdit, setTaskToEdit, API_URL }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [taskToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Task Title is required');
      return;
    }

    try {
      if (taskToEdit) {
        await axios.put(`${API_URL}/${taskToEdit._id}`, { title, description });
        setTaskToEdit(null);
      } else {
        await axios.post(API_URL, { title, description });
      }
      setTitle('');
      setDescription('');
      fetchTasks();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-lg shadow-black/10">
      <h3 className="text-sm font-semibold text-slate-200">
        {taskToEdit ? 'Edit task details' : 'Create a task'}
      </h3>
      <input 
        type="text" 
        placeholder="Title" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 focus:border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 text-sm focus:outline-none transition-colors"
      />
      <textarea 
        placeholder="Description (optional)" 
        value={description} 
        onChange={(e) => setDescription(e.target.value)}
        className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 focus:border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 text-sm focus:outline-none transition-colors min-h-[70px] resize-none"
      />
      <div className="flex gap-2.5">
        <button 
          type="submit" 
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded-lg text-sm cursor-pointer transition-all shadow-sm active:scale-[0.98]"
        >
          {taskToEdit ? 'Save changes' : 'Add task'}
        </button>
        {taskToEdit && (
          <button 
            type="button" 
            onClick={() => setTaskToEdit(null)} 
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-750 px-4 py-2 rounded-lg text-sm cursor-pointer transition-all active:scale-[0.98]"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;