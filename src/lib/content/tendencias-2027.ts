// Sección Tendencias · «Tendencias de moda, telas y colores 2027».
// Base: investigación de ChatGPT (Chapi) del 07/12/2026, 51 fuentes
// (CEO DENIS AGENTE\investigaciones\investigacion-tendencias-moda-telas-2027).
// Revisión de Claude (REVISION-CLAUDE.md de esa carpeta): Pantone 2027, los colores de
// WGSN y Coloro y las fechas de las ferias marcadas como confirmadas se controlaron en la
// fuente. Lo que no se pudo abrir (63 faldas de Prada, Heuritech, fecha de Pinterest) no va.

import type { Fuente } from "./informe-ferias-2026";

export const TENDENCIAS_URL = "/tendencias";
export const T2027_SLUG = "tendencias-moda-telas-2027";
export const T2027_URL = `${TENDENCIAS_URL}/${T2027_SLUG}`;
export const T2027_TITULO = "Tendencias de moda, telas y colores 2027 para el que fabrica ropa";
export const T2027_RESUMEN =
  "Las 10 tendencias de moda de 2027, las 10 telas, los colores del año (Pantone Aqua Splash y Luminous Blue de WGSN), estampados, denim, ropa deportiva, ferias y qué moldes conviene tener listos, para talleres y marcas de habla hispana.";
export const T2027_FECHA = "2026-12-07";

/** Frases del autocompletado de Google (07/12/2026). */
export const FRASES_T2027 = [
  "tendencias de moda 2027",
  "cuáles son las tendencias de moda 2027",
  "telas de moda 2027",
  "tendencias 2027 moda colores",
  "color del año 2027",
  "tendencias de moda primavera verano 2027",
  "jeans de moda 2027",
  "tendencias moda Argentina 2027",
];

const UTM = "utm_source=paseotextil&utm_medium=tendencias&utm_campaign=tendencias-2027";
export function enlaceT2027(base: string, contenido?: string) {
  return `${base}${base.includes("?") ? "&" : "?"}${UTM}${contenido ? `&utm_content=${contenido}` : ""}`;
}

export const TEMPORADAS = [
  { norte: "Primavera-verano 2027", sur: "Primavera-verano 2027/2028" },
  { norte: "Otoño-invierno 2027/2028", sur: "Otoño-invierno 2028" },
];

export type Tendencia = {
  puesto: number;
  nombre: string;
  que: string;
  temporada: string;
  potencial: string;
  mujer: string;
  hombre: string;
  ninos: string;
};

