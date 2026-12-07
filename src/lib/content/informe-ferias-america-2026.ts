// Informe «Las 10 ferias y mercados de ropa más grandes de América 2026».
// Base: investigación de ChatGPT (Chapi) del 06/12/2026, 38 fuentes
// (CEO DENIS AGENTE\investigaciones\investigacion-ferias-ropa-america-2026).
// Revisión de Claude (REVISION-CLAUDE.md de esa carpeta): Região da 44 y el dato
// municipal del Moda Center confirmados; Ciudad del Este: los US$ 5.000 M son una
// META (lo medido son US$ 3.800 M); La Salada: los US$ 3.011 M son una cuenta de
// capacidad, no una medición. Sin enlace las 4 fuentes que no abren (SEC, ABIV,
// Gobierno de Guanajuato y BAE Negocios).

import type { Confiabilidad, Feria, Fuente } from "./informe-ferias-2026";

export const AMERICA_SLUG = "ferias-ropa-mas-grandes-de-america-2026";
export const AMERICA_URL = `/informes/${AMERICA_SLUG}`;
export const AMERICA_TITULO = "Las 10 ferias y mercados de ropa más grandes de América en 2026";
export const AMERICA_RESUMEN =
  "Ranking de las ferias y mercados de ropa de América que más dinero mueven por año, en blanco y en negro: de la Zona Libre de Colón y el Fashion District de Los Ángeles a La Salada, el Brás, la Região da 44 y Gamarra, con un ranking aparte de los que venden solo ropa.";
export const AMERICA_FECHA = "2026-12-07";

/** Frases que la gente escribe en Google (autocompletado, 07/12/2026). */
export const FRASES_AMERICA = [
  "mercado de ropa más grande de Latinoamérica",
  "feria de ropa más grande de América",
  "ferias tipo La Salada",
  "ferias La Salada días y horarios",
  "mercado mayorista de ropa en Brasil",
  "dónde comprar ropa al por mayor en Brasil",
  "ropa brasileña al por mayor",
  "Zona Libre de Colón ropa",
  "Fashion District Los Ángeles",
  "Gamarra ventas",
];

const UTM = "utm_source=paseotextil&utm_medium=informe&utm_campaign=ferias-america-2026";
export function enlaceAmerica(base: string, contenido?: string) {
  return `${base}${base.includes("?") ? "&" : "?"}${UTM}${contenido ? `&utm_content=${contenido}` : ""}`;
}

export type Rubro = "Sobre todo ropa" | "Todo rubro";
export type FeriaAmerica = Feria & { rubro: Rubro };

