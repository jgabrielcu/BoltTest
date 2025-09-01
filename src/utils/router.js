// Simple hash router for navigation
export class HashRouter {
  constructor() {
    this.routes = new Map();
    this.currentRoute = '/';
    this.listeners = new Set();
    
    window.addEventListener('hashchange', () => {
      this.handleRouteChange();
    });
    
    // Handle initial route
    this.handleRouteChange();
  }
  
  addRoute(path, component) {
    this.routes.set(path, component);
  }
  
  navigate(path) {
    window.location.hash = path;
  }
  
  getCurrentRoute() {
    return this.currentRoute;
  }
  
  handleRouteChange() {
    const hash = window.location.hash.slice(1) || '/';
    this.currentRoute = hash;
    this.notifyListeners(hash);
  }
  
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  
  notifyListeners(route) {
    this.listeners.forEach(listener => listener(route));
  }
}

export const router = new HashRouter();