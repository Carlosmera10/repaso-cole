# 📚 Repaso Cole

Apuntes y exámenes de **5º y 6º de Primaria** para repasar en el móvil y la tablet.

👉 **https://carlosmera10.github.io/repaso-cole/**

## Qué tiene

- **105 temas** de Matemáticas, Lengua, Ciencias Naturales, Ciencias Sociales e Inglés (5º y 6º).
- Cada tema tiene **apuntes** y, al terminar de leerlos, un **examen** con corrección y explicación al momento.
- **Dos perfiles** (niño y niña, sin nombres) con avatar y curso.
- **Progreso**: estado de cada tema (⚪ 📖 💪 ✅ ⭐), mejor nota, historial y repaso de las preguntas falladas.
- Sección **"Lo que estamos dando"** con el tema actual de clase.
- Funciona como app: en el móvil, *Añadir a pantalla de inicio*. Modo claro y oscuro.

## Documentación

| Archivo | Para qué |
|---|---|
| [`proyecto-claude/COMO_USAR.md`](proyecto-claude/COMO_USAR.md) | Guía para padres: la web y el proyecto de Claude. |
| [`proyecto-claude/INSTRUCCIONES_PROYECTO.md`](proyecto-claude/INSTRUCCIONES_PROYECTO.md) | Texto para pegar en las instrucciones del proyecto de Claude. |
| [`proyecto-claude/GUIA_CONTENIDO.md`](proyecto-claude/GUIA_CONTENIDO.md) | Formato de los temas y normas de estilo. |
| [`proyecto-claude/PLANTILLA_TEMA.md`](proyecto-claude/PLANTILLA_TEMA.md) | Plantilla para un tema nuevo. |
| [`proyecto-claude/TEMARIO.md`](proyecto-claude/TEMARIO.md) | Lista de todos los temas. |
| [`AGENTS.md`](AGENTS.md) / [`CLAUDE.md`](CLAUDE.md) | Instrucciones para asistentes de IA. |

## Probar en local

```bash
python3 -m http.server 8000
# abre http://localhost:8000
node herramientas/validar.js
```

## Seguridad

Todas las apps de `carlosmera10.github.io` comparten el almacenamiento del navegador (localStorage, IndexedDB y caché). Un fallo en una podría leer los datos de las demás, como el token de Habitica de la app Hábitos. Por eso Repaso Cole está protegida también pensando en las otras.

**Qué guarda y dónde.** Solo dos claves de localStorage: `repasoCole.v1` (perfiles, progreso e historial) y `repasoCole.plegado` (apartados plegados). No usa IndexedDB, ni caché, ni cookies, ni service worker. No lee ninguna otra clave del dominio. No hay contraseñas, tokens, cuentas, sincronización ni exportaciones.

**Con quién se conecta.** Solo con su propio sitio (`carlosmera10.github.io/repaso-cole/`): descarga sus archivos y nada más. Las tipografías (Baloo 2 y Nunito, licencia SIL OFL) están copiadas en `fuentes/`, así que ya no se avisa a Google Fonts de cada visita.

**Protecciones.**

- **Política de seguridad (CSP)** en `index.html`: solo se ejecuta el código propio (`js/`); sin scripts en línea, sin `eval`, sin estilos en línea y sin conexiones, imágenes ni tipografías de otras webs.
- **Sin inyección de código:** todo texto (temas, índice, lo que se escribe en los exámenes, el apodo, la dirección) se muestra como texto. El HTML se mete en la página por un único punto (`ponerHtml`).
- **Lo guardado no es de fiar:** al abrir la app, `limpiarDatos()` reconstruye el progreso guardado campo a campo y descarta lo que no tenga la forma esperada (por si otra app del dominio lo hubiera manipulado). El progreso legítimo se conserva.
- **Imágenes de los apuntes:** solo archivos del propio repositorio. Los SVG no pueden llevar código.
- **Contra marcos:** si alguien mete la app dentro de otra web (iframe), se oculta y no arranca (`js/seguridad.js`).
- **Sin secretos** en el código ni en el historial de git.

**Prueba automática.** En cada cambio, GitHub ejecuta `pruebas/seguridad.mjs` en un Chrome real (pestaña **Actions → Pruebas de seguridad**; también con **Run workflow** para lanzarla a mano). Deja en el navegador un **token de Habitica falso** y una **contraseña de Vacaciones falsa**, vigila cada acceso al almacenamiento y a la red, usa la app de punta a punta (perfiles, apuntes, examen completo, progreso) y prueba ataques: datos guardados manipulados, direcciones con código, índice y temas con código, y abrir la app dentro de otra web. Falla si la app lee esos secretos, se conecta a otro dominio o ejecuta código inyectado. Cuando cambia el código, `pruebas/mutaciones.mjs` deshace a propósito cada protección y comprueba que la prueba lo detecta.

En local (hace falta Chrome):

```bash
cd pruebas
npm ci --ignore-scripts
node seguridad.mjs      # prueba de seguridad y de uso normal
node mutaciones.mjs     # ¿la prueba detecta los fallos? (tarda unos minutos)
```

**Riesgos que no se pueden arreglar desde la app.** Las demás apps del dominio pueden leer y cambiar `repasoCole.v1` (no hay nada secreto en él). Si una de ellas tuviera un fallo, ese fallo sí podría leer el almacenamiento de todas: cada app debe protegerse igual. GitHub Pages no deja enviar cabeceras de seguridad (la CSP va en `<meta>` y la protección contra marcos en JavaScript). Quien tenga el móvil o la tablet desbloqueados puede ver y borrar el progreso.

## Publicar

En GitHub: **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
