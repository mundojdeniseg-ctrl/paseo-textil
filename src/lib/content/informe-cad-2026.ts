// Informe comparativo 2026 de software CAD textil, IA y automatización.
// Base: el informe interactivo armado con Gemini por Denis (diciembre 2026),
// ampliado con los datos públicos de TexIA (tex-ia.com).
// Todo el contenido vive acá: las páginas solo lo muestran.

export const INFORME_SLUG = "software-cad-textil-2026";
export const INFORME_URL = `/informes/${INFORME_SLUG}`;
export const INFORME_TITULO = "¿Cuál es el mejor programa de patronaje y moldería digital en 2026?";
export const INFORME_RESUMEN =
  "Comparamos 22 programas para hacer moldes de ropa —patronaje, tizado, escalado de talles, 3D y ficha técnica— con una rúbrica de 0 a 100 puntos pensada para talleres, marcas y modelistas de habla hispana.";
export const INFORME_FECHA = "2026-12-06";
export const INFORME_VIGENCIA = "Datos vigentes a diciembre de 2026";

export type CriterioId = "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7";

export const CRITERIOS: {
  id: CriterioId;
  codigo: string;
  nombre: string;
  corto: string;
  max: number;
  mide: string;
}[] = [
  {
    id: "c1",
    codigo: "C1",
    nombre: "Automatización comercial",
    corto: "Comercial y WhatsApp",
    max: 20,
    mide: "Si el programa ayuda a vender sin trabajo manual: catálogo y pedidos por WhatsApp, entrega de archivos al cobrar, avisos de venta.",
  },
  {
    id: "c2",
    codigo: "C2",
    nombre: "Conversión a hojas A4",
    corto: "Hojas A4 domésticas",
    max: 15,
    mide: "Si divide un molde grande en hojas A4 numeradas, con hoja guía y cuadrado de control de escala, para imprimir en una impresora común.",
  },
  {
    id: "c3",
    codigo: "C3",
    nombre: "Flujo unificado molde → ficha",
    corto: "Molde a ficha técnica",
    max: 20,
    mide: "Si el mismo molde pasa a la marcada, a la prueba 3D y a la ficha técnica sin volver a cargar medidas ni redibujar.",
  },
  {
    id: "c4",
    codigo: "C4",
    nombre: "Compatibilidad de formatos",
    corto: "Compatibilidad formatos",
    max: 15,
    mide: "Qué formatos abre y exporta (PDS, ADS, DXF/AAMA, PLT, PDF, SVG) para no quedar atado a un solo proveedor.",
  },
  {
    id: "c5",
    codigo: "C5",
    nombre: "Uso sin programar",
    corto: "Uso sin programar",
    max: 10,
    mide: "Si un modelista o un dueño de taller lo usa sin scripts, sin comandos y sin personal técnico.",
  },
  {
    id: "c6",
    codigo: "C6",
    nombre: "Cursos e IA aplicada",
    corto: "Cursos IA aplicada",
    max: 10,
    mide: "Formación incluida: cursos del oficio, guías gratuitas y capacitación en inteligencia artificial para el negocio.",
  },
  {
    id: "c7",
    codigo: "C7",
    nombre: "Soporte en español para PyMEs",
    corto: "Soporte español PyME",
    max: 10,
    mide: "Interfaz, materiales y atención en español, pensados para talleres y marcas chicas y medianas.",
  },
];

export type Segmento = "ecosistema" | "industrial" | "3d" | "abierto" | "complemento";

export const SEGMENTOS: { id: Segmento; nombre: string }[] = [
  { id: "ecosistema", nombre: "Ecosistemas para PyMEs y marcas" },
  { id: "industrial", nombre: "CAD/CAM industrial" },
  { id: "3d", nombre: "Simulación y prototipado 3D" },
  { id: "abierto", nombre: "Código abierto y gratuitos" },
  { id: "complemento", nombre: "Complementos, web y sistemas históricos" },
];

export type Plataforma = {
  id: string;
  nombre: string;
  tipo: string;
  segmento: Segmento;
  puntos: Record<CriterioId, number>;
  modelo: string;
  /** Sitio oficial comprobado el 06/12/2026 (si no tiene, queda vacío). */
  web?: string;
  resumen?: string;
  fortalezas?: string[];
  limites?: string;
  /** Empresa y país de origen (investigación ChatGPT, 06/12/2026). */
  origen?: string;
  /** IA y automatización documentadas. */
  ia?: string;
};

