// Informe «Las 10 ferias y mercados de ropa más grandes del mundo 2026».
// Base: investigación de ChatGPT (Chapi) del 06/12/2026, 48 fuentes
// (CEO DENIS AGENTE\investigaciones\investigacion-ferias-ropa-mundo-2026).
// Revisión de Claude el mismo día: Changshu y Gamarra confirmadas; los US$ 4.400 M
// de La Salada no aparecen en ninguna fuente comprobable. Solo se enlazan las
// fuentes que abrieron (las que daban 404/500 quedaron afuera).

export const FERIAS_SLUG = "ferias-ropa-mas-grandes-del-mundo-2026";
export const FERIAS_URL = `/informes/${FERIAS_SLUG}`;
export const FERIAS_TITULO = "Las 10 ferias y mercados de ropa más grandes del mundo en 2026";
export const FERIAS_RESUMEN =
  "Ranking de las ferias y mercados de ropa que más dinero mueven por año, en dólares, contando lo registrado y lo informal: de Changshu y Hanzheng en China a Gandhi Nagar, Dongdaemun, Merter, el Brás, Gamarra y La Salada.";
export const FERIAS_FECHA = "2026-12-06";

/** Frases que la gente escribe en Google (autocompletado, 06/12/2026). */
export const FRASES_FERIAS = [
  "ferias de ropa más grandes del mundo",
  "cuál es la feria más grande del mundo",
  "mercado de ropa más grande del mundo",
  "mercado de ropa más grande de Latinoamérica",
  "mercados mayoristas de ropa",
  "feria La Salada",
  "cuánta plata mueve La Salada",
  "feria como La Salada",
  "Gamarra ventas",
  "Brás Feira da Madrugada",
];

const UTM = "utm_source=paseotextil&utm_medium=informe&utm_campaign=ferias-ropa-2026";
export function enlaceFerias(base: string, contenido?: string) {
  return `${base}${base.includes("?") ? "&" : "?"}${UTM}${contenido ? `&utm_content=${contenido}` : ""}`;
}

export type Fuente = { nombre: string; url?: string };
export type Confiabilidad = "Alta" | "Media-alta" | "Media" | "Media-baja" | "Baja";

export type Feria = {
  puesto: number;
  nombre: string;
  local?: string;
  ciudad: string;
  pais: string;
  bandera: string;
  /** Cifra tal como se muestra. */
  cifra: string;
  /** Millones de US$ para la barra (el valor de referencia del ranking). */
  millones: number;
  anio: string;
  tipoDato: string;
  confiabilidad: Confiabilidad;
  comoSeCalculo: string;
  datos: { etiqueta: string; valor: string }[];
  ropa: string;
  clientes: string;
  dato: string;
  fuentes: Fuente[];
};

