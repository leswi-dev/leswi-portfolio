export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  challenge: string;
  contribution: string;
  outcome: string;
  liveUrl?: string;
  repoUrl?: string;
};

// Datos iniciales orientativos: revisa cada caso antes de publicarlo.
export const projects: Project[] = [
  {
    slug: 'questie',
    title: 'Cuestionario',
    category: 'Frontend & UI',
    summary: 'Componentes de interfaz responsivos y personalizados para un entorno WordPress.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Elementor'],
    challenge: 'Documentar aquí el requerimiento original y los límites del diseño.',
    contribution: 'Detallar los componentes que implementaste y las decisiones de adaptación responsive.',
    outcome: 'Agregar capturas, pruebas y resultados verificables con autorización.',
  },
  {
    slug: 'interactive-wheel',
    title: 'LESWI Interactive Wheel',
    category: 'Interactive Development',
    summary: 'Interacciones y componentes personalizados con JavaScript y SVG.',
    stack: ['JavaScript', 'SVG', 'WordPress'],
    challenge: 'Explicar el comportamiento interactivo que debía resolverse.',
    contribution: 'Describir tu participación en la lógica, estructura e interfaz.',
    outcome: 'Añadir una demo funcional o un video autorizado de la interacción.',
  },
  {
    slug: 'web-imp',
    title: 'Implementación Web',
    category: 'WordPress Development',
    summary: 'Arquitectura de contenido dinámico e implementación de soluciones WordPress.',
    stack: ['WordPress', 'JetEngine', 'Elementor'],
    challenge: 'Explicar los requerimientos de contenido y administración.',
    contribution: 'Documentar las estructuras de datos, consultas e integraciones que realizaste.',
    outcome: 'Agregar resultados concretos sin compartir datos privados.',
  },
  {
    slug: 'hero-intro-loader',
    title: 'Hero Intro Loader',
    category: 'WordPress Plugin',
    summary: 'Comportamientos de presentación y personalización de funcionalidades web.',
    stack: ['WordPress', 'PHP', 'JavaScript'],
    challenge: 'Describir el problema que resuelve el componente.',
    contribution: 'Detallar arquitectura, interfaz y ajustes propios.',
    outcome: 'Mostrar la funcionalidad en una demo segura.',
  },
];