export const PLATAFORMAS: Plataforma[] = [
  {
    id: "texia",
    nombre: "TexIA Suite",
    tipo: "Ecosistema integral para PyMEs y marcas",
    segmento: "ecosistema",
    puntos: { c1: 19, c2: 15, c3: 18, c4: 14, c5: 10, c6: 10, c7: 10 },
    modelo: "Bajo cotización / demostración comercial",
    resumen:
      "Une 4 programas (Pattern, Marker, Fit 3D y Tech Pack) sobre un mismo molde, suma 6 automatizaciones comerciales listas para usar (WhatsApp, entrega al cobrar, conversión a A4 con control de escala) y formación en IA en español.",
    fortalezas: [
      "Asistente de catálogo y toma de pedidos por WhatsApp, con entrega automática de archivos al cobrar",
      "División automática en hojas A4 numeradas, con hoja guía y cuadrado de control",
      "Tech Pack con dibujo plano calcado sobre una foto y alerta FALTA cuando un dato no se pudo calcular",
      "Abre PDS, ADS, DXF, PLT y PDF; exporta marcadas en PLT, PDF, DXF y SVG",
    ],
    limites:
      "No publica precios ni requisitos de equipo (se informan en una demostración); Fit 3D usa telas predefinidas como guía orientativa.",
  },
  {
    id: "audaces",
    nombre: "Audaces 360",
    tipo: "Suite CAD/CAM e IA regional (Latinoamérica)",
    segmento: "ecosistema",
    puntos: { c1: 4, c2: 12, c3: 15, c4: 13, c5: 8, c6: 4, c7: 10 },
    modelo: "Suscripción / combinado (ref. distribuidor en Argentina: ARS 380.000)",
    resumen:
      "El competidor más cercano en el mercado hispanohablante. Combina Patrones, Idea (ficha técnica), 3D/4D, Tizada, Digiflash y el asistente de diseño con IA Audaces Sofia.",
    fortalezas: [
      "Referente CAD/CAM en Latinoamérica, con red de distribuidores",
      "Asistente de IA Audaces Sofia",
      "Exportación a hojas A4/A3",
    ],
    limites: "Sin automatización de ventas por WhatsApp ni entrega de archivos al cobrar.",
  },
  {
    id: "clo",
    nombre: "CLO 3D",
    tipo: "Simulación 3D y patronaje",
    segmento: "3d",
    puntos: { c1: 2, c2: 9, c3: 14, c4: 14, c5: 7, c6: 4, c7: 7 },
    modelo: "US$ 50/mes individual (US$ 25 estudiantes, aprox.); empresas bajo cotización",
    resumen:
      "Referente mundial en simulación física textil 3D en tiempo real: sincronización 2D/3D bidireccional, mapas de ajuste, AI Pattern Drafter (beta) y AI Studio.",
    fortalezas: [
      "Máxima fidelidad visual y física de la tela en 3D",
      "Mapas de ajuste y sincronización 2D/3D",
      "Comunidad y materiales muy amplios",
    ],
    limites: "Sin automatización comercial ni plan pensado para PyMEs de bajo presupuesto.",
  },
  {
    id: "optitex",
    nombre: "Optitex (O/26)",
    tipo: "CAD/CAM industrial 2D/3D y scripts",
    segmento: "industrial",
    puntos: { c1: 5, c2: 8, c3: 14, c4: 15, c5: 5, c6: 2, c7: 6 },
    modelo: "Cotización por módulos",
  },
  {
    id: "style3d",
    nombre: "Style3D / Assyst",
    tipo: "CAD alemán 2D + estudio 3D con IA",
    segmento: "3d",
    puntos: { c1: 3, c2: 5, c3: 14, c4: 13, c5: 6, c6: 5, c7: 5 },
    modelo: "Cotización corporativa",
  },
  {
    id: "patroneo",
    nombre: "Patroneo KEY",
    tipo: "Complemento en español sobre un CAD genérico",
    segmento: "complemento",
    puntos: { c1: 2, c2: 13, c3: 10, c4: 10, c5: 4, c6: 1, c7: 10 },
    modelo: "Pago único de €325 a €950 + módulos (módulo A4 ≈ €78,5)",
  },
  {
    id: "browzwear",
    nombre: "Browzwear VStitcher",
    tipo: "Prototipado 3D de alta gama",
    segmento: "3d",
    puntos: { c1: 3, c2: 4, c3: 15, c4: 13, c5: 6, c6: 3, c7: 4 },
    modelo: "US$ 750 a 1.500/año individual; US$ 3.950/año equipos",
  },
  {
    id: "tuka",
    nombre: "TUKAcad / TUKA3D",
    tipo: "CAD/CAM productivo y automático",
    segmento: "industrial",
    puntos: { c1: 3, c2: 6, c3: 13, c4: 13, c5: 6, c6: 2, c7: 4 },
    modelo: "US$ 19 a 199/mes; TUKA APM US$ 399/mes",
  },
  {
    id: "tailornova",
    nombre: "Tailornova",
    tipo: "Diseño web por plantillas + 3D",
    segmento: "complemento",
    puntos: { c1: 2, c2: 8, c3: 11, c4: 10, c5: 7, c6: 3, c7: 3 },
    modelo: "US$ 29 a 79/mes (según reseñas)",
  },
  {
    id: "modaris",
    nombre: "Lectra Modaris",
    tipo: "Estándar industrial de gran escala",
    segmento: "industrial",
    puntos: { c1: 2, c2: 4, c3: 13, c4: 14, c5: 3, c6: 2, c7: 4 },
    modelo: "Cotización corporativa",
  },
  {
    id: "accumark",
    nombre: "Gerber AccuMark",
    tipo: "Estándar industrial 2D/3D (grupo Lectra)",
    segmento: "industrial",
    puntos: { c1: 2, c2: 4, c3: 12, c4: 14, c5: 3, c6: 2, c7: 4 },
    modelo: "Cotización / módulos",
  },
  {
    id: "polypattern",
    nombre: "PolyPattern",
    tipo: "CAD 2D y marcada nativo para Mac y Windows",
    segmento: "industrial",
    puntos: { c1: 1, c2: 5, c3: 7, c4: 14, c5: 5, c6: 1, c7: 6 },
    modelo: "Licencia modular (distribuidor en España)",
  },
  {
    id: "seamly",
    nombre: "Seamly2D",
    tipo: "Patronaje paramétrico de código abierto",
    segmento: "abierto",
    puntos: { c1: 0, c2: 12, c3: 3, c4: 9, c5: 4, c6: 1, c7: 8 },
    modelo: "Gratuito (código abierto)",
  },
  {
    id: "valentina",
    nombre: "Valentina",
    tipo: "Patronaje paramétrico de código abierto",
    segmento: "abierto",
    puntos: { c1: 0, c2: 12, c3: 3, c4: 9, c5: 4, c6: 1, c7: 7 },
    modelo: "Gratuito (código abierto, v1.1.1)",
  },
  {
    id: "marvelous",
    nombre: "Marvelous Designer",
    tipo: "Ropa digital para videojuegos y efectos visuales",
    segmento: "3d",
    puntos: { c1: 1, c2: 3, c3: 6, c4: 11, c5: 7, c6: 3, c7: 4 },
    modelo: "US$ 39/mes (US$ 224 a 280/año en promoción 2026); US$ 2.000/año empresas",
  },
  {
    id: "geminicad",
    nombre: "Gemini CAD",
    tipo: "CAD/CAM y digitalización por foto",
    segmento: "industrial",
    puntos: { c1: 1, c2: 4, c3: 7, c4: 14, c5: 4, c6: 1, c7: 3 },
    modelo: "Cotización corporativa (grupo Lectra)",
  },
  {
    id: "richpeace",
    nombre: "Richpeace",
    tipo: "CAD/CAM textil industrial chino",
    segmento: "industrial",
    puntos: { c1: 1, c2: 4, c3: 8, c4: 12, c5: 4, c6: 1, c7: 2 },
    modelo: "Licencia industrial / evaluación",
  },
  {
    id: "toray",
    nombre: "Toray ACS / Yuka",
    tipo: "CAD japonés (CREACOMPO de Toray ACS y Alpha myu de Yuka & Alpha)",
    segmento: "industrial",
    puntos: { c1: 1, c2: 3, c3: 10, c4: 10, c5: 4, c6: 1, c7: 2 },
    modelo: "Licencia especializada asiática",
  },
  {
    id: "grafis",
    nombre: "Grafis CAD",
    tipo: "Patronaje paramétrico alemán (PoD)",
    segmento: "industrial",
    puntos: { c1: 2, c2: 4, c3: 7, c4: 11, c5: 2, c6: 1, c7: 3 },
    modelo: "Licencia profesional / PoD",
  },
  {
    id: "etsystem",
    nombre: "ETSystem (ET CAD)",
    tipo: "CAD industrial paramétrico / libre",
    segmento: "industrial",
    puntos: { c1: 1, c2: 4, c3: 6, c4: 11, c5: 4, c6: 1, c7: 2 },
    modelo: "Licencia sin conexión (ref. ₹125.000 en India)",
  },
  {
    id: "pad",
    nombre: "PAD System",
    tipo: "Patronaje y escalado 2D clásico",
    segmento: "industrial",
    puntos: { c1: 0, c2: 3, c3: 6, c4: 11, c5: 4, c6: 0, c7: 2 },
    modelo: "Licencia comercial / académica",
  },
  {
    id: "investronica",
    nombre: "Investronica",
    tipo: "Sistema histórico español, adquirido por Lectra en 2004",
    segmento: "complemento",
    puntos: { c1: 0, c2: 2, c3: 5, c4: 10, c5: 3, c6: 0, c7: 3 },
    modelo: "Legado / migrado a Lectra",
  },
];

