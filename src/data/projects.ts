export type ProjectGroup = 'Plugins' | 'Landing Pages' | 'Corporativas' | 'E-commerce';

export type ProjectMedia = {
  src: string;
  alt: string;
  tag: string;
  title: string;
  caption: string;
};

export type PreviewTheme = {
  bg: string;
  surface: string;
  accent: string;
  ink: string;
  label: string;
};

export type Project = {
  slug: string;
  title: string;
  group: ProjectGroup;
  category: string;
  summary: string;
  stack: string[];
  challenge: string;
  contribution: string;
  outcome: string;
  coverImage?: string;
  previewTheme?: PreviewTheme;
  highlights?: string[];
  gallery?: ProjectMedia[];
  isDraft?: boolean;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
};

export const projectGroups: Array<'Todos' | ProjectGroup> = [
  'Todos',
  'Plugins',
  'Landing Pages',
  'Corporativas',
  'E-commerce',
];

export const projects: Project[] = [
  {
    slug: 'kartopin',
    title: 'Kartopin',
    group: 'Plugins',
    category: 'WordPress Product & UI',
    summary:
      'Plugin de WordPress publicado en el directorio oficial (antes LS. Interactive IMG) que unifica Imágenes con Hotspots y Mapas Interactivos con zoom en un solo estudio visual bilingüe (ES/EN), ligero y adaptable a cualquier dispositivo.',
    stack: ['WordPress', 'JavaScript', 'UI/UX', 'Elementor', 'i18n'],
    coverImage: '/images/projects/kartopin/map-mode.png',
    liveUrl: 'https://wordpress.org/plugins/kartopin/',
    liveLabel: 'Ver en WordPress.org',
    challenge:
      'Muchos sitios web necesitan mostrar ubicaciones en un mapa o explicar las piezas de un producto mediante puntos interactivos, pero suelen depender de herramientas separadas, pesadas o con paneles difíciles de mantener para el cliente.',
    contribution:
      'Diseñé, desarrollé y publiqué Kartopin en WordPress.org (evolución de LS. Interactive IMG) con dos modos desde el mismo editor visual: Modo Mapa Interactivo (barra superior opcional, zoom/pan fluido y tarjetas de sede) y Modo Imagen con Hotspots (puntos luminosos, fotos de detalle y botones de acción), con soporte bilingüe español/inglés y cero dependencias externas.',
    outcome:
      'Un plugin limpio y ligero, disponible en el directorio oficial de WordPress, que permite alternar entre mapas y despieces de producto en minutos sin perder las coordenadas de los marcadores, compatible con cualquier pantalla.',
    highlights: [
      'Dos experiencias en un solo editor: Mapa Interactivo con zoom/pan e Imagen / Diagrama con Hotspots.',
      'Controles flotantes traslúcidos, barra superior opcional en modo mapa, colores de acento personalizables y panel inferior en móvil.',
      'Internacionalización completa en inglés y español (text domain kartopin), 100% Vanilla JS y carga bajo demanda.',
      'Compatible con Gutenberg, Editor Clásico ([kartopin id="..."]) y widget nativo de Elementor.',
    ],
    gallery: [
      {
        src: '/images/projects/kartopin/map-mode.png',
        alt: 'Modo Mapa Interactivo de Kartopin mostrando la ubicación Harbor Tech Hub seleccionada',
        tag: 'Modo Mapa Interactivo',
        title: 'Exploración de ubicaciones con zoom y tarjeta flotante',
        caption:
          'Barra superior traslúcida de acceso rápido, controles de zoom/reinicio, marcadores activos con halo pulsante y tarjeta con dirección, teléfono, CTA y redes sociales.',
      },
      {
        src: '/images/projects/kartopin/hotspot-mode.jpg',
        alt: 'Modo Imagen con Hotspots de Kartopin sobre un loft arquitectónico con la tarjeta Modular Linen Lounge Sofa abierta',
        tag: 'Modo Imagen con Hotspots',
        title: 'Interior interactivo con tarjetas ancladas inteligentes',
        caption:
          'Hotspots concéntricos con colores personalizables que abren una tarjeta anti-recorte con fotografía de detalle, descripción y botón de acción.',
      },
      {
        src: '/images/projects/kartopin/studio-map.png',
        alt: 'Estudio visual de Kartopin en WordPress configurado en modo Mapa Interactivo',
        tag: 'Estudio Visual · Modo Mapa',
        title: 'Editor en pantalla dividida con shortcode listo para copiar',
        caption:
          'Selector superior de modo, lienzo drag-and-drop para ubicar pines, control para mostrar u ocultar la barra superior y tamaño por dispositivo (escritorio, tablet y móvil).',
      },
      {
        src: '/images/projects/kartopin/studio-hotspot.jpg',
        alt: 'Estudio visual de Kartopin en WordPress configurado en modo Imagen con Hotspots',
        tag: 'Estudio Visual · Modo Hotspots',
        title: 'Personalización de activación, colores y puntos por pantalla',
        caption:
          'Alterna entre activación por Hover + Clic o Solo Clic, define paletas de acento y gestiona hotspots ilimitados sin perder las coordenadas al cambiar de modo.',
      },
    ],
    isDraft: false,
  },

  // === 4 LANDING PAGES (2 CON THREE.JS / WEBGL) ===
  {
    slug: 'aura-audio',
    title: 'Aura One — Audio 3D',
    group: 'Landing Pages',
    category: 'Landing · Three.js 3D & Producto',
    summary:
      'Lanzamiento interactivo de auriculares inalámbricos flagship con escena 3D en Three.js, acabados intercambiables en tiempo real y fotografía macro de estudio.',
    stack: ['Three.js', 'WebGL', 'JavaScript', 'CSS3', 'Product UI'],
    coverImage: '/demos/aura-audio/images/hero-headphones.jpg',
    liveUrl: '/demos/aura-audio/',
    challenge:
      'Lograr el nivel de impacto visual de un lanzamiento de hardware premium (estilo Apple / Bang & Olufsen) directamente en el navegador sin sacrificar rendimiento.',
    contribution:
      'Integré una escena 3D interactiva en Three.js con iluminación PBR y selector de acabados en vivo (Titanio Oscuro, Plata Cepillada, Arena Cálida), combinada con comparador de cancelación de ruido y panel de reserva.',
    outcome:
      'Experiencia de lanzamiento inmersiva y fluida que eleva la percepción de marca desde el primer segundo.',
    highlights: [
      'Escena 3D interactiva en Three.js con rotación táctil y materiales PBR.',
      'Selector de 3 acabados que actualiza la iluminación y el modelo 3D al instante.',
      'Comparador interactivo de Cancelación Activa (-46 dB) vs Modo Transparencia.',
    ],
    isDraft: false,
  },
  {
    slug: 'vortex-ai',
    title: 'Vortex AI — WhatsApp & CRM',
    group: 'Landing Pages',
    category: 'Landing · WebGL & Automatización IA',
    summary:
      'Landing SaaS con fondo WebGL en Three.js y simulador real de asistente con IA para WhatsApp, agenda de citas y sincronización CRM para negocios.',
    stack: ['Three.js', 'WebGL', 'IA & CRM', 'JavaScript', 'SaaS UI'],
    liveUrl: '/demos/vortex-ai/',
    previewTheme: {
      bg: '#06080d',
      surface: '#0f1420',
      accent: '#38bdf8',
      ink: '#f8fafc',
      label: 'vortexai.demo',
    },
    challenge:
      'Demostrar el valor real de automatizar atención por WhatsApp y CRM sin recurrir a promesas abstractas ni dashboards falsos.',
    contribution:
      'Construí un campo de partículas interactivo en Three.js/WebGL acompañado de un simulador vivo de WhatsApp + CRM con 3 escenarios cotidianos (Clínica, Inmobiliaria y E-commerce).',
    outcome:
      'Landing de producto clara y moderna pensada para convertir negocios interesados en automatización e IA.',
    highlights: [
      'Malla de partículas WebGL en Three.js reactiva al cursor y respetuosa con prefers-reduced-motion.',
      'Simulador vivo de conversación en WhatsApp sincronizado con pipeline CRM.',
      'Planes de precios con selector mensual y anual.',
    ],
    isDraft: false,
  },
  {
    slug: 'bocado-app',
    title: 'Bocado — Comida Saludable',
    group: 'Landing Pages',
    category: 'Landing · Alimentación & Suscripción',
    summary:
      'Landing editorial de meal prep semanal a domicilio con fotografía gastronómica real, planificador interactivo de menú y cálculo de macros en vivo.',
    stack: ['Editorial UI', 'HTML5', 'CSS3', 'JavaScript'],
    coverImage: '/demos/bocado-app/images/hero-bowls.jpg',
    liveUrl: '/demos/bocado-app/',
    challenge:
      'Diferenciar un servicio cotidiano de comida saludable a domicilio con una dirección de arte cálida y apetecible, alejada de las plantillas genéricas.',
    contribution:
      'Diseñé una experiencia editorial luminosa en crema y oliva con planificador semanal por objetivo (Equilibrio, Alto en Proteína, Vegetariano), cálculo de calorías/proteína y verificador de zona de entrega.',
    outcome:
      'Landing cálida y directa que facilita configurar el plan semanal en menos de un minuto.',
    highlights: [
      'Fotografía editorial real y tipografía serif/sans de revista gastronómica.',
      'Planificador interactivo de menú semanal con macros y precio en vivo.',
      'Verificador de código postal para cobertura de entrega.',
    ],
    isDraft: false,
  },
  {
    slug: 'lumina-dental',
    title: 'Lúmina Dental Studio',
    group: 'Landing Pages',
    category: 'Landing · Salud & Estética',
    summary:
      'Landing boutique para clínica dental estética y diseño de sonrisa con dirección editorial cálida, explorador de tratamientos y agenda de valoración.',
    stack: ['Editorial UI', 'HTML5', 'CSS3', 'JavaScript', 'Booking UX'],
    coverImage: '/demos/lumina-dental/images/clinic-lounge.jpg',
    liveUrl: '/demos/lumina-dental/',
    challenge:
      'Romper la frialdad habitual de las webs médicas y transmitir calma, cercanía y confianza para tratamientos dentales estéticos.',
    contribution:
      'Combiné fotografía arquitectónica y retrato editorial natural con un explorador de tratamientos y un agendador interactivo de primera valoración con confirmación instantánea.',
    outcome:
      'Página de captación serena y de alto nivel para clínicas privadas y especialistas.',
    highlights: [
      'Dirección de arte cálida en lino, espresso y salvia sin clichés hospitalarios.',
      'Explorador interactivo de tratamientos con duración y visitas estimadas.',
      'Reserva de valoración con selección de fecha y horario.',
    ],
    isDraft: false,
  },

  // === 3 CORPORATIVAS MULTIPÁGINA (4 PÁGINAS CADA UNA) ===
  {
    slug: 'altamira-inmobiliaria',
    title: 'Altamira Real Estate',
    group: 'Corporativas',
    category: 'Corporativa Multipágina · Inmobiliaria',
    summary:
      'Sitio corporativo real de 4 páginas (Inicio, Propiedades, Nosotros y Contacto) para firma inmobiliaria, con directorio filtrable y agenda de visitas.',
    stack: ['Multipágina', 'Real Estate UI', 'HTML5', 'CSS3', 'JavaScript'],
    coverImage: '/demos/altamira-inmobiliaria/images/hero-villa.jpg',
    liveUrl: '/demos/altamira-inmobiliaria/',
    challenge:
      'Estructurar una web inmobiliaria completa con navegación real entre secciones, catálogo filtrable de propiedades y captación de visitas privadas.',
    contribution:
      'Desarrollé 4 páginas conectadas (Inicio, Propiedades con filtros por tipo/operación y modal de ficha, Nosotros con equipo asesor, y Contacto con agendador de visita/valoración).',
    outcome:
      'Sitio corporativo integral con arquitectura real de agencia inmobiliaria.',
    highlights: [
      '4 páginas completas navegables: Inicio, Propiedades, Nosotros y Contacto.',
      'Directorio filtrable por tipo de inmueble y operación (Venta / Alquiler).',
      'Modal de detalle de propiedad y formulario de valoración.',
    ],
    isDraft: false,
  },
  {
    slug: 'vitalia-clinica',
    title: 'Centro Médico Vitalia',
    group: 'Corporativas',
    category: 'Corporativa Multipágina · Clínica Privada',
    summary:
      'Portal corporativo de 4 páginas (Inicio, Especialidades, Equipo Médico y Citas) para centro médico multiespecialidad con agendador paso a paso.',
    stack: ['Multipágina', 'Healthcare UI', 'HTML5', 'CSS3', 'JavaScript'],
    coverImage: '/demos/vitalia-clinica/images/hero-clinic.jpg',
    liveUrl: '/demos/vitalia-clinica/',
    challenge:
      'Organizar información clínica diversa (8 especialidades, cuadro médico, seguros y citas) en un portal claro, humano y fácil de navegar para cualquier paciente.',
    contribution:
      'Construí 4 páginas enlazadas con buscador de especialidades, directorio filtrable de especialistas y un agendador de citas que genera código de confirmación.',
    outcome:
      'Web institucional de salud completa, accesible y lista para atención al paciente.',
    highlights: [
      '4 páginas navegables: Inicio, Especialidades, Equipo Médico y Citas.',
      'Buscador en vivo de 8 especialidades y filtro de doctores.',
      'Agendador interactivo de citas con selección de especialidad, médico y horario.',
    ],
    isDraft: false,
  },
  {
    slug: 'cimenta-constructora',
    title: 'Cimenta Arquitectura',
    group: 'Corporativas',
    category: 'Corporativa Multipágina · Construcción',
    summary:
      'Web corporativa de 4 páginas (Inicio, Proyectos, Servicios y Contacto) para estudio de arquitectura y construcción, con estimador interactivo de obra.',
    stack: ['Multipágina', 'Architecture UI', 'HTML5', 'CSS3', 'JavaScript'],
    coverImage: '/demos/cimenta-constructora/images/hero-loft.jpg',
    liveUrl: '/demos/cimenta-constructora/',
    challenge:
      'Presentar tanto la sensibilidad estética de un estudio de arquitectura como la solidez técnica de una constructora llave en mano.',
    contribution:
      'Desarrollé 4 páginas completas con galería filtrable de obras y modal de dossier, página de servicios con estimador orientativo por m² y formulario de presupuesto.',
    outcome:
      'Portal corporativo editorial que conecta portafolio de obra con captación comercial.',
    highlights: [
      '4 páginas navegables: Inicio, Proyectos, Servicios y Contacto.',
      'Catálogo filtrable de proyectos con dossier técnico en modal.',
      'Estimador interactivo de presupuesto y plazo según tipo de obra y m².',
    ],
    isDraft: false,
  },

  // === 3 E-COMMERCE MULTIPÁGINA (4 PÁGINAS + CARRITO + PASARELA DE PAGO) ===
  {
    slug: 'novatech-store',
    title: 'NovaTech Store',
    group: 'E-commerce',
    category: 'E-commerce Multipágina · Tecnología',
    summary:
      'Tienda online completa de 4 páginas (Inicio, Tienda, Producto y Checkout con pasarela de pago), fotografía real de estudio, carrito persistente y cupón LESWI10.',
    stack: ['E-commerce', 'Multipágina', 'Checkout UI', 'LocalStorage', 'JavaScript'],
    coverImage: '/demos/novatech-store/images/camera.jpg',
    liveUrl: '/demos/novatech-store/',
    challenge:
      'Replicar un flujo real de comercio electrónico moderno: catálogo con búsqueda y ordenación, página de producto con variantes, carrito persistente entre páginas y checkout completo.',
    contribution:
      'Construí 4 páginas sincronizadas mediante estado persistente en localStorage, carrito lateral deslizable, ficha de producto dinámica por URL y pasarela de pago (Tarjeta, PayPal, Apple Pay) con cupón LESWI10.',
    outcome:
      'Experiencia de compra fluida de principio a fin con recibo de confirmación de pedido.',
    highlights: [
      '4 páginas reales: Inicio, Tienda con filtros/búsqueda, Producto (?id=) y Checkout.',
      'Carrito persistente entre páginas con control de cantidades y envío gratis.',
      'Pasarela de pago simulada (Tarjeta, PayPal, Apple Pay) + cupón LESWI10 (-10%).',
    ],
    isDraft: false,
  },
  {
    slug: 'veloce-sneakers',
    title: 'Veloce Sneakers',
    group: 'E-commerce',
    category: 'E-commerce Multipágina · Zapatillas',
    summary:
      'Tienda urbana de zapatillas en 4 páginas (Inicio, Tienda, Producto y Checkout) con selector de tallas US, cambio de color en vivo, carrito y cupón VELOCE15.',
    stack: ['E-commerce', 'Multipágina', 'Checkout UI', 'LocalStorage', 'JavaScript'],
    liveUrl: '/demos/veloce-sneakers/',
    previewTheme: {
      bg: '#f3f4f6',
      surface: '#ffffff',
      accent: '#16a34a',
      ink: '#0e0f11',
      label: 'velocesneakers.demo',
    },
    challenge:
      'Crear una tienda de calzado urbano con filtros reales por categoría y talla, variantes visuales y un proceso de pago rápido.',
    contribution:
      'Implementé catálogo filtrable por disciplina y talla, ficha de producto con cambio de colorway en vivo y validación de talla obligatoria, carrito persistente y checkout con pasarela de pago.',
    outcome:
      'Tienda D2C completa lista para marcas de moda, calzado y streetwear.',
    highlights: [
      '4 páginas reales: Inicio, Tienda, Página de Producto y Checkout.',
      'Selector de tallas US 7–12 y cambio de colores en tiempo real.',
      'Pasarela de pago (Tarjeta, PayPal, Apple Pay) + cupón VELOCE15 (-15%).',
    ],
    isDraft: false,
  },
  {
    slug: 'brava-cafe',
    title: 'Brava Café & Accesorios',
    group: 'E-commerce',
    category: 'E-commerce Multipágina · Café de Especialidad',
    summary:
      'Tienda de tostaduría y cafeteras en 4 páginas (Inicio, Tienda, Producto y Checkout) con suscripción mensual -15%, selector de molienda y pasarela de pago.',
    stack: ['E-commerce', 'Suscripciones', 'Multipágina', 'Checkout UI', 'JavaScript'],
    coverImage: '/demos/brava-cafe/images/hero-coffee.jpg',
    liveUrl: '/demos/brava-cafe/',
    challenge:
      'Integrar compra única y suscripción recurrente (-15%) junto con opciones de molienda en un flujo e-commerce multipágina claro y cálido.',
    contribution:
      'Diseñé 4 páginas conectadas con fotografía editorial de espresso, conmutador global de suscripción, ficha de producto con notas de cata y molienda, carrito persistente y checkout con cupón CAFE10.',
    outcome:
      'Tienda D2C especializada con flujo completo hasta la confirmación del pedido.',
    highlights: [
      '4 páginas reales: Inicio, Tienda, Página de Producto y Checkout.',
      'Conmutador Compra única vs Suscripción (-15%) y selector de molienda.',
      'Carrito persistente y pasarela de pago con cupón CAFE10 (-10%).',
    ],
    isDraft: false,
  },
];
