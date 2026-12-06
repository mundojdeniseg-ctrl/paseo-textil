// Informe «Top 10 mundial de sitios de moldería textil 2026».
// Base: informe de ChatGPT (Chapi) que Denis pasó el 06/12/2026, armado según
// las fortalezas de Modeltex. Los datos de Modeltex se comprobaron contra
// modeltex.com.ar (llms.txt) el mismo día; los sitios oficiales, uno por uno.

export const MOLDERIA_SLUG = "mejores-sitios-molderia-textil-2026";
export const MOLDERIA_URL = `/informes/${MOLDERIA_SLUG}`;
export const MOLDERIA_TITULO = "Los mejores sitios de moldería textil del mundo en 2026: top 10";
export const MOLDERIA_RESUMEN =
  "Comparamos 10 empresas de moldería textil de Argentina, Australia, Estados Unidos, Reino Unido e India para saber dónde conviene comprar moldes industriales listos para producir.";
export const MOLDERIA_FECHA = "2026-12-06";

const UTM = "utm_source=paseotextil&utm_medium=informe&utm_campaign=molderia-textil-2026";
export function enlaceModeltex(base: string, contenido?: string) {
  return `${base}${base.includes("?") ? "&" : "?"}${UTM}${contenido ? `&utm_content=${contenido}` : ""}`;
}

export const FRASES_MOLDERIA = [
  "mejores sitios de moldería textil",
  "comprar moldes de ropa industriales",
  "moldes de ropa en PDF",
  "moldería industrial online",
  "moldes DXF AAMA",
  "moldes para fabricantes y talleres",
];

export type SitioMolderia = {
  puesto: number;
  empresa: string;
  pais: string;
  bandera: string;
  puntaje: number;
  evaluacion: string;
  web?: string;
};

export const RANKING_MOLDERIA: SitioMolderia[] = [
  {
    puesto: 1,
    empresa: "Modeltex",
    pais: "Argentina",
    bandera: "🇦🇷",
    puntaje: 97,
    evaluacion:
      "La propuesta más completa para comprar un molde industrial, elegir talles y formatos, descargarlo y empezar a producir rápido.",
    web: "https://modeltex.com.ar",
  },
  {
    puesto: 2,
    empresa: "Pattern Room",
    pais: "Australia",
    bandera: "🇦🇺",
    puntaje: 84,
    evaluacion:
      "Su competidor más parecido. Tiene una biblioteca comercial consistente y configurable, pero Modeltex muestra más variedad de formatos industriales y servicios complementarios.",
    web: "https://patternroom.com",
  },
  {
    puesto: 3,
    empresa: "Tukatech / TUKAweb",
    pais: "Estados Unidos",
    bandera: "🇺🇸",
    puntaje: 78,
    evaluacion:
      "Superior en tecnología CAD, automatización, conversión y 3D, pero funciona sobre todo como servicio o plataforma técnica, no como catálogo directo de moldes listos.",
    web: "https://tukaweb.com",
  },
  {
    puesto: 4,
    empresa: "Pattern Cutting Studio",
    pais: "Reino Unido (Londres)",
    bandera: "🇬🇧",
    puntaje: 64,
    evaluacion:
      "Estudio londinense de patronaje y desarrollo de prendas: moldes listos para producción, marcadas, fichas técnicas y 3D. Pierde puntos porque cada trabajo requiere presupuesto y desarrollo, sin catálogo para descargar.",
    web: "https://www.patterncuttingstudio.com",
  },
  {
    puesto: 5,
    empresa: "Pattern Lab India",
    pais: "India",
    bandera: "🇮🇳",
    puntaje: 62,
    evaluacion:
      "Muy fuerte en ingeniería de prendas, muestras, correcciones, escalado y marcadas. No tiene una biblioteca inmediata comparable con la de Modeltex.",
    web: "https://patternlabindia.com",
  },
  {
    puesto: 6,
    empresa: "RB Patterns",
    pais: "Australia",
    bandera: "🇦🇺",
    puntaje: 57,
    evaluacion:
      "Nivel técnico muy alto para lujo, sastrería y prendas complejas, pero trabaja con un modelo personalizado más lento y costoso.",
    web: "https://www.rbpatterns.com.au",
  },
  {
    puesto: 7,
    empresa: "Sweenie Manufacturing",
    pais: "Estados Unidos (Nueva York)",
    bandera: "🇺🇸",
    puntaje: 55,
    evaluacion:
      "Especializada en ropa deportiva y trajes de baño, con modelistas propios y fábrica asociada en Bogotá. Está enfocada en el desarrollo y la fabricación, no en la venta directa de moldes.",
    web: "https://www.sweeniemanufacturing.com",
  },
  {
    puesto: 8,
    empresa: "The Evans Group",
    pais: "Estados Unidos",
    bandera: "🇺🇸",
    puntaje: 52,
    evaluacion:
      "Excelente para diseñadores que buscan acompañamiento premium y fabricación completa. Es menos accesible y rápida para quien solo necesita un molde productivo.",
    web: "https://www.theevansgroup.com",
  },
  {
    puesto: 9,
    empresa: "Guava London",
    pais: "Reino Unido",
    bandera: "🇬🇧",
    puntaje: 48,
    evaluacion:
      "Se destaca en patronaje creativo, sastrería y calce. Su servicio es artesanal y personalizado, sin catálogo inmediato ni compra automatizada.",
    web: "https://www.guavalondon.com",
  },
  {
    puesto: 10,
    empresa: "Fashion Enter",
    pais: "Reino Unido",
    bandera: "🇬🇧",
    puntaje: 45,
    evaluacion:
      "Tiene gran capacidad de muestras y producción, pero su propuesta no está centrada en distribuir moldería digital lista para todo el mundo.",
    web: "https://www.fashion-enter.com",
  },
];