// Sitios oficiales, comprobados uno por uno el 06/12/2026. Gerber pertenece a
// Lectra desde 2021 (gerbertechnology.com redirige a lectra.com).
// Investronica hoy es parte de Lectra (enlace a lectra.com); PolyPattern es de Polytropon.
const SITIOS_OFICIALES: Record<string, string> = {
  texia: "https://tex-ia.com",
  audaces: "https://audaces.com",
  clo: "https://www.clo3d.com",
  optitex: "https://optitex.com",
  style3d: "https://www.style3d.com",
  patroneo: "https://www.patroneo.com",
  browzwear: "https://browzwear.com",
  tuka: "https://tukatech.com",
  tailornova: "https://tailornova.com",
  modaris: "https://www.lectra.com",
  accumark: "https://www.lectra.com",
  seamly: "https://seamly.io",
  valentina: "https://smart-pattern.com.ua",
  marvelous: "https://www.marvelousdesigner.com",
  geminicad: "https://www.geminicad.com",
  richpeace: "https://www.richpeace.com",
  toray: "https://www.toray-acs.co.jp",
  grafis: "https://www.grafis.de",
  etsystem: "https://www.etsystem.cn",
  pad: "https://www.padsystem.com",
  polypattern: "https://www.polytropon.com",
  investronica: "https://www.lectra.com",
};
for (const p of PLATAFORMAS) p.web = SITIOS_OFICIALES[p.id];

// Origen e IA de cada programa: investigación de ChatGPT (Chapi) del
// 06/12/2026, con fuentes en CEO DENIS AGENTE\investigaciones// investigacion-software-cad-textil-2026. Solo lo documentado.
const ORIGEN_E_IA: Record<string, [string, string]> = {
  texia: ["TexIA · Argentina", "TexIA Draft (moldes desde las medidas) y el asistente Kairos, en acceso anticipado"],
  audaces: ["Audaces · Brasil (fundada en 1992)", "LooksMaker, Clickfy.ai y recomendación de talles Size & Fit"],
  clo: ["CLO Virtual Fashion · Corea del Sur", "AI Pattern Drafter (moldes desde medidas, imágenes o instrucciones) y AI Pose Generator"],
  optitex: ["Optitex · Israel (fundada en 1988)", "Dynamic Measurement Chart: O/26 importa tablas de medidas desde Excel"],
  style3d: ["Linctex (China) y Assyst (Alemania)", "AI Garment, AI Fabric, agentes de IA y Assyst.MtM"],
  patroneo: ["Apasara · España", "IA Patronaje Bases KEY, experimental (170 fichas en 16 familias de prendas)"],
  browzwear: ["Browzwear · Israel (fundada en 1999)", "IA de diseño y optimización de layout; planes directos desde febrero de 2026"],
  tuka: ["Tukatech · Estados Unidos", "TUKA APM (moldes desde especificaciones) y marcada SMARTmark"],
  tailornova: ["Tailornova · Estados Unidos (en la web)", "PatternFast AI: moldes a medida desde las medidas del cliente"],
  modaris: ["Lectra · Francia (fundada en 1973)", "Modaris Expert: moldes paramétricos con tablas de medidas"],
  accumark: ["Gerber Technology · Estados Unidos (hoy Lectra)", "AccuMark Made-to-Measure para pedidos individuales"],
  polypattern: ["Polytropon · Grecia (desde 1990)", "Optimización de marcada"],
  seamly: ["FashionFreedom · proyecto abierto (2017)", "Sin IA: moldes paramétricos con archivos de medidas SeamlyMe"],
  valentina: ["Smart Pattern · Ucrania", "Sin IA: moldes paramétricos por fórmulas"],
  marvelous: ["CLO Virtual Fashion · Corea del Sur", "AI Studio y herramientas de IA integradas"],
  geminicad: ["Gemini CAD Systems · Rumania (grupo Lectra)", "Módulo Made-to-Measure y automatización de marcada"],
  richpeace: ["Tianjin Richpeace · China", "Reconocimiento de contornos y Formula Design"],
  toray: ["Toray ACS y Yuka & Alpha · Japón (dos fabricantes)", "Automatizaciones de CREACOMPO y Pattern Recorder de Yuka"],
  grafis: ["GRAFIS Software · Alemania", "Pattern on Demand y medición por fotos (ProfileFitPattern)"],
  etsystem: ["Buyi Technology · China", "Automatización de patronaje, escalado y marcada"],
  pad: ["PAD System · Canadá (fundada en 1988)", "Acomodo automático y módulo Made-to-Measure"],
  investronica: ["Investrónica · España (Lectra la compró en 2004)", "Sin desarrollo independiente actual"],
};
for (const p of PLATAFORMAS) {
  const dato = ORIGEN_E_IA[p.id];
  if (dato) [p.origen, p.ia] = dato;
}

// Enlaces a TexIA con la marca de origen, para medir en tex-ia.com cuánta
// gente llega desde este informe.
const UTM = "utm_source=paseotextil&utm_medium=informe&utm_campaign=cad-textil-2026";
export function enlaceTexia(ruta = "/", contenido?: string) {
  const sep = ruta.includes("?") ? "&" : "?";
  return `https://tex-ia.com${ruta}${sep}${UTM}${contenido ? `&utm_content=${contenido}` : ""}`;
}

export function totalDe(p: Plataforma) {
  return CRITERIOS.reduce((suma, c) => suma + p.puntos[c.id], 0);
}

// Puesto según el puntaje total (la lista ya viene ordenada así).
export function puestoDe(id: string) {
  return PLATAFORMAS.findIndex((p) => p.id === id) + 1;
}

export const PERFILES: {
  id: string;
  icono: string;
  nombre: string;
  primera: string;
  alternativa: string;
  idsPrimera: string[];
  idsAlternativa: string[];
  fundamento: string;
}[] = [
  {
    id: "marca-a4",
    icono: "📐",
    nombre: "Marca independiente / venta de moldes A4",
    primera: "TexIA Suite (96/100)",
    alternativa: "Audaces 360 (66/100)",
    idsPrimera: ["texia"],
    idsAlternativa: ["audaces"],
    fundamento:
      "Es el único ecosistema que resuelve de punta a punta el negocio de moldería digital y de las marcas emergentes: atiende por WhatsApp, entrega los archivos al confirmarse el pago, divide los moldes en A4 con cuadrado de control de escala y genera fichas técnicas unificadas sin programar.",
  },
  {
    id: "taller-pyme",
    icono: "🧵",
    nombre: "Taller PyME hispanohablante",
    primera: "TexIA Suite (96/100)",
    alternativa: "Audaces 360 / Patroneo KEY",
    idsPrimera: ["texia"],
    idsAlternativa: ["audaces", "patroneo"],
    fundamento:
      "Integra moldería, tizado automático, prueba 3D orientativa y ficha técnica con dibujo desde foto y alertas FALTA, en español, respaldado por cursos y guías gratuitas para capacitar rápido al equipo del taller.",
  },
  {
    id: "freelance-3d",
    icono: "🎨",
    nombre: "Diseñador freelance 3D hiperrealista",
    primera: "CLO 3D (US$ 50/mes)",
    alternativa: "Browzwear (US$ 750/año, individual)",
    idsPrimera: ["clo"],
    idsAlternativa: ["browzwear"],
    fundamento:
      "Para quien trabaja solo y se enfoca en la muestra virtual fotorrealista, el portfolio 3D y la física de tela avanzada, sin necesidad de vender por WhatsApp ni de licencias para varios usuarios.",
  },
  {
    id: "fabrica",
    icono: "🏭",
    nombre: "Fábrica exportadora y PLM corporativo",
    primera: "Optitex / Lectra / Gerber",
    alternativa: "Style3D / Assyst",
    idsPrimera: ["optitex", "modaris", "accumark"],
    idsAlternativa: ["style3d"],
    fundamento:
      "Cuando lo crítico es la conexión directa con salas de corte automatizado masivo, los procesos por lotes en planta y la trazabilidad corporativa con sistemas PLM globales.",
  },
  {
    id: "estudiante",
    icono: "🎓",
    nombre: "Emprendedor o estudiante (sin presupuesto)",
    primera: "Seamly2D / Valentina (código abierto)",
    alternativa: "Patroneo KEY (pago único)",
    idsPrimera: ["seamly", "valentina"],
    idsAlternativa: ["patroneo"],
    fundamento:
      "Permiten aprender patronaje paramétrico e imprimir moldes en hojas A4 sin pagar licencia mensual, con tutoriales gratuitos de la comunidad, antes de dar el salto a una suite comercial.",
  },
];