export const FERIAS_AMERICA: FeriaAmerica[] = [
  {
    puesto: 1,
    nombre: "Zona Libre de Colón",
    ciudad: "Colón",
    pais: "Panamá",
    bandera: "🇵🇦",
    cifra: "US$ 10.941 millones",
    millones: 10941,
    anio: "2025",
    tipoDato: "Aduanero, oficial",
    confiabilidad: "Alta",
    rubro: "Todo rubro",
    comoSeCalculo:
      "Las estadísticas oficiales de Panamá registran lo que entra (importaciones: US$ 11.674 millones en 2025) y lo que sale (reexportaciones: US$ 10.941 millones). Para el ranking se cuenta solo lo que sale, para no sumar dos veces la misma mercadería. Es una cifra firme, pero de TODO lo que se mueve: la ropa es uno de los rubros principales, no el único.",
    datos: [
      { etiqueta: "Importaciones 2025", valor: "US$ 11.674 M" },
      { etiqueta: "Movimiento total", valor: "US$ 22.615 M" },
      { etiqueta: "Modalidad", valor: "mayorista" },
      { etiqueta: "Origen", valor: "casi todo importado" },
    ],
    ropa: "Ropa, calzado, electrónica, perfumería y mucho más. La ropa es importada: casi no se fabrica ahí.",
    clientes: "Importadores y comerciantes de Centroamérica, el Caribe y Sudamérica que compran para revender en sus países.",
    dato: "En 2023 el movimiento total (lo que entra más lo que sale) llegó a US$ 33.093 millones.",
    fuentes: [
      { nombre: "Zona Libre de Colón", url: "https://zolicol.gob.pa/" },
      { nombre: "Estadísticas oficiales de Panamá (INEC)", url: "https://www.inec.gob.pa/publicaciones/Default2.aspx?ID_CATEGORIA=4&ID_SUBCATEGORIA=20" },
    ],
  },
  {
    puesto: 2,
    nombre: "Fashion District de Los Ángeles",
    ciudad: "Los Ángeles, California",
    pais: "Estados Unidos",
    bandera: "🇺🇸",
    cifra: "US$ 10.137 millones",
    millones: 10137,
    anio: "2009",
    tipoDato: "Estudio empresarial viejo",
    confiabilidad: "Baja",
    rubro: "Sobre todo ropa",
    comoSeCalculo:
      "Un estudio de la consultora AECOM, con datos de empresas de InfoUSA, midió US$ 10.137 millones de ventas en 2009 sumando mayoristas (unos US$ 6.100 millones), minoristas, fabricación, proveedores, el mercado de flores y servicios de diseño. No hay una medición más nueva, así que su lugar de hoy es provisorio: la cifra es firme para 2009, no para 2026.",
    datos: [
      { etiqueta: "Negocios", valor: "más de 4.000" },
      { etiqueta: "Mayoristas", valor: "más de 2.000" },
      { etiqueta: "Superficie", valor: "unas 100 manzanas" },
      { etiqueta: "Horario", valor: "9 a 17 (Santee Alley, 10 a 17)" },
    ],
    ropa: "Moda de mujer, vestidos, ropa urbana, ropa de fiesta y de niños, además de telas y avíos.",
    clientes: "Boutiques, tiendas y revendedores de Estados Unidos y de América Latina; el callejón Santee Alley vende también al público.",
    dato: "Durante décadas los mayoristas vendían en la planta baja y los talleres cosían en los pisos de arriba del mismo edificio.",
    fuentes: [
      { nombre: "LA Fashion District", url: "https://fashiondistrict.org/" },
      { nombre: "Información para compradores", url: "https://fashiondistrict.org/wholesale/buyer-info" },
      { nombre: "Estudio de AECOM (PDF)", url: "https://ctycms.com/ca-fashion-district/docs/la-fashion-district-2011-market-analysis-reduced.pdf" },
    ],
  },
  {
    puesto: 3,
    nombre: "Dallas Market Center",
    ciudad: "Dallas, Texas",
    pais: "Estados Unidos",
    bandera: "🇺🇸",
    cifra: "US$ 8.500 millones",
    millones: 8500,
    anio: "2024",
    tipoDato: "Estimación en un documento financiero",
    confiabilidad: "Media",
    rubro: "Todo rubro",
    comoSeCalculo:
      "La cifra aparece en un documento financiero presentado en 2024 ante la SEC, el organismo que controla la bolsa de Estados Unidos. Son las operaciones mayoristas estimadas de TODO el centro: ropa, calzado y accesorios, pero también decoración, iluminación, joyería y regalos.",
    datos: [
      { etiqueta: "Visitantes", valor: "unos 200.000 por año" },
      { etiqueta: "Superficie", valor: "más de 460.000 m²" },
      { etiqueta: "Acceso", valor: "solo compradores acreditados" },
      { etiqueta: "Compradores de", valor: "50 estados y unos 85 países" },
    ],
    ropa: "Ropa de mujer, hombre y niños, moda western, prendas contemporáneas y accesorios, junto con decoración y regalos.",
    clientes: "Tiendas y compradores profesionales: no es una feria abierta al público.",
    dato: "Funciona con salas de exposición permanentes de las marcas, más parecido a una feria comercial que a un mercado popular.",
    fuentes: [
      { nombre: "Dallas Market Center", url: "https://dallasmarketcenter.com/" },
      { nombre: "Documento presentado ante la SEC (2024)" },
    ],
  },
  {
    puesto: 4,
    nombre: "Mesa Redonda",
    ciudad: "Lima",
    pais: "Perú",
    bandera: "🇵🇪",
    cifra: "US$ 6.240 millones",
    millones: 6240,
    anio: "2025 (anualizado)",
    tipoDato: "Cuenta a partir de la venta diaria",
    confiabilidad: "Baja",
    rubro: "Todo rubro",
    comoSeCalculo:
      "En noviembre de 2025 un representante de su cámara de comerciantes habló de unos US$ 20 millones de venta por día. Por 6 días a la semana y 52 semanas: US$ 6.240 millones. Es una cuenta, no un balance, y no se sabe qué parte es ropa. En 2019 otra estimación empresarial le daba US$ 7.200 millones.",
    datos: [
      { etiqueta: "Negocios", valor: "más de 18.000 (2022)" },
      { etiqueta: "Galerías", valor: "179" },
      { etiqueta: "Extensión", valor: "9 manzanas" },
      { etiqueta: "Visitantes", valor: "hasta 450.000 por día en Navidad" },
    ],
    ropa: "Juguetes, bazar, artículos de fiesta, ropa y mercadería importada.",
    clientes: "Comerciantes de todo Perú que compran por mayor, y público.",
    dato: "Está pegada al centro histórico de Lima y explota en diciembre, con la campaña de Navidad.",
    fuentes: [
      { nombre: "Gestión", url: "https://gestion.pe/economia/empresas/conglomerados-de-lima-entre-el-reto-de-recuperar-ventas-y-retomar-su-expansion-noticia/" },
      { nombre: "La República (nov. 2025)", url: "https://larepublica.pe/economia/2025/11/30/campana-navidena-en-peru-ventas-en-comercios-crecerian-5-pero-sin-alcanzar-niveles-prepandemia-hnews-2714110" },
    ],
  },
  {
    puesto: 5,
    nombre: "Ciudad del Este",
    ciudad: "Ciudad del Este, Alto Paraná",
    pais: "Paraguay",
    bandera: "🇵🇾",
    cifra: "US$ 3.800 millones",
    millones: 3800,
    anio: "2025",
    tipoDato: "Dato aduanero citado por empresarios",
    confiabilidad: "Media",
    rubro: "Todo rubro",
    comoSeCalculo:
      "ABC Color publicó en octubre de 2025 que los centros comerciales facturan unos US$ 3.800 millones por año, según datos aduaneros citados por empresarios. En septiembre de 2026 la Cámara de Comercio habló de US$ 3.500 a 5.000 millones contando lo registrado y lo no registrado, pero los 5.000 son lo que la ciudad «apunta» a mover (Forbes Paraguay): una meta, no un resultado. Y lo que más se vende es electrónica, no ropa.",
    datos: [
      { etiqueta: "Comercios en el centro", valor: "unos 2.500" },
      { etiqueta: "Visitantes", valor: "70.000 a 90.000 en días fuertes" },
      { etiqueta: "Zona comercial", valor: "alrededor de 1 km²" },
      { etiqueta: "Origen", valor: "casi todo importado" },
    ],
    ropa: "Sobre todo electrónica; también ropa, perfumes y calzado importados.",
    clientes: "Compradores que cruzan desde Brasil y Argentina, y revendedores.",
    dato: "Casi todo el comercio entra en un microcentro de más o menos un kilómetro cuadrado, junto al puente a Brasil.",
    fuentes: [
      { nombre: "ABC Color (oct. 2025)", url: "https://www.abc.com.py/negocios/2025/10/13/una-ciudad-convertida-en-shopping-que-mueve-us-3800-millones-al-ano/" },
      { nombre: "Forbes Paraguay (sept. 2026)", url: "https://www.forbes.com.py/negocios/ciudad-apunta-mover-us-5000-millones-ano-su-nueva-primavera-comercial-n98792" },
    ],
  },
  {
    puesto: 6,
    nombre: "La Salada",
    ciudad: "Ingeniero Budge, Lomas de Zamora",
    pais: "Argentina",
    bandera: "🇦🇷",
    cifra: "hasta US$ 3.011 millones",
    millones: 3011,
    anio: "2025 (escenario)",
    tipoDato: "Cuenta de capacidad, no medición",
    confiabilidad: "Baja",
    rubro: "Sobre todo ropa",
    comoSeCalculo:
      "Con la estimación sindical de 2025 (El Cronista): 8.000 puestos × AR$ 3 millones por jornada × 3 jornadas por semana × 52 semanas = AR$ 3,74 billones; a 1.243 pesos por dólar, US$ 3.011 millones. Supone que todos los puestos venden lo mismo todas las jornadas. Con la mitad de actividad da US$ 1.506 millones. Es el techo posible, no lo que se vendió.",
    datos: [
      { etiqueta: "Puestos", valor: "unos 8.000" },
      { etiqueta: "Superficie", valor: "18 a 20 hectáreas" },
      { etiqueta: "Trabajadores", valor: "20.000 a 30.000" },
      { etiqueta: "Predios", valor: "Ocean, Urkupiña y Punta Mogote" },
    ],
    ropa: "Remeras, buzos, conjuntos deportivos, pantalones, camperas, ropa de niños, ropa interior y calzado.",
    clientes: "Revendedores de todo el país y de países vecinos, y público.",
    dato: "Nació en 1991, cuando familias bolivianas empezaron a vender ahí lo que cosían en sus talleres.",
    fuentes: [
      { nombre: "El Cronista (2025)", url: "https://elcronista-el-cronista-prod.web.arc-cdn.net/economia-politica/la-salada-los-feriantes-piden-ser-reconocidos-y-estudian-al-plan-colchon/" },
      { nombre: "Fundar", url: "https://fund.ar/publicacion/la-industria-textil-indumentaria-en-argentina/" },
      { nombre: "TN", url: "https://tn.com.ar/economia/la-salada-en-numeros-cuanta-plata-mueve-la-feria-ilegal-mas-grande-del-mundo_838462/" },
    ],
  },
  {
    puesto: 7,
    nombre: "Rua 25 de Março",
    ciudad: "São Paulo",
    pais: "Brasil",
    bandera: "🇧🇷",
    cifra: "US$ 2.689 millones",
    millones: 2689,
    anio: "2024",
    tipoDato: "Censo de los comerciantes",
    confiabilidad: "Media",
    rubro: "Todo rubro",
    comoSeCalculo:
      "El censo 2024 de Univinco, la asociación de comerciantes de la zona, dio R$ 14.500 millones de facturación. A 5,392 reales por dólar (cambio medio 2024): US$ 2.689 millones. Incluye todos los rubros.",
    datos: [
      { etiqueta: "Facturación", valor: "R$ 14.500 M" },
      { etiqueta: "Visitantes", valor: "600.000 a 800.000 por día en temporada alta" },
      { etiqueta: "Modalidad", valor: "mayorista y minorista" },
      { etiqueta: "Antigüedad", valor: "160 años" },
    ],
    ropa: "Accesorios, telas, ropa, decoración, cotillón y bazar.",
    clientes: "Revendedores de todo Brasil y público.",
    dato: "Creció con la inmigración árabe en São Paulo y hoy es el mayor comercio popular de Brasil.",
    fuentes: [
      { nombre: "Diário do Comércio", url: "https://www.dcomercio.com.br/publicacao/s/160-anos-da-25-de-marco-o-coracao-arabe-que-moldou-o-maior-comercio-popular-do-pais" },
    ],
  },
  {
    puesto: 8,
    nombre: "Região da 44",
    ciudad: "Goiânia, Goiás",
    pais: "Brasil",
    bandera: "🇧🇷",
    cifra: "US$ 2.503 a 2.682 millones",
    millones: 2600,
    anio: "2025",
    tipoDato: "Estimación del sector",
    confiabilidad: "Media",
    rubro: "Sobre todo ropa",
    comoSeCalculo:
      "Su facturación se estima en R$ 14.000 a 15.000 millones por año (Brasil em Folhas, septiembre de 2026, y gobierno de Goiás). A 5,593 reales por dólar (2025): US$ 2.503 a 2.682 millones. Incluye la tradicional Feira Hippie y los centros mayoristas como Mega Moda, que por eso no se cuentan aparte.",
    datos: [
      { etiqueta: "Puntos de venta", valor: "unos 15.500" },
      { etiqueta: "Prendas por año", valor: "unos 270 millones (2025)" },
      { etiqueta: "Visitantes", valor: "15 millones (2023)" },
      { etiqueta: "Días y horario", valor: "martes a sábado, 8 a 18" },
    ],
    ropa: "Moda de mujer, conjuntos, vestidos, ropa deportiva, jeans y ropa de niños.",
    clientes: "Revendedores y comerciantes de todo Brasil.",
    dato: "Se abastece de talleres de unos 30 municipios y ya es el segundo polo de moda de Brasil.",
    fuentes: [
      { nombre: "Brasil em Folhas (sept. 2026)", url: "https://brasilemfolhas.com.br/2026/09/regiao-da-44-movimenta-r-14-bilhoes-por-ano-e-vira-2-maior-polo-de-moda-do-pais/" },
      { nombre: "Gobierno de Goiás", url: "https://agencia.go.gov.br/regiao-da-44-tera-nova-sinalizacao/" },
      { nombre: "FashionUnited Brasil", url: "https://fashionunited.com.br/news/business/regiao-da-44-go-movimenta-5-7-bilhoes-de-reais-entre-setembro-e-dezembro-de-2025/20260108540209" },
    ],
  },
  {
    puesto: 9,
    nombre: "Brás",
    ciudad: "São Paulo",
    pais: "Brasil",
    bandera: "🇧🇷",
    cifra: "US$ 2.146 millones",
    millones: 2146,
    anio: "2025",
    tipoDato: "Estimación de los comerciantes",
    confiabilidad: "Media-baja",
    rubro: "Sobre todo ropa",
    comoSeCalculo:
      "Una estimación empresarial de R$ 12.000 millones por año, repetida por varias publicaciones. A 5,593 reales por dólar: US$ 2.146 millones. No es una auditoría y no se sabe cuánto de lo informal cuenta. En nuestro ranking mundial usamos otra fuente que lo ubica entre US$ 2.970 y 4.650 millones, según dónde se marque el límite del barrio.",
    datos: [
      { etiqueta: "Comercios", valor: "más de 15.000" },
      { etiqueta: "Calles comerciales", valor: "55" },
      { etiqueta: "Visitantes", valor: "unos 400.000 por día (hasta 1 millón)" },
      { etiqueta: "Empleos directos", valor: "unos 200.000" },
    ],
    ropa: "Ropa de hombre, mujer y niños, deportiva, jeans, ropa interior, uniformes y prendas económicas.",
    clientes: "Revendedores de todo Brasil y público.",
    dato: "Algunos de sus mercados, como la Feira da Madrugada, abren de madrugada para que los revendedores compren temprano.",
    fuentes: [
      { nombre: "Exame", url: "https://exame.com/negocios/este-empresario-fatura-35-milhoes-colocando-as-lojinhas-do-bras-na-internet/" },
      { nombre: "Diário ESP (nov. 2026)", url: "https://www.diarioesp.com.br/sao-paulo/2026/11/06/bras-polo-de-comercio-popular-em-sp-recebe-400-mil-pessoas-por-dia-e-tem-15-mil-lojas.html" },
    ],
  },
  {
    puesto: 10,
    nombre: "Gamarra",
    ciudad: "La Victoria, Lima",
    pais: "Perú",
    bandera: "🇵🇪",
    cifra: "US$ 1.457 millones",
    millones: 1457,
    anio: "2025",
    tipoDato: "Dato del gobierno",
    confiabilidad: "Alta",
    rubro: "Sobre todo ropa",
    comoSeCalculo:
      "El Ministerio de la Producción de Perú informó ventas por S/ 5.200 millones en 2025, un récord (en 2024 habían sido S/ 3.224 millones). A 3,568 soles por dólar: US$ 1.457 millones. Es la cifra mejor respaldada de la lista, aunque la venta informal no está medida aparte.",
    datos: [
      { etiqueta: "Empresas", valor: "unas 40.000" },
      { etiqueta: "Galerías", valor: "más de 200" },
      { etiqueta: "Empleo directo", valor: "más de 75.000" },
      { etiqueta: "Visitantes", valor: "unos 500.000 por día" },
    ],
    ropa: "Polos de algodón, ropa interior, deportiva y de niños, uniformes, pantalones, jeans y moda de mujer.",
    clientes: "Comerciantes de todo Perú: más del 90 % de lo que se cose ahí se vende dentro del país.",
    dato: "El 99 % de sus empresas son micro y pequeñas: es un barrio entero de talleres y galerías.",
    fuentes: [
      { nombre: "El Peruano", url: "https://elperuano.pe/noticia/284883-emporio-comercial-de-gamarra-alcanzara-record-de-ventas-de-s-5200-millones-en-2025" },
      { nombre: "Agencia Andina", url: "https://andina.pe/agencia/noticia-gamarra-ventas-del-emporio-comercial-a-marzo-2026-fueron-similares-a-las-del-verano-2025-1071221.aspx" },
      { nombre: "Ministerio de la Producción", url: "https://www.gob.pe/institucion/produce/noticias/1282297-gobierno-refuerza-seguridad-y-control-en-gamarra-para-respaldar-a-las-mype-del-emporio-comercial" },
    ],
  },
];

