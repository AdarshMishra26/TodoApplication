import React, { useState, useMemo } from 'react';
import { ListTodo, Sparkles } from 'lucide-react';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';
import { FilterTabs } from './components/FilterTabs';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [tasks, setTasks] = useLocalStorage('todo-tasks', []);
  const [filter, setFilter] = useState('all');

  const addTask = ({ text, dueDate, priority }) => {
    const newTask = {
      id: Date.now().toString(),
      text,
      dueDate,
      priority,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const reorderTasks = (newTasks) => {
    setTasks(newTasks);
  };

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const taskCounts = useMemo(() => ({
    all: tasks.length,
    active: tasks.filter(task => !task.completed).length,
    completed: tasks.filter(task => task.completed).length,
  }), [tasks]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white">
              <ListTodo size={32} />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              TaskFlow
            </h1>
            <Sparkles size={24} className="text-purple-500" />
          </div>
          <p className="text-gray-600 text-lg">
            Stay organized and productive with style
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
          <TaskInput onAddTask={addTask} />
          
          <FilterTabs
            currentFilter={filter}
            onFilterChange={setFilter}
            taskCounts={taskCounts}
          />
          
          <TaskList
            tasks={filteredTasks}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            onReorderTasks={reorderTasks}
          />
        </div>

        {/* Stats Footer */}
        {tasks.length > 0 && (
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-6 px-6 py-3 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20">
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-blue-600">{taskCounts.active}</span> active
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-green-600">{taskCounts.completed}</span> completed
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-semibold text-purple-600">{taskCounts.all}</span> total
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;