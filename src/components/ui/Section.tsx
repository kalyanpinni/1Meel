import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  align?: 'left' | 'center';
  variant?: 'light' | 'dark';
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = 'left',
  variant = 'light',
}: SectionHeadingProps) {
  const isDark = variant === 'dark';
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && (
        <p className={`section-eyebrow ${isDark ? 'text-teal-300' : ''}`}>{eyebrow}</p>
      )}
      <h2
        className={`mt-3 text-3xl font-bold sm:text-4xl lg:text-[2.5rem] ${
          isDark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {children && (
        <div className={`mt-4 text-base leading-relaxed ${isDark ? 'text-navy-200' : 'text-navy-500'}`}>
          {children}
        </div>
      )}
    </div>
  );
}

interface CTAButtonProps {
  to: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function CTAButton({ to, children, variant = 'primary' }: CTAButtonProps) {
  const className =
    variant === 'primary' ? 'btn-primary' : variant === 'secondary' ? 'btn-secondary' : 'btn-ghost';
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  actions?: ReactNode;
  compactBottom?: boolean;
}

export function PageHero({ eyebrow, title, children, actions, compactBottom = false }: PageHeroProps) {
  return (
    <section className={`relative overflow-hidden bg-cream-100 pt-16 lg:pt-24 ${compactBottom ? 'pb-4 md:pb-8' : 'pb-16 lg:pb-24'}`}>
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-700/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="section-eyebrow">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-serif text-navy-900 sm:text-5xl lg:text-[3.25rem]">
            {title}
          </h1>
          {children && (
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-navy-600">{children}</div>
          )}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

export type StatusTone = 'success' | 'progress' | 'neutral' | 'caution';

const statusToneClasses: Record<StatusTone, string> = {
  success: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  progress: 'bg-amber-50 text-amber-800 ring-amber-200',
  neutral: 'bg-navy-50 text-navy-600 ring-navy-200',
  caution: 'bg-rose-50 text-rose-800 ring-rose-200',
};

export function StatusBadge({ tone, children }: { tone: StatusTone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${statusToneClasses[tone]}`}
    >
      {children}
    </span>
  );
}

interface NumberedItemProps {
  number: string;
  title: string;
  children: ReactNode;
}

export function NumberedItem({ number, title, children }: NumberedItemProps) {
  return (
    <div className="flex gap-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-sm font-bold text-teal-700">
        {number}
      </span>
      <div>
        <h3 className="text-lg font-semibold text-navy-900">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-500">{children}</p>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
}

export function FeatureCard({ title, children, icon }: FeatureCardProps) {
  return (
    <div className="card card-hover">
      {icon && (
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-navy-900">{title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-navy-500">{children}</p>
    </div>
  );
}
