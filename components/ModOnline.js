// Terapia en línea: tarjeta promocional de Traxenda (traxenda.com), la comunidad
// terapéutica en línea del mismo equipo. La sección es azul como el resto del
// sitio; solo la tarjeta usa la identidad de Traxenda (índigo/violeta).
import { IconGroup, IconStethoscope, IconUser } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Motion';
import { Section } from '@/components/ui/Section';
import { site } from '@/data/site';

const { traxenda } = site;

const services = [
  { icon: <IconUser />, title: 'Terapia individual', text: 'Sesiones uno a uno con un psicólogo, en tu horario.' },
  { icon: <IconGroup />, title: 'Salas grupales', text: 'Grupos de apoyo guiados por consejeros. Algunas son gratuitas.' },
  { icon: <IconStethoscope />, title: 'Atención médica', text: 'Médicos que complementan tu tratamiento.' },
];

const ExternalLink = ({ href, className, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
);

const primaryBtn =
  'inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full bg-gradient-to-r from-[#754cff] to-[#9a78ff] px-7 py-3 text-lg font-bold text-white shadow-lg shadow-[#754cff]/30 transition duration-300 hover:scale-105';
const secondaryBtn =
  'inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full border border-white/25 px-7 py-3 text-lg font-bold text-white transition duration-300 hover:bg-white/10';

const ModalidadOnline = () => {
  return (
    <Section id="online" tone="900">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#120a33] via-[#1a0f4d] to-[#2e1a8a] p-8 md:p-12 shadow-2xl">
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#754cff] opacity-30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3 flex flex-col items-start gap-5 text-white">
              <span className="inline-flex items-center gap-2.5 text-2xl font-extrabold">
                {/* eslint-disable-next-line @next/next/no-img-element -- logo pequeño */}
                <img src="/images/traxenda-logo.webp" alt="" width={40} height={40} className="w-9 h-9" />
                Traxenda
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
                ¿No puedes venir al centro? <span className="text-[#c4b5ff]">Recibe terapia en línea.</span>
              </h2>
              <p className="max-w-xl text-lg leading-relaxed text-[#d9d2f5]">
                En Traxenda, psicólogos, consejeros y médicos de nuestro equipo te acompañan desde tu celular o
                computadora.
              </p>
              <div className="flex flex-wrap gap-3">
                <ExternalLink href={traxenda.url} className={primaryBtn}>
                  Conoce Traxenda <span aria-hidden="true">→</span>
                </ExternalLink>
                <ExternalLink href={traxenda.freeTalksUrl} className={secondaryBtn}>
                  Charlas gratuitas
                </ExternalLink>
              </div>
            </div>

            <ul className="lg:col-span-2 flex flex-col gap-3">
              {services.map((service) => (
                <li
                  key={service.title}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                >
                  <span className="w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-[#754cff] to-[#9a78ff] text-white flex items-center justify-center">
                    {service.icon}
                  </span>
                  <span>
                    <span className="block font-bold text-white">{service.title}</span>
                    <span className="block text-sm text-[#d9d2f5]">{service.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default ModalidadOnline;