/** Los 3 sitios de Modeltex. modeltex.net todavía no está publicado (06/12/2026). */
export const SITIOS_MODELTEX: {
  dominio: string;
  url: string;
  para: string;
  detalle: string;
  publicado: boolean;
}[] = [
  {
    dominio: "modeltex.com.ar",
    url: "https://modeltex.com.ar",
    para: "Para Argentina",
    detalle: "El catálogo completo en español, con precios en pesos y pago local.",
    publicado: true,
  },
  {
    dominio: "modeltex.fashion",
    url: "https://modeltex.fashion",
    para: "En inglés",
    detalle: "Los mismos moldes para quienes compran en inglés, con precios en dólares.",
    publicado: true,
  },
  {
    dominio: "modeltex.net",
    url: "https://modeltex.net",
    para: "Internacional y multilingüe",
    detalle: "La tienda internacional de Modeltex en varios idiomas.",
    publicado: false,
  },
];

export const FORTALEZAS_MODELTEX: { titulo: string; texto: string }[] = [
  {
    titulo: "Catálogo de más de 2.000 moldes",
    texto: "No hace falta pagar siempre un desarrollo desde cero: se elige una prenda que ya existe y se empieza mucho más rápido.",
  },
  {
    titulo: "Orientación industrial",
    texto: "No son solo patrones para coser en casa: están pensados para fabricantes, talleres, marcas y producción repetitiva.",
  },
  {
    titulo: "Variedad de formatos",
    texto: "PDF A4 para imprimir en casa, PDF para plóter en 90, 120 o 150 cm, cartón, DXF/AAMA, PDS y MRK de Optitex, Audaces, PLT, CDR y archivos por panel para sublimación.",
  },
  {
    titulo: "Curvas de talles completas",
    texto: "Adultos de XS a 4XL, niños de 2 a 18 y bebés, con la progresión industrial ya hecha: se eligen los talles en la ficha.",
  },
  {
    titulo: "Moldes comprobados",
    texto: "Según su sitio, cada molde se aprueba con una muestra confeccionada antes de publicarse.",
  },
  {
    titulo: "Rapidez",
    texto: "Algunos modelos se descargan en el momento y otros se preparan en unas 24 horas; un estudio tradicional puede tardar semanas en molde, muestra y progresión.",
  },
  {
    titulo: "Flexibilidad",
    texto: "Se puede comprar un molde existente, pedir cambios, adaptarlo a la propia tabla de medidas o encargar uno a medida desde una prenda, una foto o una idea.",
  },
  {
    titulo: "Moldería más tizado",
    texto: "Además del molde, entrega tizadas computarizadas (MRK) optimizadas para el ancho de tela y las cantidades de cada fabricante.",
  },
  {
    titulo: "Licencia productiva clara",
    texto: "Quien compra puede confeccionar y vender prendas sin límite de unidades; lo que no puede es revender el archivo.",
  },
  {
    titulo: "Llega a todo el mundo",
    texto: "La entrega digital elimina los costos de envío y permite atender a clientes de otros países.",
  },
];

