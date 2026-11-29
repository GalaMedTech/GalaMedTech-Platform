# site/ — andamiaje PWA

Esta carpeta contiene **únicamente el andamiaje PWA** de la plataforma:

- `site.webmanifest`: manifiesto de la app instalable (nombre, colores, iconos).
- `sw.js`: service worker básico que guarda en caché la portada y las rutas de los artículos para lectura sin conexión.

## Qué NO hay aquí (todavía)

El código completo del sitio (el `index.html` y los recursos) **no** está en esta carpeta. Hoy el sitio se despliega desde la carpeta local `site-flat` con la CLI de Vercel (`vercel deploy --prod`).

Sincronizar el código completo del sitio en este repositorio es un **paso posterior**, no parte de esta configuración inicial. Cuando se haga, esta carpeta será el lugar donde viva el sitio y el despliegue podrá conectarse al repositorio.

## Iconos

Los iconos referenciados en `site.webmanifest` (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`) son los que ya están publicados en el sitio en vivo. Cuando se sincronice el código completo, esos archivos deberán estar presentes en la raíz del sitio.