export const TENDENCIAS: Tendencia[] = [
  { puesto: 1, nombre: "Sastrería relajada", que: "Pantalones amplios, sacos sin estructura, conjuntos holgados: elegancia que deja mover.", temporada: "Todo el año", potencial: "Muy alto", mujer: "Palazzo, blazer oversize, chaleco", hombre: "Pantalón con pinzas, blazer liviano", ninos: "Pantalón amplio, chaleco" },
  { puesto: 2, nombre: "Vuelve la falda", que: "Midi, mini, evasé, recta y con volumen: una de las prendas más vistas en las pasarelas de primavera 2027.", temporada: "Primavera-verano", potencial: "Muy alto", mujer: "Falda midi, evasé, plisada y maxi", hombre: "Nicho", ninos: "Falda short, evasé, plisada" },
  { puesto: 3, nombre: "Ropa liviana de verano", que: "Camisas frescas, vestidos fluidos y conjuntos de lino para el calor.", temporada: "Primavera-verano", potencial: "Muy alto", mujer: "Vestido camisero, pantalón de lino", hombre: "Camisa cubana, bermuda", ninos: "Camisa, short y vestido fresco" },
  { puesto: 4, nombre: "Deportivo retro y colegial", que: "Chombas, camisetas de rugby, conjuntos deportivos clásicos y aire universitario.", temporada: "Todo el año", potencial: "Muy alto", mujer: "Chomba, short deportivo", hombre: "Chomba, camiseta de rugby", ninos: "Conjunto deportivo" },
  { puesto: 5, nombre: "Utilitaria y urbana técnica", que: "Bolsillos que sirven, cargo, chalecos, rompevientos y ropa urbana inspirada en la de trabajo.", temporada: "Todo el año, sobre todo entretiempo e invierno", potencial: "Alto", mujer: "Cargo, chaleco, parka", hombre: "Cargo, campera, sobrecamisa", ninos: "Pantalón multibolsillo" },
  { puesto: 6, nombre: "El jean se reinventa", que: "Rectos, baggy, pierna curva, camperas de jean y prendas intervenidas.", temporada: "Todo el año", potencial: "Muy alto", mujer: "Wide leg, barrel, falda de jean", hombre: "Recto, baggy, campera trucker", ninos: "Jean recto, jogger de jean" },
  { puesto: 7, nombre: "Romántico artesanal", que: "Encajes, bordados, calados, crochet y frunces.", temporada: "Primavera-verano", potencial: "Alto", mujer: "Blusa bordada, vestido calado", hombre: "Camisa con textura", ninos: "Vestido de broderie" },
  { puesto: 8, nombre: "Siluetas de los años 60", que: "Vestidos trapecio, babydoll, prendas cortas y volumen lejos del cuerpo.", temporada: "Primavera-verano", potencial: "Medio-alto", mujer: "Babydoll, vestido trapecio", hombre: "Camisa retro, bermuda", ninos: "Vestido evasé, jardinero" },
  { puesto: 9, nombre: "Abrigo que se toca", que: "Teddy, polar, bouclé y telas con relieve para el frío.", temporada: "Otoño-invierno 2027/2028", potencial: "Alto en zonas frías", mujer: "Tapado teddy, buzo amplio", hombre: "Campera polar, buzo", ninos: "Conjunto térmico, buzo" },
  { puesto: 10, nombre: "Brillo y maximalismo", que: "Satén, metalizados, brillos y contrastes fuertes.", temporada: "Fiestas y eventos", potencial: "Medio (nicho)", mujer: "Vestido satinado, top drapeado", hombre: "Camisa satinada", ninos: "Vestido de fiesta" },
];

export const TELAS: { puesto: number; tela: string; composicion: string; gramaje: string; para: string; latam: string }[] = [
  { puesto: 1, tela: "Lino y mezclas de lino", composicion: "100 % lino o lino con viscosa", gramaje: "120 a 240", para: "Camisas, conjuntos, vestidos", latam: "Alta (mezcla) · media (100 %)" },
  { puesto: 2, tela: "Jersey de algodón", composicion: "100 % algodón", gramaje: "150 a 260", para: "Remeras, musculosas", latam: "Muy alta" },
  { puesto: 3, tela: "Denim de algodón", composicion: "100 % algodón o 98/2 con elastano", gramaje: "270 a 475", para: "Jeans y camperas", latam: "Muy alta" },
  { puesto: 4, tela: "Lyocell y viscosa", composicion: "100 % o mezclas", gramaje: "100 a 220", para: "Blusas, vestidos, pantalones con caída", latam: "Alta (viscosa) · media (lyocell)" },
  { puesto: 5, tela: "Popelín y algodones livianos", composicion: "Algodón o algodón-poliéster", gramaje: "90 a 150", para: "Camisas, vestidos, ropa de niños", latam: "Muy alta" },
  { puesto: 6, tela: "Gabardina y sarga", composicion: "Algodón o algodón-poliéster", gramaje: "180 a 320", para: "Cargo, uniformes, camperas", latam: "Muy alta" },
  { puesto: 7, tela: "Punto deportivo técnico", composicion: "Poliamida o poliéster con elastano", gramaje: "160 a 300", para: "Calzas, tops", latam: "Alta" },
  { puesto: 8, tela: "Lana, bouclé y teddy", composicion: "Lana, poliéster o mezclas", gramaje: "280 a 550", para: "Tapados y camperas", latam: "Media-alta" },
  { puesto: 9, tela: "Satén y crepé", composicion: "Poliéster, viscosa o seda", gramaje: "90 a 220", para: "Vestidos y blusas de fiesta", latam: "Alta" },
  { puesto: 10, tela: "Broderie, encajes y calados", composicion: "Algodón o mezclas", gramaje: "90 a 180", para: "Vestidos, camisas, detalles", latam: "Alta" },
];

export type Color = { nombre: string; codigo?: string; hex: string; quien: string };