/** Ranking contando solo ropa cosida en la zona (sin los mercados de todo rubro). */
export const SOLO_ROPA: { puesto: number; nombre: string; bandera: string; cifra: string; millones: number; nota: string }[] = [
  {
    puesto: 1,
    nombre: "Polo de confección de Pernambuco (Santa Cruz do Capibaribe, Caruaru y Toritama)",
    bandera: "🇧🇷",
    cifra: "US$ 2.893 millones",
    millones: 2893,
    nota: "R$ 15.600 millones en 2024 entre las tres ciudades (Santa Cruz 6.200, Caruaru 6.000 y Toritama 3.400), a 5,392 reales por dólar. Es toda la confección de la zona, no solo lo que se vende en sus ferias (Moda Center, Feira da Sulanca y el Parque das Feiras).",
  },
  {
    puesto: 2,
    nombre: "Região da 44 (Goiânia)",
    bandera: "🇧🇷",
    cifra: "US$ 2.503 a 2.682 millones",
    millones: 2600,
    nota: "La cifra firme más alta de un solo mercado de ropa de América.",
  },
  { puesto: 3, nombre: "Brás (São Paulo)", bandera: "🇧🇷", cifra: "US$ 2.146 millones", millones: 2146, nota: "Estimación de los comerciantes; otra fuente le da hasta US$ 4.650 millones." },
  { puesto: 4, nombre: "Gamarra (Lima)", bandera: "🇵🇪", cifra: "US$ 1.457 millones", millones: 1457, nota: "Dato oficial; el mercado de ropa más grande de habla hispana con cifra comprobada." },
  { puesto: 5, nombre: "Bom Retiro (São Paulo)", bandera: "🇧🇷", cifra: "US$ 948 millones", millones: 948, nota: "Censo 2025: 804 locales y 780 fábricas que cosen unos 50 millones de prendas por año." },
];

