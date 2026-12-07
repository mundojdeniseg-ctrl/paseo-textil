// Informe «Las 10 mejores marcas de máquinas de coser industriales de 2026».
// Base: investigación de ChatGPT (Chapi) del 07/12/2026, 61 fuentes
// (CEO DENIS AGENTE\investigaciones\investigacion-marcas-maquinas-industriales-2026).
// Revisión de Claude (REVISION-CLAUDE.md de esa carpeta): la cuota de mercado de
// Global Market Insights y la facturación de Pegasus están confirmadas; las de Juki y
// Jack no se pudieron abrir y no se publican. Sin enlace las fuentes que no abren.

import type { Fuente } from "./informe-ferias-2026";

export const MAQUINAS_SLUG = "mejores-marcas-maquinas-de-coser-industriales-2026";
export const MAQUINAS_URL = `/informes/${MAQUINAS_SLUG}`;
export const MAQUINAS_TITULO = "Las 10 mejores marcas de máquinas de coser industriales de 2026";
export const MAQUINAS_RESUMEN =
  "Ranking de las marcas de máquinas de coser industriales para talleres y fábricas de ropa: Juki, Jack, Brother, Siruba, Pegasus, Yamato y más, con puntaje de 100, modelos de recta, overlock y collareta, precios de referencia y la mejor marca para cada máquina.";
export const MAQUINAS_FECHA = "2026-12-07";

/** Frases del autocompletado de Google (07/12/2026). */
export const FRASES_MAQUINAS = [
  "mejores marcas de máquinas de coser industriales",
  "cuáles son las mejores marcas de máquinas de coser industriales",
  "las 10 mejores marcas de máquinas de coser",
  "mejores marcas de máquinas de coser overlock",
  "Juki o Jack cuál es mejor",
  "máquina recta industrial",
  "máquina overlock industrial",
  "collareta o recubridora",
  "qué máquinas necesito para un taller de costura",
];

const UTM = "utm_source=paseotextil&utm_medium=informe&utm_campaign=maquinas-industriales-2026";
export function enlaceMaquinas(base: string, contenido?: string) {
  return `${base}${base.includes("?") ? "&" : "?"}${UTM}${contenido ? `&utm_content=${contenido}` : ""}`;
}

export const CRITERIOS_MAQUINAS = [
  { id: "calidad", nombre: "Calidad, precisión y durabilidad", max: 25 },
  { id: "tecnologia", nombre: "Tecnología y automatismos", max: 20 },
  { id: "gama", nombre: "Variedad de máquinas", max: 15 },
  { id: "posventa", nombre: "Repuestos y servicio técnico en español", max: 15 },
  { id: "precio", nombre: "Relación precio-calidad", max: 15 },
  { id: "mercado", nombre: "Presencia y reputación entre talleres", max: 10 },
] as const;

export type Marca = {
  puesto: number;
  nombre: string;
  pais: string;
  bandera: string;
  puntos: number;
  desglose: [number, number, number, number, number, number];
  etiqueta: string;
  segmento: string;
  fundacion: string;
  fabrica: string;
  dato?: string;
  modelos: { maquina: string; modelos: string }[];
  precios: string[];
  ventajas: string;
  desventajas: string;
  idealPara: string;
  sitio?: { nombre: string; url: string };
};

