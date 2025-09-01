// Initial activities seed data
export const seedActivities = [
  // Conservación
  {
    id: 'conservacion-1',
    title: 'Reducir el uso de plásticos de un solo uso en el día a día',
    notes: '',
    category: 'conservacion',
    completed: false,
    createdAt: Date.now()
  },
  {
    id: 'conservacion-2',
    title: 'Recoger un desecho al día',
    notes: '',
    category: 'conservacion',
    completed: false,
    createdAt: Date.now()
  },
  {
    id: 'conservacion-3',
    title: 'Participar en una jornada de limpieza comunitaria del río',
    notes: '',
    category: 'conservacion',
    completed: false,
    createdAt: Date.now()
  },
  {
    id: 'conservacion-4',
    title: 'Sembrar un árbol cerca de la cuenca',
    notes: '',
    category: 'conservacion',
    completed: false,
    createdAt: Date.now()
  },
  
  // Educación
  {
    id: 'educacion-1',
    title: 'Ver un video sobre la historia del Río Cañaveralejo',
    notes: '',
    category: 'educacion',
    completed: false,
    createdAt: Date.now()
  },
  {
    id: 'educacion-2',
    title: 'Leer una infografía sobre la fauna y flora que dependen del río',
    notes: '',
    category: 'educacion',
    completed: false,
    createdAt: Date.now()
  },
  {
    id: 'educacion-3',
    title: 'Compartir en redes sociales información sobre el cuidado de los ríos',
    notes: '',
    category: 'educacion',
    completed: false,
    createdAt: Date.now()
  },
  {
    id: 'educacion-4',
    title: 'Asistir a una charla o taller universitario sobre sostenibilidad',
    notes: '',
    category: 'educacion',
    completed: false,
    createdAt: Date.now()
  },
  
  // Comunitarias
  {
    id: 'comunitarias-1',
    title: 'Invitar a un amigo o familiar a unirse a una jornada ambiental',
    notes: '',
    category: 'comunitarias',
    completed: false,
    createdAt: Date.now()
  },
  {
    id: 'comunitarias-2',
    title: 'Unirse a un grupo estudiantil o comunitario de protección ambiental',
    notes: '',
    category: 'comunitarias',
    completed: false,
    createdAt: Date.now()
  },
  {
    id: 'comunitarias-3',
    title: 'Participar en campañas de reforestación',
    notes: '',
    category: 'comunitarias',
    completed: false,
    createdAt: Date.now()
  }
];

export const categories = {
  conservacion: {
    name: 'Conservación',
    description: 'Actividades de conservación y cuidado del río',
    emoji: '🌱'
  },
  educacion: {
    name: 'Educación',
    description: 'Actividades educativas y de concienciación',
    emoji: '📚'
  },
  comunitarias: {
    name: 'Comunitarias',
    description: 'Actividades de participación comunitaria',
    emoji: '🤝'
  }
};