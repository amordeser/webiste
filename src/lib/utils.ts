import sitio from '../data/sitio.json';

/** Enlace de WhatsApp con mensaje prellenado. */
export function enlaceWhatsapp(mensaje: string = sitio.mensajeWhatsapp): string {
  return `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/** Formatea precios en pesos colombianos: 15000 -> "$15.000". */
export function precioCOP(valor: number): string {
  return '$' + valor.toLocaleString('es-CO', { maximumFractionDigits: 0 });
}

/**
 * Ruta de una imagen. Acepta:
 *  - URL completa (https://...) → se usa tal cual
 *  - archivo dentro de /public (images/foto.webp) → respeta el "base" del sitio
 */
export function ruta(archivo: string): string {
  if (/^https?:\/\//.test(archivo)) return archivo;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${archivo.replace(/^\//, '')}`;
}

/** Cambia el tamaño de una imagen alojada en Blogger (…/s1200/… → …/s{tamano}/…). */
export function tamano(url: string, px: number): string {
  if (!url.includes('googleusercontent.com')) return ruta(url);
  return url.replace(/\/(s\d+|w\d+(-h\d+)?[^/]*)\//, `/s${px}/`);
}

/**
 * Enlace interno que funciona desde cualquier página:
 *  - "#sabores"          → secciones de la página principal (…/#sabores)
 *  - "/cajas-de-regalo/" → otra página, respetando el "base" del sitio
 *  - "https://…"         → se usa tal cual
 */
export function enlace(destino: string): string {
  if (/^https?:\/\//.test(destino)) return destino;
  if (destino.startsWith('#')) return ruta('/') + destino;
  return ruta(destino);
}
