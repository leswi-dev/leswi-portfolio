export type ProjectMedia = {
  src: string;
  alt: string;
  tag: string;
  title: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  challenge: string;
  contribution: string;
  outcome: string;
  coverImage?: string;
  highlights?: string[];
  gallery?: ProjectMedia[];
  isDraft?: boolean;
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: 'ls-interactive-img',
    title: 'LS. Interactive IMG',
    category: 'WordPress Product & UI',
    summary:
      'Plugin dual para WordPress que unifica Mapas Interactivos e Imágenes con Hotspots en un solo estudio visual moderno, rápido y adaptable a cualquier dispositivo.',
    stack: ['WordPress', 'UI/UX', 'JavaScript', 'CSS', 'Elementor'],
    coverImage: '/images/projects/ls-interactive-img/map-mode.png',
    challenge:
      'Muchos sitios web necesitan mostrar ubicaciones en un mapa o explicar las piezas de un producto mediante puntos interactivos, pero suelen depender de herramientas separadas, pesadas o con paneles difíciles de mantener para el cliente.',
    contribution:
      'Diseñé y desarrollé una solución unificada con dos modos seleccionables desde el mismo editor visual: Modo Mapa Interactivo (con navegación superior, zoom fluido y tarjetas de sede) y Modo Imagen Interactiva (con puntos luminosos, fotos de detalle y botones de acción), cuidando la experiencia en escritorio, tablet y móvil.',
    outcome:
      'Un producto visual limpio y versátil que permite alternar entre mapas y despieces de producto en minutos, manteniendo una estética moderna y una interacción fluida en cualquier pantalla.',
    highlights: [
      'Dos experiencias en un solo editor: Mapa Interactivo e Imagen / Diagrama con Hotspots.',
      'Controles flotantes traslúcidos, colores de acento personalizables y adaptación automática a panel inferior en móvil.',
      'Tarjetas interactivas con fotografía de detalle, dirección, teléfono, redes sociales y botones de acción.',
      'Compatible con el editor nativo de WordPress y con Elementor.',
    ],
    gallery: [
      {
        src: '/images/projects/ls-interactive-img/map-mode.png',
        alt: 'Modo Mapa Interactivo de LS. Interactive IMG mostrando la sede de Madrid seleccionada',
        tag: 'Modo Mapa Interactivo',
        title: 'Exploración de sedes con zoom y tarjeta flotante',
        caption:
          'Barra superior de acceso rápido, controles de zoom, marcador activo con halo pulsante y tarjeta de sede con dirección, teléfono, CTA y redes sociales.',
      },
      {
        src: '/images/projects/ls-interactive-img/diagram-lens.png',
        alt: 'Modo Imagen Interactiva mostrando el despiece de una cámara con el lente seleccionado',
        tag: 'Modo Imagen Interactiva · Punto 1',
        title: 'Despiece de producto — Óptica Prime 35mm f/1.4',
        caption:
          'Cada punto abre una tarjeta anclada con fotografía macro de la pieza, descripción clara y enlace directo a sus especificaciones.',
      },
      {
        src: '/images/projects/ls-interactive-img/diagram-grip.png',
        alt: 'Modo Imagen Interactiva mostrando la empuñadura y batería con acento verde',
        tag: 'Modo Imagen Interactiva · Punto 2',
        title: 'Personalización por pieza — Empuñadura & Batería Pro',
        caption:
          'Cada hotspot puede tener su propio color de acento, imagen de detalle y llamada a la acción sin saturar la fotografía principal.',
      },
      {
        src: '/images/projects/ls-interactive-img/studio-editor.png',
        alt: 'Estudio visual de LS. Interactive IMG en WordPress con lienzo interactivo e inspector lateral',
        tag: 'Estudio Visual en WordPress',
        title: 'Gestión intuitiva en pantalla dividida',
        caption:
          'Selector de modo superior, lienzo interactivo para ubicar puntos con clic o arrastre e inspector lateral para personalizar colores, tamaños y contenido.',
      },
    ],
    isDraft: false,
  },
];
