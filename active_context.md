> Last Updated: 2026-10-29 | Version: 3.6 | Fase: Hero Modular V2 + Experimento LEGOs 3D a Ancho Completo

# Active Context — RAM y Memoria Persistente del Proyecto

> [!IMPORTANT]
> **REGLA PARA EL AGENTE IA**: Este archivo (`active_context.md` en la raíz del workspace) es la memoria viva (RAM) del proyecto.
> 1. Léelo **al inicio** de cada sesión antes de ejecutar cualquier tarea.
> 2. Actualízalo **al cierre** de cada tarea o sprint (`< 150` líneas, sin historial muerto).

---

## 🗓️ Última Actualización

- **Fecha**: 2026-10-29
- **Sesión**:
  1. **Hero V2 con jerarquía tipográfica solicitada**:
     - Arriba: `Omar Bermúdez` (Sans display Inter).
     - Puesto: `Creative Front-End Lead` (Serif monumental Gloock) garantizado en una sola línea en desktop.
     - Abajo: Descripción ampliada en Sans Inter.
  2. **Layout Mobile adaptativo**:
     - En pantallas `<= 768px`, el texto del Hero se ancla arriba (`justify-content: flex-start; padding-top: clamp(...)`) para despejar la parte inferior.
     - La caja de físicas de Rapier3D confina los bloques de LEGO en el 48% inferior (`centerY: -h * 0.24`), permitiendo que caigan y se empujen abajo sin tapar los textos.
  3. **LEGOs auténticos de GitHub a 100% de ancho de pantalla**:
     - Carga de las 24 piezas de `/models/lego_bricks.glb` (centradas en su eje de masa, pernos y materiales originales).
     - Física de colisiones y empuje con cursor suave en Rapier3D WASM desacoplada en `src/motion/lego-physics.ts` y `src/motion/lego-loader.ts` (< 200 líneas cada uno).
  4. **Enlace discreto**: Enlace discreto a GitHub (`https://github.com/omarbercor/lego_experiments`) ubicado en la esquina inferior derecha.
- **Estado**: 🟢 Estable (`36 page(s) built in 2.13s`, 0 errores en build, servidor dev activo en `http://localhost:4321/homev2`).

---

## 🎯 Objetivo del Sprint Actual

Secuencia maestra actualizada con Omar:
1. ✅ **Sprint Modular (`1B`)**: Completado al 100% (`94/94` archivos fuente en `src/` bajo `< 200` líneas + Content Collections con Zod).
2. ✅ **Sprint Rendimiento, CWV & Activos (`1A` sin SEO/GEO)**: Completado al 100% (fuentes `.woff2` locales, LCP inmediato, pipeline AVIF/WebP, localización de Unsplash y limpieza de activos/dependencias).
3. ⏳ **Sprint Experiencia Awwwards, Motion 60 FPS, Accesibilidad & Visual QA (`2 y 3`)**:
   - Hero Modular V2 con experimento de físicas LEGOs desacoplado.
   - Módulo Carrusel Enrollable 3D + Marquesina tipográfica + Aberración reactiva al puntero + Transición circular a single `/work/[slug]`.
   - Experimento cromático: contraste fondo blanco (`#f5f5f5` / `#ffffff`) vs oscuro (`#0d0d0f`).
   - Siguiente: Dock de navegación / enlaces o siguiente sección de la Home.
4. **Sprint Final — SEO Técnico & GEO (`llms.txt`)**: Configurar `site` definitivo, `@astrojs/sitemap`, `SEOHead.astro` (canonical, OpenGraph absoluto, Twitter Cards, JSON-LD) y `public/robots.txt` + `public/llms.txt`.

---

## ✅ Completado en Esta Sesión

1. **Jerarquía Hero V2**: Nombre `Omar Bermúdez` arriba, `Creative Front-End Lead` abajo en una sola línea en desktop, y descripción debajo.
2. **Mobile Anchor**: Texto arriba y caja de física de LEGOs confinada en la mitad inferior para no tapar los textos en móviles.
3. **Física Rapier3D WASM & Kinematic Push**: Cursor kinemático suave empujando los 24 tipos de piezas auténticas a pantalla completa.
4. **Modularidad Estricta (< 200 líneas)**: Extracción a `src/motion/lego-loader.ts` (78 líneas), `src/motion/lego-physics.ts` (190 líneas) y `src/components/home/HeroV2.astro` (190 líneas).
5. **Cero Bordes / Cero Badges**: Respeto absoluto del sistema de diseño minimalista sin líneas divisorias ni badges ornamentales.

---

## 🏗️ Estado del Sistema y Componentes Clave

| Módulo / Ruta | Estado | Notas |
| :--- | :--- | :--- |
| **Hero V2 (`/homev2`)** | 🟢 Modular & Desacoplado | Nombre + Puesto en 1 línea + Descripción + Fondo LEGOs 3D interactivo a ancho completo. |
| **Laboratorio V2 (`/homev2`)** | 🟢 Bloques Modulares | Hero 100% + Rolling Gallery 3D + Lente 10% + Grano + Showcase del Sistema de Diseño (sin bordes). |
| **Single Work (`/work/[slug]`)** | 🟢 Conectado con Transición | Transición de círculo expansivo desde coordenadas exactas de clic. |
| **Home V1 (`/`) & Rutas Base** | 🟢 Estable | Intacto y funcional; 0 interferencias con `/homev2`. |
| **Código & Estilos (`src/`)** | 🟢 100% Modular | 100% de los módulos bajo `< 200` líneas; 0 warnings en build. |

---

## 🔧 Deuda Técnica Activa

| ID | Descripción | Ubicación | Impacto / Riesgo | Prioridad |
| :--- | :--- | :--- | :--- | :--- |
| `[DEBT-006]` | Brecha Awwwards/A11y: `[data-magnetic]` sin LERP, falta Lenis/`gsap.matchMedia()`, `100vh` → `100dvh`, `375px` `.name-line`, 0 `prefers-reduced-motion`, 0 `:focus-visible`, ARIA en tabs/acordeón/split-text. | `src/styles/`, `src/motion/`, `src/components/home/` | Atacar en **Sprint Experiencia & QA**. | Alta |
| `[DEBT-007]` | Contenido `lab/` en inglés dentro de `<html lang="es">`, links `#demo-*` rotos y retrato como cover de experimentos + falta suite Playwright. | `src/content/lab/*.json`, `src/pages/lab/[slug].astro` | Atacar en **Sprint Experiencia & QA**. | Alta |
| `[DEBT-005]` | Infraestructura SEO & GEO: `site`, `@astrojs/sitemap`, `SEOHead.astro`, canonical, OG absoluto, JSON-LD, `robots.txt` y `llms.txt`. | `astro.config.mjs`, `src/layouts/BaseLayout.astro`, `public/` | **Pospuesto al final del proyecto**. | Baja (Diferido) |

---

## 📋 Próximas Acciones

1. Probar la interacción en desktop y mobile en `http://localhost:4321/homev2`.
2. Definir la cabecera / menú de navegación o dock minimalista sin bordes.
3. Avanzar con el siguiente bloque modular del Home (sobre mí / servicios / experiencia).