export const FERIAS: Feria[] = [
  {
    puesto: 1,
    nombre: "Changshu Clothing City",
    local: "常熟服装城",
    ciudad: "Changshu, Jiangsu",
    pais: "China",
    bandera: "🇨🇳",
    cifra: "US$ 21.170 millones",
    millones: 21170,
    anio: "2024",
    tipoDato: "Oficial, solo venta presencial",
    confiabilidad: "Alta",
    comoSeCalculo:
      "El gobierno de Changshu informó 152.300 millones de yuanes de operaciones en el mercado físico en 2024. Dividido por 7,1957 yuanes por dólar (cambio medio 2024 de la Reserva Federal) da unos US$ 21.170 millones. Xinhua habla incluso de más de 160.000 millones de yuanes al año solo en venta presencial, así que la cifra es, si algo, conservadora.",
    datos: [
      { etiqueta: "Mercados", valor: "unos 35" },
      { etiqueta: "Comerciantes", valor: "más de 35.000" },
      { etiqueta: "Trabajadores", valor: "más de 100.000" },
      { etiqueta: "Modalidad", valor: "sobre todo mayorista" },
    ],
    ropa: "Camperas y abrigos (es la capital china de la campera de plumas), ropa de hombre, mujer y niños, deportiva y accesorios.",
    clientes: "Distribuidores, cadenas, revendedores, importadores y tiendas online; llega a 179 países y regiones.",
    dato: "Sumando la venta online, el ecosistema pasa los 200.000 millones de yuanes al año. Una campera de plumas a medida se entrega en 72 horas.",
    fuentes: [
      { nombre: "Gobierno de Changshu", url: "https://www.changshu.gov.cn/zgcs/c100285/202508/06b7db6ecc2b4661a450afce1e8e7798.shtml" },
      { nombre: "Xinhua (nov. 2025)", url: "https://www.news.cn/fortune/20251127/ec89457efce44ddb83e0281cf36e0609/c.html" },
      { nombre: "Federación China de la Industria Textil", url: "https://www.cntac.org.cn/zixun/hangye/202403/t20240328_4344462.html" },
    ],
  },
  {
    puesto: 2,
    nombre: "Hanzheng Street",
    local: "汉正街",
    ciudad: "Wuhan, Hubei",
    pais: "China",
    bandera: "🇨🇳",
    cifra: "más de US$ 20.870 millones",
    millones: 20870,
    anio: "2025",
    tipoDato: "Oficial, sector indumentaria",
    confiabilidad: "Media-alta",
    comoSeCalculo:
      "El gobierno del distrito de Qiaokou informó en agosto de 2026 que las transacciones de indumentaria de Hanzheng superaron los 150.000 millones de yuanes en 2025. A 7,1875 yuanes por dólar: unos US$ 20.870 millones. No separa del todo la venta presencial de la online.",
    datos: [
      { etiqueta: "Mercados", valor: "36" },
      { etiqueta: "Comerciantes", valor: "unos 21.000" },
      { etiqueta: "Prendas por año", valor: "más de 2.000 millones" },
      { etiqueta: "Modalidad", valor: "mayorista y minorista" },
    ],
    ropa: "Pantalones, faldas, vestidos, ropa de mujer y de hombre, moda de rotación rápida.",
    clientes: "Comerciantes de toda China, distribuidores, compradores extranjeros y vendedores online.",
    dato: "Es una calle comercial con más de 500 años de historia; como gran centro de moda es mucho más reciente.",
    fuentes: [
      { nombre: "Gobierno de Qiaokou", url: "https://www.qiaokou.gov.cn/xxgk/jbxxgk/qtzdgkwj/ytabl/sjyta/202608/t20260806_2830262.shtml" },
      { nombre: "Gobierno de Wuhan", url: "https://sw.wuhan.gov.cn/xwdt/mtbd/202609/t20260903_2842612.shtml" },
    ],
  },
  {
    puesto: 3,
    nombre: "Puyuan, mercado de prendas de punto",
    local: "濮院羊毛衫市场",
    ciudad: "Tongxiang, Zhejiang",
    pais: "China",
    bandera: "🇨🇳",
    cifra: "US$ 19.380 millones",
    millones: 19380,
    anio: "2025",
    tipoDato: "Sectorial",
    confiabilidad: "Media-alta",
    comoSeCalculo:
      "El volumen comercial del polo de punto de Puyuan llegó a 139.300 millones de yuanes en 2025 (China News Service). A 7,1875 por dólar: unos US$ 19.380 millones. Combina distintas operaciones del sector, no solo venta de mostrador.",
    datos: [
      { etiqueta: "Zonas comerciales", valor: "17 a 20" },
      { etiqueta: "Locales", valor: "13.000 a 17.000" },
      { etiqueta: "Superficie", valor: "1,7 km²" },
      { etiqueta: "Visitantes", valor: "más de 50.000 por día en temporada alta" },
    ],
    ropa: "Suéteres, cárdigans, buzos y todo tipo de prenda tejida de punto y de lana.",
    clientes: "Marcas, importadores, distribuidores, comerciantes y público.",
    dato: "Se venden más de 700 millones de suéteres por año: es el mayor mercado de tejido de punto del planeta.",
    fuentes: [
      { nombre: "Gobierno de Zhejiang", url: "https://www.ezhejiang.gov.cn/2026-05/11/c_1182430.htm" },
      { nombre: "China News Service", url: "https://www.ecns.cn/cns-wire/2026-09-02/detail-ihfiwhfw6701028.shtml" },
    ],
  },
  {
    puesto: 4,
    nombre: "Sijiqing",
    local: "四季青服装市场",
    ciudad: "Hangzhou, Zhejiang",
    pais: "China",
    bandera: "🇨🇳",
    cifra: "US$ 14.000 a 42.400 millones",
    millones: 13910,
    anio: "2023-2026",
    tipoDato: "Dos fuentes que no coinciden",
    confiabilidad: "Media-baja",
    comoSeCalculo:
      "Xinhua (junio de 2026) habla de más de 100.000 millones de yuanes al año (unos US$ 13.910 millones); una publicación regional de 2024 le atribuyó 300.000 millones de yuanes en 2023 (unos US$ 42.370 millones). Para el ranking se usa la cifra más baja. Si la alta midiera lo mismo, Sijiqing sería la número 1 del mundo.",
    datos: [
      { etiqueta: "Mercados", valor: "23" },
      { etiqueta: "Puestos", valor: "unos 15.000" },
      { etiqueta: "Trabajadores", valor: "50.000 a 60.000" },
      { etiqueta: "Horario", valor: "arranca de madrugada" },
    ],
    ropa: "Moda de mujer: vestidos, blusas, conjuntos, pantalones y temporada.",
    clientes: "Boutiques, vendedores online, comerciantes y distribuidores.",
    dato: "Empezó en 1989 con 45 puestos. Hoy tiene unos 15.000.",
    fuentes: [
      { nombre: "Xinhua (jun. 2026)", url: "https://app.xinhuanet.com/news/article.html?articleId=2026061274c96c5407fc49a8a239cf9ae15ce058" },
      { nombre: "Tide News", url: "https://tidenews.com.cn/news.html?id=2929517" },
      { nombre: "Hangzhou News", url: "https://hznews.hangzhou.com.cn/jingji/content/2024-08/28/content_8779283_2.htm" },
    ],
  },
  {
    puesto: 5,
    nombre: "Xiliu",
    local: "西柳服装市场",
    ciudad: "Haicheng, Liaoning",
    pais: "China",
    bandera: "🇨🇳",
    cifra: "US$ 12.520 millones",
    millones: 12520,
    anio: "2024",
    tipoDato: "Volumen comercial publicado",
    confiabilidad: "Media-alta",
    comoSeCalculo:
      "Registró 90.060 millones de yuanes de operaciones en 2024, un 12 % más que el año anterior (Securities Times). A 7,1957 por dólar: unos US$ 12.520 millones. La parte informal no está medida aparte.",
    datos: [
      { etiqueta: "Superficie", valor: "4,5 km²" },
      { etiqueta: "Trabajadores", valor: "más de 20.000" },
      { etiqueta: "Modalidad", valor: "mayorista" },
      { etiqueta: "Destinos", valor: "más de 120 países" },
    ],
    ropa: "Pantalones, jeans, camperas acolchadas, ropa de invierno y prendas económicas.",
    clientes: "Distribuidores de China y del exterior, muchos de Rusia y Asia Central.",
    dato: "La zona fabrica unos 350 millones de pantalones y 220 millones de prendas acolchadas por año.",
    fuentes: [
      { nombre: "Securities Times", url: "https://stcn.com/article/detail/2347460.html" },
      { nombre: "Xinhua", url: "https://www1.xinhuanet.com/fashion/20250210/ceb84ca68fa7474e94e04bc9a9a14f60/c.html" },
    ],
  },
  {
    puesto: 6,
    nombre: "Mercados de moda de Humen",
    local: "虎门服装市场",
    ciudad: "Dongguan, Guangdong",
    pais: "China",
    bandera: "🇨🇳",
    cifra: "US$ 12.330 millones",
    millones: 12330,
    anio: "2022",
    tipoDato: "Comercio sectorial (incluye insumos)",
    confiabilidad: "Media",
    comoSeCalculo:
      "El polo comercial de Humen vendió más de 83.000 millones de yuanes en 2022. A 6,729 por dólar (cambio de 2022): unos US$ 12.330 millones. Incluye telas e insumos, no solo ropa; el edificio más conocido, Fumin Fashion City, vende solo unos US$ 850 millones.",
    datos: [
      { etiqueta: "Mercados de ropa e insumos", valor: "unos 40" },
      { etiqueta: "Comerciantes", valor: "15.000" },
      { etiqueta: "Fábricas", valor: "cerca de 3.000" },
      { etiqueta: "Superficie", valor: "más de 3 millones de m²" },
    ],
    ropa: "Ropa de mujer, hombre y niños, ropa casual y accesorios.",
    clientes: "Comerciantes chinos, exportadores, distribuidores y marcas.",
    dato: "De Fumin Fashion City, abierto en 1993, salieron marcas chinas grandes como Yishion.",
    fuentes: [
      { nombre: "China Textile News", url: "https://www.ctn1986.com/index.php?a=show&c=content&id=108844" },
      { nombre: "Informe sectorial de Humen (PDF)", url: "https://csc9000.org.cn/d/file/p/2023/11-30/ba590aa869c873c41940d9b9305df79e.pdf" },
    ],
  },
  {
    puesto: 7,
    nombre: "Gandhi Nagar",
    ciudad: "Nueva Delhi",
    pais: "India",
    bandera: "🇮🇳",
    cifra: "US$ 8.950 a 10.740 millones",
    millones: 9850,
    anio: "2026 (anualizado)",
    tipoDato: "Estimación a partir de la venta diaria",
    confiabilidad: "Media-baja",
    comoSeCalculo:
      "The Indian Express publicó en marzo de 2026 que se mueven entre 250 y 300 crore de rupias por día (2.500 a 3.000 millones). Por 312 días hábiles y a 87,15 rupias por dólar: US$ 8.950 a 10.740 millones por año. Ojo: el presupuesto del gobierno de Delhi de 2022 hablaba de unos 100 crore diarios, así que la cifra real podría ser bastante menor.",
    datos: [
      { etiqueta: "Locales", valor: "15.000 a 25.000" },
      { etiqueta: "Talleres", valor: "5.000 a 10.000" },
      { etiqueta: "Empleos", valor: "unos 100.000" },
      { etiqueta: "Días y horario", valor: "martes a domingo, 10 a 19.30" },
    ],
    ropa: "Camisas, pantalones, jeans, remeras, ropa de niños, vestidos y kurtas.",
    clientes: "Pequeños comerciantes, distribuidores, revendedores y exportadores.",
    dato: "Es el mayor mercado mayorista de ropa de Asia fuera de China, y casi todo lo que vende lo cosen talleres familiares del mismo barrio.",
    fuentes: [
      { nombre: "The Indian Express (2026)", url: "https://indianexpress.com/article/cities/delhi/gandhi-nagar-market-consultant-plan-10570857/" },
      { nombre: "Hindustan Times", url: "https://www.hindustantimes.com/cities/delhi/162-crore-revamp-for-delhi-s-biggest-garments-hub-101695665104288.html" },
      { nombre: "Presupuesto de Delhi 2022-23 (PDF)", url: "https://finance.delhi.gov.in/sites/default/files/generic_multiple_files/budget_speech_2022-23_2.pdf" },
    ],
  },
  {
    puesto: 8,
    nombre: "Dongdaemun Fashion Town",
    local: "동대문 패션타운",
    ciudad: "Seúl",
    pais: "Corea del Sur",
    bandera: "🇰🇷",
    cifra: "US$ 7.040 a 10.550 millones",
    millones: 8790,
    anio: "Estimaciones recopiladas en 2026",
    tipoDato: "Estimación sectorial",
    confiabilidad: "Media-baja",
    comoSeCalculo:
      "Una presentación empresarial coreana de julio de 2026 recoge estimaciones de 10 a 15 billones de wones al año. A 1.421 wones por dólar: US$ 7.040 a 10.550 millones.",
    datos: [
      { etiqueta: "Centros comerciales", valor: "31" },
      { etiqueta: "Locales", valor: "unos 30.000" },
      { etiqueta: "Trabajadores", valor: "unos 100.000" },
      { etiqueta: "Horario mayorista", valor: "de 20 h a la madrugada" },
    ],
    ropa: "Moda coreana de tendencia: mujer, hombre, juvenil y accesorios.",
    clientes: "Boutiques, marcas chicas, compradores de toda Asia, turistas y tiendas online.",
    dato: "Los mayoristas trabajan de noche: el comerciante compra a la madrugada y a la mañana ya tiene la ropa colgada en su local.",
    fuentes: [
      { nombre: "Dongdaemun Fashion Town", url: "https://dft.co.kr/theme/daontheme_simple05/html/company/03.php" },
      { nombre: "Turismo de Seúl", url: "https://english.visitseoul.net/area/Dongdaemun-Market/ENP000061" },
      { nombre: "Presentación empresarial (jul. 2026)", url: "https://samara.kr/disclosure/20260716000038" },
    ],
  },
  {
    puesto: 9,
    nombre: "Mercados de Lusong",
    local: "芦淞服饰市场群",
    ciudad: "Zhuzhou, Hunan",
    pais: "China",
    bandera: "🇨🇳",
    cifra: "más de US$ 6.950 millones",
    millones: 6956,
    anio: "Referencia de 2026",
    tipoDato: "Venta presencial",
    confiabilidad: "Media-alta",
    comoSeCalculo:
      "Documentos del gobierno y del sector ubican la venta física por encima de los 50.000 millones de yuanes al año, separada de la online. A 7,1875 por dólar: más de US$ 6.950 millones.",
    datos: [
      { etiqueta: "Mercados", valor: "38" },
      { etiqueta: "Locales", valor: "más de 19.000" },
      { etiqueta: "Superficie", valor: "más de 1,35 millones de m²" },
      { etiqueta: "Visitantes", valor: "más de 100.000 por día" },
    ],
    ropa: "Pantalones de mujer, ropa de niños, prendas de lino y ramio, ropa casual económica.",
    clientes: "Comerciantes, cadenas, distribuidores y compradores extranjeros.",
    dato: "La zona fabrica cerca de una cuarta parte de los pantalones de mujer de toda China.",
    fuentes: [
      { nombre: "Gobierno de Hunan", url: "https://www.hunan.gov.cn/topic/qdgj/hjyhgj/gzjxs/szx/202601/t20260114_33893129.html" },
      { nombre: "Consejo Consultivo de Hunan", url: "https://zx.zxy.hunanzx.gov.cn/szxappzl/824/830/content_1068302.html" },
      { nombre: "Instituto de Planificación Textil de China", url: "https://www.ctpic.com.cn/zkpt/service/ctpic/detail.html?category=ctpic&id=52564ef9510144ef992cb70628c38711" },
    ],
  },
  {
    puesto: 10,
    nombre: "Merter",
    ciudad: "Estambul",
    pais: "Turquía",
    bandera: "🇹🇷",
    cifra: "US$ 5.000 millones",
    millones: 5000,
    anio: "2023",
    tipoDato: "Estimación de la asociación de comerciantes",
    confiabilidad: "Media-baja",
    comoSeCalculo:
      "La asociación empresarial MESİAD estimó en mayo de 2023 que el comercio de Merter pasó de US$ 1.000 a 5.000 millones por año. Es la palabra de la asociación, no una auditoría.",
    datos: [
      { etiqueta: "Empresas textiles", valor: "unas 9.000" },
      { etiqueta: "Empresas en total", valor: "unas 10.000" },
      { etiqueta: "Modalidad", valor: "mayorista y minorista" },
      { etiqueta: "Mercados que abastece", valor: "Europa, Medio Oriente, África, Asia Central" },
    ],
    ropa: "Ropa de mujer y de hombre, vestidos, jeans, moda modesta, conjuntos y deportiva.",
    clientes: "Importadores y comerciantes de Europa, Medio Oriente, África y Asia Central.",
    dato: "Creció con los comerciantes que se fueron de Laleli y Osmanbey, los barrios textiles históricos de Estambul.",
    fuentes: [{ nombre: "Ekonomi Gazetesi", url: "https://www.ekonomigazetesi.com/sektor-haberleri/tekstil/mertere-tekstilci-gocu-14768/" }],
  },
];

