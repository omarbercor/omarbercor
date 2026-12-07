> Last Updated: 2026-12-07 | Version: 5.1 | Fase: Producción Live — CloudPanel Oracle 001 + Local Runner ARM64 CI/CD

# Active Context — RAM y Memoria Persistente del Proyecto

> [!IMPORTANT]
> **REGLA PARA EL AGENTE IA**: Este archivo (`active_context.md` en la raíz del workspace) es la memoria viva (RAM) del proyecto.
> 1. Léelo **al inicio** de cada sesión antes de ejecutar cualquier tarea.
> 2. Actualízalo **al cierre** de cada tarea o sprint (`< 150` líneas, sin historial muerto).

---

## 🗓️ Última Actualización

- **Fecha**: 2026-12-07
- **Sesión (Lanzamiento a Producción `omarbercor.com`)**:
  1. **Limpieza quirúrgica de WordPress en `ooo-001-oracle`**:
     - Eliminados los archivos/carpetas de WordPress en `/home/omarbercor/htdocs/omarbercor.com/` preservando intactas las carpetas `01_assets/`, `lab/`, `varios/` y `work/`.
  2. **Self-Hosted Runner ARM64 + CI/CD**:
     - Instalado y activo el servicio systemd `actions.runner.omarbercor-omarbercor.prod-oracle-omarbercor.service` bajo el usuario `omarbercor` (`arm64`).
     - Creado `.github/workflows/deploy-production.yml` (`push` a `main`) que compila en limpio y sincroniza `./dist/` con `rsync --delete` excluyendo todas las carpetas heredadas preservadas.
  3. **Ajuste de Nginx (`omarbercor.com.conf`)**:
     - Priorizado `index index.html index.php;`, configurado `error_page 404 /404.html;` + `try_files $uri $uri/ =404;` y añadida extensión `.avif` a caché estática (manteniendo soporte PHP para demos heredadas).
- **Estado**: 🟢 Producción Live (`https://omarbercor.com` con CI/CD automático en `main`).

---

## 🎯 Objetivo del Sprint Actual

1. ✅ **Sprint Modular (`1B`)**: Completado al 100% (`< 200` líneas + Content Collections con Zod).
2. ✅ **Sprint Rendimiento, CWV & Activos (`1A`)**: Completado al 100%.
3. ✅ **Sprint SEO Técnico, OG Tags & GEO (`llms.txt`)**: Completado al 100% (`site`, `@astrojs/sitemap`, `<SEOHead />`, JSON-LD, `robots.txt`, `llms.txt`).
4. ✅ **Unificación CV → Home & QA Pre-Despliegue**: `[DEBT-006]` y `[DEBT-007]` cerrados + `404.astro`.
5. ✅ **Despliegue & CI/CD en `omarbercor.com`**: Runner ARM64 + Workflow GitHub Actions + Nginx configurados.

---

## ✅ Completado en Esta Sesión

1. **Limpieza WordPress**: Removido core de WordPress preservando `01_assets/`, `lab/`, `varios/` y `work/`.
2. **Runner Local ARM64**: Registrado y corriendo como servicio systemd bajo `omarbercor`.
3. **Pipeline `.github/workflows/deploy-production.yml`**: Despliegue automático con exclusiones exactas de `rsync`.
4. **Nginx vHost**: Actualizado y recargado sin errores para servir Astro estático + `404.html`.

---

## 🏗️ Estado del Sistema y Componentes Clave

| Módulo / Ruta | Estado | Notas |
| :--- | :--- | :--- |
| **Producción (`https://omarbercor.com`)** | 🟢 Live + CI/CD | Cada `git push` a `main` compila y publica automáticamente vía runner local ARM64. |
| **Home V1 (`/`) + Work / Writing / Lab** | 🟢 Production Ready | Ciclo GSAP limpio, WCAG/ARIA, SEO/OG completo, contenido español y JSON-LD. |
| **Carpetas Heredadas (`/01_assets`, `/lab/*`, `/varios`, `/work/*`)** | 🟢 Protegidas | Excluidas explícitamente en `.github/workflows/deploy-production.yml`. |
| **Laboratorio V2 (`/homev2`)** | 🟡 Experimental (`noindex`) | Excluido de `sitemap-0.xml` y `robots.txt`. |

---

## 🔧 Deuda Técnica Activa

| ID | Descripción | Ubicación | Impacto / Riesgo | Prioridad |
| :--- | :--- | :--- | :--- | :--- |
| `—` | *Sin deuda técnica crítica pendiente.* | — | Nota menor: `omar-bermudez-frontend-lead.jpg` está en `400×400 px` (reemplazable si se aporta archivo HD). | Baja |

---

## 📋 Próximas Acciones

1. Monitorear el primer despliegue automático tras `git push origin main`.
2. Reemplazar `src/assets/images/omar-bermudez-frontend-lead.jpg` por una versión HD (`1080×1080` o `1200×630`) cuando se cuente con ella.