export type FeriaCercanaAmerica = {
  puesto: number;
  nombre: string;
  pais: string;
  bandera: string;
  cifra: string;
  nota: string;
  fuentes: Fuente[];
};

export const CERCANAS_AMERICA: FeriaCercanaAmerica[] = [
  {
    puesto: 11,
    nombre: "La Terminal (Ciudad de Guatemala)",
    pais: "Guatemala",
    bandera: "🇬🇹",
    cifra: "unos US$ 1.497 millones",
    nota: "Q 11.000 millones por año, estimación de 2017 repetida en 2021. Unos 6.000 vendedores de ropa, calzado, alimentos y más. Por lo vieja, no alcanza para decir que hoy supera a Gamarra.",
    fuentes: [{ nombre: "Diario de Centro América", url: "https://dca.gob.gt/noticias-guatemala-diario-centro-america/mercados-centros-de-relacion-comunitaria/" }],
  },
  {
    puesto: 12,
    nombre: "Moda Center Santa Cruz (Pernambuco)",
    pais: "Brasil",
    bandera: "🇧🇷",
    cifra: "hasta US$ 1.323 millones",
    nota: "Los R$ 7.400 millones de 2025 son el movimiento formal de todo el municipio de Santa Cruz do Capibaribe, no del Moda Center solo. El centro tiene 10.381 boxes y tiendas y casi un millón de visitantes en la temporada de junio.",
    fuentes: [{ nombre: "Blog del Moda Center", url: "https://www.blogdomodacenter.com.br/2026/06/temporada-junina-movimenta-economia-e.html" }],
  },
  {
    puesto: 13,
    nombre: "Mercado Oriental (Managua)",
    pais: "Nicaragua",
    bandera: "🇳🇮",
    cifra: "hasta US$ 1.200 millones",
    nota: "US$ 100 millones por mes, estimación vieja repetida en publicaciones nuevas. Unos 24.800 módulos y 300.000 visitantes por día (2024); ropa, alimentos, electrónica y más.",
    fuentes: [{ nombre: "La Prensa (2024)", url: "https://www.laprensani.com/2024/02/14/nacionales/3279141-mercado-oriental-consume-barrios-aledanos-mientras-crecen-magnas-edificaciones" }],
  },
  {
    puesto: 14,
    nombre: "Feira da Sulanca (Caruaru)",
    pais: "Brasil",
    bandera: "🇧🇷",
    cifra: "hasta US$ 1.113 millones",
    nota: "R$ 6.000 millones (2024) es toda la confección del municipio de Caruaru, no solo la feria. Más de 10.000 feriantes de ropa popular, de mujer, de niños y jeans.",
    fuentes: [
      { nombre: "Municipalidad de Caruaru", url: "https://www.conheca.caruaru.pe.gov.br/o-que-fazer/feira-de-caruaru" },
      { nombre: "CDL Santa Cruz", url: "https://cdlscc.com.br/numeros-que-reafirmam-a-grandeza-de-santa-cruz-do-capibaribe-e-do-polo-de-confeccoes-do-agreste/" },
    ],
  },
  {
    puesto: 15,
    nombre: "Bom Retiro (São Paulo)",
    pais: "Brasil",
    bandera: "🇧🇷",
    cifra: "US$ 948 millones",
    nota: "R$ 5.300 millones según el censo de noviembre de 2025: 804 locales, 780 fábricas y 19.400 trabajadores. Es el barrio de la moda de mujer de mayor valor de São Paulo.",
    fuentes: [
      { nombre: "Diário do Comércio", url: "https://www.dcomercio.com.br/publicacao/s/marcelo-prado-do-iemi-bom-retiro-e-um-marketplace-fisico-que-vende-qualidade" },
      { nombre: "Censo de Bom Retiro (ABIV)" },
    ],
  },
  {
    puesto: 16,
    nombre: "Toritama (Pernambuco)",
    pais: "Brasil",
    bandera: "🇧🇷",
    cifra: "hasta US$ 631 millones",
    nota: "R$ 3.400 millones (2024) de toda la confección del municipio. Unos 5.000 comercios: es la capital brasileña del jean.",
    fuentes: [{ nombre: "CDL Santa Cruz", url: "https://cdlscc.com.br/numeros-que-reafirmam-a-grandeza-de-santa-cruz-do-capibaribe-e-do-polo-de-confeccoes-do-agreste/" }],
  },
  {
    puesto: 17,
    nombre: "San Victorino (Bogotá)",
    pais: "Colombia",
    bandera: "🇨🇴",
    cifra: "unos US$ 580 millones",
    nota: "COP 2,5 billones y 60 millones de prendas por año, estimación empresarial de 2023. En 2026 el Concejo de Bogotá contó 54 centros comerciales, 25.000 comerciantes y 90.000 visitantes por día, y recogió quejas por la caída de ventas.",
    fuentes: [
      { nombre: "La República", url: "https://www.larepublica.co/empresas/sector-de-san-victorino-y-el-gran-san-venden-60-millones-de-prendas-de-vestir-al-ano-3664779" },
      { nombre: "Concejo de Bogotá (sept. 2026)", url: "https://concejodebogota.gov.co/cbogota/site/artic/20260903/pags/20260903092357.php" },
    ],
  },
  {
    puesto: 18,
    nombre: "Feria 16 de Julio (El Alto)",
    pais: "Bolivia",
    bandera: "🇧🇴",
    cifra: "unos US$ 104 millones",
    nota: "US$ 2 millones por cada par de jornadas (jueves y domingo) según datos municipales de 2025, × 52 semanas. Más de 10.000 vendedores de ropa nueva y usada, autos, electrónica y más. Hay estimaciones viejas mucho más altas.",
    fuentes: [{ nombre: "El País (sept. 2025)", url: "https://elpais.com/america/2025-09-01/qamiris-la-alta-burguesia-aimara-que-ahora-da-la-espalda-a-la-izquierda-de-evo-morales.html" }],
  },
  {
    puesto: 19,
    nombre: "Moroleón y Uriangato (Guanajuato)",
    pais: "México",
    bandera: "🇲🇽",
    cifra: "sin cifra anual",
    nota: "Corredor de tejido de punto: suéteres, cárdigans y ropa casual. Solo hay datos parciales: US$ 80 millones de exportación de prendas (2024) y más de MXN 50 millones en un fin de semana de diciembre de 2025.",
    fuentes: [{ nombre: "Gobierno de Guanajuato (2025)" }],
  },
  {
    puesto: 20,
    nombre: "Avenida Avellaneda (Flores, Buenos Aires)",
    pais: "Argentina",
    bandera: "🇦🇷",
    cifra: "sin cifra propia",
    nota: "Unos 7.000 locales en casi 80 manzanas (2024). Según Fundar, Flores y La Salada juntas son el 40 % del mercado argentino de ropa en dinero y el 60 % en cantidad de prendas: podría estar mucho más arriba, pero no hay un número solo de Avellaneda.",
    fuentes: [
      { nombre: "Fundar", url: "https://fund.ar/publicacion/la-industria-textil-indumentaria-en-argentina/" },
      { nombre: "BAE Negocios (dic. 2024)" },
    ],
  },
];