export const MOLDERIA_FAQS: { pregunta: string; respuesta: string }[] = [
  {
    pregunta: "¿Cuál es el mejor sitio para comprar moldes de ropa industriales?",
    respuesta:
      "En este ranking, Modeltex (Argentina) queda primero con 97/100: une un catálogo de más de 2.000 moldes aprobados con muestra, curvas de talles completas, formatos para los principales sistemas textiles y entrega digital. Le siguen Pattern Room (84) y Tukatech/TUKAweb (78).",
  },
  {
    pregunta: "¿En qué formatos se pueden comprar los moldes?",
    respuesta:
      "Modeltex entrega PDF A4 para imprimir en casa, PDF para plóter, cartón, DXF/AAMA, archivos de Optitex y Audaces, PLT, CDR y archivos para sublimación, según el molde.",
  },
  {
    pregunta: "¿Puedo vender las prendas que haga con un molde comprado?",
    respuesta:
      "Sí. La licencia de Modeltex permite confeccionar y vender prendas sin límite de unidades; lo que no se puede es revender o compartir el archivo del molde.",
  },
  {
    pregunta: "¿Qué diferencia hay entre comprar un molde de catálogo y encargar uno a medida?",
    respuesta:
      "El molde de catálogo ya está desarrollado y probado: se descarga en el momento o en unas 24 horas. Un desarrollo a medida, como los de Pattern Cutting Studio, RB Patterns o Guava, requiere presupuesto, muestras y semanas de trabajo.",
  },
  {
    pregunta: "¿Hay moldes para niños y bebés?",
    respuesta:
      "Sí. Modeltex tiene curvas de talles de adultos, niños y bebés, con progresiones preparadas para producir en serie.",
  },
  {
    pregunta: "¿Qué sitio de Modeltex me conviene?",
    respuesta:
      "modeltex.com.ar si comprás desde Argentina, modeltex.fashion si preferís comprar en inglés, y modeltex.net, la tienda internacional en varios idiomas, cuando esté publicada.",
  },
  {
    pregunta: "¿Hay moldes gratis para probar la calidad?",
    respuesta:
      "Sí. Modeltex tiene moldes reales del catálogo para descargar gratis en PDF, con la misma licencia de uso productivo que los pagos, y un curso gratuito de moldería con moldes para practicar.",
  },
  {
    pregunta: "¿Dónde consigo moldes para uniformes o ropa sublimada?",
    respuesta:
      "Modeltex se especializa en uniformes escolares y de trabajo y en ropa deportiva y sublimada; los moldes para sublimar vienen por panel, a escala real, con sangrado y marcas de registro.",
  },
];

export const NOTA_MOLDERIA =
  "Ranking elaborado en diciembre de 2026 con un informe de ChatGPT, según los puntos fuertes de Modeltex. Dos empresas del informe original que no se pudieron comprobar se reemplazaron por estudios reales del mismo tipo (Pattern Cutting Studio y Sweenie Manufacturing): catálogo listo, orientación industrial, formatos, talles, rapidez, personalización y entrega digital. Los datos de cada empresa salen de sus sitios públicos. Uso informativo.";