export type FeriaCercana = {
  puesto: number;
  nombre: string;
  pais: string;
  bandera: string;
  cifra: string;
  nota: string;
  fuentes: Fuente[];
};

export const FERIAS_CERCANAS: FeriaCercana[] = [
  {
    puesto: 11,
    nombre: "Brás y Feira da Madrugada (São Paulo)",
    pais: "Brasil",
    bandera: "🇧🇷",
    cifra: "US$ 2.970 a 4.650 millones",
    nota: "Entre 6.000 y 15.000 locales según dónde se marque el límite, y hasta 400.000 personas por día según su asociación comercial. Con las cifras publicadas, es el mayor polo de ropa de América Latina.",
    fuentes: [
      { nombre: "CNDL", url: "https://cndl.org.br/varejosa/influenciadores-digitais-do-bras-transformam-criatividade-em-negocio/" },
      { nombre: "FAPESP", url: "https://namidia.fapesp.br/comercio-popular-no-bras-passa-por-processo-de-empresarizacao-mas-segue-marcado-pela-instabilidade/348601" },
    ],
  },
  {
    puesto: 12,
    nombre: "Shahe (Cantón)",
    pais: "China",
    bandera: "🇨🇳",
    cifra: "más de US$ 4.170 millones",
    nota: "Más de 20 mercados y unos 15.000 puestos de moda barata de rotación rápida (junio de 2026).",
    fuentes: [{ nombre: "Nanfang Daily", url: "https://static.nfnews.com/content/202606/16/c12531843.html" }],
  },
  {
    puesto: 13,
    nombre: "Tanah Abang (Yakarta)",
    pais: "Indonesia",
    bandera: "🇮🇩",
    cifra: "US$ 2.100 a 4.200 millones",
    nota: "Estimación de 2019: 100.000 a 200.000 millones de rupias por día × 300 días. Dato viejo, confiabilidad baja.",
    fuentes: [{ nombre: "Universidad Bhayangkara de Yakarta (2019)" }],
  },
  {
    puesto: 14,
    nombre: "Jimo (Qingdao)",
    pais: "China",
    bandera: "🇨🇳",
    cifra: "US$ 3.060 millones",
    nota: "22.000 millones de yuanes en 2025, solo el mercado principal.",
    fuentes: [],
  },
  {
    puesto: 15,
    nombre: "Bazar Dordoy (Biskek)",
    pais: "Kirguistán",
    bandera: "🇰🇬",
    cifra: "US$ 2.900 millones",
    nota: "Estimación de 2009 atribuida al Banco Mundial; ropa y otros rubros, sobre todo para reexportar a los países vecinos.",
    fuentes: [{ nombre: "Eurasianet", url: "https://eurasianet.org/kyrgyzstans-famous-bazaar-facing-choice-toward-russia-or-china" }],
  },
  {
    puesto: 16,
    nombre: "Shishi Garment City (Fujian)",
    pais: "China",
    bandera: "🇨🇳",
    cifra: "US$ 2.780 millones",
    nota: "Unos 4.800 locales y 20.000 millones de yuanes en 2025, sumando presencial y online.",
    fuentes: [],
  },
  {
    puesto: 17,
    nombre: "Kantamanto (Acra)",
    pais: "Ghana",
    bandera: "🇬🇭",
    cifra: "US$ 1.560 a 3.120 millones",
    nota: "El mayor mercado de ropa de segunda mano del mundo: US$ 5 a 10 millones por día × 312 días, antes del incendio de 2025.",
    fuentes: [
      { nombre: "Informe sobre ropa usada en Ghana (PDF)", url: "https://www.garsonshaw.com/wp-content/uploads/2024/05/2024-Ghana-Report.pdf" },
      { nombre: "Vogue", url: "https://www.vogue.com/article/how-kantamanto-market-is-rebuilding" },
    ],
  },
  {
    puesto: 18,
    nombre: "Gamarra (Lima)",
    pais: "Perú",
    bandera: "🇵🇪",
    cifra: "US$ 1.460 millones",
    nota: "5.200 millones de soles en 2025, récord, según el Ministerio de la Producción (en 2024 habían sido 3.224 millones). Casi todo lo cosen talleres peruanos.",
    fuentes: [
      { nombre: "El Peruano", url: "https://elperuano.pe/noticia/284883-emporio-comercial-de-gamarra-alcanzara-record-de-ventas-de-s-5200-millones-en-2025" },
      { nombre: "Agencia Andina", url: "https://andina.pe/agencia/noticia-gamarra-ventas-del-emporio-comercial-a-marzo-2026-fueron-similares-a-las-del-verano-2025-1071221.aspx" },
    ],
  },
  {
    puesto: 19,
    nombre: "Moda Center Santa Cruz (Pernambuco)",
    pais: "Brasil",
    bandera: "🇧🇷",
    cifra: "hasta US$ 1.320 millones",
    nota: "Los 7.400 millones de reales (2025, Hacienda de Pernambuco) son el movimiento formal de todo el municipio de Santa Cruz do Capibaribe, no solo del Moda Center; el centro tiene más de 10.000 boxes y tiendas y casi un millón de visitantes en la temporada de junio. Lo abastecen los talleres del Polo de Confecções do Agreste.",
    fuentes: [{ nombre: "Blog del Moda Center", url: "https://www.blogdomodacenter.com.br/2026/06/temporada-junina-movimenta-economia-e.html" }, { nombre: "Aragão Assessoria", url: "https://www.aragaoeassociados.com.br/blog-moda-center-feiras-de-fim-de-ano-2026" }],
  },
  {
    puesto: 20,
    nombre: "La Salada (Lomas de Zamora)",
    pais: "Argentina",
    bandera: "🇦🇷",
    cifra: "US$ 624 a 4.400 millones",
    nota: "La feria con más diferencia entre lo que se dice y lo que se puede medir. Mirá el análisis aparte, más abajo.",
    fuentes: [{ nombre: "CONICET", url: "https://ri.conicet.gov.ar/server/api/core/bitstreams/1d03f5db-ad12-4ef7-abcd-73fa47d8744c/content" }],
  },
];