/** La Salada vista desde América. */
export const SALADA_AMERICA = {
  escenarios: [
    { titulo: "Si todos los puestos venden siempre", cifra: "US$ 3.011 M", nota: "8.000 puestos × AR$ 3 M × 3 jornadas × 52 semanas." },
    { titulo: "Si venden la mitad", cifra: "US$ 1.506 M", nota: "La misma cuenta con 50 % de actividad: queda cerca de Gamarra." },
    { titulo: "La única medición académica", cifra: "US$ 624 M", nota: "CONICET, 2010-2011: US$ 12 millones por semana." },
  ],
  advertencias: [
    "En junio de 2025 la feria estuvo casi tres semanas clausurada y reabrió con la obligación de cobrar solo con medios bancarizados: las cifras anteriores ya no describen el presente.",
    "Según Clarín (junio de 2025), la ropa que se vende ahí es en un 70 % «falsificada e importada». La parte cosida en talleres propios es menor de lo que se suele creer.",
    "Los US$ 4.400 millones que se repiten desde 2015 fueron una declaración de uno de sus responsables, no una medición.",
  ],
  fuentes: [
    { nombre: "Clarín (jun. 2025)", url: "https://www.clarin.com/economia/numeros-salada-feria-ropa-grande-america-latina-reabrio-millonarias-sumas-viajes-duenos_0_DQpqiP3kDq.html" },
    { nombre: "CONICET", url: "https://ri.conicet.gov.ar/server/api/core/bitstreams/1d03f5db-ad12-4ef7-abcd-73fa47d8744c/content" },
    { nombre: "Universidad Nacional de La Plata (PDF)", url: "https://www.memoria.fahce.unlp.edu.ar/trab_eventos/ev.11367/ev.11367.pdf" },
  ] as Fuente[],
};