export const MARCAS: Marca[] = [
  {
    puesto: 1,
    nombre: "Juki",
    pais: "Japón",
    bandera: "🇯🇵",
    puntos: 94,
    desglose: [24, 19, 15, 15, 12, 9],
    etiqueta: "La mejor marca integral",
    segmento: "Medio-alto y premium",
    fundacion: "1938",
    fabrica: "Japón, China, Vietnam e India",
    dato: "Tiene el 12,3 % de los ingresos del mercado mundial de máquinas industriales (2025, Global Market Insights).",
    modelos: [
      { maquina: "Recta", modelos: "DDL-8700, DDL-8100e, DDL-8000A (automática), DDL-9000C (electrónica)" },
      { maquina: "Overlock", modelos: "MO-6714, MO-6716, MO-6814S" },
      { maquina: "Collareta", modelos: "MF-7523, MF-7923" },
      { maquina: "Ojaladora y botonera", modelos: "LBH-1790AN, MB-1377, LK-1903C" },
      { maquina: "Triple arrastre", modelos: "DNU-1541S, LU-1508" },
    ],
    precios: ["Recta DDL-8100e: US$ 1.051", "Recta DDL-8000A: US$ 1.695 a 1.875", "Overlock MO-6714DA: US$ 2.159", "Collareta MF-7523: desde US$ 2.784"],
    ventajas: "Precisión, durabilidad, manuales completos, un catálogo que cubre todas las máquinas de una fábrica y la red de repuestos y técnicos más grande.",
    desventajas: "Cuesta más de entrada y las placas electrónicas originales son caras.",
    idealPara: "Fábricas y talleres consolidados, producción intensiva y el que compra para muchos años.",
    sitio: { nombre: "juki.co.jp", url: "https://www.juki.co.jp/industrial_e/" },
  },
  {
    puesto: 2,
    nombre: "Jack",
    pais: "China",
    bandera: "🇨🇳",
    puntos: 93,
    desglose: [21, 20, 15, 14, 15, 8],
    etiqueta: "La mejor relación tecnología-precio",
    segmento: "Económico y medio",
    fundacion: "1995",
    fabrica: "China",
    dato: "Es la que más factura en el mundo: 22,5 % de los ingresos del mercado en 2025 (Global Market Insights). Compró las alemanas Bullmer y Topcut, de corte.",
    modelos: [
      { maquina: "Recta", modelos: "F4 y F5 (económicas), A4B y A4C (automáticas), A5E y A7 (avanzadas)" },
      { maquina: "Overlock", modelos: "E4S, C4, C5, C7" },
      { maquina: "Collareta", modelos: "W4S y W5 (plana), K5 y K7 (cilíndrica)" },
    ],
    precios: ["Recta F5: US$ 1.162", "Recta A4C: US$ 1.449", "Overlock E4S: US$ 1.320", "Overlock C7: US$ 2.157"],
    ventajas: "Motor directo y automatismos (corte de hilo, remate, levanta prensatelas) a precio accesible, catálogo enorme y mucha presencia en los distribuidores.",
    desventajas: "Las líneas más electrónicas dependen de placas propias y son más difíciles de reparar. Que diga «inteligencia artificial» no garantiza más producción.",
    idealPara: "Emprendedores, talleres chicos y medianos, fábricas que crecen y el que renueva máquinas viejas.",
    sitio: { nombre: "chinajack.com", url: "https://www.chinajack.com/" },
  },
  {
    puesto: 3,
    nombre: "Brother",
    pais: "Japón",
    bandera: "🇯🇵",
    puntos: 88,
    desglose: [24, 19, 11, 13, 12, 9],
    etiqueta: "La mejor en automatización",
    segmento: "Alto",
    fundacion: "1908 (máquinas industriales desde 1936)",
    fabrica: "Vietnam y plantas en otros países",
    dato: "Tiene el 7,5 % de los ingresos del mercado mundial (2025). Su facturación total incluye impresoras y otras líneas.",
    modelos: [
      { maquina: "Recta electrónica", modelos: "NEXIO S-7300A" },
      { maquina: "Doble aguja", modelos: "T-8422D" },
      { maquina: "Ojaladora, botonera y presilladora", modelos: "HE-800C, BE-438HX, KE-430H" },
      { maquina: "Zigzag", modelos: "Z-8560B" },
    ],
    precios: ["Recta S-7300A: US$ 2.395", "Doble aguja T-8422D: US$ 4.850", "Presilladora KE-430H: US$ 5.695", "Ojaladora HE-800C: US$ 9.295"],
    ventajas: "Electrónica precisa, puntada siempre igual y las mejores máquinas especiales (botonera, presilladora).",
    desventajas: "Precios altos; no es su fuerte la overlock ni la collareta para tejido de punto.",
    idealPara: "Camiserías, uniformes, pantalones, sastrería y plantas automatizadas.",
    sitio: { nombre: "Brother Industrial Latinoamérica", url: "https://industrialsewingmachine.global.brother/es-latam/" },
  },
  {
    puesto: 4,
    nombre: "Siruba",
    pais: "Taiwán",
    bandera: "🇹🇼",
    puntos: 87,
    desglose: [22, 17, 14, 13, 14, 7],
    etiqueta: "La más equilibrada para tejido de punto",
    segmento: "Medio",
    fundacion: "1965 (fabricante: Kaulin)",
    fabrica: "Taiwán y China",
    modelos: [
      { maquina: "Recta", modelos: "DL7200, DL7600" },
      { maquina: "Overlock", modelos: "747K, 747L y 747N (4 hilos), 757K y 757L (5 hilos)" },
      { maquina: "Collareta", modelos: "F007K (plana), C007K y C007N (cilíndrica)" },
      { maquina: "Multiaguja", modelos: "HF008" },
    ],
    precios: ["Recta DL7200C: US$ 1.584", "Overlock 757K: US$ 1.363", "Overlock 747L: US$ 1.895", "Collareta F007K: US$ 2.022 a 2.664"],
    ventajas: "El punto medio entre las japonesas caras y las chinas baratas; muy buena en overlock y collareta, con repuestos en casi toda la región.",
    desventajas: "Menos conocida en algunos países; los repuestos electrónicos nuevos no siempre se consiguen.",
    idealPara: "Talleres de remeras, buzos, ropa de niños y ropa deportiva.",
  },
  {
    puesto: 5,
    nombre: "Pegasus",
    pais: "Japón",
    bandera: "🇯🇵",
    puntos: 86,
    desglose: [25, 18, 10, 13, 12, 8],
    etiqueta: "La referencia en overlock",
    segmento: "Premium",
    fundacion: "1914",
    fabrica: "Japón y Vietnam",
    dato: "Facturó ¥ 21.660 millones en el año cerrado en marzo de 2026 (incluye piezas para autos). Tiene unos 200 agentes en 70 países.",
    modelos: [
      { maquina: "Overlock", modelos: "M900, EX, MX y MXneo" },
      { maquina: "Collareta", modelos: "familia W500" },
      { maquina: "Otras", modelos: "cadeneta y costuras especiales" },
    ],
    precios: ["Overlock EX3216: US$ 5.069", "Overlock MX5214: US$ 6.390 (configuraciones especiales)"],
    ventajas: "La mejor puntada de sobrehilado y cadeneta, hecha para producir todo el día en tejido elástico.",
    desventajas: "Cara, y algunos repuestos son específicos y costosos. No hace rectas.",
    idealPara: "Fábricas de remeras, ropa deportiva, ropa interior y punto en volumen.",
    sitio: { nombre: "pegasus.co.jp", url: "https://www.pegasus.co.jp/en/" },
  },
  {
    puesto: 6,
    nombre: "Yamato",
    pais: "Japón",
    bandera: "🇯🇵",
    puntos: 84,
    desglose: [25, 18, 9, 12, 12, 8],
    etiqueta: "La mejor en collareta",
    segmento: "Premium",
    fundacion: "1927",
    fabrica: "Japón y China (Ningbo)",
    modelos: [
      { maquina: "Overlock", modelos: "AZ8000, AZ8451" },
      { maquina: "Collareta", modelos: "VF2500 (plana), VG2700 y VG2760 (cilíndrica)" },
      { maquina: "Otras", modelos: "puntada invisible CM-355, flatseamer" },
    ],
    precios: ["Collareta VG-2760 usada: desde US$ 3.250"],
    ventajas: "Calidad técnica, tensión pareja y costuras elásticas de terminación perfecta.",
    desventajas: "Cara, y necesita técnicos que la conozcan.",
    idealPara: "Ropa deportiva, lencería, mallas y prendas muy elásticas.",
    sitio: { nombre: "yamato-sewing.com", url: "https://www.yamato-sewing.com/en/" },
  },
  {
    puesto: 7,
    nombre: "Kansai Special",
    pais: "Japón",
    bandera: "🇯🇵",
    puntos: 81,
    desglose: [24, 17, 9, 12, 12, 7],
    etiqueta: "La mejor en multiaguja y elásticos",
    segmento: "Medio-alto",
    fundacion: "1958 (antecedentes desde 1927; fabricante: Morimoto)",
    fabrica: "Japón y China",
    modelos: [
      { maquina: "Collareta", modelos: "NW8803, RX, WX" },
      { maquina: "Multiaguja", modelos: "DFB1404, DLR1502" },
      { maquina: "Cadeneta cilíndrica", modelos: "FBX1104P" },
    ],
    precios: ["Collareta NW8803GMG: US$ 2.129", "Multiaguja DFB1404-P: US$ 2.795", "DLR1502-P: US$ 3.295"],
    ventajas: "Precisión en operaciones especiales: elásticos, cintas, varias agujas y cadeneta.",
    desventajas: "Algunos accesorios y repuestos cuestan conseguirlos fuera de los grandes polos textiles.",
    idealPara: "Ropa interior, bóxers, ropa deportiva y colocación de elástico.",
    sitio: { nombre: "kansai-special.com", url: "https://www.kansai-special.com/" },
  },
  {
    puesto: 8,
    nombre: "Zoje",
    pais: "China",
    bandera: "🇨🇳",
    puntos: 80,
    desglose: [19, 17, 14, 10, 14, 6],
    etiqueta: "Alternativa china económica",
    segmento: "Económico y medio",
    fundacion: "1994",
    fabrica: "China",
    dato: "Declara una capacidad de 800.000 máquinas por año (sin indicar de qué año).",
    modelos: [
      { maquina: "Recta", modelos: "ZJ-A6000, ZJ8500H (pesada)" },
      { maquina: "Overlock", modelos: "ZJ893" },
      { maquina: "Otras", modelos: "flatseamer ZJ740TA, zigzag ZJ-20U53, costura CNC ZJ-M6" },
    ],
    precios: ["Zigzag industrial completa: US$ 1.130 a 1.187"],
    ventajas: "Precio competitivo, catálogo amplio y electrónica moderna.",
    desventajas: "El servicio técnico depende mucho del importador de cada país.",
    idealPara: "Talleres con presupuesto ajustado que tengan un vendedor local confiable.",
    sitio: { nombre: "zoje.com", url: "https://www.zoje.com/" },
  },
  {
    puesto: 9,
    nombre: "Typical",
    pais: "China",
    bandera: "🇨🇳",
    puntos: 79,
    desglose: [20, 15, 13, 12, 13, 6],
    etiqueta: "La clásica económica",
    segmento: "Económico y medio",
    fundacion: "1946",
    fabrica: "China (Xi'an Typical)",
    modelos: [
      { maquina: "Recta", modelos: "GC6150 (mecánica), familia GC6180 (electrónica)" },
      { maquina: "Doble aguja", modelos: "GC6220" },
      { maquina: "Overlock", modelos: "familias GN" },
    ],
    precios: ["Segmento económico e intermedio; sin precio internacional comparable"],
    ventajas: "Mecánica simple, barata y fácil de arreglar; repuestos comunes en todos lados.",
    desventajas: "Calidad que varía entre series; menos tecnología que Jack.",
    idealPara: "Talleres chicos, costureros independientes y el que necesita invertir poco.",
    sitio: { nombre: "chinatypical.com", url: "https://www.chinatypical.com/" },
  },
  {
    puesto: 10,
    nombre: "Dürkopp Adler",
    pais: "Alemania",
    bandera: "🇩🇪",
    puntos: 78,
    desglose: [25, 19, 9, 9, 9, 7],
    etiqueta: "La mejor para cuero y costura pesada",
    segmento: "Premium",
    fundacion: "1860 (antecedentes)",
    fabrica: "Alemania, República Checa, Rumania y China",
    dato: "Desde 2015 es del grupo chino Shang Gong, junto con PFAFF Industrial.",
    modelos: [
      { maquina: "Triple arrastre", modelos: "series 867 y 869, M-TYPE y M-TYPE DELTA" },
      { maquina: "Ojaladora de sastrería", modelos: "serie 581" },
    ],
    precios: ["867 nueva, brazo largo y motor directo: € 13.000 sin impuestos (Europa)"],
    ventajas: "Ingeniería de primera para materiales difíciles y automatización especial.",
    desventajas: "Muy cara, con pocos técnicos generalistas y repuestos costosos. Queda décima porque el ranking mira la confección de ropa común, no por calidad.",
    idealPara: "Cuero, marroquinería, tapicería y textiles técnicos.",
    sitio: { nombre: "duerkopp-adler.com", url: "https://www.duerkopp-adler.com/" },
  },
];