/** La Salada: lo que se dice y lo que se puede comprobar. */
export const LA_SALADA = {
  cifras: [
    {
      fuente: "Investigación académica (CONICET)",
      anio: "2010-2011",
      cifra: "US$ 624 millones por año",
      nota: "US$ 12 millones por semana × 52 semanas. Es la única medida por investigadores.",
      url: "https://ri.conicet.gov.ar/server/api/core/bitstreams/1d03f5db-ad12-4ef7-abcd-73fa47d8744c/content",
    },
    {
      fuente: "Declaración de un administrador de la feria",
      anio: "2015",
      cifra: "US$ 4.400 millones por año",
      nota: "Es lo que dijo uno de sus responsables a la prensa; no la pudimos encontrar en una fuente original comprobable. Tomala como un dicho, no como un dato.",
      url: "https://tn.com.ar/economia/la-salada-en-numeros-cuanta-plata-mueve-la-feria-ilegal-mas-grande-del-mundo_838462/",
    },
    {
      fuente: "Estimación sindical (El Cronista)",
      anio: "2025",
      cifra: "AR$ 3 millones por puesto y por jornada",
      nota: "Sirve para armar escenarios (puestos × venta × días), no prueba cuánto se vende de verdad.",
      url: "https://elcronista-el-cronista-prod.web.arc-cdn.net/economia-politica/la-salada-los-feriantes-piden-ser-reconocidos-y-estudian-al-plan-colchon/",
    },
  ],
  datos: [
    { etiqueta: "Dónde", valor: "Ingeniero Budge, Lomas de Zamora (provincia de Buenos Aires)" },
    { etiqueta: "Predios", valor: "Punta Mogote, Ocean y Urkupiña" },
    { etiqueta: "Puestos", valor: "7.000 a 10.000, según el año" },
    { etiqueta: "Visitantes", valor: "hasta 250.000 por jornada (estudio 2010-2011)" },
    { etiqueta: "Días", valor: "2 o 3 jornadas por semana, de noche y de madrugada" },
    { etiqueta: "Modalidad", valor: "mayorista y minorista" },
  ],
  hoy:
    "En junio de 2025 la feria estuvo casi tres semanas clausurada tras un escándalo judicial y reabrió con una condición: solo se puede cobrar con medios bancarizados (tarjeta, transferencia o billetera virtual). Eso cambia el negocio y deja viejas todas las cifras anteriores: la próxima medición seria va a ser, por primera vez, en blanco.",
  fuentesHoy: [
    { nombre: "iProfesional (jun. 2025)", url: "https://www.iprofesional.com/legales/430708-la-salada-reabre-con-una-condicion-clave-solo-se-podra-cobrar-con-medios-bancarizados" },
    { nombre: "El Economista (jun. 2025)", url: "https://eleconomista.com.ar/actualidad/la-feria-ilegal-mas-grande-latinoamerica-vuelve-abrir-cambio-tras-escandalo-n85747" },
    { nombre: "UNSAM: la logística de los mercados alternativos (PDF)", url: "https://unsam.edu.ar/institutos/transporte/publicaciones/documento%2020%20la%20logistica%20en%20los%20mercados%20alternativos%20Arraras%202021.pdf" },
  ] as Fuente[],
};

