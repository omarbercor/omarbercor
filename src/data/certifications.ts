export interface CertificationItem {
  title: string;
  category: string;
  status?: string;
}

export interface BrandLogo {
  name: string;
  src: string;
}

export const certifications: CertificationItem[] = [
  {
    title: 'Ruta de aprendizaje Google Cloud Associate Cloud Engineer (GCP ACE)',
    category: 'Cloud & Infraestructura',
    status: 'En curso',
  },
  {
    title: 'DevOps esencial',
    category: 'Infraestructura & Entrega',
  },
  {
    title: 'Cuarta revolución industrial: Retos del cloud computing',
    category: 'Arquitectura Cloud',
  },
  {
    title: 'Marketing digital',
    category: 'Estrategia & Conversión',
  },
  {
    title: 'Las personas y el futuro del trabajo: Upskill, reskill y habilidades del futuro',
    category: 'Liderazgo Técnico',
  },
];

export const brandLogos: BrandLogo[] = [
  { name: 'Coca-Cola', src: '/logos/brands/coca-cola.svg' },
  { name: 'Ford', src: '/logos/brands/ford.svg' },
  { name: 'Samsung', src: '/logos/brands/samsung.svg' },
  { name: 'Lincoln', src: '/logos/brands/lincoln.svg' },
  { name: 'SEAT', src: '/logos/brands/seat.svg' },
  { name: 'Johnnie Walker', src: '/logos/brands/johnnie-walker.svg' },
  { name: 'Walmart', src: '/logos/brands/walmart.svg' },
];