/** La mejor marca para cada máquina (evaluación de la investigación). */
export const POR_MAQUINA: { maquina: string; mejor: string; modelo: string; economica: string; para: string }[] = [
  { maquina: "Recta", mejor: "Juki", modelo: "DDL-9000C", economica: "Jack", para: "Costura general y tejido plano." },
  { maquina: "Overlock", mejor: "Pegasus", modelo: "MX y MXneo", economica: "Siruba o Jack", para: "Prendas de punto y producción continua." },
  { maquina: "Collareta o recubridora", mejor: "Yamato", modelo: "VG2700 y VF2500", economica: "Siruba o Jack", para: "Ruedos elásticos y terminaciones." },
  { maquina: "Multiaguja", mejor: "Kansai Special", modelo: "DFB1404", economica: "Siruba", para: "Elásticos y cinturas." },
  { maquina: "Ojaladora", mejor: "Juki", modelo: "LBH-1790AN", economica: "Jack o Zoje", para: "Camisas, uniformes y pantalones." },
  { maquina: "Botonera", mejor: "Brother", modelo: "BE-438HX", economica: "Jack", para: "Pegado de botones en serie." },
  { maquina: "Presilladora", mejor: "Brother", modelo: "KE-430H", economica: "Jack", para: "Bolsillos, pasacintos y refuerzos." },
  { maquina: "Triple arrastre", mejor: "Dürkopp Adler", modelo: "serie 867", economica: "Typical o Highlead", para: "Cuero, lonas y tapicería." },
  { maquina: "Cortadora vertical", mejor: "Eastman", modelo: "Blue Streak II", economica: "Marcas chinas con service", para: "Cortar muchas capas de tela." },
];

