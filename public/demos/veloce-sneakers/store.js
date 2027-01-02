/* ==========================================================================
   VELOCE SNEAKERS — Shared Catalog, Dynamic SVG Studio & Persistent Cart
   Storage Key: veloce_cart_v1
   ========================================================================== */

(function (window) {
  'use strict';

  const CART_KEY = 'veloce_cart_v1';
  const PROMO_KEY = 'veloce_promo_v1';
  const VALID_PROMO = 'VELOCE15';
  const PROMO_RATE = 0.15;
  const FREE_SHIPPING_THRESHOLD = 140;

  const VELOCE_PRODUCTS = [
    {
      id: 'veloce-strider-01',
      name: 'Veloce Strider 01',
      category: 'Running',
      price: 168,
      tagline: 'Entrenamiento diario · Espuma AeroPulse™',
      description:
        'Diseñada para acumular kilómetros sin fatiga. Combina una mediasuela de doble densidad AeroPulse™ con malla técnica transpirable y un talón biselado que suaviza cada aterrizaje en asfalto.',
      tag: 'Drop 01',
      tagType: 'tag-accent',
      rating: 4.9,
      reviewCount: 142,
      silhouette: 'runner',
      sizes: [
        { size: 'US 7', inStock: true },
        { size: 'US 8', inStock: true },
        { size: 'US 9', inStock: true },
        { size: 'US 10', inStock: true },
        { size: 'US 11', inStock: true },
        { size: 'US 12', inStock: false }
      ],
      colorways: [
        {
          id: 'volt-chalk',
          name: 'Chalk / Volt',
          swatch: '#16a34a',
          primary: '#f8fafc',
          secondary: '#1e2228',
          accent: '#16a34a',
          sole: '#ffffff',
          outsole: '#0e0f11',
          lace: '#0e0f11',
          lining: '#16a34a'
        },
        {
          id: 'pitch-slate',
          name: 'Pitch / Grafito',
          swatch: '#18181b',
          primary: '#1f2329',
          secondary: '#3a404a',
          accent: '#4ade80',
          sole: '#e5e7eb',
          outsole: '#0e0f11',
          lace: '#111317',
          lining: '#0e0f11'
        },
        {
          id: 'cobalt-ice',
          name: 'Cobalto / Hielo',
          swatch: '#2563eb',
          primary: '#e2e8f0',
          secondary: '#1d4ed8',
          accent: '#0ea5e9',
          sole: '#ffffff',
          outsole: '#0f172a',
          lace: '#1e3a8a',
          lining: '#1d4ed8'
        }
      ],
      specs: {
        peso: '248 g (US 9)',
        drop: '8 mm',
        amortiguacion: 'Espuma AeroPulse™ nitrógeno-inyectada',
        capellada: 'Malla engineered knit 3D sin costuras',
        terreno: 'Asfalto · Pista · Cinta'
      },
      materialsText:
        'Capellada de punto técnico con 42% poliéster reciclado posconsumo, refuerzos termosellados en zona media y plantilla anatómica OrthoLite® extraíble.',
      cushioningText:
        'Mediasuela AeroPulse™ con retorno de energía del 78% y placa estabilizadora de nylon en el mediopié para transiciones rápidas y estables.',
      reviews: [
        {
          author: 'Mateo R.',
          meta: 'Talla US 10 · Compra verificada',
          rating: 5,
          text: 'Llevo 180 km con ellas y la espuma sigue igual de reactiva. El ajuste en el talón es impecable desde el primer día.'
        },
        {
          author: 'Camila V.',
          meta: 'Talla US 8 · Compra verificada',
          rating: 5,
          text: 'Súper ligeras y ventiladas. Las uso tanto para tiradas de 10K como para caminar todo el día por la ciudad.'
        },
        {
          author: 'Diego M.',
          meta: 'Talla US 9 · Compra verificada',
          rating: 4,
          text: 'Excelente tracción incluso con asfalto húmedo. Recomiendo pedir tu talla habitual US.'
        }
      ]
    },
    {
      id: 'veloce-metro-94',
      name: 'Veloce Metro 94',
      category: 'Urbano',
      price: 135,
      tagline: 'Silueta baja · Gamuza técnica y suela goma',
      description:
        'Inspirada en los archivos noventeros de skate y cultura urbana. Paneles superpuestos en gamuza vegana cepillada, cuello de perfil bajo y suela de caucho natural de alta resistencia.',
      tag: 'Más vendido',
      tagType: 'tag-new',
      rating: 4.8,
      reviewCount: 218,
      silhouette: 'urban',
      sizes: [
        { size: 'US 7', inStock: true },
        { size: 'US 8', inStock: true },
        { size: 'US 9', inStock: true },
        { size: 'US 10', inStock: true },
        { size: 'US 11', inStock: true },
        { size: 'US 12', inStock: true }
      ],
      colorways: [
        {
          id: 'bone-gum',
          name: 'Hueso / Caucho',
          swatch: '#d6cfc2',
          primary: '#ebe6dc',
          secondary: '#c8bfb0',
          accent: '#16a34a',
          sole: '#f5f2eb',
          outsole: '#a16207',
          lace: '#ffffff',
          lining: '#27272a'
        },
        {
          id: 'obsidian-chalk',
          name: 'Obsidiana / Blanco',
          swatch: '#0e0f11',
          primary: '#18181b',
          secondary: '#3f3f46',
          accent: '#ffffff',
          sole: '#f4f4f5',
          outsole: '#18181b',
          lace: '#ffffff',
          lining: '#09090b'
        },
        {
          id: 'forest-cream',
          name: 'Bosque / Crema',
          swatch: '#15803d',
          primary: '#f4f1ea',
          secondary: '#166534',
          accent: '#15803d',
          sole: '#fafaf9',
          outsole: '#854d0e',
          lace: '#f4f1ea',
          lining: '#14532d'
        }
      ],
      specs: {
        peso: '315 g (US 9)',
        drop: '4 mm',
        amortiguacion: 'Plantilla EVA de doble capa con cápsula en talón',
        capellada: 'Micro-gamuza premium + lona ripstop',
        terreno: 'Ciudad · Uso diario'
      },
      materialsText:
        'Paneles de gamuza sintética de grano fino con costuras reforzadas en la puntera y forro interior de algodón peinado transpirable.',
      cushioningText:
        'Construcción cupsole cosida 360° con inserto de espuma de impacto bajo el talón para jornadas largas de pie.',
      reviews: [
        {
          author: 'Sofía L.',
          meta: 'Talla US 7 · Compra verificada',
          rating: 5,
          text: 'Combinan con absolutamente todo. La suela color caucho en persona se ve increíble y no pesan nada.'
        },
        {
          author: 'Andrés P.',
          meta: 'Talla US 11 · Compra verificada',
          rating: 5,
          text: 'Acabados de galería. Llevo tres meses usándolas casi a diario y la gamuza se mantiene impecable.'
        },
        {
          author: 'Lucía G.',
          meta: 'Talla US 8 · Compra verificada',
          rating: 4,
          text: 'Muy cómodas desde el primer uso, cero rozaduras en el talón.'
        }
      ]
    },
    {
      id: 'veloce-terra-ridge',
      name: 'Veloce Terra Ridge',
      category: 'Trail',
      price: 185,
      tagline: 'Tracción 4.5 mm · Malla hidrofóbica Ripstop',
      description:
        'Construida para senderos técnicos, roca húmeda y cambios bruscos de clima. Tacos multidireccionales TerraGrip™ de 4.5 mm, puntera blindada en TPU y membrana repelente al agua.',
      tag: 'All-Terrain',
      tagType: '',
      rating: 4.9,
      reviewCount: 96,
      silhouette: 'trail',
      sizes: [
        { size: 'US 7', inStock: false },
        { size: 'US 8', inStock: true },
        { size: 'US 9', inStock: true },
        { size: 'US 10', inStock: true },
        { size: 'US 11', inStock: true },
        { size: 'US 12', inStock: true }
      ],
      colorways: [
        {
          id: 'moss-carbon',
          name: 'Musgo / Carbón',
          swatch: '#3f6212',
          primary: '#4d5d44',
          secondary: '#262b24',
          accent: '#22c55e',
          sole: '#d6d3d1',
          outsole: '#1c1917',
          lace: '#22c55e',
          lining: '#1c1917'
        },
        {
          id: 'sandstone-rust',
          name: 'Arenisca / Óxido',
          swatch: '#c2410c',
          primary: '#d6c7b2',
          secondary: '#57534e',
          accent: '#ea580c',
          sole: '#e7e5e4',
          outsole: '#292524',
          lace: '#9a3412',
          lining: '#44403c'
        },
        {
          id: 'stealth-black',
          name: 'Stealth / Humo',
          swatch: '#111827',
          primary: '#1f2937',
          secondary: '#111827',
          accent: '#9ca3af',
          sole: '#374151',
          outsole: '#030712',
          lace: '#4b5563',
          lining: '#111827'
        }
      ],
      specs: {
        peso: '292 g (US 9)',
        drop: '6 mm',
        amortiguacion: 'EVA comprimida + placa anti-rocas RockShield',
        capellada: 'Ripstop hidrofóbico + guardabarros TPU 360°',
        terreno: 'Trail técnico · Barro · Grava'
      },
      materialsText:
        'Tejido ripstop resistente a desgarros con tratamiento DWR libre de PFC y cordones de ajuste rápido con bolsillo en la lengüeta.',
      cushioningText:
        'Mediasuela de perfil medio que protege contra piedras afiladas sin perder sensibilidad en descensos pronunciados.',
      reviews: [
        {
          author: 'Javier T.',
          meta: 'Talla US 10 · Compra verificada',
          rating: 5,
          text: 'Las probé en sendero mojado con barro y no resbalaron ni una sola vez. La puntera protege muchísimo.'
        },
        {
          author: 'Elena S.',
          meta: 'Talla US 8 · Compra verificada',
          rating: 5,
          text: 'Estética gorpcore brutal y rendimiento real en montaña. Secan rapidísimo.'
        },
        {
          author: 'Marco D.',
          meta: 'Talla US 11 · Compra verificada',
          rating: 5,
          text: 'Muy estables en bajadas técnicas. El colorway Musgo / Carbón es un diez.'
        }
      ]
    },
    {
      id: 'veloce-tempo-carbon',
      name: 'Veloce Tempo Carbon',
      category: 'Running',
      price: 215,
      tagline: 'Competición · Placa de carbono completa',
      description:
        'Nuestra zapatilla más rápida. Geometría rocker agresiva, espuma supercrítica PEBAX y placa de fibra de carbono de longitud completa diseñada para romper marcas en 10K, media maratón y maratón.',
      tag: 'Pro Lab',
      tagType: 'tag-accent',
      rating: 4.9,
      reviewCount: 74,
      silhouette: 'racer',
      sizes: [
        { size: 'US 7', inStock: true },
        { size: 'US 8', inStock: true },
        { size: 'US 9', inStock: true },
        { size: 'US 10', inStock: true },
        { size: 'US 11', inStock: false },
        { size: 'US 12', inStock: true }
      ],
      colorways: [
        {
          id: 'emerald-pulse',
          name: 'Esmeralda / Blanco',
          swatch: '#16a34a',
          primary: '#ffffff',
          secondary: '#0e0f11',
          accent: '#16a34a',
          sole: '#f3f4f6',
          outsole: '#16a34a',
          lace: '#16a34a',
          lining: '#0e0f11'
        },
        {
          id: 'crimson-aero',
          name: 'Carmesí / Carbono',
          swatch: '#e11d48',
          primary: '#fff1f2',
          secondary: '#18181b',
          accent: '#e11d48',
          sole: '#ffffff',
          outsole: '#0e0f11',
          lace: '#e11d48',
          lining: '#18181b'
        },
        {
          id: 'solar-ink',
          name: 'Negro / Volt',
          swatch: '#0e0f11',
          primary: '#141619',
          secondary: '#272b33',
          accent: '#84cc16',
          sole: '#f8fafc',
          outsole: '#0e0f11',
          lace: '#84cc16',
          lining: '#141619'
        }
      ],
      specs: {
        peso: '196 g (US 9)',
        drop: '8 mm',
        amortiguacion: 'PEBAX SuperFoam + placa 100% fibra de carbono',
        capellada: 'Monofilamento translúcido ultraligero',
        terreno: 'Competición · Series rápidas'
      },
      materialsText:
        'Upper de monofilamento vapor-mesh con lengüeta fina microperforada que reduce el peso al mínimo manteniendo sujeción a ritmos sub 3:45/km.',
      cushioningText:
        'Perfil de 39 mm en talón / 31 mm en antepié legal para competición oficial, con propulsión elástica inmediata.',
      reviews: [
        {
          author: 'Carlos H.',
          meta: 'Talla US 9 · Compra verificada',
          rating: 5,
          text: 'Bajé 4 minutos mi marca en media maratón. Se sienten livianas como una pluma y empujan muchísimo.'
        },
        {
          author: 'Valeria N.',
          meta: 'Talla US 8 · Compra verificada',
          rating: 5,
          text: 'La estabilidad en curvas es mejor que otras zapatillas con carbono que he probado.'
        },
        {
          author: 'Sebastián K.',
          meta: 'Talla US 10 · Compra verificada',
          rating: 5,
          text: 'Diseño limpio y agresivo. Valen cada dólar para día de carrera.'
        }
      ]
    },
    {
      id: 'veloce-court-88',
      name: 'Veloce Court 88',
      category: 'Clásico',
      price: 128,
      tagline: 'Herencia de cancha · Cuero sintético liso',
      description:
        'Minimalismo atemporal nacido en las pistas de tenis de 1988. Puntera microperforada, cuello acolchado de tacto suave y líneas limpias que elevan cualquier look diario.',
      tag: 'Archivo',
      tagType: '',
      rating: 4.7,
      reviewCount: 164,
      silhouette: 'classic',
      sizes: [
        { size: 'US 7', inStock: true },
        { size: 'US 8', inStock: true },
        { size: 'US 9', inStock: true },
        { size: 'US 10', inStock: false },
        { size: 'US 11', inStock: true },
        { size: 'US 12', inStock: true }
      ],
      colorways: [
        {
          id: 'triple-white-green',
          name: 'Blanco / Verde Club',
          swatch: '#16a34a',
          primary: '#ffffff',
          secondary: '#e5e7eb',
          accent: '#16a34a',
          sole: '#f9fafb',
          outsole: '#d1d5db',
          lace: '#ffffff',
          lining: '#16a34a'
        },
        {
          id: 'chalk-navy',
          name: 'Tiza / Marino',
          swatch: '#1e3a8a',
          primary: '#f8fafc',
          secondary: '#cbd5e1',
          accent: '#1e3a8a',
          sole: '#f1f5f9',
          outsole: '#1e293b',
          lace: '#ffffff',
          lining: '#1e3a8a'
        },
        {
          id: 'triple-noir',
          name: 'Triple Negro',
          swatch: '#0e0f11',
          primary: '#18181b',
          secondary: '#27272a',
          accent: '#52525b',
          sole: '#18181b',
          outsole: '#09090b',
          lace: '#18181b',
          lining: '#27272a'
        }
      ],
      specs: {
        peso: '325 g (US 9)',
        drop: '5 mm',
        amortiguacion: 'Plantilla SoftFoam+ con soporte de arco',
        capellada: 'Cuero sintético libre de cromo de grano liso',
        terreno: 'Urbano · Oficina · Smart-casual'
      },
      materialsText:
        'Exterior resistente a pliegues fácil de limpiar con paño húmedo, forro interior transpirable y ojetes metálicos mates.',
      cushioningText:
        'Suela cupsole de perfil limpio con plantilla interior de espuma con memoria que se adapta a tu pisada.',
      reviews: [
        {
          author: 'Paula F.',
          meta: 'Talla US 7 · Compra verificada',
          rating: 5,
          text: 'El par blanco definitivo. Muy fáciles de limpiar y el toque verde en el talón le da muchísima personalidad.'
        },
        {
          author: 'Nicolás B.',
          meta: 'Talla US 9 · Compra verificada',
          rating: 5,
          text: 'Las uso para la oficina y para salir el fin de semana. Comodidad total.'
        },
        {
          author: 'Andrea C.',
          meta: 'Talla US 8 · Compra verificada',
          rating: 4,
          text: 'Hormado fiel a la talla y materiales muy bien rematados.'
        }
      ]
    },
    {
      id: 'veloce-drift-lo',
      name: 'Veloce Drift Lo',
      category: 'Urbano',
      price: 149,
      tagline: 'Volumen esculpido · Comodidad 24/7',
      description:
        'Estética futurista de volumen controlado. Mediasuela esculpida con ondas orgánicas, capas termoselladas tonales y una pisada acolchada pensada para moverte sin pausa.',
      tag: 'Nuevo',
      tagType: 'tag-new',
      rating: 4.8,
      reviewCount: 89,
      silhouette: 'chunky',
      sizes: [
        { size: 'US 7', inStock: true },
        { size: 'US 8', inStock: true },
        { size: 'US 9', inStock: false },
        { size: 'US 10', inStock: true },
        { size: 'US 11', inStock: true },
        { size: 'US 12', inStock: true }
      ],
      colorways: [
        {
          id: 'concrete-emerald',
          name: 'Concreto / Esmeralda',
          swatch: '#9ca3af',
          primary: '#d1d5db',
          secondary: '#6b7280',
          accent: '#16a34a',
          sole: '#f3f4f6',
          outsole: '#111827',
          lace: '#374151',
          lining: '#111827'
        },
        {
          id: 'obsidian-silver',
          name: 'Obsidiana / Plata',
          swatch: '#111317',
          primary: '#1f2329',
          secondary: '#4b5563',
          accent: '#e5e7eb',
          sole: '#272b33',
          outsole: '#09090b',
          lace: '#111317',
          lining: '#0e0f11'
        },
        {
          id: 'oat-terracotta',
          name: 'Avena / Terracota',
          swatch: '#d97706',
          primary: '#f5efe6',
          secondary: '#a8a29e',
          accent: '#d97706',
          sole: '#fafaf9',
          outsole: '#44403c',
          lace: '#78716c',
          lining: '#292524'
        }
      ],
      specs: {
        peso: '340 g (US 9)',
        drop: '7 mm',
        amortiguacion: 'Bloque CloudForm esculpido de alta absorción',
        capellada: 'Malla balística + paneles sintéticos reflectantes',
        terreno: 'Ciudad · Viajes · Streetwear'
      },
      materialsText:
        'Combinación de malla abierta con superposiciones termoselladas y detalles reflectantes 3M en talón y lengüeta.',
      cushioningText:
        'Base ancha estabilizadora con espuma CloudForm de compresión suave que reduce la fatiga tras 15.000 pasos diarios.',
      reviews: [
        {
          author: 'Tomás E.',
          meta: 'Talla US 10 · Compra verificada',
          rating: 5,
          text: 'Se sienten como caminar sobre nubes y la silueta tiene mucha presencia sin verse exagerada.'
        },
        {
          author: 'Isabella R.',
          meta: 'Talla US 8 · Compra verificada',
          rating: 5,
          text: 'Me encantó el tono Concreto / Esmeralda. Los detalles reflectantes de noche son un plus.'
        },
        {
          author: 'Gabriel O.',
          meta: 'Talla US 11 · Compra verificada',
          rating: 4,
          text: 'Excelente calidad de construcción, muy firmes y cómodas para viajar.'
        }
      ]
    }
  ];

  /* ==========================================================================
     BESPOKE MULTI-LAYERED SVG SNEAKER STUDIO GENERATOR
     Dynamically recolors every colorway & adapts silhouette geometry
     ========================================================================== */
  function renderSneakerSVG(silhouette, cw, view) {
    const c = cw || VELOCE_PRODUCTS[0].colorways[0];
    const mode = view || 'side';
    const uid = 's' + Math.random().toString(36).slice(2, 8);

    // Subtle transform per gallery view (side / profile-tilt / detail-zoom)
    let groupTransform = '';
    if (mode === 'tilt') {
      groupTransform = 'transform="translate(10, 8) rotate(-4 220 130) scale(0.96)"';
    } else if (mode === 'detail') {
      groupTransform = 'transform="translate(-45, -24) scale(1.22)"';
    }

    // Silhouette-specific midsole & outsole paths
    let outsolePath = '';
    let midsolePath = '';
    let midsoleDetail = '';
    let upperPath = '';
    let heelOverlay = '';
    let toeOverlay = '';
    let logoMark = '';

    if (silhouette === 'trail') {
      // Aggressive lugged trail outsole
      outsolePath = `
        <path d="M58 196 L388 196 L396 184 L378 190 L368 201 L354 201 L346 193 L332 193 L324 202 L308 202 L300 193 L284 193 L276 202 L260 202 L252 193 L236 193 L228 202 L210 202 L202 193 L186 193 L178 202 L160 202 L152 193 L136 193 L128 202 L110 202 L102 193 L86 193 L78 201 L62 201 Z" fill="${c.outsole}"/>
      `;
      midsolePath = `
        <path d="M54 176 C68 164 130 162 220 164 C300 166 362 162 394 170 C402 174 402 186 392 194 L60 194 C48 192 46 182 54 176 Z" fill="${c.sole}" stroke="${c.outsole}" stroke-opacity="0.18" stroke-width="1.5"/>
      `;
      midsoleDetail = `
        <path d="M88 179 L160 179 L152 187 L82 187 Z" fill="${c.accent}" opacity="0.9"/>
        <path d="M180 182 L352 182" stroke="${c.secondary}" stroke-width="2" stroke-dasharray="10 6" opacity="0.45"/>
      `;
      upperPath = `
        <path d="M62 174 C54 150 62 110 78 86 C86 76 100 84 114 96 C132 112 152 116 172 104 C188 94 202 74 218 68 C230 64 242 74 256 92 C282 118 326 130 374 142 C394 148 400 162 392 172 Z" fill="${c.primary}" stroke="#0e0f11" stroke-opacity="0.12" stroke-width="1.5"/>
      `;
      heelOverlay = `
        <path d="M62 174 C54 150 60 116 74 96 L112 112 C122 132 118 158 108 174 Z" fill="${c.secondary}"/>
      `;
      toeOverlay = `
        <path d="M324 172 C338 150 364 140 388 152 C398 158 398 168 392 173 Z" fill="${c.secondary}"/>
        <path d="M58 168 L392 168 L392 175 L58 175 Z" fill="${c.secondary}" opacity="0.85"/>
      `;
      logoMark = `
        <path d="M168 150 L248 118 L264 118 L208 152 L256 152 L248 160 L158 160 Z" fill="${c.accent}"/>
      `;
    } else if (silhouette === 'racer') {
      // Aggressive carbon-plate rocker midsole
      outsolePath = `
        <path d="M46 186 C110 198 240 202 396 178 L392 188 C242 208 112 204 52 194 Z" fill="${c.outsole}"/>
      `;
      midsolePath = `
        <path d="M42 166 C98 158 210 154 316 156 C362 156 392 158 404 168 C408 174 402 182 394 185 C258 202 122 198 48 187 C36 183 34 172 42 166 Z" fill="${c.sole}" stroke="#0e0f11" stroke-opacity="0.14" stroke-width="1.5"/>
      `;
      midsoleDetail = `
        <path d="M74 176 C168 172 266 172 374 166" stroke="${c.accent}" stroke-width="4" stroke-linecap="round"/>
        <path d="M62 182 L134 184 L126 190 L58 188 Z" fill="#0e0f11" opacity="0.8"/>
      `;
      upperPath = `
        <path d="M58 166 C56 140 66 106 80 86 C90 78 106 88 122 100 C142 114 162 112 180 98 C196 86 208 68 222 64 C236 62 248 76 266 96 C296 122 342 132 386 144 C402 150 404 162 394 168 Z" fill="${c.primary}" stroke="#0e0f11" stroke-opacity="0.12" stroke-width="1.5"/>
      `;
      heelOverlay = `
        <path d="M58 166 C56 144 64 114 78 96 L104 114 C108 136 100 156 88 166 Z" fill="${c.secondary}"/>
      `;
      toeOverlay = `
        <path d="M338 166 C352 148 372 142 392 150 C402 156 402 164 394 168 Z" fill="${c.secondary}" opacity="0.22"/>
      `;
      logoMark = `
        <path d="M148 148 L266 106 L284 106 L202 146 L276 146 L264 156 L136 156 Z" fill="${c.accent}"/>
      `;
    } else if (silhouette === 'urban' || silhouette === 'classic') {
      // Clean flat cupsole / vulcanized court profile
      outsolePath = `
        <path d="M58 188 L392 188 L390 197 L60 197 Z" fill="${c.outsole}"/>
      `;
      midsolePath = `
        <path d="M56 168 L392 168 C397 168 398 188 392 189 L58 189 C52 189 52 168 56 168 Z" fill="${c.sole}" stroke="#0e0f11" stroke-opacity="0.16" stroke-width="1.5"/>
      `;
      midsoleDetail = `
        <line x1="62" y1="176" x2="386" y2="176" stroke="#0e0f11" stroke-opacity="0.14" stroke-width="1.2" stroke-dasharray="4 3"/>
        <rect x="74" y="179" width="38" height="5" rx="2.5" fill="${c.accent}"/>
      `;
      upperPath = `
        <path d="M62 168 C58 142 64 108 78 92 C88 84 104 94 120 104 C140 116 162 116 178 104 C194 92 206 76 220 72 C234 70 246 84 264 104 C292 128 338 134 378 144 C394 149 396 160 390 168 Z" fill="${c.primary}" stroke="#0e0f11" stroke-opacity="0.15" stroke-width="1.5"/>
      `;
      heelOverlay = `
        <path d="M62 168 C58 144 64 114 78 96 L108 106 C116 128 112 152 104 168 Z" fill="${c.secondary}"/>
        <path d="M74 96 L94 94 L100 108 L70 110 Z" fill="${c.accent}"/>
      `;
      toeOverlay = `
        <path d="M316 168 C326 146 352 138 380 145 C394 150 396 160 390 168 Z" fill="${c.secondary}" opacity="0.85"/>
        ${silhouette === 'classic' ? `
          <circle cx="338" cy="144" r="1.6" fill="#0e0f11" opacity="0.35"/>
          <circle cx="348" cy="146" r="1.6" fill="#0e0f11" opacity="0.35"/>
          <circle cx="358" cy="148" r="1.6" fill="#0e0f11" opacity="0.35"/>
          <circle cx="344" cy="153" r="1.6" fill="#0e0f11" opacity="0.35"/>
          <circle cx="354" cy="155" r="1.6" fill="#0e0f11" opacity="0.35"/>
        ` : ''}
      `;
      logoMark = `
        <path d="M166 150 L248 118 L262 118 L214 148 L252 148 L244 156 L158 156 Z" fill="${c.accent}"/>
      `;
    } else if (silhouette === 'chunky') {
      // Sculpted organic wave chunky sole
      outsolePath = `
        <path d="M50 190 C108 202 184 194 246 198 C306 202 362 198 396 184 L394 196 C356 206 300 208 240 204 C178 200 106 206 54 198 Z" fill="${c.outsole}"/>
      `;
      midsolePath = `
        <path d="M48 164 C96 156 158 166 218 160 C278 154 342 156 396 164 C406 168 406 184 394 190 C346 200 288 198 232 194 C168 190 102 198 52 190 C40 186 40 170 48 164 Z" fill="${c.sole}" stroke="#0e0f11" stroke-opacity="0.16" stroke-width="1.5"/>
      `;
      midsoleDetail = `
        <ellipse cx="122" cy="180" rx="34" ry="8" fill="${c.secondary}" opacity="0.35"/>
        <ellipse cx="242" cy="179" rx="46" ry="7" fill="${c.accent}" opacity="0.88"/>
        <ellipse cx="342" cy="176" rx="28" ry="6" fill="${c.secondary}" opacity="0.35"/>
      `;
      upperPath = `
        <path d="M58 164 C54 136 66 102 82 84 C94 76 110 88 128 100 C148 114 168 110 184 96 C200 82 212 64 226 62 C240 62 252 78 270 98 C298 124 342 130 384 142 C400 148 402 158 394 166 Z" fill="${c.primary}" stroke="#0e0f11" stroke-opacity="0.14" stroke-width="1.5"/>
      `;
      heelOverlay = `
        <path d="M58 164 C54 140 64 110 80 94 C98 104 124 126 122 164 Z" fill="${c.secondary}"/>
      `;
      toeOverlay = `
        <path d="M312 164 C328 142 356 136 384 144 C400 150 402 158 394 166 Z" fill="${c.secondary}"/>
      `;
      logoMark = `
        <path d="M162 146 C192 126 232 114 274 118 C242 130 218 140 196 150 Z" fill="${c.accent}"/>
      `;
    } else {
      // Default: 'runner' (Veloce Strider 01)
      outsolePath = `
        <path d="M52 188 C120 198 258 200 392 184 L390 194 C258 206 120 204 56 196 Z" fill="${c.outsole}"/>
      `;
      midsolePath = `
        <path d="M48 168 C108 160 220 158 320 160 C362 160 390 162 400 172 C404 178 398 186 390 188 C262 200 124 198 54 189 C42 186 40 174 48 168 Z" fill="${c.sole}" stroke="#0e0f11" stroke-opacity="0.14" stroke-width="1.5"/>
      `;
      midsoleDetail = `
        <path d="M76 178 C154 176 236 178 322 174" stroke="${c.accent}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M84 184 L156 185" stroke="#0e0f11" stroke-opacity="0.18" stroke-width="2" stroke-linecap="round"/>
      `;
      upperPath = `
        <path d="M58 168 C54 142 64 106 78 86 C88 76 104 86 120 98 C140 112 160 112 178 98 C194 86 206 68 220 64 C234 62 246 76 264 96 C294 122 338 132 384 144 C400 150 402 162 392 168 Z" fill="${c.primary}" stroke="#0e0f11" stroke-opacity="0.13" stroke-width="1.5"/>
      `;
      heelOverlay = `
        <path d="M58 168 C54 144 62 114 76 96 L108 112 C114 134 108 156 96 168 Z" fill="${c.secondary}"/>
      `;
      toeOverlay = `
        <path d="M328 168 C340 148 364 140 388 148 C400 154 400 162 392 168 Z" fill="${c.secondary}" opacity="0.22"/>
      `;
      logoMark = `
        <path d="M158 150 L254 112 L272 112 L206 148 L266 148 L256 157 L148 157 Z" fill="${c.accent}"/>
      `;
    }

    return `
      <svg viewBox="0 0 440 240" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración técnica de zapatilla Veloce en color ${c.name}">
        <defs>
          <radialGradient id="${uid}-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#0e0f11" stop-opacity="0.22"/>
            <stop offset="70%" stop-color="#0e0f11" stop-opacity="0.06"/>
            <stop offset="100%" stop-color="#0e0f11" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${uid}-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32"/>
            <stop offset="50%" stop-color="#ffffff" stop-opacity="0"/>
            <stop offset="100%" stop-color="#0e0f11" stop-opacity="0.08"/>
          </linearGradient>
        </defs>

        <!-- Studio Floor Shadow -->
        <ellipse cx="222" cy="212" rx="172" ry="14" fill="url(#${uid}-shadow)"/>

        <g ${groupTransform}>
          <!-- Heel pull tab -->
          <path d="M74 88 C68 78 72 70 80 72 L90 82 Z" fill="${c.accent}"/>

          <!-- Collar inner lining -->
          <path d="M84 86 C104 104 136 112 168 102 C154 118 122 120 96 102 Z" fill="${c.lining}"/>

          <!-- Upper base -->
          ${upperPath}

          <!-- Upper subtle 3D studio sheen -->
          <path d="M68 156 C86 114 148 118 220 84 C264 116 320 134 384 148 C340 156 180 162 68 156 Z" fill="url(#${uid}-sheen)"/>

          <!-- Heel & Toe Overlays -->
          ${heelOverlay}
          ${toeOverlay}

          <!-- Eyestay & Laces -->
          <path d="M206 72 C222 68 242 84 268 108 L254 118 C230 96 212 84 198 84 Z" fill="${c.secondary}" opacity="0.9"/>
          <g stroke="${c.lace}" stroke-width="3.6" stroke-linecap="round">
            <line x1="216" y1="74" x2="230" y2="66"/>
            <line x1="228" y1="84" x2="243" y2="76"/>
            <line x1="240" y1="95" x2="256" y2="87"/>
            <line x1="252" y1="106" x2="268" y2="99"/>
          </g>

          <!-- Veloce Velocity Mark -->
          ${logoMark}

          <!-- Midsole & Outsole -->
          ${outsolePath}
          ${midsolePath}
          ${midsoleDetail}
        </g>
      </svg>
    `;
  }

  /* ==========================================================================
     PERSISTENT CART & PROMO ENGINE (localStorage)
     ========================================================================== */
  function getCart() {
    try {
      const raw = window.localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (e) {
      // Ignore storage quota issues
    }
    syncCartUI();
  }

  function getPromo() {
    try {
      return window.localStorage.getItem(PROMO_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  function setPromo(code) {
    try {
      if (code) {
        window.localStorage.setItem(PROMO_KEY, code);
      } else {
        window.localStorage.removeItem(PROMO_KEY);
      }
    } catch (e) {
      // Ignore
    }
    syncCartUI();
  }

  function applyPromoCode(rawCode) {
    const clean = String(rawCode || '').trim().toUpperCase();
    if (!clean) {
      setPromo('');
      return { ok: false, message: 'Ingresa un código promocional.' };
    }
    if (clean === VALID_PROMO) {
      setPromo(VALID_PROMO);
      return { ok: true, message: 'Código VELOCE15 aplicado (-15%).' };
    }
    return { ok: false, message: 'Código no válido. Revisa el código e inténtalo de nuevo.' };
  }

  function getProductById(id) {
    return VELOCE_PRODUCTS.find((p) => p.id === id) || VELOCE_PRODUCTS[0];
  }

  function getColorway(product, colorwayId) {
    if (!product) return VELOCE_PRODUCTS[0].colorways[0];
    return product.colorways.find((c) => c.id === colorwayId) || product.colorways[0];
  }

  function addToCart({ productId, colorwayId, size, qty = 1 }) {
    const product = getProductById(productId);
    const colorway = getColorway(product, colorwayId);
    const cart = getCart();
    const existing = cart.find(
      (item) =>
        item.productId === product.id &&
        item.colorwayId === colorway.id &&
        item.size === size
    );
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        productId: product.id,
        colorwayId: colorway.id,
        size,
        qty
      });
    }
    saveCart(cart);
    return cart;
  }

  function updateCartQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
  }

  function removeCartItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
    setPromo('');
  }

  function getCartTotals(shippingOverride) {
    const cart = getCart();
    let subtotal = 0;
    let count = 0;
    cart.forEach((item) => {
      const product = getProductById(item.productId);
      if (product) {
        subtotal += product.price * item.qty;
        count += item.qty;
      }
    });
    const promo = getPromo();
    const discountRate = promo === VALID_PROMO ? PROMO_RATE : 0;
    const discount = Math.round(subtotal * discountRate * 100) / 100;
    const afterDiscount = Math.max(0, subtotal - discount);
    let shipping = 0;
    if (count > 0) {
      if (typeof shippingOverride === 'number') {
        shipping = shippingOverride;
      } else {
        shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 12;
      }
    }
    const total = Math.round((afterDiscount + shipping) * 100) / 100;
    return { subtotal, discount, discountRate, promo, shipping, total, count };
  }

  function formatMoney(amount) {
    return '$' + Number(amount).toFixed(2).replace(/\.00$/, '');
  }

  /* ==========================================================================
     TOAST NOTIFICATION
     ========================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('veloce-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'veloce-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.innerHTML = `<span style="color:#4ade80;">✓</span> <span>${msg}</span>`;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove('show');
    }, 2600);
  }

  /* ==========================================================================
     SLIDE-OVER CART DRAWER & SHARED SHELL
     ========================================================================== */
  function injectCartDrawer() {
    if (document.getElementById('veloce-cart-drawer')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'veloce-drawer-backdrop';
    backdrop.className = 'drawer-backdrop';
    backdrop.addEventListener('click', closeCartDrawer);

    const drawer = document.createElement('aside');
    drawer.id = 'veloce-cart-drawer';
    drawer.className = 'cart-drawer';
    drawer.setAttribute('aria-label', 'Bolsa de compra');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = `
      <div class="drawer-header">
        <h2 class="drawer-title">Tu Bolsa <span id="drawer-count-label" class="text-muted" style="font-size:15px;font-weight:600;">(0)</span></h2>
        <button type="button" class="icon-close" id="drawer-close-btn" aria-label="Cerrar bolsa">✕</button>
      </div>
      <div class="drawer-body" id="drawer-items"></div>
      <div class="drawer-footer" id="drawer-footer"></div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    document.getElementById('drawer-close-btn').addEventListener('click', closeCartDrawer);
  }

  function openCartDrawer() {
    injectCartDrawer();
    renderCartDrawer();
    const drawer = document.getElementById('veloce-cart-drawer');
    const backdrop = document.getElementById('veloce-drawer-backdrop');
    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('veloce-cart-drawer');
    const backdrop = document.getElementById('veloce-drawer-backdrop');
    if (drawer) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (backdrop) backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderCartDrawer() {
    const itemsEl = document.getElementById('drawer-items');
    const footerEl = document.getElementById('drawer-footer');
    const countLabel = document.getElementById('drawer-count-label');
    if (!itemsEl || !footerEl) return;

    const cart = getCart();
    const totals = getCartTotals();
    if (countLabel) countLabel.textContent = `(${totals.count})`;

    if (cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="empty-state" style="margin-top:24px;">
          <p style="font-family:var(--font-display);font-size:20px;font-weight:700;margin:0 0 8px;">Tu bolsa está vacía</p>
          <p class="text-muted" style="margin:0 0 20px;font-size:14px;">Explora nuestras siluetas de Running, Urbano y Trail.</p>
          <a href="tienda.html" class="btn btn-primary btn-sm">Ir a la tienda</a>
        </div>
      `;
      footerEl.innerHTML = `
        <p style="margin:0;font-size:12px;color:var(--ink-muted);text-align:center;">
          Envío gratis a partir de ${formatMoney(FREE_SHIPPING_THRESHOLD)} · Usa <strong>VELOCE15</strong> para 15% OFF
        </p>
      `;
      return;
    }

    const freeRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - (totals.subtotal - totals.discount));
    const shippingNotice =
      freeRemaining === 0
        ? `<div style="background:var(--accent-soft);color:var(--accent-hover);padding:9px 12px;border-radius:8px;font-size:12px;font-weight:600;margin-bottom:8px;">✓ ¡Tienes envío estándar GRATIS desbloqueado!</div>`
        : `<div style="background:var(--surface);color:var(--ink-muted);padding:9px 12px;border-radius:8px;font-size:12px;font-weight:500;margin-bottom:8px;">Te faltan <strong>${formatMoney(freeRemaining)}</strong> para envío gratis.</div>`;

    itemsEl.innerHTML =
      shippingNotice +
      cart
        .map((item, idx) => {
          const product = getProductById(item.productId);
          const cw = getColorway(product, item.colorwayId);
          return `
            <div class="cart-item">
              <div class="cart-item-thumb">
                ${renderSneakerSVG(product.silhouette, cw)}
              </div>
              <div>
                <div class="cart-item-top">
                  <a href="producto.html?id=${product.id}" class="cart-item-name">${product.name}</a>
                  <strong>${formatMoney(product.price * item.qty)}</strong>
                </div>
                <div class="cart-item-badges">
                  <span class="size-badge">${item.size}</span>
                  <span class="color-badge">
                    <span style="width:9px;height:9px;border-radius:50%;background:${cw.swatch};display:inline-block;border:1px solid rgba(0,0,0,0.2);"></span>
                    ${cw.name}
                  </span>
                </div>
                <div class="cart-item-controls">
                  <div class="qty-control" aria-label="Cantidad">
                    <button type="button" data-qty-idx="${idx}" data-qty-delta="-1" aria-label="Disminuir cantidad">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-qty-idx="${idx}" data-qty-delta="1" aria-label="Aumentar cantidad">+</button>
                  </div>
                  <button type="button" class="remove-btn" data-remove-idx="${idx}">Eliminar</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');

    itemsEl.querySelectorAll('[data-qty-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateCartQty(Number(btn.dataset.qtyIdx), Number(btn.dataset.qtyDelta));
      });
    });

    itemsEl.querySelectorAll('[data-remove-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        removeCartItem(Number(btn.dataset.removeIdx));
      });
    });

    footerEl.innerHTML = `
      <form class="promo-form" id="drawer-promo-form" novalidate>
        <input type="text" id="drawer-promo-input" placeholder="Código (ej. VELOCE15)" value="${totals.promo}" aria-label="Código promocional"/>
        <button type="submit" class="btn btn-outline btn-sm">Aplicar</button>
      </form>
      <div class="promo-feedback ${totals.promo ? 'ok' : ''}" id="drawer-promo-msg">
        ${totals.promo ? '✓ Código VELOCE15 activo (-15%)' : ''}
      </div>
      <div class="summary-totals" style="margin-top:10px;">
        <div class="summary-row">
          <span class="text-muted">Subtotal</span>
          <span>${formatMoney(totals.subtotal)}</span>
        </div>
        ${
          totals.discount > 0
            ? `<div class="summary-row" style="color:var(--accent);font-weight:600;">
                <span>Descuento (${totals.promo})</span>
                <span>−${formatMoney(totals.discount)}</span>
              </div>`
            : ''
        }
        <div class="summary-row">
          <span class="text-muted">Envío estimado</span>
          <span>${totals.shipping === 0 ? '<strong style="color:var(--accent);">Gratis</strong>' : formatMoney(totals.shipping)}</span>
        </div>
        <div class="summary-row total">
          <span>Total</span>
          <span>${formatMoney(totals.total)}</span>
        </div>
      </div>
      <a href="checkout.html" class="btn btn-accent btn-full" style="margin-top:16px;">
        Finalizar compra →
      </a>
    `;

    const promoForm = document.getElementById('drawer-promo-form');
    if (promoForm) {
      promoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('drawer-promo-input');
        const msg = document.getElementById('drawer-promo-msg');
        const res = applyPromoCode(input.value);
        if (msg) {
          msg.textContent = res.ok ? '✓ ' + res.message : res.message;
          msg.className = 'promo-feedback ' + (res.ok ? 'ok' : 'err');
        }
      });
    }
  }

  function syncCartUI() {
    const totals = getCartTotals();
    document.querySelectorAll('[data-cart-count]').forEach((badge) => {
      badge.textContent = String(totals.count);
      badge.classList.toggle('has-items', totals.count > 0);
    });
    renderCartDrawer();
    window.dispatchEvent(new CustomEvent('veloce:cart-updated', { detail: totals }));
  }

  function initVeloceShell() {
    injectCartDrawer();
    syncCartUI();

    document.querySelectorAll('[data-open-cart]').forEach((btn) => {
      btn.addEventListener('click', openCartDrawer);
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', String(isOpen));
      });
      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileNav.classList.remove('open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        if (mobileNav && mobileNav.classList.contains('open')) {
          mobileNav.classList.remove('open');
          if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  // Expose public API
  window.VeloceStore = {
    products: VELOCE_PRODUCTS,
    renderSneakerSVG,
    getProductById,
    getColorway,
    getCart,
    addToCart,
    updateCartQty,
    removeCartItem,
    clearCart,
    getPromo,
    applyPromoCode,
    getCartTotals,
    formatMoney,
    showToast,
    openCartDrawer,
    closeCartDrawer,
    initVeloceShell,
    FREE_SHIPPING_THRESHOLD
  };

  document.addEventListener('DOMContentLoaded', initVeloceShell);
})(window);
