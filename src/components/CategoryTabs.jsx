import React from 'react';
import { categories } from '../data/seed.js';

export const CategoryTabs = ({ activeCategory, onCategoryChange, activityCounts }) => {
  return (
    <div className="border-b border-gray-200">
      <nav className="-mb-px flex space-x-1" role="tablist" aria-label="Categorías de actividades">
        {Object.entries(categories).map(([key, category]) => {
          const count = activityCounts[key] || { completed: 0, total: 0 };
          const isActive = activeCategory === key;
          
          return (
            <button
              key={key}
              onClick={() => onCategoryChange(key)}
              className={`flex-1 sm:flex-none px-4 py-3 text-sm font-medium rounded-t-lg transition-colors ${
                isActive
                  ? 'border-b-2 border-sky-500 text-sky-600 bg-sky-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${key}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2">
                <span className="flex items-center space-x-2">
                  <span>{category.emoji}</span>
                  <span className="hidden sm:inline">{category.name}</span>
                  <span className="sm:hidden">{category.name.slice(0, 4)}</span>
                </span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  isActive ? 'bg-sky-200 text-sky-700' : 'bg-gray-200 text-gray-600'
                }`}>
                  {count.completed}/{count.total}
                </span>
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );
};