/** Qué comprar según el tipo de taller. */
export const POR_TALLER: { taller: string; maquinas: string; marcas: string }[] = [
  { taller: "Remeras", maquinas: "Recta, overlock de 4 hilos y collareta", marcas: "Jack, Siruba, Juki" },
  { taller: "Buzos y joggings", maquinas: "Recta, overlock y collareta", marcas: "Siruba, Jack, Juki" },
  { taller: "Ropa interior", maquinas: "Overlock, collareta y elastiquera", marcas: "Yamato, Kansai, Pegasus" },
  { taller: "Ropa deportiva", maquinas: "Overlock diferencial, recubridora y flatseamer", marcas: "Yamato, Pegasus, Kansai" },
  { taller: "Camisería", maquinas: "Recta, ojaladora y botonera", marcas: "Juki, Brother" },
  { taller: "Jeans", maquinas: "Recta pesada, cadeneta, presilladora y ojaladora", marcas: "Juki, Brother, Kansai" },
  { taller: "Ropa de niños", maquinas: "Recta, overlock y collareta", marcas: "Siruba, Jack, Juki" },
  { taller: "Sastrería", maquinas: "Recta, puntada invisible y ojaladora", marcas: "Juki, Brother, Dürkopp Adler" },
  { taller: "Marroquinería y tapicería", maquinas: "Triple arrastre y doble aguja", marcas: "Dürkopp Adler, PFAFF, Juki" },
];

