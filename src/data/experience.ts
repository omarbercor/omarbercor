export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  specialty: string;
  description: string;
  tags: string[];
  defaultOpen?: boolean;
}

export const experienceItems: ExperienceItem[] = [
  {
    period: 'FEB 2020 — PRESENTE',
    role: 'Frontend Tech Lead / Desarrollador Frontend Senior',
    company: 'Jellyfish México',
    specialty: 'Portales Enterprise, CRO & Google Cloud Platform',
    description:
      'Liderazgo técnico e iniciativas web frontend de extremo a extremo y arquitectura para cuentas empresariales como Walmart México, Lala y The Home Depot. Definición de alcances técnicos, estimaciones y viabilidad para pitches y propuestas comerciales AAA; coordinación directa con equipos UX/UI para interfaces complejas, estrategias de CRO (GA4, GTM, Adobe Target) y operación en Google Cloud Platform.',
    tags: [
      'Frontend Tech Lead',
      'Walmart, Lala & Home Depot',
      'GCP',
      'Adobe Target (CRO)',
      'GA4 & GTM',
      'Estimaciones & Pitches AAA',
      'Core Web Vitals',
    ],
    defaultOpen: true,
  },
  {
    period: 'ABR 2010 — PRESENTE',
    role: 'Arquitecto de Soluciones & Desarrollador Full-Stack',
    company: 'Consultor Independiente',
    specialty: 'Plataformas a la Medida, Automatización IA & SEO/AEO',
    description:
      'Desarrollo de plataformas web y aplicaciones a la medida con Next.js, TypeScript, Node.js, WordPress/PHP, MySQL y Firebase (incluyendo participación en tiempo real y digitalización automatizada). Implementación de flujos de automatización con n8n, Node.js e IA, herramientas de web scraping para análisis competitivo, auditorías técnicas SEO/AEO y migraciones DNS/Google Workspace.',
    tags: [
      'Next.js & TypeScript',
      'Node.js & Firebase',
      'WordPress / PHP / MySQL',
      'n8n & IA',
      'Web Scraping',
      'SEO / AEO',
      'DNS & Google Workspace',
    ],
  },
  {
    period: 'ENE 2017 — DIC 2019',
    role: 'Líder de Producción Digital',
    company: 'Pachuco',
    specialty: 'Campañas Masivas, Rich Media & Servidores de Alto Volumen',
    description:
      'Dirección del equipo de producción digital creativa para campañas masivas (incluyendo Coca-Cola México), validando la viabilidad técnica de lanzamientos regionales. Responsable de la arquitectura web y administración de servidores dedicados para campañas interactivas y dinámicas de alto volumen.',
    tags: ['Liderazgo Técnico', 'Coca-Cola México', 'GSAP & Canvas', 'Servidores Linux', 'Alto Volumen'],
  },
  {
    period: 'JUL 2018 — FEB 2019',
    role: 'Desarrollador Frontend',
    company: 'Jumpfactor Marketing (Canadá)',
    specialty: 'Interfaces Responsivas & SEO Técnico en WordPress',
    description:
      'Desarrollo de interfaces web responsivas, mantenimiento evolutivo y optimización SEO técnico en frontend para proyectos digitales internacionales, principalmente sobre ecosistemas WordPress.',
    tags: ['WordPress', 'SEO Técnico', 'Diseño Responsivo', 'Frontend'],
  },
  {
    period: 'MAR 2013 — MAR 2016',
    role: 'Diseñador Web Senior / Creativo Digital',
    company: 'Noir Digital',
    specialty: 'WordPress de Alto Tráfico, Rendimiento & UX/UI',
    description:
      "Desarrollo y optimización de plataformas WordPress de alto tráfico aplicando estrategias de SEO técnico y mejora de rendimiento. Diseño y desarrollo web enfocado en usabilidad y experiencia de usuario para marcas como L'Oréal y Coca-Cola.",
    tags: ['WordPress Alto Tráfico', 'SEO Técnico', 'Rendimiento Web', "L'Oréal & Coca-Cola", 'UX/UI'],
  },
  {
    period: 'DIC 2011 — MAR 2013',
    role: 'Director de Arte Digital',
    company: 'Wunderman / Blue Hive',
    specialty: 'Dirección Digital Automotriz & Piezas Interactivas',
    description:
      'Dirección de arte digital y ejecución técnica para Ford México dentro del equipo integrado Blue Hive. Diseño y desarrollo de aplicaciones móviles y piezas digitales interactivas de alto rendimiento (reconocido con el galardón Bronce Mobile).',
    tags: ['Ford México', 'UI/UX Direction', 'HTML5 Interactivo', 'Bronce Mobile'],
  },
  {
    period: 'SEP 2011 — DIC 2011',
    role: 'Diseñador Web y Director de Arte Digital',
    company: 'DDB México',
    specialty: 'Maquetado HTML5, Campañas & Administración Web',
    description:
      'Diseño web, dirección de arte digital, maquetado en HTML5, ejecución de campañas digitales y administración técnica de sitios corporativos.',
    tags: ['HTML5', 'Dirección de Arte Digital', 'Campañas Digitales', 'Administración Web'],
  },
  {
    period: 'MAR 2011 — SEP 2011',
    role: 'Director de Arte Digital',
    company: 'Apernet',
    specialty: 'Portales de Festivales & Eventos Musicales Masivos',
    description:
      'Dirección de arte digital web y móvil enfocada en portales de festivales y eventos musicales de alta concurrencia (incluyendo Corona Capital, Plaza Condesa y propiedades de OCESA) preparados para picos masivos de tráfico.',
    tags: ['Corona Capital / OCESA', 'Web & Mobile', 'Alta Concurrencia', 'UI/UX'],
  },
  {
    period: 'JUN 2006 — ENE 2011',
    role: 'Director de Arte Digital',
    company: 'Grey Group México',
    specialty: 'Campañas Integradas & Arquitectura de Marca',
    description:
      'Dirección de arte digital y conceptualización estratégica para cuentas globales y nacionales como SEAT México, Gerber, Diageo y Hasbro, definiendo estándares visuales y de experiencia de usuario.',
    tags: ['SEAT México', 'Gerber / Diageo / Hasbro', 'Campañas Integradas', 'Dirección de Arte'],
  },
];
