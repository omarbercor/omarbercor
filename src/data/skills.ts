export interface SkillItem {
  tag: string;
  name: string;
  description: string;
  iconSrc?: string;
  iconAlt?: string;
  inlineIcon?: 'metrics';
}

export const skills: SkillItem[] = [
  {
    tag: 'ARQUITECTURA FRONTEND',
    name: 'React, Next.js, Astro & TypeScript',
    description: 'HTML5, CSS3, SCSS, ES6+, PWA y accesibilidad web',
    iconSrc: '/logos/skills/astro.svg',
    iconAlt: 'Astro y Frontend Moderno',
  },
  {
    tag: 'RENDIMIENTO & CRO',
    name: 'Core Web Vitals, GA4 & Adobe Target',
    description: 'Google Tag Manager, pruebas A/B y optimización de conversión (CRO)',
    inlineIcon: 'metrics',
  },
  {
    tag: 'BACKEND & BASES DE DATOS',
    name: 'Node.js, PHP, Laravel & MySQL',
    description: 'APIs REST, Firebase y soluciones full-stack a la medida',
    iconSrc: '/logos/skills/php.svg',
    iconAlt: 'PHP, Laravel y Backend',
  },
  {
    tag: 'WORDPRESS EMPRESARIAL',
    name: 'WordPress a Medida & WooCommerce',
    description: 'Temas corporativos, plataformas de alto tráfico y SEO técnico',
    iconSrc: '/logos/skills/wordpress.svg',
    iconAlt: 'WordPress Empresarial',
  },
  {
    tag: 'NUBE & SEGURIDAD',
    name: 'Google Cloud (GCP) & Oracle Cloud',
    description: 'Despliegue en nube, CloudPanel, Cloudflare DNS, SSL y Zero Trust',
    iconSrc: '/logos/skills/google-cloud.svg',
    iconAlt: 'Google Cloud Platform',
  },
  {
    tag: 'INFRAESTRUCTURA & DEVOPS',
    name: 'Linux, VMs, Proxmox & Docker',
    description: 'Administración de servidores, contenedores y entornos resilientes',
    iconSrc: '/logos/skills/proxmox.svg',
    iconAlt: 'Proxmox y Servidores Linux',
  },
  {
    tag: 'AUTOMATIZACIÓN & IA',
    name: 'n8n, Integración IA & Web Scraping',
    description: 'Flujos automatizados, Node.js, extracción de datos y auditorías SEO/AEO',
    iconSrc: '/logos/skills/gemini.svg',
    iconAlt: 'Automatización e Inteligencia Artificial',
  },
  {
    tag: 'CONTROL & ENTREGA',
    name: 'Git, CI/CD & Gobernanza de Código',
    description: 'Flujos colaborativos, revisiones técnicas y despliegues continuos',
    iconSrc: '/logos/skills/github.svg',
    iconAlt: 'GitHub y CI/CD',
  },
  {
    tag: 'WEB INTERACTIVA & 3D',
    name: 'WebGL, Three.js & GSAP',
    description: 'Interfaces interactivas de alto impacto y animaciones fluidas a 60 FPS',
    iconSrc: '/logos/skills/gsap.svg',
    iconAlt: 'GSAP y WebGL',
  },
  {
    tag: 'UX/UI A PRODUCCIÓN',
    name: 'Diseño Responsivo & Sistemas UI',
    description: 'Puente entre equipos UX/UI e ingeniería orientada a resultados de negocio',
    iconSrc: '/logos/skills/figma.svg',
    iconAlt: 'Figma y Diseño UI/UX',
  },
];