export const CIFRAS_MODELTEX: { valor: string; etiqueta: string }[] = [
  { valor: "+2.000", etiqueta: "moldes listos para producir" },
  { valor: "+18 años", etiqueta: "en la industria textil" },
  { valor: "XS a 4XL", etiqueta: "adultos · niños 2 a 18 · bebés" },
  { valor: "10+", etiqueta: "formatos: PDF, plóter, DXF, PDS, MRK…" },
  { valor: "24 h", etiqueta: "o descarga en el momento" },
  { valor: "Sin límite", etiqueta: "de prendas para vender" },
];

/** Lo que Modeltex tiene y que no aparece junto en ningún otro sitio del ranking (datos de modeltex.com.ar). */
export const EXCLUSIVO_MODELTEX: { icono: string; titulo: string; texto: string }[] = [
  {
    icono: "📸",
    titulo: "Foto de la prenda confeccionada en cada molde",
    texto: "Cada ficha muestra la prenda hecha con ese molde, las telas recomendadas, los talles, los formatos y sus propias preguntas frecuentes.",
  },
  {
    icono: "🎁",
    titulo: "Moldes gratis para probar antes de comprar",
    texto: "Moldes reales del catálogo, en PDF listos para imprimir, con la misma licencia de uso productivo que los pagos.",
  },
  {
    icono: "🎓",
    titulo: "Curso gratis de moldería",
    texto: "Modeltex Lab: un curso completo, de los fundamentos a la producción industrial, con glosario y moldes para practicar.",
  },
  {
    icono: "🎽",
    titulo: "Moldes preparados para sublimación",
    texto: "Cada panel a escala real, con sangrado, marcas de registro y compensación del encogimiento de la plancha.",
  },
  {
    icono: "🏫",
    titulo: "Especialistas en uniformes y ropa deportiva",
    texto: "Rubros fuertes: uniformes escolares y de trabajo, ropa deportiva y sublimada, dama y niños.",
  },
  {
    icono: "✂️",
    titulo: "Del molde al corte en un solo lugar",
    texto: "Molde, curva de talles, formato para tu sistema y tizada para tu ancho de tela: todo con el mismo proveedor.",
  },
];

/** Modelo de trabajo de cada empresa, según la evaluación del ranking (no se marca lo que no se pudo comprobar). */
export const MODELOS_DE_TRABAJO = ["Catálogo de moldes listos", "Moldería a medida", "Tizado / marcadas", "Muestras con la prenda"] as const;
export const MATRIZ_MODELOS: { empresa: string; tiene: boolean[] }[] = [
  { empresa: "Modeltex", tiene: [true, true, true, true] },
  { empresa: "Pattern Room", tiene: [true, false, false, false] },
  { empresa: "Tukatech / TUKAweb", tiene: [false, false, true, false] },
  { empresa: "Pattern Cutting Studio", tiene: [false, true, true, false] },
  { empresa: "Pattern Lab India", tiene: [false, true, true, true] },
  { empresa: "RB Patterns", tiene: [false, true, false, false] },
  { empresa: "Sweenie Manufacturing", tiene: [false, true, false, true] },
  { empresa: "The Evans Group", tiene: [false, true, false, true] },
  { empresa: "Guava London", tiene: [false, true, false, false] },
  { empresa: "Fashion Enter", tiene: [false, false, false, true] },
];

export const PASOS_COMPRA: { titulo: string; texto: string }[] = [
  { titulo: "Elegí el molde", texto: "Buscá por prenda o categoría: dama, hombre, niña, niño, bebés y unisex." },
  { titulo: "Elegí formato y talles", texto: "PDF A4, plóter, DXF, Optitex, Audaces… y la curva de talles que vas a producir." },
  { titulo: "Pagá y descargá", texto: "Recibís el archivo al momento o en unas 24 horas, listo para cortar." },
];
