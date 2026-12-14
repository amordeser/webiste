# Amor de Ser — sitio web

Landing page de **Amor de Ser, mermeladas artesanales de Guatapé**.
Hecha con [Astro](https://astro.build): genera HTML estático, casi sin JavaScript, y se publica gratis en GitHub Pages con HTTPS.

## Requisitos

- [Node.js](https://nodejs.org) 22.12 o superior
- Git

## Trabajar en local

```bash
npm install        # solo la primera vez
npm run dev        # abre http://localhost:4321 y se recarga solo al guardar
npm run build      # genera la versión final en /dist
npm run preview    # revisa /dist antes de publicar
```

## Cómo actualizar el contenido (sin tocar diseño)

Casi todo vive en `src/data/`:

| Archivo | Qué cambias ahí |
|---|---|
| `sitio.json` | WhatsApp, redes, menú, medios de pago, foto de portada, caja destacada |
| `sabores.json` | Sabores: nombre, perfil, descripción, precio, fotos, etiqueta, disponible |
| `colecciones.json` | Cajas de regalo y presentaciones (mosaico de fotos) |
| `faq.json` | Preguntas frecuentes |

**Agregar un sabor:** copia un bloque en `sabores.json` y cambia los datos.
**Ocultar un sabor agotado:** pon `"disponible": false`.
**Etiqueta sobre la foto** (ej. "Nuevo", "Picante"): campo `etiqueta`; déjalo vacío `""` para no mostrar nada.
**Fotos:** cada sabor tiene `imagen` (foto principal) e `imagenAlterna` (la que aparece al pasar el mouse).
Hoy apuntan a las fotos que ya están en Blogger. Para usar fotos propias del proyecto, guárdalas en
`public/images/` y escribe la ruta, por ejemplo `"imagen": "images/sabores/fresa-canela.webp"`
(ideal vertical 4:5, 1000×1250 px, en .webp).

Colores y tipografías de la marca: al inicio de `src/styles/global.css` (bloque `:root`).

## Estructura

```
src/
  data/          ← contenido editable (JSON)
  components/    ← cada sección de la página
  layouts/       ← <head>, SEO y estructura base
  pages/         ← páginas (index.astro = inicio)
  styles/        ← estilos globales
  lib/           ← utilidades (enlaces de WhatsApp, precios)
public/          ← archivos que se copian tal cual (imágenes, favicon, CNAME)
```

## Publicar en GitHub Pages

1. Crea el repositorio en GitHub y sube el proyecto (`git push` a la rama `main`).
2. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
3. Cada `push` a `main` publica automáticamente (`.github/workflows/deploy.yml`).

### Dominio propio (amordeser.com)

Hazlo **solo cuando el prototipo esté aprobado**, porque hoy el dominio apunta a Blogger.

1. Agrega el archivo `public/CNAME` con el contenido `www.amordeser.com`.
2. En **Settings → Pages → Custom domain** escribe `www.amordeser.com`.
3. En el DNS del dominio:
   - `www` → registro **CNAME** a `<tu-usuario>.github.io`
   - `@` (raíz) → registros **A** a `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Cuando GitHub emita el certificado, marca **Enforce HTTPS**.

### Probar antes con la URL de GitHub

Mientras no haya dominio, el sitio queda en `https://<usuario>.github.io/<repo>/`. Para que funcione ahí, en `astro.config.mjs` cambia `site` por esa URL y agrega `base: '/<repo>'`.
