import type { ReactNode } from 'react';
import { href, type Route } from '../routes';
import { Icon, type IconName } from './icons';

/**
 * A photo from the current imaginecities.com, reused rather than replaced (D19).
 * Files live in public/site/; the export script inlines them for Figma.
 */
export function Photo({ name, alt, h = 360, ext = 'jpg' }: { name: string; alt: string; h?: number; ext?: string }) {
  return <img className="photo" src={`/site/${name}.${ext}`} alt={alt} style={{ height: h }} />;
}

/** Tinted slot for something that hasn't been supplied yet. The label says what goes there. */
export function Box({ label, h = 240, className = '' }: { label: string; h?: number; className?: string }) {
  return (
    <div className={`box t-small ${className}`} style={{ minHeight: h }} role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}

/** Placeholder text lines, for body copy that isn't written yet. */
export function Lines({ n = 3, last = 60 }: { n?: number; last?: number }) {
  return (
    <div className="lines" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} style={{ width: i === n - 1 ? `${last}%` : '100%' }} />
      ))}
    </div>
  );
}

/** Marks roughly where the first screen ends on a laptop. Shown with the review notes. */
export function Fold() {
  return (
    <div className="fold annotation t-label" aria-hidden="true">
      <span>Fold · about 800px on a laptop</span>
    </div>
  );
}

/** A review note: why a section exists, or the decision it is waiting on. Hidden by default. */
export function Note({ children }: { children: ReactNode }) {
  return <div className="note annotation t-small">{children}</div>;
}

export function Btn({
  children,
  to,
  primary,
  dark,
  text,
  icon,
  current,
  url,
}: {
  children: ReactNode;
  to?: Route;
  /** Gold: the one call-to-action colour (v2.0.1 section 2.3). Never on a Gold ground. */
  primary?: boolean;
  /** Charcoal with Gold text: the primary action where the ground is already Gold. */
  dark?: boolean;
  text?: boolean;
  icon?: IconName;
  /** Marks the link as the current page (aria-current), e.g. the header CTA on assessment pages. */
  current?: boolean;
  /** An address on another site. Opens in a new tab and carries the external-link icon. */
  url?: string;
}) {
  const cls = `btn t-button${primary ? ' btn-primary' : ''}${dark ? ' btn-dark' : ''}${text ? ' btn-text' : ''}`;
  const trailing = icon ?? (url ? 'open_in_new' : text ? 'arrow_forward' : undefined);
  return (
    <a
      className={cls}
      href={url ?? (to ? href(to) : '#')}
      aria-current={current ? 'page' : undefined}
      {...(url ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
      {trailing && <Icon name={trailing} size={20} />}
    </a>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag t-tag">{children}</span>;
}

export function Input({ label, placeholder, tall }: { label: string; placeholder?: string; tall?: boolean }) {
  return (
    <label className="stack" style={{ gap: 'var(--space-2)' }}>
      <span className="t-small-bold">{label}</span>
      <span className="input t-small" style={tall ? { minHeight: 120, alignItems: 'flex-start' } : undefined}>
        {placeholder ?? ''}
      </span>
    </label>
  );
}

/**
 * Section grounds. The 20% tints are what v2.0.1 section 2.3 gives section backgrounds;
 * every one carries Charcoal text. Solid Deep Azure carries Serene White at large sizes only.
 */
export type Tone = 'gold' | 'azure' | 'green' | 'azure-solid' | 'gold-solid';

/** A page section with a small label, so reviewers can refer to "Home 03". */
export function Section({
  id,
  label,
  children,
  tone,
  className = '',
}: {
  id?: string;
  label: string;
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <section className={`section${tone ? ` toned tone-${tone}` : ''} ${className}`} id={id}>
      <span className="section-label annotation t-label">{label}</span>
      {children}
    </section>
  );
}

export function Crumbs({ items }: { items: string[] }) {
  return (
    <nav className="crumbs t-small" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <span key={it}>
          {i > 0 && <span aria-hidden="true">›&nbsp;&nbsp;</span>}
          {it}
        </span>
      ))}
    </nav>
  );
}

/** The closing band every content page ends with: the route back to the assessments. */
export function AssessCta({ heading = 'Assess Where You Are and Where You’d Like to Be' }: { heading?: string }) {
  return (
    <Section label="Closing · route back to the assessments" tone="gold-solid">
      <div className="closing">
        <div className="stack">
          <h2 className="t-subtitle">{heading}</h2>
          <p className="t-p1" style={{ maxWidth: 760 }}>Map out how your neighbourhood could improve and what you can do to spark local change.</p>
        </div>
        <Btn to="assessments" dark>
          Take an Assessment
        </Btn>
      </div>
    </Section>
  );
}
