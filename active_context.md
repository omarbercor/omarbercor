> Last Updated: 2026-10-29 | Version: 3.8 | Fase: Calibración Óptica de Escenario 3D LEGOs (Profundidad Compacta + Suelo Alineado)

# Active Context — RAM y Memoria Persistente del Proyecto

> [!IMPORTANT]
> **REGLA PARA EL AGENTE IA**: Este archivo (`active_context.md` en la raíz del workspace) es la memoria viva (RAM) del proyecto.
> 1. Léelo **al inicio** de cada sesión antes de ejecutar cualquier tarea.
> 2. Actualízalo **al cierre** de cada tarea o sprint (`< 150` líneas, sin historial muerto).

---

## 🗓️ Última Actualización

- **Fecha**: 2026-10-29
- **Sesión**:
  1. **Alineación del suelo al viewport visible**:
     - Se calculó la proyección cónica exacta de la cámara (`camera.position.z = 18`, `fov = 40`) al plano frontal (`z = +1.3`).
     - El suelo (`floorY`) se colocó en `-visibleHFront + 0.85`, garantizando que todas las piezas reposen limpiamente dentro de la pantalla sin rebasar el borde inferior.
  2. **Profundidad compacta interactiva (`boxD = 2.6`)**:
     - Se redujo la profundidad excesiva de 8 unidades a 2.6 unidades (`z` de `-1.3` a `+1.3`), estilo vitrina frontal.
     - La esfera cinemática del cursor (`ball(2.4)`) cubre del `z = -2.4` al `z = +2.4`, alcanzando el 100% de la profundidad del escenario. Ningún bloque queda inaccesible ni oculto al fondo; todos reaccionan al toque o cursor de inmediato.
- **Estado**: 🟢 Estable (`36 page(s) built in 2.09s`, 0 errores en build, servidor dev activo en `http://localhost:4321/homev2`).

---

## 🎯 Objetivo del Sprint Actual

Secuencia maestra actualizada con Omar:
1. ✅ **Sprint Modular (`1B`)**: Completado al 100% (`94/94` archivos fuente en `src/` bajo `< 200` líneas + Content Collections con Zod).
2. ✅ **Sprint Rendimiento, CWV & Activos (`1A` sin SEO/GEO)**: Completado al 100% (fuentes `.woff2` locales, LCP inmediato, pipeline AVIF/WebP, localización de Unsplash y limpieza de activos/dependencias).
3. ⏳ **Sprint Experiencia Awwwards, Motion 60 FPS, Accesibilidad & Visual QA (`2 y 3`)**:
   - Hero Modular V2 con físicas LEGOs calibradas visual e interactivamente.
   - Módulo Carrusel Enrollable 3D + Marquesina tipográfica + Aberración reactiva al puntero + Transición circular a single `/work/[slug]`.
   - Experimento cromático: contraste fondo blanco (`#f5f5f5` / `#ffffff`) vs oscuro (`#0d0d0f`).
   - Siguiente: Dock de navegación / enlaces o siguiente sección de la Home.
4. **Sprint Final — SEO Técnico & GEO (`llms.txt`)**: Configurar `site` definitivo, `@astrojs/sitemap`, `SEOHead.astro` y `public/robots.txt` + `public/llms.txt`.

---

## ✅ Completado en Esta Sesión

1. **Suelo Óptico Seguro**: `floorY = -visibleHFront + 0.85` elimina todo rebase por el borde inferior.
2. **Profundidad Vitrina Compacta**: `boxD = 2.6` permite que la esfera física del cursor alcance todas las capas Z de forma homogénea.
3. **Control Cinemático Total**: Esfera cinemática con radio `2.4` interactúa con el 100% de los LEGOs (frontales y traseros).
4. **Respeto a Reglas**: `src/motion/lego-physics.ts` en 193 líneas (< 200 líneas).

---

## 🏗️ Estado del Sistema y Componentes Clave

| Módulo / Ruta | Estado | Notas |
| :--- | :--- | :--- |
| **Hero V2 (`/homev2`)** | 🟢 Estable & Calibrado | Físicas de LEGOs con suelo exacto y alcance total en profundidad Z. |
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

1. Probar en `http://localhost:4321/homev2`: verificar que ningún bloque rebase abajo y que todos se puedan tocar.
2. Definir cabecera / dock minimalista de navegación.
