import React from 'react';
import { Check, X, GripVertical, Calendar, Flag } from 'lucide-react';

export const TaskItem = ({
  task,
  onToggle,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragging,
  isOver,
}) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-500 bg-red-50';
      case 'medium':
        return 'text-orange-500 bg-orange-50';
      case 'low':
        return 'text-green-500 bg-green-50';
      default:
        return 'text-gray-500 bg-gray-50';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`group flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border-2 transition-all duration-200 cursor-move
        ${isDragging ? 'opacity-50 rotate-1 scale-95 border-blue-200 bg-blue-50' : 'border-gray-100'}
        ${isOver ? 'translate-y-2' : 'translate-y-0'}
        ${task.completed ? 'opacity-75' : ''}
        hover:border-gray-200`}
    >
      <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <GripVertical size={16} className="text-gray-400" />
      </div>
      
      <button
        onClick={() => onToggle(task.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
          task.completed
            ? 'bg-green-500 border-green-500 text-white'
            : 'border-gray-300 hover:border-green-500 hover:bg-green-50'
        }`}
      >
        {task.completed && <Check size={14} />}
      </button>
      
      <div className="flex-1">
        <div
          className={`transition-all duration-200 ${
            task.completed
              ? 'line-through text-gray-500'
              : 'text-gray-800'
          }`}
        >
          {task.text}
        </div>
        
        <div className="flex items-center gap-3 mt-1">
          {task.dueDate && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Calendar size={12} />
              {formatDate(task.dueDate)}
            </div>
          )}
          {task.priority && (
            <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${getPriorityColor(task.priority)}`}>
              <Flag size={12} />
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </div>
          )}
        </div>
      </div>
      
      <button
        onClick={() => onDelete(task.id)}
        className="flex-shrink-0 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-50 rounded-lg"
      >
        <X size={16} />
      </button>
    </div>
  );
};