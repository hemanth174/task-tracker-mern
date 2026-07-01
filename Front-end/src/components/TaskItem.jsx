import React from 'react';
import axios from 'axios';

function TaskItem({ task, deleteTask, handleEditSelect, fetchTasks, API_URL }) {
  const toggleCompleted = async () => {
    try {
      await axios.put(`${API_URL}/${task._id}`, {
        completed: !task.completed
      });
      fetchTasks();
    } catch (error) {
      console.error("Error updating task status:", error);
    }
  };

  return (
    <div className={`flex items-center justify-between gap-4 p-4 bg-slate-900 border rounded-xl transition-all duration-200 ${
      task.completed 
        ? 'border-slate-800/60 opacity-60' 
        : 'border-slate-800 hover:border-slate-700/80 hover:bg-slate-900/80'
    }`}>
      <div className="flex items-start gap-3.5 flex-1 min-w-0">
        <button 
          onClick={toggleCompleted}
          className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-md border flex items-center justify-center transition-all duration-150 cursor-pointer ${
            task.completed 
              ? 'bg-indigo-600 border-indigo-600 text-white' 
              : 'border-slate-700 bg-slate-950 hover:border-slate-600'
          }`}
          aria-label="Toggle task completed"
        >
          {task.completed && (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h4 className={`text-sm font-semibold truncate transition-colors duration-200 ${
            task.completed ? 'text-slate-500 line-through' : 'text-slate-200'
          }`}>
            {task.title}
          </h4>
          {task.description && (
            <p className={`text-xs mt-0.5 whitespace-pre-wrap transition-colors duration-200 ${
              task.completed ? 'text-slate-500 line-through opacity-70' : 'text-slate-400'
            }`}>
              {task.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => handleEditSelect(task)}
          className="text-slate-400 hover:text-slate-200 hover:bg-slate-800 p-1.5 rounded-lg transition-colors cursor-pointer"
          title="Edit Task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
          </svg>
        </button>
        <button
          onClick={() => deleteTask(task._id)}
          className="text-slate-400 hover:text-red-400 hover:bg-red-950/20 p-1.5 rounded-lg transition-colors cursor-pointer"
          title="Delete Task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default TaskItem;