/** Los colores con nombre y código comprobados en su fuente. Los hex son aproximados, solo para mostrar. */
export const COLOR_DEL_ANIO: Color[] = [
  { nombre: "Aqua Splash", codigo: "PANTONE 14-4812", hex: "#55c3c0", quien: "Color del año 2027 de Pantone (anunciado el 1 de diciembre de 2026)" },
  { nombre: "Luminous Blue", codigo: "Coloro 125-28-38", hex: "#2f5fd8", quien: "Color del año 2027 de WGSN y Coloro" },
];

export const PALETA_PV27: Color[] = [
  { nombre: "Luminous Blue", codigo: "125-28-38", hex: "#2f5fd8", quien: "Azul luminoso" },
  { nombre: "Energy Orange", codigo: "018-57-34", hex: "#ef7a32", quien: "Naranja energía" },
  { nombre: "Pop Pink", codigo: "151-73-22", hex: "#d99ac8", quien: "Rosa lila" },
  { nombre: "Meadowland Green", hex: "#7ea85a", quien: "Verde pradera" },
  { nombre: "Clay", hex: "#b47a5c", quien: "Arcilla" },
];

export const PALETA_OI27: Color[] = [
  { nombre: "Luminous Blue", codigo: "125-28-38", hex: "#2f5fd8", quien: "Azul luminoso" },
  { nombre: "Russet", codigo: "013-30-24", hex: "#8a4a30", quien: "Marrón rojizo" },
  { nombre: "Peaceful Lilac", codigo: "135-78-11", hex: "#c8bde0", quien: "Lila suave" },
  { nombre: "Maize", codigo: "036-65-23", hex: "#e2b955", quien: "Amarillo maíz" },
  { nombre: "Deep Green", codigo: "082-30-14", hex: "#2f4d3a", quien: "Verde profundo" },
];

export const ESTAMPADOS: { puesto: number; nombre: string; para: string }[] = [
  { puesto: 1, nombre: "Rayas deportivas y marineras", para: "Chombas, remeras, vestidos, conjuntos" },
  { puesto: 2, nombre: "Florales y botánicos", para: "Vestidos, camisas, ropa de niños" },
  { puesto: 3, nombre: "Cuadrillé vichy", para: "Blusas, vestidos, ropa de niños" },
  { puesto: 4, nombre: "Escocés", para: "Sobrecamisas, pantalones, tapados" },
  { puesto: 5, nombre: "Lunares", para: "Vestidos, faldas, blusas" },
  { puesto: 6, nombre: "Tropicales", para: "Camisas, bermudas, mallas" },
  { puesto: 7, nombre: "Geométricos y mezcla de estampas", para: "Colecciones juveniles y urbanas" },
  { puesto: 8, nombre: "Bordados y calados", para: "Prendas románticas y de mayor precio" },
  { puesto: 9, nombre: "Arrugados y flamé", para: "Camisas, conjuntos, vestidos" },
  { puesto: 10, nombre: "Jacquard y metalizados", para: "Fiesta y ocasiones especiales" },
];

export const DENIM: { puesto: number; nombre: string; potencial: string }[] = [
  { puesto: 1, nombre: "Jean recto clásico", potencial: "Muy alto" },
  { puesto: 2, nombre: "Wide leg (pierna ancha)", potencial: "Muy alto" },
  { puesto: 3, nombre: "Baggy", potencial: "Alto" },
  { puesto: 4, nombre: "Barrel o «herradura» (pierna curva)", potencial: "Alto" },
  { puesto: 5, nombre: "Campera de jean trucker", potencial: "Alto" },
  { puesto: 6, nombre: "Falda de jean midi y maxi", potencial: "Alto" },
  { puesto: 7, nombre: "Denim crudo e índigo", potencial: "Alto" },
  { puesto: 8, nombre: "Bermuda de jean", potencial: "Alto" },
  { puesto: 9, nombre: "Patchwork y jean reconstruido", potencial: "Medio" },
  { puesto: 10, nombre: "Jean bordado o intervenido", potencial: "Medio" },
];

