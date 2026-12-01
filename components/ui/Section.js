// Contenedor de sección y título con el patrón "blanco + verde".
//   <Section id="servicios" tone="900">
//     <SectionHeading title="Nuestros" accent="Servicios" subtitle="…" />
//     …
//   </Section>

import { Reveal } from '@/components/ui/Motion';

const tones = {
  900: 'bg-blue-900',
  800: 'bg-blue-800',
  700: 'bg-blue-700',
};

export function Section({ id, tone = '900', className = 'py-24', children }) {
  return (
    <section id={id} className={`${tones[tone]} scroll-mt-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-6">{children}</div>
    </section>
  );
}

export function SectionHeading({ title, accent, subtitle, eyebrow, className = 'mb-14' }) {
  return (
    <Reveal className={`text-center ${className}`}>
      {eyebrow && (
        <span className="inline-block mb-3 text-sm font-bold tracking-widest uppercase text-green-400">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-white">
        {title} {accent && <span className="text-green-400">{accent}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 mx-auto max-w-2xl text-lg leading-relaxed text-blue-100">{subtitle}</p>
      )}
    </Reveal>
  );
}
