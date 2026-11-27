/* ==========================================================================
   NovaTech Store — Shared Catalog, Persistent Cart & Slide-Over Drawer
   ========================================================================== */

(function () {
  'use strict';

  const CART_KEY = 'novatech_cart_v1';
  const FREE_SHIPPING_THRESHOLD = 500;
  const PROMO_CODES = {
    LESWI10: { rate: 0.10, label: 'LESWI10 (-10%)' }
  };

  function makeSvgDataUri(svgMarkup) {
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgMarkup.trim());
  }

  const FALLBACK_SVG = makeSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 640">
      <rect width="800" height="640" fill="#f5f6f8"/>
      <rect x="260" y="200" width="280" height="220" rx="28" fill="#111318"/>
      <circle cx="400" cy="310" r="70" fill="#1e222b" stroke="#2563eb" stroke-width="6"/>
      <circle cx="400" cy="310" r="34" fill="#0d1016"/>
      <text x="400" y="480" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#525866">NovaTech Studio Hardware</text>
    </svg>
  `);

  const CINEMA_CAM_SVG = makeSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 640">
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f3f5f8"/>
          <stop offset="100%" stop-color="#e5e9f0"/>
        </linearGradient>
        <linearGradient id="body1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#272b36"/>
          <stop offset="100%" stop-color="#111318"/>
        </linearGradient>
        <radialGradient id="glass1" cx="38%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.7"/>
          <stop offset="45%" stop-color="#1e293b"/>
          <stop offset="100%" stop-color="#090b10"/>
        </radialGradient>
      </defs>
      <rect width="800" height="640" fill="url(#bg1)"/>
      <ellipse cx="400" cy="510" rx="215" ry="26" fill="#111318" opacity="0.14"/>
      <rect x="275" y="138" width="220" height="28" rx="14" fill="#1b1f27"/>
      <rect x="330" y="160" width="26" height="44" fill="#1b1f27"/>
      <rect x="444" y="160" width="26" height="44" fill="#1b1f27"/>
      <rect x="210" y="196" width="380" height="260" rx="30" fill="url(#body1)"/>
      <rect x="234" y="218" width="84" height="22" rx="6" fill="#2f3542"/>
      <circle cx="546" cy="236" r="10" fill="#dc2626"/>
      <circle cx="408" cy="330" r="106" fill="#161920" stroke="#394150" stroke-width="10"/>
      <circle cx="408" cy="330" r="78" fill="#0d1016" stroke="#2563eb" stroke-width="3"/>
      <circle cx="408" cy="330" r="62" fill="url(#glass1)"/>
      <circle cx="386" cy="306" r="14" fill="#93c5fd" opacity="0.45"/>
      <rect x="234" y="424" width="110" height="10" rx="5" fill="#2563eb"/>
      <text x="562" y="435" text-anchor="end" font-family="monospace" font-size="14" font-weight="700" fill="#868c98">6K RAW · S2</text>
    </svg>
  `);

  const STUDIO_MIC_SVG = makeSvgDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 640">
      <defs>
        <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f6f7f9"/>
          <stop offset="100%" stop-color="#e7ebf2"/>
        </linearGradient>
        <linearGradient id="micBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#2c313d"/>
          <stop offset="50%" stop-color="#151820"/>
          <stop offset="100%" stop-color="#252a35"/>
        </linearGradient>
      </defs>
      <rect width="800" height="640" fill="url(#bg2)"/>
      <ellipse cx="400" cy="536" rx="145" ry="20" fill="#111318" opacity="0.14"/>
      <rect x="300" y="500" width="200" height="24" rx="12" fill="#181c24"/>
      <rect x="386" y="420" width="28" height="86" fill="#222733"/>
      <path d="M292 315 C292 405, 508 405, 508 315" fill="none" stroke="#313847" stroke-width="16" stroke-linecap="round"/>
      <rect x="326" y="128" width="148" height="250" rx="74" fill="url(#micBody)"/>
      <rect x="326" y="128" width="148" height="128" rx="68" fill="#1f2430" stroke="#3b4354" stroke-width="3"/>
      <line x1="344" y1="168" x2="456" y2="168" stroke="#525b6e" stroke-width="3"/>
      <line x1="338" y1="186" x2="462" y2="186" stroke="#525b6e" stroke-width="3"/>
      <line x1="338" y1="204" x2="462" y2="204" stroke="#525b6e" stroke-width="3"/>
      <line x1="344" y1="222" x2="456" y2="222" stroke="#525b6e" stroke-width="3"/>
      <circle cx="400" cy="296" r="14" fill="#2563eb"/>
      <circle cx="400" cy="296" r="6" fill="#eff6ff"/>
      <rect x="366" y="330" width="68" height="8" rx="4" fill="#3a4252"/>
      <text x="400" y="576" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#64748b">VOZCORE · USB-C / XLR · 24-BIT</text>
    </svg>
  `);

  const PRODUCTS = [
    {
      id: 'nt-cam-x1',
      sku: 'NT-CAM-X1',
      name: 'NovaCam X1 Mirrorless 4K',
      category: 'Cámaras',
      tagline: 'Sensor Full-Frame BSI de 45.7 MP, 4K 120p 10-bit y estabilización IBIS de 8 pasos.',
      description: 'Diseñada para fotógrafos editoriales y realizadores híbridos que exigen precisión cromática inmediata. Su chasis de aleación de magnesio sellado contra intemperie aloja un procesador dual con enfoque automático por detección ocular en tiempo real.',
      price: 2199,
      compareAt: 2499,
      rating: 4.9,
      reviewsCount: 142,
      featured: true,
      onSale: true,
      stock: 'En stock · Envío 24h',
      image: './images/camera.jpg',
      gallery: [
        { src: './images/camera.jpg', label: 'Vista Frontal' },
        { src: './images/lens.jpg', label: 'Montura Óptica' },
        { src: './images/dial.jpg', label: 'Flujo de Trabajo' }
      ],
      variantTitle: 'Configuración',
      variants: [
        { label: 'Cuerpo Solo (Negro Carbón)', priceDelta: 0 },
        { label: 'Cuerpo Solo (Titanio Mate)', priceDelta: 80 },
        { label: 'Kit Estudio + Prime 35mm', priceDelta: 550 }
      ],
      specs: [
        ['Sensor', 'Full-Frame CMOS BSI 45.7 MP'],
        ['Video interno', '4K 120p / 8K 30p 10-bit 4:2:2'],
        ['Estabilización', 'IBIS 5 ejes (hasta 8.0 pasos)'],
        ['Rango ISO nativo', '64 – 51,200 (exp. 204,800)'],
        ['Visor electrónico', 'OLED 5.76M puntos · 120 Hz'],
        ['Almacenamiento', 'Dual CFexpress Tipo B + SD UHS-II'],
        ['Peso con batería', '658 g']
      ]
    },
    {
      id: 'nt-lens-35',
      sku: 'NT-OPT-35GM',
      name: 'OptiPrime 35mm f/1.4 GM',
      category: 'Óptica',
      tagline: 'Nitidez de esquina a esquina desde f/1.4, bokeh cremoso de 11 palas y motor lineal silencioso.',
      description: 'Nuestra lente fija más versátil para documental, retrato ambiental y cine comercial. Dos elementos asféricos XA y revestimiento Nano AR II eliminan destellos incluso a contraluz directo.',
      price: 899,
      compareAt: 999,
      rating: 4.9,
      reviewsCount: 98,
      featured: true,
      onSale: true,
      stock: 'En stock · Envío 24h',
      image: './images/lens.jpg',
      gallery: [
        { src: './images/lens.jpg', label: 'Óptica 35mm' },
        { src: './images/camera.jpg', label: 'Montado en X1' },
        { src: './images/dial.jpg', label: 'Control Preciso' }
      ],
      variantTitle: 'Montura',
      variants: [
        { label: 'Montura E (Full-Frame)', priceDelta: 0 },
        { label: 'Montura RF', priceDelta: 40 },
        { label: 'Montura Z', priceDelta: 40 }
      ],
      specs: [
        ['Distancia focal', '35 mm fija'],
        ['Apertura máxima', 'f/1.4 – f/16 (anillo sin clic)'],
        ['Construcción óptica', '14 elementos en 10 grupos (2 XA, 1 ED)'],
        ['Diafragma', '11 láminas circulares'],
        ['Distancia mínima', '0.25 m (enfoque manual)'],
        ['Diámetro de filtro', '67 mm'],
        ['Peso', '524 g']
      ]
    },
    {
      id: 'nt-aud-anc',
      sku: 'NT-AUD-ANC2',
      name: 'Auralis Studio ANC Titanio',
      category: 'Audio',
      tagline: 'Drivers planares de 45 mm, cancelación adaptativa de -44 dB y modo cableado USB-C sin pérdida.',
      description: 'Calibrados en cámara anecoica para edición de audio, masterización móvil y concentración absoluta. Almohadillas de espuma viscoelástica con piel vegana transpirable y diadema de titanio cepillado.',
      price: 449,
      compareAt: 499,
      rating: 4.8,
      reviewsCount: 215,
      featured: true,
      onSale: true,
      stock: 'En stock · Envío 24h',
      image: './images/headphones.jpg',
      gallery: [
        { src: './images/headphones.jpg', label: 'Titanio Natural' },
        { src: './images/dial.jpg', label: 'Setup Escritorio' },
        { src: './images/camera.jpg', label: 'Monitoreo Rodaje' }
      ],
      variantTitle: 'Acabado',
      variants: [
        { label: 'Titanio Natural', priceDelta: 0 },
        { label: 'Negro Obsidiana', priceDelta: 0 },
        { label: 'Edición Estudio + Cable XLR', priceDelta: 45 }
      ],
      specs: [
        ['Transductores', 'Dinámicos compuestos de 45 mm'],
        ['Respuesta de frecuencia', '8 Hz – 40,000 Hz (Hi-Res)'],
        ['Cancelación activa', 'Híbrida 6 micrófonos (-44 dB)'],
        ['Autonomía', '42 h con ANC / 60 h sin ANC'],
        ['Conectividad', 'Bluetooth 5.4 (LDAC, aptX) + USB-C DAC + 3.5 mm'],
        ['Carga rápida', '10 min = 5 horas de uso'],
        ['Peso', '278 g']
      ]
    },
    {
      id: 'nt-dial-cnc',
      sku: 'NT-ACC-DIAL',
      name: 'Tactile Pro CNC Dial',
      category: 'Accesorios',
      tagline: 'Rueda háptica mecanizada en aluminio 6061 para etalonaje, timeline y retoque fotográfico.',
      description: 'Sustituye atajos repetitivos por precisión física milimétrica. Compatible de forma nativa con DaVinci Resolve, Lightroom Classic, Capture One, Premiere Pro y Figma con perfiles automáticos por aplicación.',
      price: 229,
      compareAt: null,
      rating: 4.9,
      reviewsCount: 76,
      featured: true,
      onSale: false,
      stock: 'En stock · Envío 24h',
      image: './images/dial.jpg',
      gallery: [
        { src: './images/dial.jpg', label: 'Aluminio CNC' },
        { src: './images/headphones.jpg', label: 'Escritorio Pro' },
        { src: './images/camera.jpg', label: 'Postproducción' }
      ],
      variantTitle: 'Conectividad',
      variants: [
        { label: 'USB-C Cableado (Baja Latencia)', priceDelta: 0 },
        { label: 'Bluetooth 5.3 + Dongle 2.4 GHz', priceDelta: 35 }
      ],
      specs: [
        ['Material', 'Aluminio aeroespacial 6061 CNC'],
        ['Resolución angular', '3,600 pulsos por revolución'],
        ['Feedback háptico', 'Motor lineal programable por app'],
        ['Compatibilidad', 'macOS 13+ / Windows 11 / iPadOS'],
        ['Batería (versión BT)', 'Hasta 30 días de uso continuo'],
        ['Dimensiones', '94 × 94 × 31 mm'],
        ['Peso', '410 g (base antideslizante)']
      ]
    },
    {
      id: 'nt-cam-v2',
      sku: 'NT-CIN-S26K',
      name: 'NovaCam Cinema S2 6K',
      category: 'Cámaras',
      tagline: 'Cuerpo modular de cine 6K Open Gate, filtros ND motorizados y 15.5 pasos de rango dinámico.',
      description: 'Pensada para producciones comerciales, videoclips y documentales en locación. Integra grabación interna ProRes RAW, entrada XLR dual con alimentación phantom y código de tiempo por puerto BNC.',
      price: 3290,
      compareAt: 3590,
      rating: 5.0,
      reviewsCount: 41,
      featured: false,
      onSale: true,
      stock: 'Últimas 4 unidades',
      image: CINEMA_CAM_SVG,
      gallery: [
        { src: CINEMA_CAM_SVG, label: 'Cuerpo Cinema S2' },
        { src: './images/lens.jpg', label: 'Óptica Compatible' },
        { src: './images/camera.jpg', label: 'Ecosistema NovaCam' }
      ],
      variantTitle: 'Paquete',
      variants: [
        { label: 'Cuerpo Cine Base', priceDelta: 0 },
        { label: 'Pack Producción (+ Jaula y 2 Baterías V-Mount)', priceDelta: 420 }
      ],
      specs: [
        ['Sensor', 'Super 35 / Full-Frame Dual Native ISO 800/3200'],
        ['Grabación', '6K 60p RAW / 4K 120p 12-bit'],
        ['Filtros ND internos', 'ND 0.6 / 1.2 / 1.8 motorizados'],
        ['Audio', '2× Mini-XLR 48V + Timecode BNC'],
        ['Salidas', '12G-SDI + HDMI 2.1 tamaño completo'],
        ['Refrigeración', 'Activa ultrasilenciosa (< 22 dBA)'],
        ['Peso', '1,140 g']
      ]
    },
    {
      id: 'nt-mic-pro',
      sku: 'NT-MIC-VOZ1',
      name: 'VozCore Condenser USB-XLR',
      category: 'Audio',
      tagline: 'Cápsula cardioide de diafragma grande con preamplificador silencioso y salida dual USB-C / XLR.',
      description: 'Captura voces con presencia de estudio broadcast desde el primer minuto. Incluye monitoreo sin latencia, filtro antipop interno de doble malla y botón táctil capacitivo de silencio con anillo LED.',
      price: 289,
      compareAt: null,
      rating: 4.8,
      reviewsCount: 64,
      featured: false,
      onSale: false,
      stock: 'En stock · Envío 24h',
      image: STUDIO_MIC_SVG,
      gallery: [
        { src: STUDIO_MIC_SVG, label: 'VozCore Estudio' },
        { src: './images/headphones.jpg', label: 'Combo Podcast' },
        { src: './images/dial.jpg', label: 'Control de Ganancia' }
      ],
      variantTitle: 'Kit',
      variants: [
        { label: 'Solo Micrófono + Base de Escritorio', priceDelta: 0 },
        { label: 'Kit Brazo Articulado + Cable XLR 3m', priceDelta: 75 }
      ],
      specs: [
        ['Patrón polar', 'Cardioide de alta directividad'],
        ['Conversión ADC', '24-bit / 192 kHz (USB-C)'],
        ['Salidas', 'USB-C digital + XLR balanceada analógica'],
        ['SPL máximo', '134 dB SPL'],
        ['Monitoreo', 'Salida auriculares 3.5 mm latencia cero'],
        ['Construcción', 'Cuerpo metálico fundido con shockmount'],
        ['Peso', '620 g']
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function formatPrice(amount) {
    const num = Number(amount) || 0;
    const hasCents = Math.abs(num % 1) > 0.001;
    return '$' + num.toLocaleString('en-US', {
      minimumFractionDigits: hasCents ? 2 : 0,
      maximumFractionDigits: 2
    });
  }

  function getProductById(id) {
    return PRODUCTS.find(function (p) { return p.id === id; }) || PRODUCTS[0];
  }

  function validatePromo(code) {
    if (!code) return null;
    const normalized = String(code).trim().toUpperCase();
    return PROMO_CODES[normalized] ? { code: normalized, ...PROMO_CODES[normalized] } : null;
  }

  /* ------------------------------------------------------------------------
     Cart State (localStorage: novatech_cart_v1)
     ------------------------------------------------------------------------ */
  function getCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (e) {
      // Ignore storage quota errors in private browsing
    }
    syncCartUI();
  }

  function makeItemKey(productId, variantLabel) {
    return productId + '::' + (variantLabel || 'default');
  }

  function addToCart(productId, variantObj, qty) {
    const product = getProductById(productId);
    if (!product) return;
    const variant = variantObj || product.variants[0];
    const quantity = Math.max(1, parseInt(qty, 10) || 1);
    const unitPrice = product.price + (variant ? (variant.priceDelta || 0) : 0);
    const key = makeItemKey(product.id, variant ? variant.label : '');

    const cart = getCart();
    const existing = cart.find(function (item) { return item.key === key; });
    if (existing) {
      existing.qty += quantity;
    } else {
      cart.push({
        key: key,
        id: product.id,
        name: product.name,
        variant: variant ? variant.label : '',
        price: unitPrice,
        image: product.image,
        qty: quantity
      });
    }
    saveCart(cart);
    bumpBadge();
    showToast('Añadido al carrito: ' + product.name);
  }

  function updateQty(key, delta) {
    const cart = getCart();
    const idx = cart.findIndex(function (item) { return item.key === key; });
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart(cart);
  }

  function removeItem(key) {
    const cart = getCart().filter(function (item) { return item.key !== key; });
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  function getSubtotal() {
    return getCart().reduce(function (sum, item) { return sum + (item.price * item.qty); }, 0);
  }

  /* ------------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------------ */
  let toastTimer = null;

  function ensureToast() {
    let el = document.getElementById('nt-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'nt-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast(message) {
    const el = ensureToast();
    el.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg><span>' + escapeHtml(message) + '</span>';
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 2600);
  }

  function bumpBadge() {
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.classList.remove('bump');
      void el.offsetWidth;
      el.classList.add('bump');
      setTimeout(function () { el.classList.remove('bump'); }, 240);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     Reusable Product Card HTML
     ------------------------------------------------------------------------ */
  function renderProductCard(product) {
    const discountBadge = product.compareAt
      ? '<span class="badge badge-sale">-' + Math.round((1 - product.price / product.compareAt) * 100) + '%</span>'
      : '';

    return (
      '<article class="product-card">' +
        '<a class="product-media" href="producto.html?id=' + encodeURIComponent(product.id) + '">' +
          '<img src="' + product.image + '" alt="' + escapeHtml(product.name) + '" loading="lazy" onerror="this.onerror=null;this.src=window.NovaTechStore.FALLBACK_SVG;">' +
          '<div class="product-badges">' +
            '<span class="badge badge-cat">' + escapeHtml(product.category) + '</span>' +
            discountBadge +
          '</div>' +
        '</a>' +
        '<div class="product-body">' +
          '<div class="product-meta">' +
            '<span class="mono">' + escapeHtml(product.sku) + '</span>' +
            '<span class="rating-pill"><span class="rating-star">★</span> ' + product.rating.toFixed(1) + '</span>' +
          '</div>' +
          '<h3 class="product-title"><a href="producto.html?id=' + encodeURIComponent(product.id) + '">' + escapeHtml(product.name) + '</a></h3>' +
          '<p class="product-tagline">' + escapeHtml(product.tagline) + '</p>' +
          '<div class="product-foot">' +
            '<div class="price-group">' +
              '<span class="price-current">' + formatPrice(product.price) + '</span>' +
              (product.compareAt ? '<span class="price-compare">' + formatPrice(product.compareAt) + '</span>' : '') +
            '</div>' +
            '<button type="button" class="btn btn-dark btn-sm" data-quick-add="' + escapeHtml(product.id) + '" aria-label="Añadir ' + escapeHtml(product.name) + ' al carrito">+ Añadir</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /* ------------------------------------------------------------------------
     Slide-Over Cart Drawer
     ------------------------------------------------------------------------ */
  function injectDrawer() {
    if (document.getElementById('nt-cart-drawer')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'nt-drawer-backdrop';
    backdrop.className = 'drawer-backdrop';
    backdrop.addEventListener('click', closeDrawer);

    const drawer = document.createElement('aside');
    drawer.id = 'nt-cart-drawer';
    drawer.className = 'cart-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'Carrito de compras');

    drawer.innerHTML =
      '<div class="drawer-head">' +
        '<h2 class="drawer-title">Tu carrito (<span data-cart-count>0</span>)</h2>' +
        '<button type="button" class="drawer-close" id="nt-drawer-close" aria-label="Cerrar carrito">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="shipping-meter" id="nt-shipping-meter"></div>' +
      '<div class="drawer-body" id="nt-drawer-body"></div>' +
      '<div class="drawer-foot" id="nt-drawer-foot"></div>';

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    document.getElementById('nt-drawer-close').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  function openDrawer() {
    injectDrawer();
    renderDrawerContents();
    document.getElementById('nt-drawer-backdrop').classList.add('open');
    document.getElementById('nt-cart-drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    const backdrop = document.getElementById('nt-drawer-backdrop');
    const drawer = document.getElementById('nt-cart-drawer');
    if (backdrop) backdrop.classList.remove('open');
    if (drawer) drawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderDrawerContents() {
    const meter = document.getElementById('nt-shipping-meter');
    const body = document.getElementById('nt-drawer-body');
    const foot = document.getElementById('nt-drawer-foot');
    if (!meter || !body || !foot) return;

    const cart = getCart();
    const subtotal = getSubtotal();
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));

    if (subtotal >= FREE_SHIPPING_THRESHOLD) {
      meter.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;font-weight:600;color:var(--success);">' +
          '<span>¡Envío estándar GRATIS desbloqueado!</span>' +
          '<span class="mono">100%</span>' +
        '</div>' +
        '<div class="shipping-bar"><div class="shipping-bar-fill unlocked" style="width:100%"></div></div>';
    } else {
      meter.innerHTML =
        '<div>Te faltan <strong class="mono">' + formatPrice(remaining) + '</strong> para desbloquear envío estándar gratis.</div>' +
        '<div class="shipping-bar"><div class="shipping-bar-fill" style="width:' + pct + '%"></div></div>';
    }

    if (cart.length === 0) {
      body.innerHTML =
        '<div style="text-align:center;padding:48px 16px;">' +
          '<div style="width:54px;height:54px;margin:0 auto 14px;border-radius:14px;background:var(--surface);display:grid;place-items:center;color:var(--ink-muted);">' +
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
          '</div>' +
          '<h3 style="margin:0 0 6px;font-size:16px;">Tu carrito está vacío</h3>' +
          '<p style="margin:0 0 20px;font-size:14px;color:var(--ink-secondary);">Explora nuestras cámaras, óptica y audio de estudio.</p>' +
          '<a href="tienda.html" class="btn btn-primary btn-sm">Ir al catálogo</a>' +
        '</div>';
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = cart.map(function (item) {
      return (
        '<div class="drawer-item">' +
          '<a href="producto.html?id=' + encodeURIComponent(item.id) + '" class="drawer-thumb">' +
            '<img src="' + item.image + '" alt="' + escapeHtml(item.name) + '" onerror="this.onerror=null;this.src=window.NovaTechStore.FALLBACK_SVG;">' +
          '</a>' +
          '<div>' +
            '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">' +
              '<a href="producto.html?id=' + encodeURIComponent(item.id) + '" style="font-weight:700;font-size:14.5px;line-height:1.3;">' + escapeHtml(item.name) + '</a>' +
              '<button type="button" data-remove-key="' + escapeHtml(item.key) + '" aria-label="Eliminar producto" style="border:0;background:none;color:var(--ink-muted);padding:2px;font-size:13px;">✕</button>' +
            '</div>' +
            (item.variant ? '<div style="font-size:12.5px;color:var(--ink-muted);margin:3px 0 10px;">' + escapeHtml(item.variant) + '</div>' : '') +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<div class="drawer-qty">' +
                '<button type="button" data-qty-key="' + escapeHtml(item.key) + '" data-qty-delta="-1" aria-label="Disminuir cantidad">−</button>' +
                '<span>' + item.qty + '</span>' +
                '<button type="button" data-qty-key="' + escapeHtml(item.key) + '" data-qty-delta="1" aria-label="Aumentar cantidad">+</button>' +
              '</div>' +
              '<strong class="mono" style="font-size:14.5px;">' + formatPrice(item.price * item.qty) + '</strong>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    body.querySelectorAll('[data-qty-key]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateQty(btn.getAttribute('data-qty-key'), parseInt(btn.getAttribute('data-qty-delta'), 10));
      });
    });

    body.querySelectorAll('[data-remove-key]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        removeItem(btn.getAttribute('data-remove-key'));
      });
    });

    foot.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;">' +
        '<span style="font-size:14px;color:var(--ink-secondary);">Subtotal estimado</span>' +
        '<strong class="mono" style="font-size:20px;">' + formatPrice(subtotal) + '</strong>' +
      '</div>' +
      '<div style="font-size:12.5px;color:var(--ink-muted);margin-bottom:14px;">Usa el código <strong class="mono" style="color:var(--accent);">LESWI10</strong> en el checkout para -10%.</div>' +
      '<a href="checkout.html" class="btn btn-primary btn-block">Finalizar compra →</a>';
  }

  function syncCartUI() {
    const count = getCartCount();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = String(count);
    });
    renderDrawerContents();
    window.dispatchEvent(new CustomEvent('novatech:cartchange', { detail: { count: count, subtotal: getSubtotal() } }));
  }

  /* ------------------------------------------------------------------------
     Global Event Binding on DOMContentLoaded
     ------------------------------------------------------------------------ */
  function initStore() {
    injectDrawer();
    syncCartUI();

    // Open cart drawer buttons
    document.querySelectorAll('[data-open-cart]').forEach(function (btn) {
      btn.addEventListener('click', openDrawer);
    });

    // Mobile menu toggle
    const mobileBtn = document.getElementById('nt-mobile-toggle');
    const mobileNav = document.getElementById('nt-mobile-nav');
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', function () {
        const isOpen = mobileNav.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    // Delegated quick-add buttons
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('[data-quick-add]');
      if (!btn) return;
      const productId = btn.getAttribute('data-quick-add');
      addToCart(productId, null, 1);
    });

    // Cross-tab cart synchronization
    window.addEventListener('storage', function (e) {
      if (e.key === CART_KEY) syncCartUI();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStore);
  } else {
    initStore();
  }

  window.NovaTechStore = {
    PRODUCTS: PRODUCTS,
    FALLBACK_SVG: FALLBACK_SVG,
    FREE_SHIPPING_THRESHOLD: FREE_SHIPPING_THRESHOLD,
    formatPrice: formatPrice,
    getProductById: getProductById,
    validatePromo: validatePromo,
    getCart: getCart,
    addToCart: addToCart,
    updateQty: updateQty,
    removeItem: removeItem,
    clearCart: clearCart,
    getCartCount: getCartCount,
    getSubtotal: getSubtotal,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    showToast: showToast,
    renderProductCard: renderProductCard
  };
})();