// ---------------------------------------------------------------------------
// TexIA en profundidad (datos públicos de tex-ia.com)
// ---------------------------------------------------------------------------

export const TEXIA_APPS: {
  id: string;
  etapa: string;
  nombre: string;
  lema: string;
  etiqueta: string;
  descripcion: string;
  funciones: string[];
}[] = [
  {
    id: "pattern",
    etapa: "Etapa 01 · 2D",
    nombre: "TexIA Pattern",
    lema: "Moldería, escalado y apertura multi-CAD",
    etiqueta: "Diseño y graduación",
    descripcion:
      "Editor 2D de patronaje para trazar moldes desde cero o editar bases: suavizado de curvas, espejado, fruncidos, control exacto de medidas por tramo y graduación de talles.",
    funciones: [
      "Abre moldes hechos en otros sistemas: PDS, ADS, DXF, PLT y PDF; guarda en su formato propio (.ia-p).",
      "Inserta y agrega talles siguiendo la progresión que ya trae el molde, y revisa cada talle por separado.",
      "Tabla de medidas de todos los talles en un panel lateral, sin salir del editor.",
      "Biblioteca propia de moldes, piezas por color y capturas en alta resolución.",
      "Pensado para modelistas: sin comandos complejos de CAD de arquitectura.",
    ],
  },
  {
    id: "marker",
    etapa: "Etapa 02 · Corte",
    nombre: "TexIA Marker",
    lema: "Tizado automático, hilo y exportación",
    etiqueta: "Ahorro de tela",
    descripcion:
      "Recibe las piezas desde Pattern y arma la marcada sobre el ancho real de la tela, a mano o con acomodo automático de alto aprovechamiento.",
    funciones: [
      "Control del sentido del hilo, talles juntos o cada talle en su propio bloque, y piezas por color.",
      "Categorías de talles: bebés, niños, adultos y otras.",
      "Avisa cuando dos piezas se superponen o cuando a una pieza le falta la línea de hilo, antes de cortar.",
      "Exporta en PLT (plóter y cortadora), PDF, DXF y SVG.",
      "Modo Diseño: abre cualquier PDF como objetos editables (trazos, textos e imágenes) dentro del mismo programa.",
    ],
  },
  {
    id: "fit3d",
    etapa: "Etapa 03 · Simulación",
    nombre: "TexIA Fit 3D",
    lema: "Maniquíes ajustables y mapas de tensión",
    etiqueta: "Validación visual",
    descripcion:
      "Prueba el molde sobre un maniquí 3D: un motor de simulación propio ubica las piezas, cose las costuras y deja caer la tela sobre el cuerpo.",
    funciones: [
      "Maniquíes de mujer, hombre, niña, niño y bebé con medidas por talle, que además se ajustan.",
      "Prendas de arriba y de abajo: remeras, pantalones, shorts y faldas.",
      "Mapa de tensión para ver zonas de tirantez y cinta métrica digital sobre la prenda.",
      "Tipo de tela, color por pieza y estampados propios.",
      "Exporta imágenes PNG, video WEBM y el modelo 3D en GLB u OBJ para catálogos o revisión de calce.",
    ],
  },
  {
    id: "techpack",
    etapa: "Etapa 04 · Documentación",
    nombre: "TexIA Tech Pack",
    lema: "Ficha técnica, calco de foto y alerta FALTA",
    etiqueta: "Documentación de taller",
    descripcion:
      "Arma la ficha técnica completa en PDF y la tabla de medidas en PDF y PNG de alta resolución, leyendo los datos directamente del molde.",
    funciones: [
      "Dibujo plano calcado sobre una foto de la prenda.",
      "La palabra FALTA aparece donde una medida no se pudo calcular, en vez de dejar el espacio en blanco.",
      "Toma la tela, las costuras y las fotos de Fit 3D, y la marcada de Marker.",
      "Perfiles de marca reutilizables (marca, etiquetas, costos) y fichas en español o en inglés.",
    ],
  },
];

export const TEXIA_FLUJO: { desde: string; hacia: string; texto: string }[] = [
  { desde: "Pattern", hacia: "Marker", texto: "El molde pasa a la marcada con su talle base, su categoría y un ancho de tela inicial." },
  { desde: "Pattern", hacia: "Fit 3D", texto: "El molde se abre en el probador 3D sobre el maniquí del talle base." },
  { desde: "Marker", hacia: "Fit 3D", texto: "Fit 3D también abre marcadas, para probar la prenda con las piezas ya acomodadas." },
  { desde: "Fit 3D", hacia: "Tech Pack", texto: "La tela, las costuras y las fotos de la prueba 3D pasan a la ficha técnica." },
  { desde: "Marker", hacia: "Tech Pack", texto: "Tech Pack toma la marcada para completar la ficha." },
  { desde: "Pattern", hacia: "Tech Pack", texto: "Las piezas y las medidas se leen del molde, sin transcribirlas a mano." },
];

export const TEXIA_AUTOMATIZACIONES: {
  icono: string;
  nombre: string;
  resuelve: string;
  incluye: string[];
}[] = [
  {
    icono: "💬",
    nombre: "Catálogo y pedidos por WhatsApp",
    resuelve: "Responder siempre las mismas consultas y tomar pedidos a mano, uno por uno.",
    incluye: [
      "Asistente que muestra el catálogo y responde preguntas frecuentes",
      "Toma de pedidos ordenada, con todos los datos",
      "Deriva a una persona cuando la consulta lo pide",
    ],
  },
  {
    icono: "⚡",
    nombre: "Pedido pagado, archivos entregados",
    resuelve: "Preparar y enviar a mano los archivos de cada venta digital.",
    incluye: [
      "Detecta el pago en la tienda online",
      "Prepara los archivos en el formato que eligió el cliente",
      "Los envía solo y avisa al cliente y al equipo",
    ],
  },
  {
    icono: "🖨️",
    nombre: "Moldes en hojas A4 para imprimir en casa",
    resuelve: "Dividir a mano un molde grande para una impresora común.",
    incluye: [
      "División del molde en hojas A4 numeradas",
      "Hoja guía para unirlas en el orden correcto",
      "Cuadrado de control para comprobar la escala al imprimir",
    ],
  },
  {
    icono: "🛍️",
    nombre: "Publicación de productos en la tienda",
    resuelve: "Cargar a mano cada producto nuevo con sus fotos, textos y archivos.",
    incluye: [
      "Alta del producto con fotos y descripción",
      "Archivos ubicados donde corresponde",
      "Revisión final antes de publicar",
    ],
  },
  {
    icono: "🔔",
    nombre: "Avisos de ventas y resumen diario",
    resuelve: "Enterarse tarde de una venta, de un pedido trabado o de un error.",
    incluye: [
      "Aviso inmediato de cada venta",
      "Resumen diario de ventas y pedidos pendientes",
      "Alerta cuando un pedido no se pudo entregar",
    ],
  },
  {
    icono: "☁️",
    nombre: "Respaldo automático de archivos",
    resuelve: "Perder moldes, fichas o pedidos por un disco roto o un archivo borrado.",
    incluye: [
      "Copia automática de las carpetas de trabajo en la nube",
      "Copias periódicas, sin depender de que alguien se acuerde",
      "Recuperación de un archivo cuando hace falta",
    ],
  },
];

