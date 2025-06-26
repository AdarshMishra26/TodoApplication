import React from 'react';

export const FilterTabs = ({
  currentFilter,
  onFilterChange,
  taskCounts,
}) => {
  const filters = [
    { key: 'all', label: 'All', count: taskCounts.all },
    { key: 'active', label: 'Active', count: taskCounts.active },
    { key: 'completed', label: 'Completed', count: taskCounts.completed },
  ];

  return (
    <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-xl">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          onClick={() => onFilterChange(key)}
          className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
            currentFilter === key
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          {label}
          {count > 0 && (
            <span className={`ml-2 text-xs px-2 py-1 rounded-full ${
              currentFilter === key
                ? 'bg-blue-100 text-blue-600'
                : 'bg-gray-200 text-gray-600'
            }`}>
              {count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};