> Last Updated: 2026-10-29 | Version: 3.5 | Fase: Sistema de Diseño Centralizado, Tokens Light/Dark (#f5f5f5) y Showcase

# Active Context — RAM y Memoria Persistente del Proyecto

> [!IMPORTANT]
> **REGLA PARA EL AGENTE IA**: Este archivo (`active_context.md` en la raíz del workspace) es la memoria viva (RAM) del proyecto.
> 1. Léelo **al inicio** de cada sesión antes de ejecutar cualquier tarea.
> 2. Actualízalo **al cierre** de cada tarea o sprint (`< 150` líneas, sin historial muerto).

---

## 🗓️ Última Actualización

- **Fecha**: 2026-10-29
- **Sesión**:
  1. Implementado el nuevo **Hero Modular V2** (`HeroV2.astro`):
     - **Puesto**: `Creative Front-End Lead & Systems Architect` en tipografía Serif monumental (`Gloock`).
     - **Descripción**: `Construyendo arquitecturas digitales robustas, interfaces de alto rendimiento y experiencias interactivas.` en tipografía Sans (`Inter`) superior al párrafo regular.
     - **Crédito Discreto**: Enlace en la esquina inferior derecha a `https://github.com/omarbercor/lego_experiments`.
  2. Integrado experimento 3D desacoplado de **Física de Legos con Rapier3D** (`LegoPhysicsHero.astro` + `lego-physics.ts`):
     - Bloques 3D auténticos cargados desde `public/models/lego_bricks.glb` con colisiones físicas de gravedad.
     - Bloques cargados hacia la derecha de la pantalla para balancear la lectura del texto a la izquierda.
     - Esfera kinemática suave que permite empujar y dispersar los bloques con el cursor.
     - Arquitectura 100% aislada intercambiable por cualquier otro experimento a través de slots o componentes.
  3. Eliminada por completo la topbar fija para otorgar máxima limpieza al inicio del viewport.
- **Estado**: 🟢 Estable (`36 page(s) built in 2.39s`, 0 errores, dev activo en `http://localhost:4321/homev2`).

---

## 🎯 Objetivo del Sprint Actual

Secuencia maestra actualizada con Omar:
1. ✅ **Sprint Modular (`1B`)**: Completado al 100% (`93/93` archivos fuente en `src/` bajo `< 200` líneas + Content Collections con Zod).
2. ✅ **Sprint Rendimiento, CWV & Activos (`1A` sin SEO/GEO)**: Completado al 100% (fuentes `.woff2` locales, LCP inmediato, pipeline AVIF/WebP, localización de Unsplash y limpieza de activos/dependencias).
3. ⏳ **Sprint Experiencia Awwwards, Motion 60 FPS, Accesibilidad & Visual QA (`2 y 3`)**:
   - Módulo Carrusel Enrollable 3D + Marquesina tipográfica + Aberración reactiva al puntero + Transición circular a single `/work/[slug]`.
   - Experimento cromático: contraste fondo blanco vs oscuro.
   - Siguiente: Definición del Hero modular / cabecera o siguiente bloque de la Home.
4. **Sprint Final — SEO Técnico & GEO (`llms.txt`)**: Configurar `site` definitivo, `@astrojs/sitemap`, `SEOHead.astro` (canonical, OpenGraph absoluto, Twitter Cards, JSON-LD) y `public/robots.txt` + `public/llms.txt`.

---

## ✅ Completado en Esta Sesión

1. **Experimento Fondo Blanco**: `.rolling-gallery-section` y `.rolling-pin-stage` en `#ffffff`, marquesina en `#0d0d0f` con `z-index: 20` y `mix-blend-mode: normal`.
2. **Hitbox Click-through**: Clic en las fotos 3D traspasa el texto sin bloqueo (`pointer-events: none` en marquesina, `pointer-events: auto` en fotos).
3. **Módulo de Aberración Cromática por Puntero**: `src/motion/pointer-aberration.ts` desacoplado y reactivo a velocidad del mouse.
4. **Módulo de Transición Circular Interlude**: `src/motion/circle-transition.ts` desacoplado y reutilizable en toda la app.
5. **Fotografías Temáticas Reales**: Imágenes contextualizadas para cada uno de los 5 proyectos.

---

## 🏗️ Estado del Sistema y Componentes Clave

| Módulo / Ruta | Estado | Notas |
| :--- | :--- | :--- |
| **Laboratorio V2 (`/homev2`)** | 🟢 Bloques Modulares | Hero 90dvh + Rolling Gallery 3D (Fondo blanco / Marquesina negra) + Lente 10% + Grano. |
| **Single Work (`/work/[slug]`)** | 🟢 Conectado con Transición | Transición de círculo expansivo desde coordenadas exactas de clic. |
| **Home V1 (`/`) & Rutas Base** | 🟢 Estable | Intacto y funcional; 0 interferencias con `/homev2`. |
| **Código & Estilos (`src/`)** | 🟢 100% Modular | Todos los módulos bajo `< 200` líneas; 0 warnings en build. |

---

## 🔧 Deuda Técnica Activa

| ID | Descripción | Ubicación | Impacto / Riesgo | Prioridad |
| :--- | :--- | :--- | :--- | :--- |
| `[DEBT-006]` | Brecha Awwwards/A11y: `[data-magnetic]` sin LERP, falta Lenis/`gsap.matchMedia()`, `100vh` → `100dvh`, `375px` `.name-line`, 0 `prefers-reduced-motion`, 0 `:focus-visible`, ARIA en tabs/acordeón/split-text. | `src/styles/`, `src/motion/`, `src/components/home/` | Atacar en **Sprint Experiencia & QA**. | Alta |
| `[DEBT-007]` | Contenido `lab/` en inglés dentro de `<html lang="es">`, links `#demo-*` rotos y retrato como cover de experimentos + falta suite Playwright. | `src/content/lab/*.json`, `src/pages/lab/[slug].astro` | Atacar en **Sprint Experiencia & QA**. | Alta |
| `[DEBT-005]` | Infraestructura SEO & GEO: `site`, `@astrojs/sitemap`, `SEOHead.astro`, canonical, OG absoluto, JSON-LD, `robots.txt` y `llms.txt`. | `astro.config.mjs`, `src/layouts/BaseLayout.astro`, `public/` | **Pospuesto al final del proyecto**. | Baja (Diferido) |

---

## 📋 Próximas Acciones

1. Validar el contraste y sensación visual del experimento de fondo blanco con marquesina negra en `http://localhost:4321/homev2`.
2. Decidir si se conserva fondo blanco, fondo oscuro (`#0d0d0f`) o un esquema bicolor alternado entre secciones.
3. Avanzar con el siguiente bloque modular del Home (Hero definitivo, Dock/Header magnético o Servicios/About).