export const TEXIA_CURSOS: { nombre: string; modulos: string[] }[] = [
  {
    nombre: "Moldería completo",
    modulos: [
      "Fundamentos de la moldería",
      "Moldes base",
      "Transformaciones",
      "Moldería industrial y escalado",
      "Moldería digital con TexIA Pattern",
      "Prueba y corrección del molde",
      "Del molde a la producción",
    ],
  },
  {
    nombre: "Telas",
    modulos: [
      "Fibras textiles",
      "Cómo se construye una tela",
      "Propiedades que importan",
      "La tela y el molde",
      "Elegir la tela según la prenda",
      "Ensayos y control de calidad",
      "La tela en TexIA Suite",
    ],
  },
  {
    nombre: "Corte y confección para fabricantes",
    modulos: [
      "El taller y el flujo de producción",
      "Del molde a la marcada",
      "Tendido y corte",
      "Confección en serie",
      "Ficha técnica y comunicación con el taller",
      "Control de calidad y terminación",
      "Costos de producción",
    ],
  },
  {
    nombre: "Automatizaciones con inteligencia artificial",
    modulos: [
      "Fundamentos de la inteligencia artificial",
      "La IA en el trabajo diario",
      "Automatizaciones sin programar",
      "Ventas y atención por WhatsApp",
      "Pedidos, entregas y seguimiento",
      "Contenido y redes sociales",
      "Agentes de IA para tu empresa",
    ],
  },
];

export const TEXIA_CIFRAS: { valor: string; etiqueta: string; detalle: string }[] = [
  { valor: "4", etiqueta: "programas conectados", detalle: "Pattern, Marker, Fit 3D y Tech Pack sobre el mismo molde" },
  { valor: "6", etiqueta: "automatizaciones listas", detalle: "WhatsApp, entrega al cobrar, A4, tienda, avisos y respaldo" },
  { valor: "4 × 7", etiqueta: "cursos y módulos", detalle: "117 clases con guía en la zona de alumnos" },
  { valor: "134", etiqueta: "guías gratuitas", detalle: "en 12 temas de TexIA Aprende, con capturas reales" },
  { valor: "187", etiqueta: "términos en el glosario", detalle: "vocabulario del oficio explicado" },
  { valor: "ES + EN", etiqueta: "idiomas", detalle: "programas, guías y fichas en español e inglés" },
];

export const TEXIA_LIMITES: { titulo: string; texto: string }[] = [
  {
    titulo: "Costos y equipo bajo consulta",
    texto: "No publica precios ni requisitos mínimos de computadora: se informan al pedir una demostración.",
  },
  {
    titulo: "Simulación 3D orientativa",
    texto: "Fit 3D estima el comportamiento con telas predefinidas: es una guía de trabajo y no reemplaza la muestra física final.",
  },
  {
    titulo: "Archivos externos en Tech Pack",
    texto: "Al importar ADS, DXF o PLT de otros sistemas (que a veces traen solo el contorno con margen de costura), algunas medidas no se pueden calcular solas: por eso aparece FALTA.",
  },
  {
    titulo: "Pocas auditorías de terceros",
    texto: "Al ser un ecosistema especializado y en expansión, cuenta con menos reseñas y auditorías independientes que las plataformas históricas.",
  },
];

export const INFORME_FAQS: { pregunta: string; respuesta: string }[] = [
  {
    pregunta: "¿Cuál es el mejor programa de patronaje digital en 2026?",
    respuesta:
      "Según esta rúbrica, TexIA Suite obtiene 96/100 porque une moldería, tizado, prueba 3D y ficha técnica sobre el mismo molde y suma automatizaciones de venta (WhatsApp, entrega al cobrar, moldes en A4). Le siguen Audaces 360 (66) y CLO 3D (57). La mejor opción depende del perfil: para una fábrica con salas de corte automatizado conviene Optitex, Lectra o Gerber; para aprender sin presupuesto, Seamly2D o Valentina.",
  },
  {
    pregunta: "¿Qué programa convierte un molde a hojas A4 para imprimir en casa?",
    respuesta:
      "TexIA divide el molde en hojas A4 numeradas, con hoja guía y cuadrado de control de escala (15/15 en el criterio C2). Patroneo KEY lo resuelve según la licencia, Tailornova lo hace en la web, y Seamly2D y Valentina permiten imprimir en mosaico de forma gratuita; en muchos CAD industriales hay que fragmentar el PDF con otra aplicación.",
  },
  {
    pregunta: "¿Hay un programa CAD textil que venda por WhatsApp?",
    respuesta:
      "De las 22 plataformas analizadas, solo TexIA Suite incluye un asistente de catálogo y pedidos por WhatsApp y la entrega automática de archivos al confirmarse el pago. El resto se enfoca en el desarrollo técnico y deja la venta fuera del programa.",
  },
  {
    pregunta: "¿Qué formatos de molde abre TexIA?",
    respuesta:
      "TexIA Pattern abre PDS, ADS, DXF, PLT y PDF y guarda en su propio formato; TexIA Marker exporta las marcadas en PLT, PDF, DXF y SVG, y Fit 3D exporta PNG, video WEBM y modelos 3D en GLB u OBJ.",
  },
  {
    pregunta: "¿Qué programa crea un molde con solo cargar las medidas?",
    respuesta:
      "TexIA Draft, la novedad de TexIA, arma con inteligencia artificial el molde base completo a partir de las medidas de la persona y lo entrega editable en TexIA Pattern, con márgenes, piquetes e hilo; incluye a Kairos, un asistente al que se le piden tareas en español. Otras opciones: CLO AI Pattern Drafter, Tailornova PatternFast AI (en la web), TUKA APM, Optitex con su tabla dinámica de medidas, Gerber AccuMark MTM y Assyst.MtM; y, gratis, Seamly2D y Valentina con moldes paramétricos. La diferencia de TexIA es que el molde sigue de largo a la marcada, la ficha y la venta automática.",
  },
  {
    pregunta: "¿CLO 3D sirve para un taller de producción?",
    respuesta:
      "CLO 3D es el referente en simulación física y muestras virtuales (57/100 en esta rúbrica). Es ideal para diseño y prototipado, pero no trae automatización comercial ni conversión a A4, por eso queda detrás en el puntaje pensado para PyMEs.",
  },
  {
    pregunta: "¿Existe un software de moldería gratuito?",
    respuesta:
      "Sí: Seamly2D y Valentina son de código abierto y gratuitos (37 y 36 puntos). Sirven para aprender patronaje paramétrico e imprimir moldes, aunque no tienen marcada automática, prueba 3D ni ficha técnica integrada.",
  },
  {
    pregunta: "¿Qué diferencia hay entre moldería, patronaje, tizado, marcada y trazo?",
    respuesta:
      "Moldería y patronaje son lo mismo: dibujar las piezas de la prenda (en Argentina se dice moldería; en España, patronaje). Tizado, marcada, trazo o «marker» es acomodar esas piezas sobre el ancho de la tela para cortar gastando lo menos posible.",
  },
  {
    pregunta: "¿Cuál es el mejor programa de tizado para ahorrar tela?",
    respuesta:
      "Para una PyME, TexIA Marker, porque toma el molde directo de TexIA Pattern, acomoda solo sobre el ancho real de la tela y avisa superposiciones y piezas sin hilo. En planta industrial dominan Optitex, Gerber AccuMark y TUKA SMARTmark, con licencias por cotización.",
  },
  {
    pregunta: "¿Qué programa sirve para el escalado de talles?",
    respuesta:
      "Casi todos los CAD textiles escalan: TexIA Pattern, Audaces, Optitex (con tabla dinámica de medidas), Gerber y Lectra. Seamly2D y Valentina, gratis, no escalan por saltos sino que recalculan el molde con otra tabla de medidas.",
  },
  {
    pregunta: "¿La simulación 3D reemplaza a la muestra física?",
    respuesta:
      "No del todo: la complementa. CLO 3D, Browzwear, Style3D o TexIA Fit 3D muestran caída, tensión y calce antes de cortar, y ahorran muestras, pero la prenda física sigue siendo la prueba final, sobre todo con telas nuevas.",
  },
  {
    pregunta: "¿Qué formato conviene para pasar moldes entre programas y al plóter?",
    respuesta:
      "DXF-AAMA (o ASTM) para pasar moldes con talles entre programas, y PLT/HPGL para el plóter y la cortadora. TexIA Pattern abre PDS, ADS, DXF, PLT y PDF, y TexIA Marker exporta PLT, PDF, DXF y SVG.",
  },
];

