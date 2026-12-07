export const SITE_URL = 'https://omarbercor.com';
export const SITE_NAME = 'Omar Bermúdez';
export const SITE_LOCALE = 'es_MX';
export const SITE_LANG = 'es-MX';
export const DEFAULT_OG_IMAGE = '/images/omar-bermudez-frontend-lead.jpg';
export const THEME_COLOR = '#FAF7F3';

export const SITE_AUTHOR = {
  name: 'Omar Bermúdez Corona',
  alternateName: 'Omar Bermúdez',
  jobTitle: 'Frontend Tech Lead & Desarrollador Senior Full-Stack',
  email: 'omarbercor@gmail.com',
  url: SITE_URL,
  location: 'Ciudad de México, México',
  worksFor: 'Jellyfish México',
  sameAs: [
    'https://www.linkedin.com/in/omar-bermudez-dev/',
    'https://github.com/omarbercor/',
    'https://codepen.io/omarbercor',
    'https://www.upwork.com/o/profiles/users/_~01617e7e07d7a72e30/',
  ],
} as const;

const SPANISH_MONTHS: Record<string, string> = {
  enero: '01',
  febrero: '02',
  marzo: '03',
  abril: '04',
  mayo: '05',
  junio: '06',
  julio: '07',
  agosto: '08',
  septiembre: '09',
  octubre: '10',
  noviembre: '11',
  diciembre: '12',
};

/**
 * Resuelve cualquier ruta o URL relativa contra el dominio canónico de producción.
 */
export function toAbsoluteUrl(pathOrUrl: string, site?: URL): string {
  return new URL(pathOrUrl, site ?? SITE_URL).href;
}

/**
 * Convierte fechas editoriales en español ("Enero 2026"), años ("2024") o rangos ("2020 – 2023") a ISO 8601.
 */
export function parseSpanishDateToISO(input?: string): string | undefined {
  if (!input) return undefined;
  const normalized = input.trim().toLowerCase();

  const monthYearMatch = normalized.match(/^([a-záéíóú]+)\s+(\d{4})$/);
  if (monthYearMatch) {
    const month = SPANISH_MONTHS[monthYearMatch[1]];
    if (month) return `${monthYearMatch[2]}-${month}-01`;
  }

  const yearMatch = normalized.match(/^(\d{4})/);
  if (yearMatch) return `${yearMatch[1]}-01-01`;

  return undefined;
}
