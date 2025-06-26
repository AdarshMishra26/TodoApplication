import React, { useState } from 'react';
import { TaskItem } from './TaskItem';
import { CheckCircle } from 'lucide-react';

export const TaskList = ({
  tasks,
  onToggleTask,
  onDeleteTask,
  onReorderTasks,
}) => {
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [dragOverTaskId, setDragOverTaskId] = useState(null);

  const handleDragStart = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, taskId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    
    if (taskId !== dragOverTaskId) {
      setDragOverTaskId(taskId);
      
      if (draggedTaskId !== taskId) {
        const draggedIndex = tasks.findIndex(task => task.id === draggedTaskId);
        const targetIndex = tasks.findIndex(task => task.id === taskId);
        
        if (draggedIndex !== -1 && targetIndex !== -1) {
          const newTasks = [...tasks];
          const [draggedTask] = newTasks.splice(draggedIndex, 1);
          newTasks.splice(targetIndex, 0, draggedTask);
          onReorderTasks(newTasks);
        }
      }
    }
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setDragOverTaskId(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleDragEnd();
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <CheckCircle size={48} className="mx-auto text-gray-300 mb-4" />
        <p className="text-gray-500 text-lg">No tasks yet</p>
        <p className="text-gray-400 text-sm">Add a task above to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          style={{
            transform: `translateY(0)`,
            transition: 'transform 0.2s ease-in-out'
          }}
        >
          <TaskItem
            task={task}
            onToggle={onToggleTask}
            onDelete={onDeleteTask}
            onDragStart={handleDragStart}
            onDragOver={(e) => handleDragOver(e, task.id)}
            onDrop={handleDrop}
            onDragEnd={handleDragEnd}
            isDragging={draggedTaskId === task.id}
            isOver={dragOverTaskId === task.id}
          />
        </div>
      ))}
    </div>
  );
};