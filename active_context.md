> Last Updated: 2026-10-29 | Version: 3.7 | Fase: Estabilización de Físicas LEGOs (Anti-tunneling, Paredes Sólidas, 4x Substepping)

# Active Context — RAM y Memoria Persistente del Proyecto

> [!IMPORTANT]
> **REGLA PARA EL AGENTE IA**: Este archivo (`active_context.md` en la raíz del workspace) es la memoria viva (RAM) del proyecto.
> 1. Léelo **al inicio** de cada sesión antes de ejecutar cualquier tarea.
> 2. Actualízalo **al cierre** de cada tarea o sprint (`< 150` líneas, sin historial muerto).

---

## 🗓️ Última Actualización

- **Fecha**: 2026-10-29
- **Sesión**:
  1. **Solución a bloques atorados en la parte superior**:
     - Se eliminó el spawneo que generaba piezas por encima del techo (`py` fuera de límites).
     - Las piezas ahora se generan estrictamente dentro de la zona media/baja (`centerY + boxH * 0.30` como tope máximo), cayendo de forma limpia y natural.
  2. **Solución a piezas que salían volando de la pantalla**:
     - Se construyeron paredes sólidas de 10 unidades de grosor (`WALL_T = 10`) ubicadas por fuera de la zona visible, haciendo físicamente imposible el escape o túnel de piezas.
     - Se aumentó la profundidad de la caja a `boxD = 8.0` para que el puntero (radio 2.2) no aplaste los bloques contra las paredes frontal y trasera.
     - LERP de sensibilidad del cursor suavizado a `0.05` para evitar impulsos explosivos.
     - Red de seguridad activa en el loop que reubica cualquier pieza que intentase escapar.
  3. **Solución a piezas que se atravesaban**:
     - Aumento de precisión del solver de colisiones a 4 subpasos (`1/240` timestep), `numSolverIterations = 8` y `numInternalPgsIterations = 4`.
     - Ajuste de los colisionadores de placas delgadas (`Math.max(0.06)`) con `density: 1.2`, fricción `0.8` y amortiguación `0.5`.
- **Estado**: 🟢 Estable (`36 page(s) built in 2.05s`, 0 errores, dev activo en `http://localhost:4321/homev2`).

---

## 🎯 Objetivo del Sprint Actual

Secuencia maestra actualizada con Omar:
1. ✅ **Sprint Modular (`1B`)**: Completado al 100% (`94/94` archivos fuente en `src/` bajo `< 200` líneas + Content Collections con Zod).
2. ✅ **Sprint Rendimiento, CWV & Activos (`1A` sin SEO/GEO)**: Completado al 100% (fuentes `.woff2` locales, LCP inmediato, pipeline AVIF/WebP, localización de Unsplash y limpieza de activos/dependencias).
3. ⏳ **Sprint Experiencia Awwwards, Motion 60 FPS, Accesibilidad & Visual QA (`2 y 3`)**:
   - Hero Modular V2 con físicas LEGOs estables a 60 FPS.
   - Módulo Carrusel Enrollable 3D + Marquesina tipográfica + Aberración reactiva al puntero + Transición circular a single `/work/[slug]`.
   - Experimento cromático: contraste fondo blanco (`#f5f5f5` / `#ffffff`) vs oscuro (`#0d0d0f`).
   - Siguiente: Dock de navegación / enlaces o siguiente sección de la Home.
4. **Sprint Final — SEO Técnico & GEO (`llms.txt`)**: Configurar `site` definitivo, `@astrojs/sitemap`, `SEOHead.astro` y `public/robots.txt` + `public/llms.txt`.

---

## ✅ Completado en Esta Sesión

1. **Anti-Tunneling & Paredes de Contención (10u)**: Paredes exteriores ultra-gruesas que previenen escapes de bloques.
2. **Spawneo Seguro**: Eliminado el conflicto de bloques generándose en o sobre el techo del viewport.
3. **Solver de Alta Precisión (4x Substepping)**: `1/240` timestep, 8 iteraciones de solver y colisionadores milimétricos para piezas finas.
4. **Sensibilidad Cinemática Suave**: LERP a 0.05 y profundidad de 8u para fluidez total al empujar con el mouse o dedo.
5. **Cumplimiento Modular (< 200 líneas)**: `lego-physics.ts` en 188 líneas exactas.

---

## 🏗️ Estado del Sistema y Componentes Clave

| Módulo / Ruta | Estado | Notas |
| :--- | :--- | :--- |
| **Hero V2 (`/homev2`)** | 🟢 Estable & Confinado | Físicas de LEGOs contenidas sin escape ni atoramiento + cursor suave. |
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

1. Probar la interacción en `http://localhost:4321/homev2` (empujar los bloques a diferentes velocidades).
2. Definir cabecera / menú o siguiente bloque modular.
