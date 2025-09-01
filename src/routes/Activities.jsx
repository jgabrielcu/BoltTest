import React, { useState, useEffect } from 'react';
import { Plus, Download, Upload, BarChart3 } from 'lucide-react';
import { CategoryTabs } from '../components/CategoryTabs.jsx';
import { FilterBar } from '../components/FilterBar.jsx';
import { ActivityForm } from '../components/ActivityForm.jsx';
import { ActivityItem } from '../components/ActivityItem.jsx';
import { ProgressBar } from '../components/ProgressBar.jsx';
import { seedActivities, categories } from '../data/seed.js';
import { storage } from '../utils/storage.js';
import { showToast } from '../utils/toast.js';

export const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [activeCategory, setActiveCategory] = useState('conservacion');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [showProgress, setShowProgress] = useState(false);

  // Load activities on mount
  useEffect(() => {
    const savedActivities = storage.loadActivities();
    if (savedActivities && savedActivities.length > 0) {
      setActivities(savedActivities);
    } else {
      setActivities(seedActivities);
      storage.saveActivities(seedActivities);
    }
  }, []);

  // Save activities whenever they change
  useEffect(() => {
    if (activities.length > 0) {
      storage.saveActivities(activities);
    }
  }, [activities]);

  const filteredActivities = activities.filter(activity => {
    const matchesCategory = activity.category === activeCategory;
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.notes?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
                         (statusFilter === 'completed' && activity.completed) ||
                         (statusFilter === 'pending' && !activity.completed);
    
    return matchesCategory && matchesSearch && matchesStatus;
  });

  const getActivityCounts = () => {
    const counts = {};
    Object.keys(categories).forEach(category => {
      const categoryActivities = activities.filter(a => a.category === category);
      counts[category] = {
        total: categoryActivities.length,
        completed: categoryActivities.filter(a => a.completed).length
      };
    });
    return counts;
  };

  const getGlobalProgress = () => {
    const total = activities.length;
    const completed = activities.filter(a => a.completed).length;
    return { total, completed };
  };

  const handleAddActivity = (activity) => {
    setActivities(prev => [...prev, activity]);
    setShowForm(false);
    showToast('Actividad agregada exitosamente', 'success');
  };

  const handleToggleActivity = (id) => {
    setActivities(prev => prev.map(activity =>
      activity.id === id ? { ...activity, completed: !activity.completed } : activity
    ));
  };

  const handleDeleteActivity = (id) => {
    setActivities(prev => prev.filter(activity => activity.id !== id));
    showToast('Actividad eliminada', 'info');
  };

  const handleExport = () => {
    const data = storage.exportData();
    if (data) {
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `canaveralejo_actividades_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Datos exportados exitosamente', 'success');
    }
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = storage.importData(e.target.result);
        if (result.success) {
          const imported = storage.loadActivities();
          setActivities(imported);
          showToast(`${result.count} actividades importadas exitosamente`, 'success');
        } else {
          showToast(result.error, 'error');
        }
      };
      reader.readAsText(file);
    }
    event.target.value = '';
  };

  const activityCounts = getActivityCounts();
  const globalProgress = getGlobalProgress();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Mis Actividades Ambientales
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Registra y seguí tu progreso en actividades de conservación, educación y participación comunitaria.
          </p>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-sky-500 to-emerald-500 text-white rounded-lg hover:from-sky-600 hover:to-emerald-600 transition-all duration-200"
              >
                <Plus className="w-4 h-4" />
                <span>Nueva Actividad</span>
              </button>
              
              <button
                onClick={() => setShowProgress(!showProgress)}
                className="inline-flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
                <span>{showProgress ? 'Ocultar' : 'Ver'} Progreso</span>
              </button>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleExport}
                className="inline-flex items-center space-x-2 px-3 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                aria-label="Exportar actividades"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Exportar</span>
              </button>
              
              <label className="inline-flex items-center space-x-2 px-3 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <Upload className="w-4 h-4" />
                <span className="hidden sm:inline">Importar</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                  aria-label="Importar actividades"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Progress Overview */}
        {showProgress && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Progreso General</h2>
            <div className="space-y-4">
              <ProgressBar
                current={globalProgress.completed}
                total={globalProgress.total}
                label="Progreso Total"
                className="mb-4"
              />
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {Object.entries(categories).map(([key, category]) => {
                  const count = activityCounts[key];
                  return (
                    <ProgressBar
                      key={key}
                      current={count.completed}
                      total={count.total}
                      label={`${category.emoji} ${category.name}`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Category Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
          <CategoryTabs
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            activityCounts={activityCounts}
          />
          
          <div className="p-6">
            <FilterBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
            />
          </div>
        </div>

        {/* Activities List */}
        <div className="space-y-4">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((activity) => (
              <ActivityItem
                key={activity.id}
                activity={activity}
                onToggle={handleToggleActivity}
                onDelete={handleDeleteActivity}
              />
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="text-gray-400 mb-4">
                <Plus className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {searchTerm || statusFilter !== 'all' 
                  ? 'No se encontraron actividades'
                  : 'No hay actividades en esta categoría'
                }
              </h3>
              <p className="text-gray-600 mb-4">
                {searchTerm || statusFilter !== 'all'
                  ? 'Intenta ajustar los filtros de búsqueda'
                  : 'Agrega tu primera actividad para comenzar'
                }
              </p>
              {!searchTerm && statusFilter === 'all' && (
                <button
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Agregar Primera Actividad</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Activity Form Modal */}
      <ActivityForm
        isOpen={showForm}
        onSubmit={handleAddActivity}
        onCancel={() => setShowForm(false)}
      />
    </div>
  );
};