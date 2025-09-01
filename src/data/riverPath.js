// River path coordinates for Google Maps polyline
export const riverPath = [
  // Nacimiento en Farallones - El Faro
  { lat: 3.4516, lng: -76.5744 },
  { lat: 3.4509, lng: -76.5721 },
  { lat: 3.4502, lng: -76.5698 },
  
  // Tramo alto
  { lat: 3.4495, lng: -76.5675 },
  { lat: 3.4485, lng: -76.5652 },
  { lat: 3.4475, lng: -76.5629 },
  
  // Tramo medio
  { lat: 3.4465, lng: -76.5606 },
  { lat: 3.4455, lng: -76.5583 },
  { lat: 3.4445, lng: -76.5560 },
  { lat: 3.4435, lng: -76.5537 },
  
  // Tramo bajo - hacia Canal Interceptor Sur
  { lat: 3.4425, lng: -76.5514 },
  { lat: 3.4415, lng: -76.5491 },
  { lat: 3.4405, lng: -76.5468 },
  
  // Desembocadura aproximada
  { lat: 3.4395, lng: -76.5445 }
];

export const mapConfig = {
  center: { lat: 3.4455, lng: -76.5560 }, // Centro aproximado del recorrido
  zoom: 13,
  mapTypeId: 'hybrid'
};

export const tramos = {
  alto: {
    name: 'Tramo Alto',
    center: { lat: 3.4495, lng: -76.5675 },
    description: 'Zona de nacimiento en Farallones - El Faro'
  },
  medio: {
    name: 'Tramo Medio', 
    center: { lat: 3.4455, lng: -76.5560 },
    description: 'Zona de mayor urbanización'
  },
  bajo: {
    name: 'Tramo Bajo',
    center: { lat: 3.4415, lng: -76.5491 },
    description: 'Zona de canalización hacia el Interceptor Sur'
  }
};

// Puntos clave del río con información detallada
export const puntosInteres = {
  elFaro: {
    name: 'El Faro - Farallones de Cali',
    position: { lat: 3.4516, lng: -76.5744 },
    type: 'Nacimiento',
    description: 'Nacimiento del río en el piedemonte de los Farallones de Cali. Agua clara utilizada por moradores locales.',
    icon: '🏔️',
    color: '#0ea5e9'
  },
  tramoSuperior: {
    name: 'Tramo Superior',
    position: { lat: 3.4485, lng: -76.5652 },
    type: 'Recorrido',
    description: 'Zona montañosa donde el agua conserva cierta claridad y calidad.',
    icon: '🌊',
    color: '#10b981'
  },
  zonaUrbana: {
    name: 'Zona Urbana',
    position: { lat: 3.4455, lng: -76.5560 },
    type: 'Zona Crítica',
    description: 'Área donde comienza el impacto de la urbanización y los vertimientos.',
    icon: '🏘️',
    color: '#f59e0b'
  },
  tramoInferior: {
    name: 'Tramo Inferior',
    position: { lat: 3.4415, lng: -76.5491 },
    type: 'Zona Crítica',
    description: 'Zona altamente contaminada antes de convertirse en canal.',
    icon: '⚠️',
    color: '#ef4444'
  },
  canalInterceptor: {
    name: 'Canal Interceptor Sur',
    position: { lat: 3.4395, lng: -76.5445 },
    type: 'Desembocadura',
    description: 'Punto donde el río se convierte en canal y desemboca en el Canal Interceptor Sur.',
    icon: '🚰',
    color: '#8b5cf6'
  }
};