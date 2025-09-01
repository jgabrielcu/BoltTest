import React, { useState } from 'react';
import { Check, Trash2, Calendar, StickyNote } from 'lucide-react';

export const ActivityItem = ({ activity, onToggle, onDelete }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    onDelete(activity.id);
    setShowDeleteConfirm(false);
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm border-2 transition-all duration-200 ${
      activity.completed ? 'border-emerald-200 bg-emerald-50/30' : 'border-gray-200 hover:border-sky-200'
    }`}>
      <div className="p-4">
        <div className="flex items-start space-x-3">
          <button
            onClick={() => onToggle(activity.id)}
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
              activity.completed
                ? 'bg-emerald-500 border-emerald-500 text-white'
                : 'border-gray-300 hover:border-sky-400'
            }`}
            aria-label={activity.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
          >
            {activity.completed && <Check className="w-4 h-4" />}
          </button>
          
          <div className="flex-1 min-w-0">
            <h3 className={`text-sm font-medium break-words ${
              activity.completed ? 'text-emerald-700 line-through' : 'text-gray-900'
            }`}>
              {activity.title}
            </h3>
            
            {activity.notes && (
              <div className="mt-2 flex items-start space-x-2 text-xs text-gray-600">
                <StickyNote className="w-3 h-3 mt-0.5 flex-shrink-0" />
                <p className="break-words">{activity.notes}</p>
              </div>
            )}
            
            <div className="mt-2 flex items-center space-x-2 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              <span>Creado el {formatDate(activity.createdAt)}</span>
            </div>
          </div>
          
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            aria-label="Eliminar actividad"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Delete confirmation */}
      {showDeleteConfirm && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <p className="text-sm text-gray-700 mb-3">
            ¿Estás seguro que deseas eliminar esta actividad?
          </p>
          <div className="flex space-x-2">
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="flex-1 px-3 py-2 text-xs border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 px-3 py-2 text-xs bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Eliminar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};