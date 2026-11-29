# GalaMedTech — Plataforma

Ciencia, tecnología e innovación al servicio de la salud animal.

GalaMedTech es una **plataforma de divulgación científica en salud animal, genómica y diagnóstico**, dirigida a profesionales veterinarios: veterinarios, especialistas, investigadores, responsables de clínica y profesionales de la industria de la salud animal.

El sitio público es **https://www.galamedtech.com**.

## Qué hay en este repositorio

Este es el repositorio abierto de la plataforma. Aquí vive el código, el contenido y las herramientas, para que cualquiera pueda auditar las fuentes, proponer correcciones y contribuir.

| Carpeta | Contenido |
|---|---|
| `site/` | Andamiaje PWA del sitio (manifiesto y service worker). El código completo del sitio se despliega desde la carpeta local `site-flat` con la CLI de Vercel; sincronizarlo aquí es un paso posterior. |
| `articulos/` | Los artículos publicados, en Markdown, como fuente abierta. |
| `referencias/` | Índice de evidencia: las fuentes revisadas por pares detrás de cada artículo. |
| `herramientas/` | Herramientas interactivas para la clínica (calculadoras y buscadores). |
| `docs/` | Reglas editoriales y guía para contribuir. |

## Contenido basado en evidencia

Cada artículo se abre con una historia o caso, tiene entre 900 y 1.200 palabras y se apoya únicamente en fuentes revisadas por pares. No inventamos estudios, estadísticas, referencias, DOI ni autores. Distinguimos entre evidencia, hipótesis y opinión. El contenido es educativo e informativo y no sustituye el criterio clínico del médico veterinario tratante.

Las reglas editoriales completas están en [`docs/reglas-editoriales.md`](docs/reglas-editoriales.md).

## Cómo contribuir o corregir

- Para reportar un error, proponer una corrección o sugerir un tema, abre un **issue**.
- Para corregir una errata o una referencia, abre un **pull request**.
- Los artículos y herramientas nuevos se proponen primero como issue.

La guía completa está en [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md).

## Licencia

Licencia MIT. Consulta el archivo `LICENSE`.
