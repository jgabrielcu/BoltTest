// localStorage utilities for data persistence
const STORAGE_KEY = 'canaveralejo_activities';

export const storage = {
  saveActivities(activities) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
      return true;
    } catch (error) {
      console.error('Error saving activities:', error);
      return false;
    }
  },
  
  loadActivities() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading activities:', error);
      return null;
    }
  },
  
  exportData() {
    const activities = this.loadActivities();
    if (!activities) return null;
    
    const exportData = {
      activities,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    
    return JSON.stringify(exportData, null, 2);
  },
  
  importData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (data.activities && Array.isArray(data.activities)) {
        this.saveActivities(data.activities);
        return { success: true, count: data.activities.length };
      }
      return { success: false, error: 'Formato de datos inválido' };
    } catch (error) {
      return { success: false, error: 'Error al procesar el archivo JSON' };
    }
  }
};