export interface ServiceItem {
  id: string;
  number: string;
  navTitle: string;
  headline: string;
  description: string;
  deliverables: string[];
  stack: string[];
}

export const services: ServiceItem[] = [
  {
    id: 'service-1',
    number: '01',
    navTitle: 'Arquitectura Frontend & Full-Stack',
    headline: 'Portales Empresariales, Frontend Moderno & WordPress a la Medida',
    description:
      'Diseño y desarrollo de portales web de alto tráfico, interfaces críticas y aplicaciones a la medida. Desde ecosistemas modernos con React, Next.js y Astro hasta soluciones backend en Node.js, PHP/Laravel y WordPress empresarial con WooCommerce.',
    deliverables: [
      'Liderazgo técnico frontend de extremo a extremo, definiciones de alcance y coordinación directa con UX/UI.',
      'Desarrollo de plataformas web con React, Next.js, Astro, TypeScript, Node.js, MySQL y Firebase.',
      'Implementación de temas y soluciones WordPress a la medida, WooCommerce e integración de APIs REST.',
    ],
    stack: [
      'React',
      'Next.js',
      'Astro',
      'TypeScript',
      'Node.js',
      'PHP / Laravel',
      'WordPress / WooCommerce',
      'MySQL',
      'Firebase',
      'APIs REST',
    ],
  },
  {
    id: 'service-2',
    number: '02',
    navTitle: 'Rendimiento, SEO Técnico & CRO',
    headline: 'Core Web Vitals, Optimización de Conversión & Analítica Digital',
    description:
      'Auditoría técnica y optimización continua para portales de tráfico masivo. Implementación de estrategias de CRO y pruebas A/B sin parpadeo, junto con etiquetado preciso para medición confiable y visibilidad en buscadores e IA.',
    deliverables: [
      'Optimización de velocidad y Core Web Vitals (LCP, INP, CLS), SEO técnico / AEO y accesibilidad web.',
      'Implementación de pruebas A/B y experiencias personalizadas en Adobe Target orientadas a conversión (CRO).',
      'Arquitectura de etiquetado y medición mediante Google Tag Manager (GTM) y Google Analytics 4 (GA4).',
    ],
    stack: [
      'Core Web Vitals',
      'SEO Técnico / AEO',
      'Google Tag Manager',
      'GA4',
      'Adobe Target',
      'Pruebas A/B',
      'Accesibilidad Web',
    ],
  },
  {
    id: 'service-3',
    number: '03',
    navTitle: 'Automatización con n8n, IA & Datos',
    headline: 'Flujos Inteligentes, Web Scraping & Digitalización Automatizada',
    description:
      'Automatización de procesos operativos y pipelines de datos integrando n8n, Node.js y herramientas de Inteligencia Artificial. Extracción estructurada de información para análisis competitivo, auditorías SEO/AEO y plataformas en tiempo real.',
    deliverables: [
      'Diseño e implementación de flujos de automatización con n8n y Node.js para optimización de procesos.',
      'Integración de herramientas de IA en soluciones web y flujos de digitalización automatizada.',
      'Herramientas de extracción de datos (web scraping) para análisis competitivo y auditorías técnicas SEO/AEO.',
    ],
    stack: [
      'n8n',
      'Node.js',
      'Integración de IA',
      'Web Scraping',
      'APIs REST',
      'Digitalización Automatizada',
    ],
  },
  {
    id: 'service-4',
    number: '04',
    navTitle: 'Web Interactiva, 3D & UX/UI',
    headline: 'Interfaces Interactivas Complejas, WebGL & Animación a 60 FPS',
    description:
      'Unión de criterio visual y ejecución técnica para construir interfaces interactivas responsivas, experiencias inmersivas en 3D y aplicaciones web progresivas (PWA) sin sacrificar estabilidad ni tiempos de carga.',
    deliverables: [
      'Desarrollo de experiencias interactivas y gráficos WebGL / Three.js con animaciones fluidas en GSAP.',
      'Maquetación avanzada en HTML5, CSS3, SCSS y diseño responsivo con fidelidad exacta a UX/UI.',
      'Construcción de Progressive Web Apps (PWA) y dinámicas de participación en tiempo real.',
    ],
    stack: [
      'Three.js',
      'WebGL',
      'GSAP',
      'HTML5 / CSS3 / SCSS',
      'Diseño Responsivo',
      'PWA',
    ],
  },
  {
    id: 'service-5',
    number: '05',
    navTitle: 'Nube, Servidores & DevOps',
    headline: 'Google Cloud, Oracle Cloud, Virtualización & Seguridad Perimetral',
    description:
      'Operación y despliegue de servicios en nube pública y servidores dedicados con alta disponibilidad. Administración de máquinas virtuales Linux, contenedores Docker, Cloudflare Zero Trust y migraciones críticas de infraestructura.',
    deliverables: [
      'Despliegue y operación en Google Cloud Platform (GCP), Oracle Cloud Infrastructure (OCI) y servidores Linux con CloudPanel.',
      'Virtualización y aislamiento de servicios mediante máquinas virtuales (VMs), Proxmox y Docker.',
      'Gestión de Cloudflare (DNS, SSL, Zero Trust), pipelines Git / CI/CD y migraciones DNS / Google Workspace.',
    ],
    stack: [
      'GCP',
      'Oracle Cloud (OCI)',
      'Linux / VMs',
      'CloudPanel',
      'Proxmox',
      'Docker',
      'Cloudflare DNS/SSL/Zero Trust',
      'CI/CD',
      'Migraciones DNS / Google Workspace',
    ],
  },
];
