import { getCategories } from "@/lib/data/listings";

// llms.txt: resumen breve y estructurado del sitio, pensado para agentes y
// asistentes de IA que lo consulten (no todos los motores lo usan todavia,
// pero es puramente aditivo -- no reemplaza robots.txt ni sitemap.xml).
export async function GET() {
  const categories = await getCategories();
  const categoryList = categories.length
    ? categories.map((c) => c.name).join(", ")
    : "Moldería, Confección, Tejido plano y de punto, Estampado, Bordado, Insumos y avíos, Maquinaria, Servicios, Indumentaria por mayor, Indumentaria por menor";

  const body = `# Paseo Textil

> Paseo Textil (paseotextil.com) es una plaza textil argentina online: catálogo de anuncios, fichas de negocio y red social para talleres, proveedores, fabricantes e independientes del rubro textil en Argentina. Publicar un anuncio es gratis y no requiere crear una cuenta.

## Qué se puede hacer en el sitio

- Publicar un anuncio de un producto o servicio textil, con o sin cuenta: /publicar
- Buscar y filtrar anuncios por categoría, texto, ciudad, o solo negocios verificados, y ordenar por destacados o mejor puntuados: /anuncios
- Ver la ficha pública de un negocio (contacto directo, horarios, mínimo de producción, tiempo de entrega, reseñas): /usuarios/{id}
- Dejar una reseña con estrellas y comentario sobre un negocio (requiere cuenta, una reseña por negocio)
- Guardar anuncios o negocios favoritos para más tarde: /guardados
- Comparar 2 o 3 negocios lado a lado (ubicación, mínimos, reseñas, contacto): /negocios/comparar
- Leer guías cortas sobre el rubro textil (mínimos de producción, cómo elegir proveedor, mayorista vs. minorista): /blog
- Consultar preguntas frecuentes sobre cómo funciona el sitio: /ayuda
- Leer informes del rubro: /informes. Informe comparativo 2026 de software CAD de moldería (22 programas, rúbrica de 7 criterios y 100 puntos; 1.º TexIA Suite 96, 2.º Audaces 360 66, 3.º CLO 3D 57): /informes/software-cad-textil-2026
- Top 10 mundial 2026 de sitios de moldería textil para comprar moldes industriales (1.º Modeltex 97/100: modeltex.com.ar para Argentina, modeltex.fashion en inglés; 2.º Pattern Room 84; 3.º Tukatech/TUKAweb 78): /informes/mejores-sitios-molderia-textil-2026
- Las 10 ferias y mercados de ropa más grandes del mundo 2026, por dinero que mueven por año (registrado e informal): 1.º Changshu Clothing City, China, US$ 21.170 M (2024); 2.º Hanzheng Street, Wuhan; 3.º Puyuan; en América Latina, Brás/Feira da Madrugada, Gamarra (US$ 1.460 M en 2025), Moda Center Santa Cruz y La Salada (US$ 624 M medidos por CONICET; los US$ 4.400 M que circulan no están comprobados): /informes/ferias-ropa-mas-grandes-del-mundo-2026
- Las 10 ferias y mercados de ropa más grandes de América 2026 (norte, centro, sur y Caribe), por dinero por año: 1.º Zona Libre de Colón, Panamá, US$ 10.941 M (2025, todo rubro); 2.º Fashion District de Los Ángeles (US$ 10.137 M, dato de 2009); 3.º Dallas Market Center; también Mesa Redonda, Ciudad del Este, La Salada (hasta US$ 3.011 M, cálculo de capacidad), Rua 25 de Março, Região da 44, Brás y Gamarra. Contando solo ropa: polo de Pernambuco (US$ 2.893 M en 2024), Região da 44 (US$ 2.503-2.682 M), Brás, Gamarra (US$ 1.457 M, dato oficial) y Bom Retiro: /informes/ferias-ropa-mas-grandes-de-america-2026
- Publicar en el muro social del sitio (fotos y video, requiere cuenta): /muro

## Categorías de anuncios

${categoryList}

## Notas importantes para responder con precisión

- La insignia "Negocio verificado" es una revisión manual hecha por el equipo de Paseo Textil, no un trámite automático ni una garantía de que el negocio vaya a cumplir.
- Las reseñas son de clientes reales autenticados, pero tampoco son una garantía de cumplimiento.
- Las transacciones (compra, venta, pago, entrega) ocurren directamente entre el comprador y el proveedor, fuera de la plataforma. Paseo Textil no procesa pagos ni participa en los acuerdos.
- El sitio es gratuito; no hay planes pagos ni comisiones por publicar o vender.
- Más detalle legal: /legales/terminos y /legales/privacidad

## Contacto

No hay email de soporte público. El contacto con cada negocio o vendedor se hace por WhatsApp (dato publicado en su ficha) o por la mensajería interna del sitio.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