export const CONFIGURACIONES = [
  { nombre: "Económica", para: "Emprendedores y talleres que arrancan", recta: "Jack F4 o F5", overlock: "Jack E4S", collareta: "Jack W4" },
  { nombre: "Profesional", para: "Talleres con producción estable", recta: "Juki DDL-8700", overlock: "Siruba 747L", collareta: "Siruba F007K" },
  { nombre: "Premium", para: "Producción intensiva y punto de alta calidad", recta: "Juki DDL-9000C", overlock: "Pegasus MXneo", collareta: "Yamato VG" },
];

/** Qué marcas se ven en los talleres de cada país (presencia comercial, no cuota de mercado). */
export const POR_PAIS: { pais: string; marcas: string }[] = [
  { pais: "Argentina", marcas: "Jack, Juki, Typical, Siruba, Brother, Pegasus, Gemsy" },
  { pais: "México", marcas: "Jack, Juki, Brother, Pegasus, Kansai, Yamato" },
  { pais: "Colombia", marcas: "Jack, Yamato, Juki" },
  { pais: "Perú", marcas: "Jack, Siruba, Juki, Brother" },
  { pais: "Chile", marcas: "Juki, Siruba, Brother, Typical, Jack, Kansai" },
  { pais: "España", marcas: "Juki, Brother, Jack, Siruba, Zoje, Hikari, Kansai" },
];

