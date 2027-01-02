/* ==========================================================================
   Brava Café & Accesorios — Shared Catalog, Cart State & Slide-Over Drawer
   Storage key: brava_cart_v1 | Promo code: CAFE10 (-10%) | Sub discount: -15%
   ========================================================================== */

(function () {
  'use strict';

  const CART_KEY = 'brava_cart_v1';
  const PROMO_KEY = 'brava_promo_v1';
  const FREE_SHIPPING_THRESHOLD = 45;

  const WEIGHT_OPTIONS = [
    { key: '250g', label: '250 g', sub: '12–15 tazas', mult: 1 },
    { key: '500g', label: '500 g', sub: '25–30 tazas', mult: 1.88 },
    { key: '1kg',  label: '1 kg',  sub: 'Mejor valor', mult: 3.55 }
  ];

  const GRIND_OPTIONS = [
    { key: 'Grano entero',    desc: 'Máxima frescura si tienes molino' },
    { key: 'V60 / Filtro',    desc: 'Molienda media-fina para vertido' },
    { key: 'Espresso',        desc: 'Molienda fina para extracción 9 bar' },
    { key: 'Prensa Francesa', desc: 'Molienda gruesa de inmersión' }
  ];

  /* Bespoke SVG Art Generators for Coffee Bags & Brewing Gear */
  function coffeeBagSVG(cfg) {
    return `
      <svg viewBox="0 0 320 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${cfg.aria}">
        <defs>
          <linearGradient id="bg-${cfg.id}" x1="0" y1="0" x2="320" y2="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${cfg.bgA}"/>
            <stop offset="100%" stop-color="${cfg.bgB}"/>
          </linearGradient>
          <filter id="sh-${cfg.id}" x="-15%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#211610" flood-opacity="0.16"/>
          </filter>
        </defs>
        <rect width="320" height="270" rx="14" fill="url(#bg-${cfg.id})"/>
        <circle cx="268" cy="48" r="56" fill="${cfg.accent}" fill-opacity="0.1"/>
        <circle cx="54" cy="224" r="44" fill="#211610" fill-opacity="0.05"/>

        <g filter="url(#sh-${cfg.id})">
          <!-- Kraft / Matte Bag Silhouette -->
          <path d="M98 34 L222 34 L232 54 L238 222 C238 230 232 236 224 236 L96 236 C88 236 82 230 82 222 L88 54 Z" fill="${cfg.bagColor}"/>
          <!-- Top Fold & Seal -->
          <path d="M98 34 L222 34 L226 52 L94 52 Z" fill="${cfg.bagTop}"/>
          <line x1="94" y1="52" x2="226" y2="52" stroke="#211610" stroke-opacity="0.15" stroke-width="1.5"/>
          <!-- Side Gusset Shading -->
          <path d="M88 54 L99 54 L94 236 C87 235 82 229 82 222 Z" fill="#211610" fill-opacity="0.08"/>
          <path d="M232 54 L221 54 L226 236 C233 235 238 229 238 222 Z" fill="#211610" fill-opacity="0.12"/>

          <!-- Degassing Valve -->
          <circle cx="160" cy="68" r="5.5" fill="#211610" fill-opacity="0.22"/>
          <circle cx="160" cy="68" r="2.2" fill="#fbf8f3" fill-opacity="0.7"/>

          <!-- Editorial Front Label -->
          <rect x="103" y="84" width="114" height="132" rx="4" fill="#fbf8f3"/>
          <rect x="103" y="84" width="114" height="24" rx="4" fill="${cfg.accent}"/>
          <rect x="103" y="102" width="114" height="6" fill="${cfg.accent}"/>

          <!-- Label Header -->
          <text x="160" y="99" text-anchor="middle" fill="#fbf8f3" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="700" letter-spacing="2.2">BRAVA ROASTERS</text>

          <!-- Origin Title -->
          <text x="160" y="131" text-anchor="middle" fill="#211610" font-family="Fraunces, Georgia, serif" font-size="14.5" font-weight="600">${cfg.line1}</text>
          <text x="160" y="148" text-anchor="middle" fill="${cfg.accent}" font-family="Fraunces, Georgia, serif" font-size="12" font-style="italic">${cfg.line2}</text>

          <!-- Botanical Divider -->
          <line x1="122" y1="158" x2="198" y2="158" stroke="#211610" stroke-opacity="0.16" stroke-width="1"/>
          <circle cx="160" cy="158" r="3" fill="${cfg.accent}"/>

          <!-- Tasting Notes on Label -->
          <text x="160" y="175" text-anchor="middle" fill="#4a3b32" font-family="Plus Jakarta Sans, sans-serif" font-size="7.5" font-weight="600" letter-spacing="0.6">${cfg.notesLine}</text>
          <text x="160" y="189" text-anchor="middle" fill="#78675c" font-family="Plus Jakarta Sans, sans-serif" font-size="6.8">${cfg.metaLine}</text>

          <!-- Bottom Weight Stamp -->
          <rect x="134" y="198" width="52" height="12" rx="6" fill="#211610" fill-opacity="0.07"/>
          <text x="160" y="206.5" text-anchor="middle" fill="#211610" font-family="Plus Jakarta Sans, sans-serif" font-size="6.8" font-weight="700">250G · LOTE 118</text>
        </g>
      </svg>
    `;
  }

  function v60SVG() {
    return `
      <svg viewBox="0 0 320 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cafetera V60 Cerámica">
        <rect width="320" height="270" rx="14" fill="#f2ebe0"/>
        <circle cx="160" cy="140" r="88" fill="#ffffff" fill-opacity="0.55"/>
        <!-- Glass Carafe -->
        <path d="M116 144 L204 144 L216 218 C217 226 210 232 202 232 L118 232 C110 232 103 226 104 218 Z" fill="#ffffff" fill-opacity="0.72" stroke="#211610" stroke-width="2"/>
        <!-- Brewed Coffee Liquid -->
        <path d="M112 184 L208 184 L213 218 C214 224 209 229 202 229 L118 229 C111 229 106 224 107 218 Z" fill="#5e2c14" fill-opacity="0.88"/>
        <ellipse cx="160" cy="184" rx="48" ry="6" fill="#8b4220"/>
        <!-- Carafe Handle -->
        <path d="M206 154 C228 154 232 188 214 202" stroke="#211610" stroke-width="2.2" stroke-linecap="round"/>

        <!-- Ceramic V60 Cone -->
        <path d="M98 66 L222 66 L184 142 L136 142 Z" fill="#fbf8f3" stroke="#211610" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Spiral Ribs -->
        <path d="M114 72 C126 98 142 120 150 138" stroke="#b84a22" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>
        <path d="M142 72 C150 96 158 118 162 138" stroke="#b84a22" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>
        <path d="M174 72 C176 96 174 118 171 138" stroke="#b84a22" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>
        <path d="M202 72 C196 96 186 118 179 138" stroke="#b84a22" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>
        <!-- Dripper Base Flange -->
        <rect x="114" y="139" width="92" height="9" rx="4.5" fill="#fbf8f3" stroke="#211610" stroke-width="2"/>
        <!-- Ceramic Handle -->
        <path d="M210 82 C236 82 238 118 202 124" stroke="#211610" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Steam -->
        <path d="M146 52 C142 42 150 38 146 28" stroke="#b84a22" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M164 50 C160 40 168 35 164 24" stroke="#b84a22" stroke-opacity="0.6" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `;
  }

  function grinderSVG() {
    return `
      <svg viewBox="0 0 320 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Molino Manual Acero">
        <rect width="320" height="270" rx="14" fill="#eee8df"/>
        <circle cx="160" cy="142" r="88" fill="#ffffff" fill-opacity="0.52"/>
        <!-- Crank Arm & Walnut Knob -->
        <path d="M160 66 L222 52" stroke="#211610" stroke-width="5" stroke-linecap="round"/>
        <circle cx="228" cy="48" r="14" fill="#8b4a26" stroke="#211610" stroke-width="2"/>
        <circle cx="224" cy="44" r="4" fill="#c9855a" fill-opacity="0.6"/>
        <rect x="152" y="58" width="16" height="18" rx="3" fill="#211610"/>

        <!-- Grinder Body -->
        <rect x="122" y="76" width="76" height="154" rx="10" fill="#2b2420" stroke="#211610" stroke-width="2.2"/>
        <!-- Brushed Steel Band -->
        <rect x="122" y="96" width="76" height="16" fill="#d8d2c9"/>
        <!-- Knurled Grip Texture -->
        <rect x="122" y="120" width="76" height="62" fill="#3a312c"/>
        <g stroke="#fbf8f3" stroke-opacity="0.18" stroke-width="1.5">
          <line x1="132" y1="124" x2="132" y2="178"/>
          <line x1="141" y1="124" x2="141" y2="178"/>
          <line x1="150" y1="124" x2="150" y2="178"/>
          <line x1="159" y1="124" x2="159" y2="178"/>
          <line x1="168" y1="124" x2="168" y2="178"/>
          <line x1="177" y1="124" x2="177" y2="178"/>
          <line x1="186" y1="124" x2="186" y2="178"/>
        </g>
        <!-- Micrometric Dial Accent -->
        <rect x="122" y="186" width="76" height="8" fill="#b84a22"/>
        <!-- Catch Cup Seam -->
        <line x1="122" y1="194" x2="198" y2="194" stroke="#fbf8f3" stroke-opacity="0.3" stroke-width="1.5"/>
        <text x="160" y="216" text-anchor="middle" fill="#fbf8f3" fill-opacity="0.7" font-family="Plus Jakarta Sans, sans-serif" font-size="7.5" font-weight="700" letter-spacing="1.8">BRAVA 38MM</text>
      </svg>
    `;
  }

  function kettleSVG() {
    return `
      <svg viewBox="0 0 320 270" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hervidor Cuello de Cisne">
        <rect width="320" height="270" rx="14" fill="#efe9df"/>
        <circle cx="164" cy="140" r="88" fill="#ffffff" fill-opacity="0.54"/>

        <!-- PID Electric Base -->
        <rect x="92" y="206" width="144" height="22" rx="6" fill="#211610"/>
        <rect x="114" y="212" width="38" height="10" rx="3" fill="#3a2d26"/>
        <text x="133" y="219.5" text-anchor="middle" fill="#f0a47c" font-family="Plus Jakarta Sans, sans-serif" font-size="7" font-weight="700">93°C</text>
        <circle cx="212" cy="217" r="5" fill="#b84a22"/>

        <!-- Gooseneck Spout -->
        <path d="M114 186 C82 184 74 152 72 114 C71 96 66 86 58 84" stroke="#211610" stroke-width="8" stroke-linecap="round" fill="none"/>
        <path d="M114 186 C82 184 74 152 72 114 C71 96 66 86 58 84" stroke="#3c322c" stroke-width="4" stroke-linecap="round" fill="none"/>

        <!-- Matte Kettle Body -->
        <path d="M116 96 L208 96 L218 202 L106 202 Z" fill="#28211d" stroke="#211610" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Subtle Highlight -->
        <path d="M124 104 L134 104 L126 194 L117 194 Z" fill="#ffffff" fill-opacity="0.09"/>

        <!-- Lid & Walnut Knob -->
        <rect x="114" y="88" width="96" height="9" rx="4.5" fill="#3a302b" stroke="#211610" stroke-width="1.8"/>
        <rect x="150" y="72" width="24" height="16" rx="5" fill="#9a522a" stroke="#211610" stroke-width="1.8"/>

        <!-- Counterbalanced Handle -->
        <path d="M210 108 L244 108 C252 108 256 116 254 126 L242 182 C240 190 232 194 224 192 L214 188" stroke="#211610" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <path d="M210 108 L244 108 C252 108 256 116 254 126 L242 182" stroke="#8b4a26" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>
    `;
  }

  /* ========================================================================
     6 Curated Products (3 Single-Origin / Espresso Coffees + 3 Brewing Gear)
     ======================================================================== */
  const PRODUCTS = [
    {
      id: 'colombia-huila',
      name: 'Colombia Huila',
      category: 'Café en Grano',
      type: 'coffee',
      price: 16.50,
      origin: 'Pitalito, Huila · 1.850 m',
      process: 'Lavado · Varietal Pink Bourbon',
      roastLevel: 2,
      roastLabel: 'Tueste Medio-Claro',
      tastingNotes: ['Panela', 'Mandarina', 'Cacao suave'],
      badge: 'Cosecha Nueva',
      shortDesc: 'Dulzor redondo de panela con acidez cítrica brillante y final sedoso de cacao.',
      longDesc: 'Cultivado por la familia Morales en las laderas volcánicas de Pitalito, Huila. Tostado en perfil medio-claro cada lunes y miércoles para preservar la claridad floral y el cuerpo caramelizado tanto en filtro como en espresso moderno.',
      highlights: [
        { k: 'Altitud', v: '1.850 msnm' },
        { k: 'Proceso', v: 'Lavado 36h' },
        { k: 'Puntuación', v: '87.5 SCA' }
      ],
      recipe: 'Ratio recomendado 1:16 · 15g de café por 240ml de agua a 93°C · Extracción en 2:45 min.',
      svg: coffeeBagSVG({
        id: 'huila',
        aria: 'Bolsa de café Colombia Huila',
        bgA: '#f5ede2',
        bgB: '#eadccb',
        bagColor: '#e9dfd1',
        bagTop: '#ddd0be',
        accent: '#b84a22',
        line1: 'Colombia',
        line2: 'Huila · Lavado',
        notesLine: 'PANELA · MANDARINA · CACAO',
        metaLine: '1.850m · Pink Bourbon'
      })
    },
    {
      id: 'etiopia-yirgacheffe',
      name: 'Etiopía Yirgacheffe',
      category: 'Café en Grano',
      type: 'coffee',
      price: 18.90,
      origin: 'Gedeb, Yirgacheffe · 2.100 m',
      process: 'Natural · Heirloom',
      roastLevel: 1,
      roastLabel: 'Tueste Claro',
      tastingNotes: ['Jazmín', 'Bergamota', 'Melocotón'],
      badge: 'Micro-lote',
      shortDesc: 'Aromática explosión floral de jazmín, té de bergamota y melocotón maduro.',
      longDesc: 'Secado lentamente en camas africanas elevadas durante 21 días en la estación de Worka Sakaro. Un café delicado, vibrante y limpio pensado para disfrutar en V60, Chemex o Kalita sin añadir leche.',
      highlights: [
        { k: 'Altitud', v: '2.100 msnm' },
        { k: 'Proceso', v: 'Natural' },
        { k: 'Puntuación', v: '89.0 SCA' }
      ],
      recipe: 'Ratio recomendado 1:17 · 15g de café por 255ml de agua a 94°C · Vertido en 3 pulsos.',
      svg: coffeeBagSVG({
        id: 'etiopia',
        aria: 'Bolsa de café Etiopía Yirgacheffe',
        bgA: '#eef2ec',
        bgB: '#e1e8de',
        bagColor: '#e7e4dc',
        bagTop: '#d8d4ca',
        accent: '#3f5d42',
        line1: 'Etiopía',
        line2: 'Yirgacheffe',
        notesLine: 'JAZMÍN · BERGAMOTA · MELOCOTÓN',
        metaLine: '2.100m · Heirloom Natural'
      })
    },
    {
      id: 'espresso-casa',
      name: 'Espresso Casa',
      category: 'Espresso',
      type: 'coffee',
      price: 15.50,
      origin: 'Blend Colombia & Brasil',
      process: 'Lavado & Pulped Natural',
      roastLevel: 4,
      roastLabel: 'Tueste Medio-Oscuro',
      tastingNotes: ['Avellana tostada', 'Chocolate 70%', 'Caramelo'],
      badge: 'Más vendido',
      shortDesc: 'Crema densa color avellana, cuerpo envolvente y equilibrio perfecto con leche.',
      longDesc: 'Nuestro espresso insignia de barra. Combina 60% Brasil Mogiana para aportar dulzor achocolatado y crema persistente con 40% Colombia Cauca que suma frescura y complejidad. Ideal para máquina espresso y cafetera italiana.',
      highlights: [
        { k: 'Perfil', v: 'Dulce & Denso' },
        { k: 'Ideal para', v: 'Espresso / Moka' },
        { k: 'Puntuación', v: '85.5 SCA' }
      ],
      recipe: 'Dosis 18g in → 36g out · 27–30 segundos a 92°C y 9 bares de presión.',
      svg: coffeeBagSVG({
        id: 'espresso',
        aria: 'Bolsa de café Espresso Casa',
        bgA: '#f2eae3',
        bgB: '#e4d6c8',
        bagColor: '#2d221c',
        bagTop: '#211610',
        accent: '#b84a22',
        line1: 'Espresso',
        line2: 'Mezcla Casa',
        notesLine: 'AVELLANA · CHOCOLATE · CARAMELO',
        metaLine: 'Colombia & Brasil · Crema Densa'
      })
    },
    {
      id: 'cafetera-v60',
      name: 'Cafetera V60 Cerámica',
      category: 'Cafeteras y Equipo',
      type: 'gear',
      price: 34.00,
      origin: 'Cerámica Arita · Talla 02',
      process: '1 a 4 tazas · Incluye 40 filtros',
      tastingNotes: ['Retención térmica', 'Espirales 60°', 'Apto lavavajillas'],
      badge: 'Imprescindible',
      shortDesc: 'Cono de cerámica japonesa con estrías en espiral para extracciones limpias y dulces.',
      longDesc: 'Moldeada en cerámica de alta densidad que mantiene la temperatura estable durante todo el vertido. Su ángulo de 60° y las estrías internas liberan el aire durante la preinfusión para revelar cada matiz de los cafés de origen único.',
      highlights: [
        { k: 'Capacidad', v: '1–4 tazas' },
        { k: 'Material', v: 'Cerámica Arita' },
        { k: 'Incluye', v: '40 filtros papel' }
      ],
      specs: [
        ['Material', 'Porcelana cerámica de alta retención térmica'],
        ['Tamaño', '02 (300 ml a 600 ml)'],
        ['Color', 'Crema piedra mate'],
        ['Compatibilidad', 'Filtros cónicos V60 talla 02'],
        ['Garantía', '2 años Brava Equipamiento']
      ],
      svg: v60SVG()
    },
    {
      id: 'molino-manual',
      name: 'Molino Manual Acero',
      category: 'Cafeteras y Equipo',
      type: 'gear',
      price: 89.00,
      origin: 'Fresas cónicas 38 mm',
      process: '36 clics de ajuste micrométrico',
      tastingNotes: ['Acero CNC', 'Doble rodamiento', 'Pomo nogal'],
      badge: 'Precisión Pro',
      shortDesc: 'Molienda uniforme desde espresso fino hasta prensa francesa en menos de 35 segundos.',
      longDesc: 'Construido con cuerpo mecanizado de aluminio anodizado, eje estabilizado con doble rodamiento y fresas cónicas de acero inoxidable endurecido de 38 mm. Ajusta tu molienda clic a clic sin holguras.',
      highlights: [
        { k: 'Fresas', v: 'Acero 38 mm' },
        { k: 'Capacidad', v: '30 g de grano' },
        { k: 'Ajuste', v: '36 clics' }
      ],
      specs: [
        ['Fresas', 'Acero inoxidable 420 mecanizado CNC (38 mm)'],
        ['Capacidad tolva', '28–32 g de café en grano'],
        ['Rango molienda', 'Espresso, Moka, V60, AeroPress, Prensa Francesa'],
        ['Peso', '465 g con pomo de madera de nogal'],
        ['Garantía', '3 años en fresas y mecanismo']
      ],
      svg: grinderSVG()
    },
    {
      id: 'hervidor-cisne',
      name: 'Hervidor Cuello de Cisne',
      category: 'Cafeteras y Equipo',
      type: 'gear',
      price: 124.00,
      origin: 'Control PID · 900 ml',
      process: '60 °C – 100 °C grado a grado',
      tastingNotes: ['Vertido preciso', 'Cronómetro', 'Acero 304 mate'],
      badge: 'Edición Barista',
      shortDesc: 'Hervidor eléctrico de precisión con caudal laminar, mango contrapesado y modo mantener calor.',
      longDesc: 'Diseñado para el ritual del pour-over. Su boquilla cuello de cisne entrega un hilo de agua continuo sin salpicaduras, mientras la base digital PID mantiene el agua a la temperatura exacta durante 60 minutos e integra cronómetro de extracción.',
      highlights: [
        { k: 'Capacidad', v: '900 ml' },
        { k: 'Control', v: 'PID ±1 °C' },
        { k: 'Potencia', v: '1.200 W rápido' }
      ],
      specs: [
        ['Capacidad útil', '900 ml (acero inoxidable 304 grado alimenticio)'],
        ['Rango térmico', '60 °C a 100 °C con selector rotatorio PID'],
        ['Extras', 'Cronómetro barista integrado y función Hold 60 min'],
        ['Acabado', 'Negro espresso mate con detalles en nogal'],
        ['Garantía', '2 años de cobertura directa']
      ],
      svg: kettleSVG()
    }
  ];

  /* ========================================================================
     Cart & Pricing Helpers
     ======================================================================== */
  function formatPrice(num) {
    return Number(num || 0).toFixed(2).replace('.', ',') + '\u00a0€';
  }

  function getProductById(id) {
    return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  }

  function getUnitPricing(product, weightKey, purchaseType) {
    if (product.type !== 'coffee') {
      return { base: product.price, final: product.price, savings: 0 };
    }
    const w = WEIGHT_OPTIONS.find(o => o.key === weightKey) || WEIGHT_OPTIONS[0];
    const base = +(product.price * w.mult).toFixed(2);
    if (purchaseType === 'sub') {
      const final = +(base * 0.85).toFixed(2);
      return { base, final, savings: +(base - final).toFixed(2) };
    }
    return { base, final: base, savings: 0 };
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {}
    syncUI();
  }

  function loadPromo() {
    try {
      return localStorage.getItem(PROMO_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  function setPromo(code) {
    const clean = (code || '').trim().toUpperCase();
    if (!clean) {
      try { localStorage.removeItem(PROMO_KEY); } catch (e) {}
      syncUI();
      return { ok: true, cleared: true };
    }
    if (clean === 'CAFE10') {
      try { localStorage.setItem(PROMO_KEY, 'CAFE10'); } catch (e) {}
      syncUI();
      return { ok: true, code: 'CAFE10', message: 'Código CAFE10 aplicado (-10%)' };
    }
    return { ok: false, message: 'Código no válido. Revisa el código e inténtalo de nuevo.' };
  }

  function addItem(opts) {
    const product = getProductById(opts.id);
    const isCoffee = product.type === 'coffee';
    const weight = isCoffee ? (opts.weight || '250g') : null;
    const grind = isCoffee ? (opts.grind || 'Grano entero') : null;
    const purchaseType = isCoffee ? (opts.purchaseType === 'sub' ? 'sub' : 'once') : 'once';
    const qty = Math.max(1, parseInt(opts.qty, 10) || 1);
    const variantKey = [product.id, weight || 'std', grind || 'std', purchaseType].join('|');

    const cart = loadCart();
    const existing = cart.find(i => i.variantKey === variantKey);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        variantKey,
        weight,
        grind,
        purchaseType,
        qty
      });
    }
    saveCart(cart);
    showToast(`${product.name} añadido al carrito`);
    if (opts.openDrawer !== false) {
      openDrawer();
    }
  }

  function updateQty(variantKey, delta) {
    const cart = loadCart();
    const idx = cart.findIndex(i => i.variantKey === variantKey);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart(cart);
  }

  function removeItem(variantKey) {
    const cart = loadCart().filter(i => i.variantKey !== variantKey);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
    try { localStorage.removeItem(PROMO_KEY); } catch (e) {}
    syncUI();
  }

  function getTotals(shippingOverride) {
    const cart = loadCart();
    let regularSubtotal = 0;
    let subSavings = 0;
    let count = 0;

    const lines = cart.map(item => {
      const product = getProductById(item.id);
      const pricing = getUnitPricing(product, item.weight, item.purchaseType);
      const lineRegular = +(pricing.base * item.qty).toFixed(2);
      const lineFinal = +(pricing.final * item.qty).toFixed(2);
      const lineSubSavings = +(pricing.savings * item.qty).toFixed(2);
      regularSubtotal += lineRegular;
      subSavings += lineSubSavings;
      count += item.qty;
      return {
        ...item,
        product,
        unitRegular: pricing.base,
        unitFinal: pricing.final,
        lineFinal
      };
    });

    const afterSub = +(regularSubtotal - subSavings).toFixed(2);
    const promoCode = loadPromo();
    const promoDiscount = promoCode === 'CAFE10' ? +(afterSub * 0.10).toFixed(2) : 0;
    const merchandiseTotal = +(afterSub - promoDiscount).toFixed(2);

    let shipping = 0;
    if (typeof shippingOverride === 'number') {
      shipping = shippingOverride;
    } else {
      shipping = merchandiseTotal === 0 || merchandiseTotal >= FREE_SHIPPING_THRESHOLD ? 0 : 4.50;
    }

    const total = +(merchandiseTotal + shipping).toFixed(2);
    return {
      lines,
      count,
      regularSubtotal: +regularSubtotal.toFixed(2),
      subSavings: +subSavings.toFixed(2),
      afterSub,
      promoCode,
      promoDiscount,
      merchandiseTotal,
      shipping,
      total
    };
  }

  /* ========================================================================
     Toast Notification
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('brava-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'brava-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  /* ========================================================================
     Slide-Over Cart Drawer Injection & Rendering
     ======================================================================== */
  function ensureDrawerDOM() {
    if (document.getElementById('brava-cart-drawer')) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div class="cart-backdrop" id="brava-cart-backdrop" aria-hidden="true"></div>
      <aside class="cart-drawer" id="brava-cart-drawer" aria-label="Carrito de compra" aria-hidden="true">
        <div class="drawer-head">
          <h2>Tu carrito <span id="drawer-count-label" style="color:var(--espresso-muted);font-size:0.95rem;">(0)</span></h2>
          <button type="button" class="icon-close" id="brava-drawer-close" aria-label="Cerrar carrito">&times;</button>
        </div>
        <div class="shipping-meter" id="drawer-shipping-meter"></div>
        <div class="drawer-body" id="drawer-items-container"></div>
        <div class="drawer-foot" id="drawer-footer"></div>
      </aside>
    `;
    document.body.appendChild(wrapper);

    document.getElementById('brava-cart-backdrop').addEventListener('click', closeDrawer);
    document.getElementById('brava-drawer-close').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  function openDrawer() {
    ensureDrawerDOM();
    renderDrawer();
    document.getElementById('brava-cart-backdrop').classList.add('open');
    const drawer = document.getElementById('brava-cart-drawer');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    const backdrop = document.getElementById('brava-cart-backdrop');
    const drawer = document.getElementById('brava-cart-drawer');
    if (!backdrop || !drawer) return;
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderDrawer() {
    ensureDrawerDOM();
    const totals = getTotals();
    const countLabel = document.getElementById('drawer-count-label');
    const meterEl = document.getElementById('drawer-shipping-meter');
    const bodyEl = document.getElementById('drawer-items-container');
    const footEl = document.getElementById('drawer-footer');

    if (countLabel) countLabel.textContent = `(${totals.count})`;

    const remaining = Math.max(0, +(FREE_SHIPPING_THRESHOLD - totals.merchandiseTotal).toFixed(2));
    const pct = Math.min(100, (totals.merchandiseTotal / FREE_SHIPPING_THRESHOLD) * 100);
    if (meterEl) {
      meterEl.innerHTML = remaining === 0 && totals.count > 0
        ? `<strong>Envío gratis desbloqueado</strong> en tu pedido recién tostado.<div class="shipping-bar"><div class="shipping-bar-fill" style="width:100%"></div></div>`
        : `Te faltan <strong>${formatPrice(remaining)}</strong> para envío estándar gratuito.<div class="shipping-bar"><div class="shipping-bar-fill" style="width:${pct}%"></div></div>`;
    }

    if (totals.lines.length === 0) {
      bodyEl.innerHTML = `
        <div style="text-align:center;padding:56px 12px;">
          <p style="font-family:var(--font-display);font-size:1.2rem;margin:0 0 8px;">Tu carrito está vacío</p>
          <p style="font-size:0.86rem;color:var(--espresso-muted);margin:0 0 22px;">Explora nuestros microlotes tostados esta semana o accesorios de extracción.</p>
          <a href="tienda.html" class="btn btn-primary btn-sm">Ir a la tienda</a>
        </div>
      `;
      footEl.innerHTML = '';
      return;
    }

    bodyEl.innerHTML = totals.lines.map(item => {
      const metaParts = [];
      if (item.weight) metaParts.push(item.weight);
      if (item.grind) metaParts.push(item.grind);
      if (item.purchaseType === 'sub') metaParts.push('Suscripción -15%');
      return `
        <div class="drawer-item">
          <div class="drawer-item-thumb">${item.product.svg}</div>
          <div>
            <div class="drawer-item-top">
              <a href="producto.html?id=${item.product.id}" class="drawer-item-title">${item.product.name}</a>
              <button type="button" class="btn-ghost" style="padding:2px 6px;font-size:0.78rem;color:var(--espresso-muted);" data-remove="${item.variantKey}" aria-label="Eliminar ${item.product.name}">Quitar</button>
            </div>
            <div class="drawer-item-meta">${metaParts.join(' · ') || item.product.origin}</div>
            <div class="drawer-item-bottom">
              <div class="mini-qty">
                <button type="button" data-qty-delta="-1" data-key="${item.variantKey}" aria-label="Disminuir cantidad">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-delta="1" data-key="${item.variantKey}" aria-label="Aumentar cantidad">+</button>
              </div>
              <strong style="font-family:var(--font-display);font-size:1rem;">${formatPrice(item.lineFinal)}</strong>
            </div>
          </div>
        </div>
      `;
    }).join('');

    bodyEl.querySelectorAll('[data-qty-delta]').forEach(btn => {
      btn.addEventListener('click', () => {
        updateQty(btn.getAttribute('data-key'), parseInt(btn.getAttribute('data-qty-delta'), 10));
      });
    });

    bodyEl.querySelectorAll('[data-remove]').forEach(btn => {
      btn.addEventListener('click', () => {
        removeItem(btn.getAttribute('data-remove'));
      });
    });

    footEl.innerHTML = `
      <form class="promo-form" id="drawer-promo-form">
        <input type="text" class="form-input" id="drawer-promo-input" placeholder="Código promo (ej. CAFE10)" value="${totals.promoCode}" aria-label="Código promocional">
        <button type="submit" class="btn btn-outline btn-sm">Aplicar</button>
      </form>
      <div id="drawer-promo-msg" style="font-size:0.76rem;margin:-8px 0 10px;color:var(--olive);min-height:16px;">
        ${totals.promoCode ? 'Código CAFE10 activo (-10% aplicado)' : ''}
      </div>
      <div class="summary-lines" style="padding-top:10px;">
        <div class="summary-line"><span>Subtotal</span><span>${formatPrice(totals.regularSubtotal)}</span></div>
        ${totals.subSavings > 0 ? `<div class="summary-line discount"><span>Ahorro suscripción (-15%)</span><span>−${formatPrice(totals.subSavings)}</span></div>` : ''}
        ${totals.promoDiscount > 0 ? `<div class="summary-line discount"><span>Promo ${totals.promoCode} (-10%)</span><span>−${formatPrice(totals.promoDiscount)}</span></div>` : ''}
        <div class="summary-line"><span>Envío estimado</span><span>${totals.shipping === 0 ? 'Gratis' : formatPrice(totals.shipping)}</span></div>
        <div class="summary-line total"><span>Total</span><span>${formatPrice(totals.total)}</span></div>
      </div>
      <a href="checkout.html" class="btn btn-sienna btn-block" style="margin-top:16px;">Finalizar pedido →</a>
    `;

    const promoForm = document.getElementById('drawer-promo-form');
    if (promoForm) {
      promoForm.addEventListener('submit', e => {
        e.preventDefault();
        const input = document.getElementById('drawer-promo-input');
        const msgEl = document.getElementById('drawer-promo-msg');
        const res = setPromo(input.value);
        if (!res.ok && msgEl) {
          msgEl.style.color = 'var(--sienna)';
          msgEl.textContent = res.message;
        }
      });
    }
  }

  /* ========================================================================
     Sync Cart Badges & Custom Listeners Across Pages
     ======================================================================== */
  function syncUI() {
    const totals = getTotals();
    document.querySelectorAll('[data-cart-badge]').forEach(el => {
      el.textContent = String(totals.count);
      el.setAttribute('data-count', String(totals.count));
    });
    if (document.getElementById('brava-cart-drawer')) {
      renderDrawer();
    }
    window.dispatchEvent(new CustomEvent('brava:cart-updated', { detail: totals }));
  }

  /* Bind Header Cart Trigger & Mobile Menu on DOM Ready */
  document.addEventListener('DOMContentLoaded', () => {
    ensureDrawerDOM();
    syncUI();

    document.querySelectorAll('[data-open-cart]').forEach(btn => {
      btn.addEventListener('click', openDrawer);
    });

    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }
  });

  window.addEventListener('storage', e => {
    if (e.key === CART_KEY || e.key === PROMO_KEY) syncUI();
  });

  window.BravaStore = {
    PRODUCTS,
    WEIGHT_OPTIONS,
    GRIND_OPTIONS,
    FREE_SHIPPING_THRESHOLD,
    formatPrice,
    getProductById,
    getUnitPricing,
    loadCart,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    loadPromo,
    setPromo,
    getTotals,
    openDrawer,
    closeDrawer,
    showToast
  };
})();