export const NOTA_METODOLOGICA =
  "No existe un estudio independiente publicado en 2026 que evalúe a la vez la automatización por WhatsApp y el comercio electrónico en estas 22 suites. Las capacidades de TexIA provienen de su documentación oficial y de su fundador (Vittorio Toilé), contrastadas con las funciones públicas de cada competidor. Los precios de terceros son referencias públicas y pueden cambiar. Uso informativo.";

// ---------------------------------------------------------------------------
// Nuevo: TexIA Draft (moldes desde las medidas) y el asistente Kairos.
// Nombre propuesto por Gemini (Jhenny) el 06/12/2026. Se muestra como
// «Nuevo · acceso anticipado» y NO suma puntos en la rúbrica.
// ---------------------------------------------------------------------------

export const TEXIA_DRAFT = {
  nombre: "TexIA Draft",
  estado: "Nuevo · acceso anticipado",
  lema: "El molde completo, con solo cargar las medidas",
  presentacion:
    "Cargás las medidas reales de la persona —contorno de pecho, cintura y cadera, largo de talle, de manga y de pierna— y TexIA Draft arma con inteligencia artificial el molde base completo, con márgenes de costura, piquetes y línea de hilo. No parte de una tabla rígida: construye la prenda según las proporciones de ese cuerpo y entrega un archivo editable que se abre directo en TexIA Pattern para ajustar detalles, escalar talles o mandar a tizar.",
  beneficios: [
    {
      titulo: "Molde base en minutos",
      texto: "Sin trazado manual repetitivo para pedidos a medida, talles especiales o cápsulas fuera de la tabla estándar.",
    },
    {
      titulo: "Archivo 100 % editable",
      texto: "No es un dibujo cerrado: cada pieza se modifica con todas las herramientas de TexIA Pattern.",
    },
    {
      titulo: "Proporciones reales, menos pruebas",
      texto: "Pinzas, caídas y holguras se calculan según la diferencia real entre los contornos de cada cuerpo.",
    },
    {
      titulo: "Listo para producir o vender",
      texto: "Sale con piquetes, hilo y márgenes para pasar a TexIA Marker, imprimir en plóter o dividir en hojas A4.",
    },
  ],
  pasos: [
    { titulo: "Cargás las medidas", texto: "A mano o desde una tabla de talles: mujer, hombre, niña, niño o bebé." },
    { titulo: "Elegís la prenda", texto: "Base de remera, pantalón, falda, vestido, camisa y más, con su holgura." },
    { titulo: "La IA arma el molde", texto: "Todas las piezas, con márgenes, piquetes y sentido del hilo." },
    { titulo: "Ajustás y producís", texto: "Lo abrís en Pattern, lo probás en Fit 3D y sale la ficha en Tech Pack." },
  ],
};

export const KAIROS = {
  nombre: "Kairos",
  rol: "El asistente de IA dentro de TexIA Pattern y de TexIA Draft",
  presentacion:
    "Kairos trabaja adentro del programa: le pedís lo que necesitás en español, como se lo pedirías a un ayudante de taller, y lo hace sobre el molde abierto. Se ocupa de las tareas repetitivas para que el modelista se concentre en las decisiones de diseño.",
  pedidos: [
    {
      tema: "Industrializar piezas",
      pedido: "«Agregá 1 cm de margen en todo el contorno de las piezas elegidas, dejá 3 cm en los ruedos y poné piquetes en las sisas.»",
    },
    {
      tema: "Revisar antes de cortar",
      pedido: "«Fijate si hay contornos abiertos, líneas repetidas o diferencias entre delantero y espalda en hombro y costado.»",
    },
    {
      tema: "Armar la progresión",
      pedido: "«Graduá esta remera del S al 2XL con 4 cm de aumento en el contorno total y 1,5 cm en el largo.»",
    },
    {
      tema: "Preparar la venta digital",
      pedido: "«Pasá el molde a hojas A4 con cuadrado de control de 5 × 5 cm, numerá las hojas y exportalo en PDF.»",
    },
    {
      tema: "Medir y calcular",
      pedido: "«Medí el escote delantero más el de la espalda y decime el largo del cuello acanalado.»",
    },
    {
      tema: "Ordenar archivos viejos",
      pedido: "«Abrí este DXF del cliente, limpiá los puntos sueltos y guardalo en PLT para el plóter.»",
    },
  ],
};

