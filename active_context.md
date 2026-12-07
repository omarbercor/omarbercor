> Last Updated: 2026-12-07 | Version: 5.2 | Fase: Producción Live — Miti.food como Caso #1 en Portafolio

# Active Context — RAM y Memoria Persistente del Proyecto

> [!IMPORTANT]
> **REGLA PARA EL AGENTE IA**: Este archivo (`active_context.md` en la raíz del workspace) es la memoria viva (RAM) del proyecto.
> 1. Léelo **al inicio** de cada sesión antes de ejecutar cualquier tarea.
> 2. Actualízalo **al cierre** de cada tarea o sprint (`< 150` líneas, sin historial muerto).

---

## 🗓️ Última Actualización

- **Fecha**: 2026-12-07
- **Sesión (Incorporación de Miti.food como Caso #1)**:
  1. **Nuevo Caso de Estudio #1 (`Miti.food`)**:
     - Creado `src/content/work/miti-food-ai-bill-splitter.json` (`order: 1`) cubriendo arquitectura dual Astro 7 + Next.js 16 / React 19, Google Gemini AI (OCR), Prisma ORM + SQLite (`ScanRateLimit`, `AiTokenLog`), QR colaborativo en tiempo real, PostHog y CI/CD en Oracle Cloud ARM64.
     - Reordenados los 5 proyectos previos (`order: 2..6`).
     - Descargadas imágenes oficiales (`miti-hero.jpg`, `miti-01.webp`..`miti-04.webp`) en `src/assets/images/` y actualizado `CaseStudyDossier.astro` para usar `<OptimizedMedia>`.
  2. **Sincronización GEO**: Agregado `Miti.food` como primer caso destacado en `public/llms.txt`.
- **Estado**: 🟢 Producción Live (`https://omarbercor.com` con CI/CD automático en `main`).

---

## 🎯 Objetivo del Sprint Actual

1. ✅ **Sprint Modular (`1B`)**: Completado al 100% (`< 200` líneas + Content Collections con Zod).
2. ✅ **Sprint Rendimiento, CWV & Activos (`1A`)**: Completado al 100%.
3. ✅ **Sprint SEO Técnico, OG Tags & GEO (`llms.txt`)**: Completado al 100% (`site`, `@astrojs/sitemap`, `<SEOHead />`, JSON-LD, `robots.txt`, `llms.txt`).
4. ✅ **Unificación CV → Home & QA Pre-Despliegue**: `[DEBT-006]` y `[DEBT-007]` cerrados + `404.astro`.
5. ✅ **Despliegue, CI/CD & Caso Miti.food #1**: Runner ARM64 + Nginx + `Miti.food` en primer lugar de Proyectos.

---

## ✅ Completado en Esta Sesión

1. **Caso de Estudio Miti.food (`order: 1`)**: Ficha técnica completa destacando Next.js 16, Astro 7, Gemini AI OCR, Prisma, Analítica y DevOps ARM64.
2. **Reordenamiento de Proyectos**: `Miti.food` (#1) → `Corona Capital` (#2) → `Ford WRC` (#3) → `Sprite` (#4) → `Vive Latino` (#5) → `Vivir Mejor Walmart` (#6).
3. **Fix en `CaseStudyDossier.astro`**: Imagen principal migrada a `<OptimizedMedia>` (AVIF/WebP).

---

## 🏗️ Estado del Sistema y Componentes Clave

| Módulo / Ruta | Estado | Notas |
| :--- | :--- | :--- |
| **Producción (`https://omarbercor.com`)** | 🟢 Live + CI/CD | Cada `git push` a `main` compila y publica automáticamente vía runner local ARM64. |
| **Casos de Estudio (`/work`)** | 🟢 6 Proyectos | Liderado por **Miti.food** (`#1`) + 5 cuentas globales AAA (`#2..#6`). |
| **Carpetas Heredadas (`/01_assets`, `/lab/*`, `/varios`, `/work/*`)** | 🟢 Protegidas | Excluidas explícitamente en `.github/workflows/deploy-production.yml`. |
| **Laboratorio V2 (`/homev2`)** | 🟡 Experimental (`noindex`) | Excluido de `sitemap-0.xml` y `robots.txt`. |

---

## 🔧 Deuda Técnica Activa

| ID | Descripción | Ubicación | Impacto / Riesgo | Prioridad |
| :--- | :--- | :--- | :--- | :--- |
| `—` | *Sin deuda técnica crítica pendiente.* | — | Nota menor: `omar-bermudez-frontend-lead.jpg` está en `400×400 px` (reemplazable si se aporta archivo HD). | Baja |

---

## 📋 Próximas Acciones

1. Confirmar el despliegue de `Miti.food` en `https://omarbercor.com/work/miti-food-ai-bill-splitter/`.
2. Reemplazar `src/assets/images/omar-bermudez-frontend-lead.jpg` por una versión HD (`1080×1080` o `1200×630`) cuando se cuente con ella.