/** Las cuatro grandes ferias populares de ropa, lado a lado. */
export const COMPARACION = {
  columnas: ["La Salada", "Brás", "Gamarra", "Moda Center"],
  filas: [
    { etiqueta: "País", valores: ["🇦🇷 Argentina", "🇧🇷 Brasil", "🇵🇪 Perú", "🇧🇷 Brasil"] },
    { etiqueta: "Dinero por año", valores: ["hasta US$ 3.011 M (escenario)", "US$ 2.146 M (comerciantes)", "US$ 1.457 M (gobierno)", "hasta US$ 1.323 M (municipio)"] },
    { etiqueta: "Puestos o locales", valores: ["unos 8.000", "más de 15.000", "unas 40.000 empresas", "10.381"] },
    { etiqueta: "Cómo es", valores: ["Feria popular", "Barrio comercial", "Barrio de talleres", "Complejo mayorista"] },
    { etiqueta: "Ropa cosida en la zona", valores: ["Parte (mucho importado)", "Mucha", "Casi toda", "Casi toda"] },
    { etiqueta: "Idioma", valores: ["Español", "Portugués", "Español", "Portugués"] },
  ],
  conclusion: [
    { indicador: "Más comercios", ganador: "Brás" },
    { indicador: "Cifra mejor respaldada", ganador: "Gamarra" },
    { indicador: "Complejo ferial más grande", ganador: "Moda Center" },
    { indicador: "Mayor venta posible, sin confirmar", ganador: "La Salada" },
    { indicador: "Más talleres alrededor", ganador: "Polo de Pernambuco" },
  ],
};