export const ONZAS: { oz: string; gm2: string; uso: string }[] = [
  { oz: "6 oz", gm2: "203 g/m²", uso: "Camisas" },
  { oz: "8 oz", gm2: "271 g/m²", uso: "Vestidos y shorts" },
  { oz: "10 oz", gm2: "339 g/m²", uso: "Jeans livianos" },
  { oz: "12 oz", gm2: "407 g/m²", uso: "Jeans clásicos" },
  { oz: "14 oz", gm2: "475 g/m²", uso: "Camperas y jeans pesados" },
];

export const DEPORTIVA: { puesto: number; nombre: string; moldes: string }[] = [
  { puesto: 1, nombre: "Ropa deportiva para todos los días", moldes: "Jogger, buzo, calza" },
  { puesto: 2, nombre: "Conjuntos deportivos al tono", moldes: "Top, biker, calza" },
  { puesto: 3, nombre: "Remeras oversize y boxy", moldes: "Hombro caído, cuerpo amplio" },
  { puesto: 4, nombre: "Deportivo retro", moldes: "Campera deportiva, pantalón con franjas" },
  { puesto: 5, nombre: "Gorpcore y urbano técnico", moldes: "Rompevientos, cargo técnico" },
  { puesto: 6, nombre: "Streetwear minimalista", moldes: "Buzo canguro, jogger amplio" },
  { puesto: 7, nombre: "Camiseta de fútbol retro", moldes: "Camiseta, short" },
  { puesto: 8, nombre: "Running", moldes: "Musculosa, short, remera técnica" },
  { puesto: 9, nombre: "Compresión moderada", moldes: "Calza, top, remera ajustada" },
  { puesto: 10, nombre: "Outdoor funcional", moldes: "Chaleco, polar, campera" },
];

export const TELAS_DEPORTIVAS: { tela: string; gramaje: string; para: string }[] = [
  { tela: "Jersey de algodón pesado", gramaje: "220 a 280 g/m²", para: "Remera boxy" },
  { tela: "French terry (rústico)", gramaje: "240 a 340 g/m²", para: "Joggers y buzos" },
  { tela: "Frisa", gramaje: "280 a 420 g/m²", para: "Buzos canguro" },
  { tela: "Poliamida con elastano", gramaje: "190 a 300 g/m²", para: "Calzas y tops" },
  { tela: "Poliéster deportivo", gramaje: "100 a 180 g/m²", para: "Remeras y camisetas" },
  { tela: "Mesh (red)", gramaje: "80 a 160 g/m²", para: "Paneles que ventilan" },
  { tela: "Ripstop", gramaje: "60 a 150 g/m²", para: "Camperas técnicas" },
  { tela: "Polar", gramaje: "180 a 320 g/m²", para: "Abrigo deportivo" },
];

/** confirmada = la fecha se leyó en la web oficial el 07/12/2026. */
export const FERIAS_2027: { fecha: string; evento: string; pais: string; que: string; confirmada: boolean; url?: string }[] = [
  { fecha: "19 a 21 de enero", evento: "Colombiatex", pais: "🇨🇴 Colombia", que: "Telas, insumos y tecnología", confirmada: false, url: "https://colombiatex.com/" },
  { fecha: "19 a 22 de enero", evento: "Intermoda", pais: "🇲🇽 México", que: "Moda y negocios", confirmada: false },
  { fecha: "25 a 27 de enero", evento: "Texworld Paris", pais: "🇫🇷 Francia", que: "Telas y proveedores", confirmada: true, url: "https://texworld-paris.fr.messefrankfurt.com/paris/en.html" },
  { fecha: "26 a 28 de enero", evento: "Première Vision Paris", pais: "🇫🇷 Francia", que: "Tendencias y materiales", confirmada: true, url: "https://paris.premierevision.com/" },
  { fecha: "Desde el 4 de febrero", evento: "MOMAD", pais: "🇪🇸 España", que: "Moda comercial", confirmada: true, url: "https://www.ifema.es/momad" },
  { fecha: "Desde el 15 de marzo", evento: "MBFW Madrid", pais: "🇪🇸 España", que: "Pasarelas", confirmada: true, url: "https://www.ifema.es/mbfw-madrid" },
  { fecha: "13 a 15 de abril", evento: "Emitex", pais: "🇦🇷 Argentina", que: "Proveedores textiles y de confección", confirmada: true, url: "https://emitex.ar.messefrankfurt.com/buenosaires/es/prensa/gacetillas-prensa/emitex-2027/emx-lanzamiento.html" },
  { fecha: "2027, fecha a anunciar", evento: "Expotextil Perú", pais: "🇵🇪 Perú", que: "Telas, insumos y maquinaria", confirmada: true, url: "https://www.expotextilperu.com/" },
];