/** Grandes mercados que no se pudieron medir con una cifra comparable. */
export const SIN_CIFRA: { nombre: string; pais: string; motivo: string }[] = [
  { nombre: "Yiwu", pais: "China", motivo: "Enorme, pero vende de todo; no hay cifra solo de su sector de ropa." },
  { nombre: "Shisanhang (Cantón)", pais: "China", motivo: "Una publicación le da más de US$ 13.900 millones; falta otra fuente que lo confirme. Podría entrar al top 10." },
  { nombre: "Zhili (ropa de niños)", pais: "China", motivo: "US$ 11.130 millones en 2025 para toda la industria infantil de la zona, no solo el mercado." },
  { nombre: "Laleli", pais: "Turquía", motivo: "Las cifras suelen juntar varios barrios textiles de Estambul." },
  { nombre: "Caruaru y Toritama", pais: "Brasil", motivo: "Hay cifras de toda la actividad del municipio, no de la feria sola." },
  { nombre: "7.º Kilómetro (Odesa)", pais: "Ucrania", motivo: "Estimaciones viejas y muy altas; sin datos actuales." },
  { nombre: "Sadovod (Moscú)", pais: "Rusia", motivo: "Mercado de todo rubro; la venta de ropa no está medida aparte." },
  { nombre: "Pratunam y Chatuchak (Bangkok)", pais: "Tailandia", motivo: "Sin volumen anual publicado." },
  { nombre: "Gikomba y Kariakoo", pais: "Kenia y Tanzania", motivo: "Grandes mercados de ropa usada y de todo rubro, sin cifra propia." },
  { nombre: "Tepito y San Juan de Dios", pais: "México", motivo: "No hay una estimación sólida de su venta de ropa." },
  { nombre: "Sarojini Nagar y Surat", pais: "India", motivo: "Sarojini sin total anual; Surat es industria textil, no un mercado de ropa terminada." },
  { nombre: "Aba, Onitsha y Balogun", pais: "Nigeria", motivo: "Enormes, pero sin cifras comparables." },
];