/** Grandes mercados de América que no tienen una cifra comparable. */
export const SIN_CIFRA_AMERICA: { nombre: string; pais: string; motivo: string }[] = [
  { nombre: "Feira da Madrugada", pais: "Brasil", motivo: "Es parte del Brás: su venta ya está dentro de la cifra del barrio." },
  { nombre: "Feira Hippie de Goiânia", pais: "Brasil", motivo: "Es parte de la Região da 44 y está dentro de su cifra." },
  { nombre: "Tepito, La Lagunilla y San Juan de Dios", pais: "México", motivo: "Solo hay datos parciales de vendedores; ninguna cifra anual de ropa." },
  { nombre: "Chiconcuac", pais: "México", motivo: "Gran centro textil y de suéteres, sin facturación anual publicada." },
  { nombre: "Garment District de Nueva York", pais: "Estados Unidos", motivo: "Los estudios miden la moda de toda la ciudad (más de US$ 50.000 M), no el distrito." },
  { nombre: "AmericasMart (Atlanta)", pais: "Estados Unidos", motivo: "Gran centro mayorista de todo rubro, sin cifra comparable." },
  { nombre: "La Cancha (Cochabamba)", pais: "Bolivia", motivo: "Sin facturación anual encontrada." },
  { nombre: "Patronato (Santiago)", pais: "Chile", motivo: "Sin facturación anual comprobada." },
  { nombre: "El Hueco (Medellín)", pais: "Colombia", motivo: "Sin total anual comprobado." },
  { nombre: "Mercado 4 (Asunción)", pais: "Paraguay", motivo: "Sin total anual comprobado." },
  { nombre: "Mercado Central de San Salvador", pais: "El Salvador", motivo: "Sin total anual comprobado." },
  { nombre: "Mercado Modelo y Ciudad Nueva (Santo Domingo)", pais: "República Dominicana", motivo: "Comercio de todo rubro, sin cifra de ropa." },
];

/** Cómo se llama cada prenda según dónde se cose (para buscar y vender en cada zona). */
export const PALABRAS_POR_ZONA = {
  columnas: ["Argentina", "Perú", "Colombia", "México"],
  filas: [
    { concepto: "Camiseta básica", valores: ["Remera", "Polo", "Camiseta", "Playera"] },
    { concepto: "Prenda de abrigo de algodón", valores: ["Buzo", "Polera", "Buzo", "Sudadera"] },
    { concepto: "Chaqueta", valores: ["Campera", "Casaca", "Chaqueta", "Chamarra"] },
    { concepto: "El molde", valores: ["Molde", "Molde", "Molde o patrón", "Patrón"] },
  ],
};

export const PALABRAS_PORTUGUES: { es: string; pt: string }[] = [
  { es: "Moldería industrial", pt: "Modelagem industrial" },
  { es: "Moldes de ropa", pt: "Moldes de roupas" },
  { es: "Progresión de talles", pt: "Gradação de tamanhos" },
  { es: "Curva de talles", pt: "Grade de tamanhos" },
  { es: "Remera", pt: "Camiseta" },
  { es: "Buzo con capucha", pt: "Moletom com capuz" },
  { es: "Jogging", pt: "Calça jogger" },
  { es: "Campera", pt: "Jaqueta" },
  { es: "Musculosa", pt: "Regata" },
  { es: "Margen de costura", pt: "Margem de costura" },
  { es: "Tizado", pt: "Encaixe de moldes" },
];

/** Qué moldes necesitan los talleres de cada zona (evaluación de la investigación, no estadística oficial). */
export const DEMANDA_AMERICA: { region: string; idioma: string; puntaje: number; prendas: string }[] = [
  { region: "Polo de Pernambuco: Moda Center, Caruaru y Toritama (Brasil)", idioma: "Portugués", puntaje: 10, prendas: "Remeras económicas, shorts, ropa interior, conjuntos de niños, vestidos simples, pijamas y, en Toritama, todo lo de jean." },
  { region: "Brás y Bom Retiro (São Paulo)", idioma: "Portugués", puntaje: 10, prendas: "Vestidos, croppeds, conjuntos de mujer, calzas, tops deportivos, blusas y ropa de niños." },
  { region: "Gamarra (Lima)", idioma: "Español", puntaje: 10, prendas: "Polos de algodón y con cuello, ropa interior, uniformes escolares, ropa deportiva y de niños." },
  { region: "Região da 44 (Goiânia)", idioma: "Portugués", puntaje: 9, prendas: "Moda de mujer, conjuntos, vestidos, deportiva, jeans y ropa de niños." },
  { region: "La Salada y Avenida Avellaneda (Buenos Aires)", idioma: "Español", puntaje: 9, prendas: "Remeras básicas y oversize, joggings, buzos canguro, cargos, camperas, conjuntos deportivos y ropa de niños." },
  { region: "San Victorino (Bogotá)", idioma: "Español", puntaje: 8, prendas: "Jeans de mujer, calzas, fajas, conjuntos deportivos, blusas, vestidos y ropa de niños." },
  { region: "Moroleón y Uriangato (México)", idioma: "Español", puntaje: 7, prendas: "Suéteres, cárdigans, prendas de punto, blusas y ropa casual." },
  { region: "El Alto y Cochabamba (Bolivia)", idioma: "Español", puntaje: 6, prendas: "Buzos, camperas, chalecos, pantalones deportivos, ropa de abrigo, uniformes y ropa de niños." },
  { region: "Fashion District de Los Ángeles", idioma: "Inglés y español", puntaje: 6, prendas: "Vestidos, ropa de fiesta, moda de mujer y ropa urbana." },
  { region: "Zona Libre de Colón y Ciudad del Este", idioma: "Español", puntaje: 2, prendas: "Casi no hay talleres: revenden ropa importada." },
];