export const NO_COPIAR: { tendencia: string; problema: string; mejor: string }[] = [
  { tendencia: "Transparencias extremas", problema: "Poco público", mejor: "Paneles calados con forro" },
  { tendencia: "Volúmenes esculturales", problema: "Mucho consumo de tela", mejor: "Volumen moderado" },
  { tendencia: "Prendas deformadas a propósito", problema: "Calce difícil", mejor: "Asimetrías controladas" },
  { tendencia: "Jeans llenos de pedrería", problema: "Mano de obra cara", mejor: "Bordado en un solo lugar" },
  { tendencia: "Plumas y adornos en exceso", problema: "Lavado y cuidado", mejor: "Detalles desmontables" },
  { tendencia: "Corsetería compleja", problema: "Muchas operaciones", mejor: "Top estructurado simple" },
  { tendencia: "Telas tecnológicas experimentales", problema: "Proveedores y máquinas", mejor: "Telas técnicas comunes" },
];

export const MOLDES_2027 = {
  mujer: ["Pantalón wide leg", "Palazzo", "Falda midi", "Falda evasé", "Vestido camisero", "Vestido babydoll", "Chaleco sastrero", "Blazer oversize", "Jean barrel", "Conjunto deportivo"],
  hombre: ["Remera boxy", "Remera oversize", "Chomba", "Camiseta de rugby", "Camisa cubana", "Pantalón cargo", "Pantalón con pinzas", "Jean recto", "Jean baggy", "Rompevientos"],
  ninos: ["Conjunto de verano", "Conjunto de frisa", "Remera oversize", "Vestido evasé", "Falda short", "Jardinero", "Bermuda cargo", "Camisa liviana", "Jean recto", "Campera polar"],
};

export const T2027_FAQS: { pregunta: string; respuesta: string }[] = [
  {
    pregunta: "¿Cuál es el color del año 2027?",
    respuesta:
      "Pantone eligió Aqua Splash (PANTONE 14-4812), un azul verdoso acuático, anunciado el 1 de diciembre de 2026. Por su lado, WGSN y Coloro eligieron Luminous Blue (Coloro 125-28-38). Son dos elecciones distintas y las dos son oficiales.",
  },
  {
    pregunta: "¿Cuáles son las tendencias de moda 2027?",
    respuesta:
      "Las más fuertes para fabricar: sastrería relajada, la vuelta de la falda, ropa liviana de lino para el verano, deportivo retro con chombas y rugby, ropa utilitaria con cargo y rompevientos, y el jean recto o de pierna ancha.",
  },
  {
    pregunta: "¿Qué telas estarán de moda en 2027?",
    respuesta:
      "Lino y sus mezclas, jersey de algodón, denim de algodón (con poco o nada de elastano), lyocell y viscosa con caída, popelín, gabardina y, para el invierno, bouclé, teddy y polar.",
  },
  {
    pregunta: "¿Qué jeans se usan en 2027?",
    respuesta:
      "El jean recto clásico y el de pierna ancha (wide leg) son los más seguros. Siguen el baggy, el barrel de pierna curva, la campera de jean trucker y la falda de jean larga.",
  },
  {
    pregunta: "¿Desaparece el jean chupín (skinny)?",
    respuesta: "No. Los rectos y anchos tienen más fuerza, pero el chupín sigue teniendo compradores: no conviene sacarlo del catálogo de golpe.",
  },
  {
    pregunta: "¿Cuándo es la temporada primavera-verano 2027 en Argentina?",
    respuesta:
      "La primavera-verano 2027 del hemisferio norte (España, México) es la primavera-verano 2027/2028 del sur (Argentina, Chile, Uruguay). Para llegar bien, los moldes y las muestras conviene tenerlos en el primer semestre de 2027.",
  },
  {
    pregunta: "¿Conviene comprar mucha tela del color del año?",
    respuesta:
      "No de entrada. Una regla práctica para una marca chica: 60 % colores básicos (negro, blanco, crudo, gris, azul marino), 30 % colores de tendencia y 10 % de prueba, y validar con muestras o preventa antes de comprar más.",
  },
  {
    pregunta: "¿Qué conviene fabricar con pocas máquinas?",
    respuesta:
      "Remeras, musculosas, shorts, buzos, joggers y vestidos simples: con una recta, una overlock y una collareta se hacen casi todas las operaciones.",
  },
];