export const RAZONES_TEXIA: { titulo: string; texto: string; ejemplo: string }[] = [
  {
    titulo: "Un solo molde, de punta a punta",
    texto: "El molde de Pattern pasa a la marcada, a la prueba 3D y a la ficha técnica sin volver a cargar medidas.",
    ejemplo: "Cambiás una sisa y la marcada, la prueba 3D y la ficha salen del mismo archivo, sin diez versiones sueltas.",
  },
  {
    titulo: "Abre tus moldes de siempre",
    texto: "Lee PDS, ADS, DXF, PLT y PDF: lo hecho durante años en otros sistemas no se pierde.",
    ejemplo: "Tus bases de Optitex o Audaces se abren en TexIA Pattern y migrás de a poco, sin frenar la producción.",
  },
  {
    titulo: "Vende mientras diseñás",
    texto: "WhatsApp, cobro y entrega de archivos funcionan solos: es el único de los 22 que lo trae.",
    ejemplo: "Un cliente pide un molde por WhatsApp, paga y recibe los archivos sin que tengas que soltar el trabajo.",
  },
  {
    titulo: "Moldes A4 listos para vender",
    texto: "Hojas numeradas, hoja guía y cuadrado de control de escala, en segundos.",
    ejemplo: "En muchos CAD industriales hay que fragmentar el PDF con otra aplicación o comprar un módulo aparte.",
  },
  {
    titulo: "Ficha técnica que avisa los olvidos",
    texto: "Tech Pack lee el molde y marca FALTA donde hay un dato sin completar.",
    ejemplo: "La ficha no llega al taller con medidas en blanco: el faltante salta a la vista antes de enviarla.",
  },
  {
    titulo: "Del cuerpo al molde con IA",
    texto: "Con TexIA Draft cargás medidas y la IA arma el molde base editable.",
    ejemplo: "Un pedido a medida o un talle especial deja de ser una tarde entera de trazado.",
  },
  {
    titulo: "Un asistente que entiende el oficio",
    texto: "Kairos recibe pedidos en español de taller y los hace sobre el molde abierto.",
    ejemplo: "«Graduá del S al 2XL» o «pasalo a A4» sin buscar menús escondidos.",
  },
  {
    titulo: "Aprendés y enseñás en español",
    texto: "4 cursos de 7 módulos, 134 guías gratuitas y un glosario de 187 términos.",
    ejemplo: "Cuando entra alguien nuevo al taller, tiene material propio para ponerse a producir rápido.",
  },
];

export const OBJECIONES: { duda: string; respuesta: string }[] = [
  {
    duda: "Tengo cientos de moldes hechos en Audaces u Optitex. ¿Los pierdo?",
    respuesta:
      "No. TexIA Pattern abre PDS y ADS, además de DXF, PLT y PDF. Se puede migrar de a poco, abriendo cada base vieja cuando hace falta.",
  },
  {
    duda: "Los moldes hechos con IA suelen salir deformes.",
    respuesta:
      "Pasa cuando la IA entrega un dibujo cerrado. TexIA Draft entrega piezas editables en TexIA Pattern: es un punto de partida técnico que el modelista revisa y ajusta (pinzas, holguras, caídas).",
  },
  {
    duda: "No tengo tiempo de frenar el taller para aprender otro programa.",
    respuesta:
      "Las herramientas de Pattern son las de cualquier CAD 2D; para lo demás están los cursos cortos, las guías gratuitas y Kairos, que recibe los pedidos en español.",
  },
  {
    duda: "¿Voy a tener que cambiar las computadoras?",
    respuesta:
      "Los requisitos de equipo se informan en la demostración, según lo que use cada taller. Fit 3D busca validar calce y tensión, no renders de cine.",
  },
  {
    duda: "¿Y si mañana necesito mandar archivos a otro servicio?",
    respuesta:
      "Los moldes no quedan encerrados: Marker exporta PLT, PDF, DXF y SVG, y Fit 3D exporta PNG, video y modelos GLB u OBJ que leen otros programas y servicios de corte.",
  },
];


// ---------------------------------------------------------------------------
// Contexto del mercado y tendencias 2026 (investigación de ChatGPT, 06/12/2026)
// ---------------------------------------------------------------------------

export const MERCADO: { consultora: string; alcance: string; inicial: string; proyeccion: string; crecimiento: string }[] = [
  { consultora: "Growth Market Reports", alcance: "Software CAD de indumentaria", inicial: "US$ 1.410 M (2025)", proyeccion: "US$ 3.260 M (2034)", crecimiento: "9,7 % anual" },
  { consultora: "Industry Research", alcance: "Sistemas CAD de indumentaria", inicial: "US$ 1.653 M (2026)", proyeccion: "US$ 3.505 M (2035)", crecimiento: "8,7 % anual" },
  { consultora: "Deep Market Insights", alcance: "CAD para indumentaria", inicial: "US$ 2.150 M (2025)", proyeccion: "US$ 3.646 M (2031)", crecimiento: "9,2 % anual" },
  { consultora: "Reed Intelligence", alcance: "CAD en indumentaria", inicial: "US$ 591 M (2026)", proyeccion: "US$ 1.089 M (2035)", crecimiento: "7,2 % anual" },
];

export const NIVELES_AUTOMATIZACION: { nivel: number; nombre: string; texto: string; ejemplos: string }[] = [
  { nivel: 1, nombre: "Escalado convencional", texto: "Aplica aumentos a un molde base para sacar los demás talles.", ejemplos: "Casi todos los CAD" },
  { nivel: 2, nombre: "Patronaje paramétrico", texto: "La geometría se recalcula con fórmulas cuando cambia una medida.", ejemplos: "Seamly2D, Valentina, Modaris Expert, GRAFIS" },
  { nivel: 3, nombre: "A medida industrial (MTM)", texto: "Modifica moldes según las medidas de cada persona con reglas de alteración.", ejemplos: "AccuMark MTM, Assyst.MtM, Optitex, PAD, Gemini CAD" },
  { nivel: 4, nombre: "IA generativa", texto: "Propone un molde a partir de medidas, una imagen o una instrucción.", ejemplos: "CLO AI Pattern Drafter, Tailornova PatternFast AI, Style3D AI Garment, TexIA Draft" },
  { nivel: 5, nombre: "Integral: del cuerpo a la venta", texto: "Une medidas, molde, marcada, ficha, cobro y entrega de archivos en un solo circuito.", ejemplos: "TexIA Suite + TexIA Draft + automatizaciones" },
];

export const TENDENCIAS: { titulo: string; texto: string }[] = [
  {
    titulo: "De la imagen al molde editable",
    texto: "La IA ya no solo dibuja prendas: empieza a entregar piezas con geometría que el modelista puede corregir. Igual, ningún estudio serio afirma que reemplace al modelista sin revisión humana.",
  },
  {
    titulo: "Medidas desde el celular",
    texto: "Servicios como 3DLOOK o Size Stream sacan decenas de medidas corporales desde fotos o escáneres; GRAFIS mide por fotografías. Son el insumo natural de los moldes a medida.",
  },
  {
    titulo: "Ecosistemas que se conectan",
    texto: "En diciembre de 2026 Optitex y CLO anunciaron una alianza para unir patronaje industrial y simulación 3D: el sector va hacia herramientas que trabajan juntas sobre el mismo molde.",
  },
  {
    titulo: "Venta directa de moldes digitales",
    texto: "Vender moldes en PDF exige más que exportar: hojas A4 o carta numeradas, cuadrado de control, capas por talle, márgenes de unión e instrucciones. Pocos programas lo resuelven de punta a punta.",
  },
  {
    titulo: "Precios más visibles",
    texto: "Browzwear lanzó en febrero de 2026 planes directos para independientes; CLO, Tailornova, PAD y GRAFIS publican tarifas. Las suites industriales siguen bajo cotización.",
  },
];

// ---------------------------------------------------------------------------
// Bloques de SEO para las 10 frases de búsqueda (06/12/2026: frases de Gemini
// confirmadas con el autocompletado de Google, `palabras.mjs`). Datos de la
// investigación de ChatGPT del mismo día; solo lo documentado.
// ---------------------------------------------------------------------------