export const MOTORES: { caracteristica: string; directo: string; servo: string; embrague: string }[] = [
  { caracteristica: "Ruido", directo: "Bajo", servo: "Bajo", embrague: "Alto" },
  { caracteristica: "Consumo en reposo", directo: "Bajo", servo: "Bajo", embrague: "Alto" },
  { caracteristica: "Control a baja velocidad", directo: "Muy bueno", servo: "Bueno", embrague: "Difícil" },
  { caracteristica: "Automatismos", directo: "Integrados", servo: "Limitados", embrague: "Limitados" },
  { caracteristica: "Cambiar el motor", directo: "Repuesto específico", servo: "Sencillo", embrague: "Sencillo" },
  { caracteristica: "Depende de la electrónica", directo: "Mucho", servo: "Algo", embrague: "Poco" },
];

export const USADA_O_NUEVA: { situacion: string; conviene: string }[] = [
  { situacion: "Primer emprendimiento, sin saber de mecánica", conviene: "China nueva con garantía" },
  { situacion: "Taller con mecánico propio", conviene: "Japonesa usada bien revisada" },
  { situacion: "Producción intensiva", conviene: "Japonesa o taiwanesa profesional" },
  { situacion: "Poco presupuesto", conviene: "Jack, Typical o Zoje" },
  { situacion: "Telas muy elásticas", conviene: "Yamato, Pegasus o Kansai" },
  { situacion: "Sin técnico electrónico cerca", conviene: "Mecánica con servomotor externo" },
];

export const REVISAR_USADA = [
  "Marca, modelo, número de serie y chapa de fábrica.",
  "Probarla con la misma tela que vas a coser.",
  "Que no salte puntadas.",
  "Pérdidas de aceite y lubricación.",
  "Juego en ejes y barra de aguja.",
  "Ruidos y vibraciones raras.",
  "Garfio, loopers, cuchillas y dientes de arrastre.",
  "Velocidad mínima y máxima.",
  "Motor, instalación eléctrica y placa electrónica.",
  "Que haya repuestos y a qué precio.",
];