export const NOTA_T2027 =
  "Informe elaborado en diciembre de 2026 a partir de una investigación de ChatGPT con 51 fuentes (Pantone, WGSN y Coloro, Première Vision, Vogue Runway, FashionUnited, ferias oficiales), revisada por nuestro equipo: comprobamos en su fuente los colores con código y las fechas marcadas como confirmadas. Los rankings ordenan las tendencias por lo que le sirve a quien fabrica (coincidencia de fuentes, telas disponibles y facilidad de producción), no por ventas: todavía no hay datos de ventas de 2027. Los gramajes son rangos orientativos para pedir muestras, no especificaciones oficiales. Los colores en pantalla son aproximados. Uso informativo.";

export const FUENTES_T2027: Fuente[] = [
  { nombre: "Pantone: color del año 2027", url: "https://www.pantone.com/articles/press-releases/pantone-announces-color-of-the-year-2027-aqua-splash" },
  { nombre: "Coloro: colores clave", url: "https://coloro.com/key-colors" },
  { nombre: "FashionUnited: tendencias primavera-verano 2027", url: "https://fashionunited.com/news/fashion/spring-summer-2027-trend-report-navigating-a-polycrisis-season-of-pleasure-protection-and-the-quiet-return-of-elegance/2026052872627" },
  { nombre: "FashionUnited: tendencias otoño-invierno 2027/2028", url: "https://fashionunited.es/noticias/moda/informe-de-tendencias-otono-invierno-2027-2028-audacia-controlada-en-la-era-de-la-autonomia/2026111051183" },
  { nombre: "Première Vision: telas primavera-verano 2027", url: "https://www.premierevision.com/articles/e620fe9e-3407-f111-8333-000d3a2973d4/spring-summer-27-decodings-fabrics" },
  { nombre: "Première Vision: invierno 2027/2028", url: "https://www.premierevision.com/en/articles/e03ad204-f054-f111-8fca-000d3a3a75fd/autumn-winter-27-28-living-matter-towards-creation-reconnected-with-life" },
  { nombre: "Denim Première Vision", url: "https://www.premierevision.com/en/articles/55d6f865-e9af-f011-8e61-000d3a2355f0/denim-premiere-vision-denim-s-return-to-its-roots" },
  { nombre: "Vogue: tendencias primavera 2027", url: "https://www.vogue.com/article/the-top-trends-of-the-spring-2027-ready-to-wear-season" },
  { nombre: "Vogue: tendencias de hombre 2027", url: "https://www.vogue.com/article/mens-trends-spring-2027" },
  { nombre: "British Vogue: tendencias de jean 2027", url: "https://www.vogue.co.uk/article/denim-trends-2027" },
  { nombre: "WGSN: las 7 tendencias de París y Milán", url: "https://blog.startbywgsn.com/blog/17897/the-7-trends-for-spring-summer-2027-straight-from-the-runways-of-paris-and-milan" },
  { nombre: "Playtime y Future Snoops: niños 2027", url: "https://www.iloveplaytime.com/kids-spring-summer-2027-trends-outlined-by-future-snoops/" },
  { nombre: "ISPO: telas otoño-invierno 2027/2028", url: "https://www.ispo.com/news-article/sport-fashion/ispo-textrends-textile-innovations-for-fall-winter-2027-28" },
  { nombre: "Performance Days", url: "https://www.performancedays.com/news/detail/everything-you-need-to-know-about-the-bodywear-area.html" },
  { nombre: "Intertextile Shanghai", url: "https://intertextile-shanghai-apparel-fabrics-spring.hk.messefrankfurt.com/shanghai/en/press/press-releases/2026/itsas26-pr2.html" },
];
