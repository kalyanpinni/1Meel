export type Audience = 'patients' | 'professionals';

export interface NavItem {
  label: string;
  path: string;
}

export const DEFAULT_AUDIENCE: Audience = 'patients';

export const audienceLabels: Record<Audience, string> = {
  patients: 'Patients & Families',
  professionals: 'Healthcare Professionals',
};

export const overviewPath: Record<Audience, string> = {
  patients: '/',
  professionals: '/professionals',
};

export const navigation: Record<Audience, NavItem[]> = {
  patients: [
    { label: 'Overview', path: '/' },
    { label: 'CORE', path: '/core' },
    { label: 'Our Approach', path: '/approach' },
    { label: 'Our Story', path: '/our-story' },
    { label: 'FAQs', path: '/faqs' },
    { label: 'Contact', path: '/contact' },
  ],
  professionals: [
    { label: 'Overview', path: '/professionals' },
    { label: 'Formulation', path: '/professionals/formulation' },
    { label: 'Rationale', path: '/professionals/rationale' },
    { label: 'Evidence', path: '/professionals/evidence' },
    { label: 'Clinical Considerations', path: '/professionals/clinical-considerations' },
    { label: 'About', path: '/our-story' },
    { label: 'Knowledge Center', path: '/professionals/knowledge-center' },
    { label: 'Contact', path: '/contact' },
  ],
};

const commonPaths = ['/our-story', '/contact'];

export function isCommonPath(pathname: string): boolean {
  return commonPaths.includes(pathname.replace(/\/+$/, '') || '/');
}

export function audienceForPath(pathname: string): Audience | null {
  if (isCommonPath(pathname)) return null;
  return pathname.startsWith('/professionals') ? 'professionals' : 'patients';
}