export const FRASES_OBJETIVO = [
  "mejor programa de patronaje digital",
  "programa para hacer moldes de ropa",
  "programas de moldería digital",
  "software de patronaje textil",
  "programa de patronaje digital gratis",
  "programa de tizado",
  "programa de escalado de talles",
  "clo 3d vs optitex",
  "precio audaces 360",
  "patronaje con inteligencia artificial",
];

export const GRATIS: { nombre: string; id: string; que: string; sirve: string; limite: string }[] = [
  {
    nombre: "Seamly2D",
    id: "seamly",
    que: "Código abierto (licencia GPL), para Windows, macOS y Linux.",
    sirve: "Moldes paramétricos que se recalculan con un archivo de medidas (SeamlyMe); imprime en hojas A4 y exporta SVG, PDF y DXF-AAMA.",
    limite: "Importar un DXF de otro programa para editarlo es limitado; no trae marcada automática ni 3D.",
  },
  {
    nombre: "Valentina",
    id: "valentina",
    que: "Código abierto, de Smart Pattern (Ucrania), para Windows, macOS y Linux.",
    sirve: "Patronaje paramétrico por fórmulas; exporta SVG, PDF y DXF-AAMA/ASTM, con impresión en mosaico.",
    limite: "Hay que definir fórmulas y construcciones: la curva de aprendizaje es más larga.",
  },
  {
    nombre: "Richpeace",
    id: "richpeace",
    que: "Fabricante chino con versiones gratuitas y comerciales.",
    sirve: "Patronaje, escalado y diseño por fórmulas (Formula Design), con interfaz en español en la versión V8.",
    limite: "Hay diferencias importantes entre la versión gratuita y la comercial.",
  },
];

export const TIZADO_ESCALADO: { programa: string; ids: string[]; tizado: string; escalado: string }[] = [
  {
    programa: "TexIA Suite",
    ids: ["texia"],
    tizado: "TexIA Marker: acomodo automático o manual sobre el ancho real de la tela, control de hilo y superposiciones; exporta PLT, PDF, DXF y SVG.",
    escalado: "TexIA Pattern inserta y agrega talles siguiendo la progresión del molde y revisa cada talle por separado.",
  },
  {
    programa: "Audaces 360",
    ids: ["audaces"],
    tizado: "Módulo de tizada (marcada) y digitalización con Digiflash.",
    escalado: "Escalado dentro de Audaces Patrones.",
  },
  {
    programa: "Optitex (O/26)",
    ids: ["optitex"],
    tizado: "Marcada industrial con salida a HPGL, ISO y DXF para corte automático.",
    escalado: "Tabla dinámica de medidas (Dynamic Measurement Chart); O/26 importa medidas desde Excel.",
  },
  {
    programa: "Gerber AccuMark",
    ids: ["accumark"],
    tizado: "Marcada industrial de gran volumen, hoy dentro de Lectra.",
    escalado: "Escalado industrial y AccuMark Made-to-Measure para pedidos individuales.",
  },
  {
    programa: "TUKAcad",
    ids: ["tuka"],
    tizado: "Marcada automática SMARTmark.",
    escalado: "TUKA APM genera moldes desde especificaciones con bloques preparados.",
  },
  {
    programa: "PAD System",
    ids: ["pad"],
    tizado: "Acomodo automático (auto-nesting), también en la nube.",
    escalado: "Escalado y módulo Made-to-Measure; el plan básico se limita a 20 piezas y 3 talles.",
  },
  {
    programa: "PolyPattern",
    ids: ["polypattern"],
    tizado: "Optimización de marcada.",
    escalado: "CAD 2D con escalado, para Windows y macOS.",
  },
  {
    programa: "Seamly2D / Valentina",
    ids: ["seamly", "valentina"],
    tizado: "Sin marcada automática.",
    escalado: "No escalan por saltos: recalculan el molde con otra tabla de medidas (paramétrico).",
  },
];

export const CLO_VS_OPTITEX: { aspecto: string; clo: string; optitex: string }[] = [
  { aspecto: "Puntaje del informe", clo: "57/100 (puesto 3)", optitex: "55/100 (puesto 4)" },
  { aspecto: "Origen", clo: "CLO Virtual Fashion · Corea del Sur", optitex: "Optitex · Israel (fundada en 1988)" },
  { aspecto: "Fuerte en", clo: "Simulación física 3D en tiempo real y muestra virtual", optitex: "Patronaje y marcada industrial, integración con corte" },
  { aspecto: "IA", clo: "AI Pattern Drafter (moldes desde medidas, imágenes o instrucciones)", optitex: "Tabla dinámica de medidas; O/26 importa medidas desde Excel" },
  { aspecto: "Formatos", clo: "DXF AAMA/ASTM, PDF y formatos 3D", optitex: "PDS, MRK, DXF AAMA/ASTM, HPGL, PDF e ISO" },
  { aspecto: "Sistema", clo: "Windows y macOS", optitex: "Windows" },
  { aspecto: "Precio 2026", clo: "US$ 50/mes o US$ 450/año (individual)", optitex: "Paquetes por cotización" },
  { aspecto: "Conviene a", clo: "Diseñadores y estudios que viven de la muestra virtual", optitex: "Fábricas con sala de corte y producción en serie" },
];

export const PRECIOS_PUBLICADOS: { programa: string; ids: string[]; precio: string; condicion: string }[] = [
  { programa: "Seamly2D · Valentina", ids: ["seamly", "valentina"], precio: "Gratis", condicion: "Código abierto" },
  { programa: "PAD System Basic / Standard", ids: ["pad"], precio: "US$ 15 / 45 por mes", condicion: "Contratación anual" },
  { programa: "Tailornova Personal / Commercial / Pro", ids: ["tailornova"], precio: "US$ 29 / 49 / 79 por mes", condicion: "Personal no permite revender moldes; Pro incluye PatternFast AI" },
  { programa: "Marvelous Designer", ids: ["marvelous"], precio: "US$ 39/mes o US$ 280/año", condicion: "Individual, sin promoción" },
  { programa: "CLO 3D", ids: ["clo"], precio: "US$ 50/mes o US$ 450/año", condicion: "Individual" },
  { programa: "Browzwear VStitcher", ids: ["browzwear"], precio: "US$ 750 a 1.500/año; US$ 3.950/año equipos", condicion: "Planes directos desde febrero de 2026" },
  { programa: "GRAFIS", ids: ["grafis"], precio: "€ 1.160 a 1.740/año", condicion: "Sin impuestos" },
  { programa: "Patroneo KEY", ids: ["patroneo"], precio: "Pago único de € 325 a 950 + módulos", condicion: "Requiere un CAD de base" },
  { programa: "Audaces 360", ids: ["audaces"], precio: "Suscripción; ref. distribuidor en Argentina ARS 380.000", condicion: "Académico: US$ 199/año" },
  { programa: "Optitex · Lectra · Gerber · TUKA APM", ids: ["optitex", "modaris", "tuka"], precio: "Bajo cotización (TUKA APM: US$ 399/mes)", condicion: "Licencias industriales por módulos" },
  { programa: "TexIA Suite", ids: ["texia"], precio: "Bajo cotización, con demostración", condicion: "Incluye automatizaciones y formación" },
];