export const AMERICA_FAQS: { pregunta: string; respuesta: string }[] = [
  {
    pregunta: "¿Cuál es la feria de ropa más grande de América?",
    respuesta:
      "Depende de qué se cuente. Por el dinero total que mueve, la Zona Libre de Colón (Panamá) con US$ 10.941 millones reexportados en 2025, pero vende de todo, no solo ropa. Contando solo mercados de ropa, la más grande con cifra firme es la Região da 44 de Goiânia (US$ 2.503 a 2.682 millones), y como zona productora, el polo de confección de Pernambuco (US$ 2.893 millones en 2024).",
  },
  {
    pregunta: "¿Cuál es el mercado de ropa más grande de Latinoamérica?",
    respuesta:
      "Con las cifras publicadas, la Região da 44 (Goiânia) y el Brás (São Paulo), los dos en Brasil. En los países de habla hispana, el más grande con dato oficial es Gamarra (Lima): US$ 1.457 millones en 2025. La Salada podría estar arriba, pero su cifra es un cálculo, no una medición.",
  },
  {
    pregunta: "¿Cuánta plata mueve La Salada por año?",
    respuesta:
      "No hay una medición actual. Con la estimación sindical de 2025, si todos sus 8.000 puestos vendieran siempre, serían hasta US$ 3.011 millones; con la mitad de actividad, US$ 1.506 millones. La única medición académica (CONICET, 2010-2011) dio US$ 624 millones.",
  },
  {
    pregunta: "¿Qué ferias hay como La Salada en otros países?",
    respuesta:
      "Las más parecidas son el Brás y la Feira da Madrugada (São Paulo), el Moda Center y la Feira da Sulanca (Pernambuco), la Região da 44 (Goiânia), Gamarra (Lima), San Victorino (Bogotá) y la Feria 16 de Julio (El Alto): miles de puestos, venta por mayor y ropa cosida en talleres de la zona.",
  },
  {
    pregunta: "¿Dónde se compra ropa al por mayor en Brasil?",
    respuesta:
      "Los grandes polos son el Brás, el Bom Retiro y la Rua 25 de Março en São Paulo; la Região da 44 en Goiânia; y el Moda Center (Santa Cruz do Capibaribe), la Feira da Sulanca (Caruaru) y Toritama en Pernambuco. Ojo con los talles: P, M, G y GG no equivalen exactamente a S, M, L y XL.",
  },
  {
    pregunta: "¿Se puede comprar ropa en la Zona Libre de Colón?",
    respuesta:
      "Es una zona franca mayorista: vende sobre todo a importadores y comerciantes que revenden en otros países, no al público suelto. Casi toda la ropa es importada; no es un lugar de talleres.",
  },
  {
    pregunta: "¿Qué es el Fashion District de Los Ángeles?",
    respuesta:
      "Un barrio de unas 100 manzanas en el centro de Los Ángeles con más de 4.000 negocios de ropa, telas y avíos, más de 2.000 de ellos mayoristas. Abre de 9 a 17 y su callejón más conocido, Santee Alley, vende también al público. La última medición de sus ventas es de 2009: US$ 10.137 millones.",
  },
  {
    pregunta: "¿Cuánto vende Gamarra por año?",
    respuesta:
      "Según el Ministerio de la Producción de Perú, S/ 5.200 millones en 2025, unos US$ 1.457 millones: un récord. En 2024 habían sido S/ 3.224 millones.",
  },
  {
    pregunta: "¿Dónde consiguen los moldes los talleres de estas ferias?",
    respuesta:
      "Detrás de cada feria de ropa hay miles de talleres que sacan modelos nuevos cada semana. Cada vez más compran los moldes digitales, con la curva de talles completa, listos para imprimir o para el plóter: en español, por ejemplo, en modeltex.com.ar, y en portugués, en tizamol.com.",
  },
];

export const NOTA_AMERICA =
  "Informe elaborado en diciembre de 2026 a partir de una investigación de ChatGPT con 38 fuentes, revisada por nuestro equipo: comprobamos las cifras principales en sus fuentes (Região da 44, Gamarra y el dato municipal del Moda Center coinciden; los US$ 5.000 millones de Ciudad del Este son una meta y los US$ 3.011 millones de La Salada son un cálculo de capacidad) y solo enlazamos fuentes que abren. Las monedas se pasaron a dólares con el cambio medio anual publicado por el IRS de Estados Unidos y por los bancos centrales. Los datos son de años y alcances distintos, y cinco de los diez primeros venden de todo, no solo ropa: el orden es una referencia, no una clasificación oficial. Uso informativo.";

export const CIFRAS_PORTADA_AMERICA: { valor: string; etiqueta: string }[] = [
  { valor: "US$ 10.941 M", etiqueta: "reexportó en 2025 la Zona Libre de Colón" },
  { valor: "5 de 10", etiqueta: "venden de todo, no solo ropa" },
  { valor: "270 M", etiqueta: "prendas por año salen de la Região da 44" },
  { valor: "38", etiqueta: "fuentes revisadas" },
];

export type { Confiabilidad };