export const OTRAS_MARCAS: { marca: string; origen: string; fuerte: string }[] = [
  { marca: "Kingtex", origen: "Taiwán", fuerte: "Overlock y collareta; alternativa a Siruba" },
  { marca: "PFAFF Industrial", origen: "Alemania", fuerte: "Cuero y costura pesada" },
  { marca: "Singer Industrial", origen: "Estados Unidos", fuerte: "Rectas y zigzag clásicas, mucho usado" },
  { marca: "Union Special", origen: "Estados Unidos", fuerte: "Cadeneta y cierre de bolsas" },
  { marca: "SunStar", origen: "Corea del Sur", fuerte: "Rectas y máquinas programables" },
  { marca: "Highlead", origen: "China", fuerte: "Materiales pesados y triple arrastre" },
  { marca: "Gemsy", origen: "China", fuerte: "Máquinas generales económicas" },
  { marca: "Bruce", origen: "China", fuerte: "Rectas electrónicas y recubridoras" },
  { marca: "Zoyer y Zusun", origen: "China", fuerte: "Máquinas especiales" },
  { marca: "Seiko", origen: "Japón", fuerte: "Materiales pesados" },
];

export const MAQUINAS_FAQS: { pregunta: string; respuesta: string }[] = [
  {
    pregunta: "¿Cuál es la mejor marca de máquinas de coser industriales?",
    respuesta:
      "Juki, por calidad, variedad de máquinas, repuestos y técnicos en todos los países (94 de 100 en nuestro ranking). Muy cerca está Jack (93), la que más factura en el mundo y la mejor en relación tecnología-precio.",
  },
  {
    pregunta: "¿Juki o Jack: cuál conviene?",
    respuesta:
      "Jack da más automatismos por el mismo precio y es ideal para arrancar o crecer. Juki tiene más trayectoria, mejor reventa y es la referencia en precisión. Depende del modelo, del presupuesto y del servicio técnico que tengas cerca.",
  },
  {
    pregunta: "¿Cuál es la mejor marca de overlock industrial?",
    respuesta:
      "Pegasus es la referencia en overlock para producción continua. Yamato y Juki también son de primera, y Siruba y Jack son las opciones con mejor precio para la mayoría de los talleres.",
  },
  {
    pregunta: "¿Qué máquinas necesito para un taller de remeras?",
    respuesta:
      "Tres: una recta, una overlock de 4 hilos con arrastre diferencial y una collareta (recubridora). Para arrancar, Jack o Siruba; para producir mucho, Juki, Siruba o Pegasus.",
  },
  {
    pregunta: "¿La collareta y la recubridora son lo mismo?",
    respuesta:
      "En América Latina se usan los dos nombres para la misma familia de máquinas. Lo que hay que mirar es si es plana o cilíndrica, cuántas agujas tiene, la distancia entre agujas y si recubre también por arriba.",
  },
  {
    pregunta: "¿Overlock de 4 o de 5 hilos?",
    respuesta:
      "Para tejido de punto (remeras, buzos, calzas) se usa sobre todo la de 4 hilos. La de 5 hilos suma una costura de seguridad y sirve más para tejido plano.",
  },
  {
    pregunta: "¿Conviene una japonesa usada o una china nueva?",
    respuesta:
      "Si no tenés mecánico, una china nueva con garantía. Si tenés mecánico propio, una japonesa usada bien revisada puede ser mejor compra. Una Juki gastada o mal arreglada puede salir más cara que una Jack nueva.",
  },
  {
    pregunta: "¿Motor directo o motor de embrague?",
    respuesta:
      "Para una máquina nueva, motor directo: hace menos ruido, gasta menos y controla mejor la velocidad. Si ya tenés una mecánica en buen estado, ponerle un servomotor externo es una mejora barata.",
  },
  {
    pregunta: "¿Una Juki hecha en China sigue siendo buena?",
    respuesta:
      "Sí, si es original. Juki fabrica en Japón, China, Vietnam e India con sus propios controles: el país de la fábrica no decide la calidad, el modelo sí.",
  },
  {
    pregunta: "¿Qué marcas de máquinas industriales se usan más en Argentina?",
    respuesta:
      "En importadores y servicios técnicos se ven sobre todo Jack, Juki, Typical, Siruba y Brother, y también Pegasus y Gemsy. No hay un censo oficial de cuántas hay de cada una.",
  },
];