/** Qué tienen en común las ferias más grandes. */
export const EN_COMUN: { titulo: string; texto: string }[] = [
  { titulo: "Miles de talleres chicos juntos", texto: "Ninguna es una empresa grande: son miles de pymes y talleres familiares concentrados en pocas cuadras." },
  { titulo: "El taller al lado del puesto", texto: "La ropa se cose cerca de donde se vende. Eso permite reponer en días, no en meses." },
  { titulo: "Precio mayorista", texto: "El grueso de la venta es a revendedores que llevan la ropa a otras ciudades y países." },
  { titulo: "Modelos nuevos todo el tiempo", texto: "La rotación es constante: el que no saca modelos nuevos cada semana, pierde clientes." },
  { titulo: "Especialización por prenda", texto: "Puyuan es punto, Changshu es campera, Xiliu es pantalón, Lusong es pantalón de mujer." },
  { titulo: "Cada vez más online", texto: "El puesto físico ya es solo la vidriera: la venta sigue por WhatsApp, redes y tiendas online." },
];

/** Dónde está la demanda de moldes (evaluación de Chapi, no es una estadística oficial). */
export const DEMANDA_MOLDES: { region: string; idioma: string; prendas: string }[] = [
  { region: "La Salada, Flores y Avellaneda (Argentina)", idioma: "Español", prendas: "Remeras, buzos, joggings, camperas, ropa de niños, uniformes y ropa de trabajo." },
  { region: "Gamarra (Perú)", idioma: "Español", prendas: "Polos, casacas, pijamas, uniformes escolares y ropa de bebé." },
  { region: "Brás y Moda Center (Brasil)", idioma: "Portugués", prendas: "Calzas, tops y ropa fitness, bikinis, ropa de mujer, jeans y ropa de niños." },
  { region: "Gandhi Nagar (India)", idioma: "Inglés e hindi", prendas: "Kurtas, túnicas, vestidos, camisas, pantalones y ropa de niños." },
  { region: "Merter (Turquía) y Tanah Abang (Indonesia)", idioma: "Turco, inglés e indonesio", prendas: "Vestidos largos, túnicas, moda modesta, pantalones amplios y conjuntos." },
  { region: "China (Humen, Xiliu, Lusong, Zhili)", idioma: "Chino e inglés", prendas: "Camperas, pantalones, abrigos y ropa de niños, en formatos CAD industriales." },
];

export const FERIAS_FAQS: { pregunta: string; respuesta: string }[] = [
  {
    pregunta: "¿Cuál es la feria de ropa más grande del mundo?",
    respuesta:
      "Por el dinero que mueve, Changshu Clothing City, en China: unos US$ 21.170 millones por año solo en venta presencial (dato oficial de 2024). Muy cerca están Hanzheng Street (Wuhan) y Puyuan (Tongxiang). Sijiqing, en Hangzhou, podría ser la primera si se confirma la cifra más alta que se le atribuye.",
  },
  {
    pregunta: "¿Cuál es el mercado de ropa más grande de Latinoamérica?",
    respuesta:
      "Con las cifras publicadas, el Brás de São Paulo, con la Feira da Madrugada: entre US$ 2.970 y 4.650 millones por año. Le siguen Gamarra (Lima, US$ 1.460 millones en 2025) y el Moda Center de Santa Cruz do Capibaribe (hasta US$ 1.320 millones, cifra de todo el municipio). La Salada podría estar arriba si fuera cierta la cifra de US$ 4.400 millones, pero esa cifra no está comprobada.",
  },
  {
    pregunta: "¿Cuánta plata mueve La Salada?",
    respuesta:
      "Nadie lo sabe con exactitud. La única medición académica (CONICET, 2010-2011) dio unos US$ 624 millones por año. Un administrador habló en 2015 de US$ 4.400 millones, pero no hay una fuente que lo respalde. Desde junio de 2025 la feria solo puede cobrar con medios bancarizados, así que las cifras viejas ya no sirven para el presente.",
  },
  {
    pregunta: "¿Cuánto vende Gamarra por año?",
    respuesta:
      "Según el Ministerio de la Producción de Perú, unos 5.200 millones de soles en 2025 (alrededor de US$ 1.460 millones), un récord. En 2024 había vendido 3.224 millones de soles.",
  },
  {
    pregunta: "¿Hay ferias como La Salada en otros países?",
    respuesta:
      "Sí. Las más parecidas son el Brás y la Feira da Madrugada (São Paulo), el Moda Center de Santa Cruz do Capibaribe (Brasil), Gamarra (Lima), Gandhi Nagar (Nueva Delhi) y Tanah Abang (Yakarta): miles de puestos, venta mayorista y ropa cosida por talleres de la zona.",
  },
  {
    pregunta: "¿Estas cifras incluyen la venta en negro?",
    respuesta:
      "Contamos todo lo que se pudo medir, registrado o no. Pero ninguna fuente garantiza que incluya toda la venta informal: en China las cifras son oficiales y en India, Turquía o Argentina son estimaciones de comerciantes o periodistas. Por eso cada feria tiene su nivel de confiabilidad.",
  },
  {
    pregunta: "¿Qué es la Feira da Madrugada del Brás?",
    respuesta:
      "Es una feria mayorista de ropa en el barrio del Brás, en São Paulo, que arranca de madrugada para que los revendedores de todo Brasil compren temprano. Junto con las calles comerciales del Brás forma el mayor polo de ropa de América Latina, con hasta 400.000 personas por día.",
  },
  {
    pregunta: "¿Dónde compran los moldes los talleres que abastecen estas ferias?",
    respuesta:
      "Detrás de cada feria hay miles de talleres que necesitan moldes nuevos todo el tiempo. Hoy muchos los compran digitales, listos para imprimir o para el plóter: en español, por ejemplo, en modeltex.com.ar, con curva de talles completa y formatos para los programas de moldería más usados.",
  },
];

export const NOTA_FERIAS =
  "Informe elaborado en diciembre de 2026 a partir de una investigación de ChatGPT con 48 fuentes, revisada por nuestro equipo: comprobamos las cifras principales (Changshu y Gamarra coinciden con sus fuentes; los US$ 4.400 millones de La Salada no se pudieron comprobar) y solo enlazamos fuentes que abren. Las monedas se pasaron a dólares con el cambio medio anual de la Reserva Federal de EE. UU. Los datos son de años y alcances distintos (algunos son de un distrito entero con varios edificios), así que el orden es una referencia, no una clasificación oficial. Uso informativo.";

export const CIFRAS_PORTADA: { valor: string; etiqueta: string }[] = [
  { valor: "US$ 206.000 M", etiqueta: "vendieron en 2024 los mercados de ropa de China" },
  { valor: "7 de 10", etiqueta: "ferias del top están en China" },
  { valor: "+700 M", etiqueta: "suéteres por año salen de Puyuan" },
  { valor: "48", etiqueta: "fuentes revisadas" },
];