export const NOTA_MAQUINAS =
  "Informe elaborado en diciembre de 2026 a partir de una investigación de ChatGPT con 61 fuentes (fabricantes, informes de mercado, distribuidores de América Latina y España y foros de mecánicos), revisada por nuestro equipo: la cuota de mercado (Global Market Insights) y la facturación de Pegasus coinciden con sus fuentes; las cifras que no pudimos abrir no se publican. El puntaje es una evaluación por criterios, no un ensayo de laboratorio: uno o dos puntos de diferencia no prueban que una marca sea mejor. Los precios son de distribuidores de Estados Unidos en diciembre de 2026, sin envío, impuestos ni importación: sirven para comparar marcas, no como precio en tu país. Uso informativo.";

export const FUENTES_MAQUINAS: Fuente[] = [
  { nombre: "Global Market Insights: mercado de máquinas industriales", url: "https://www.gminsights.com/es/industry-analysis/industrial-sewing-machine-market" },
  { nombre: "Juki: perfil de la empresa", url: "https://www.juki.co.jp/en/company/overview.html" },
  { nombre: "Juki: distribuidores", url: "https://juki.com/es/global-reach" },
  { nombre: "Jack: la empresa", url: "https://www.chinajack.com/web/company/about" },
  { nombre: "Brother: perfil del grupo", url: "https://global.brother/en/corporate/profile/outline" },
  { nombre: "Brother: catálogos industriales", url: "https://industrialsewingmachine.global.brother/es-latam/support/catalog" },
  { nombre: "Siruba en Texprocess 2026", url: "https://texprocess.messefrankfurt.com/frankfurt/en/exhibitor-search.detail.html/kaulin-mfg-co-ltd.html" },
  { nombre: "Pegasus: resultados (Stock Analysis)", url: "https://stockanalysis.com/quote/tyo/6262/" },
  { nombre: "Yamato: historia", url: "https://www.yamato-sewing.com/en/profile/history/" },
  { nombre: "Kansai Special: la empresa", url: "https://www.kansai-special.com/company/" },
  { nombre: "Zoje: la empresa", url: "https://www.zoje.com/aboutus/company/" },
  { nombre: "Dürkopp Adler: historia", url: "https://www.duerkopp-adler.com/company/about-us/history/" },
  { nombre: "Grupo Shang Gong", url: "https://sgsbgroup.com/en/about.html" },
  { nombre: "Kingtex", url: "https://www.kingtexsewing.com.tw/en/about-2/" },
  { nombre: "Union Special", url: "https://www.unionspecial.com/about" },
  { nombre: "Eastman Blue Streak II", url: "https://www.eastmancuts.com/products/blue-streak-ii-2/" },
  { nombre: "Precios: Jacksew (rectas)", url: "https://www.jacksew.com/industrial-lockstitch-sewing-machines/" },
  { nombre: "Precios: Jacksew (Pegasus)", url: "https://www.jacksew.com/pegasus/" },
  { nombre: "Precios: Cutsew", url: "https://www.cutsew.com/sewing-machines" },
  { nombre: "Precios: Supra Sewing" },
  { nombre: "Argentina: Casa Kira", url: "https://casakira.com.ar/" },
  { nombre: "Argentina: Habbaby Hnos.", url: "https://habbabyhnos.com.ar/services" },
  { nombre: "Perú: RAB Import", url: "https://rabimport.com/nosotros" },
  { nombre: "Chile: ChileCostura", url: "https://chilecostura.cl/maquinas-industriales" },
  { nombre: "España: Zafitex", url: "https://zafitex.com/mejores-marcas-maquinas-de-coser-industriales/" },
];
