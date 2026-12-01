import React from 'react';
import { CardBar } from '@/components/ui/Card';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Stagger } from '@/components/ui/Motion';

// Fotos en public/images/equipo/: recortes con fondo transparente (WebP),
// que se muestran sobre el fondo azul claro de la tarjeta.
// Si un miembro no tiene foto (image: null), se muestran sus iniciales.
const teamMembers = [
  {
    name: 'C.A. Armando Pino Camacho',
    position: 'Director',
    degree: 'Diplomado en Neurofisiología en Adicciones — CENPECH',
    image: '/images/equipo/armando.webp',
  },
  {
    name: 'Dr. Martin Hernandez Hernandez',
    position: 'Responsable Sanitario',
    degree: 'Céd. Prof. 12145523',
    image: '/images/equipo/martin-hernandez.webp',
  },
  {
    name: 'Lic. Maria de Lourdes Gomez Morales',
    position: 'Responsable Área de Psicología',
    degree: 'Céd. Prof. 9864799',
    image: '/images/equipo/lourdes.webp',
  },
  {
    name: 'Lic. Luis Enrique Hernandez de la Cruz',
    position: 'Responsable Área de Psicología',
    degree: 'Céd. Prof. 11817177',
    image: '/images/equipo/luis.webp',
  },
  {
    name: 'Hugo Enrique Mancera Herrera',
    position: 'Coordinador Área de Hombres',
    degree: 'Diplomado CENAD',
    image: '/images/equipo/hugo.webp',
  },
  {
    name: 'Dra. Veronica Pérez Aquino',
    position: 'Área de Ginecología',
    degree: 'Céd. Prof. 3579276',
    image: '/images/equipo/veronica.webp',
  },
  {
    name: 'Lic. Martin Toledo Lievano',
    position: 'Coordinador Adjunto',
    degree: 'Céd. Prof. 13413292',
    image: '/images/equipo/martin-toledo.webp',
  },
  {
    name: 'Erika Yaneth Sánchez Félix',
    position: 'Coordinadora Área de Mujeres',
    degree: 'Diplomado CENAD',
    image: '/images/equipo/erika.webp',
  },
];

const initials = (name) =>
  name
    .replace(/^(C\.A\.|Dr\.|Dra\.|Lic\.|Mtro\.)\s*/, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('');

const TeamMemberCard = ({ name, position, degree, image }) => (
  <div className="group flex h-full flex-col overflow-hidden bg-white rounded-2xl border-t-4 border-green-500 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-b from-blue-50 to-blue-100">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element -- recortes WebP ya optimizados
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-5xl font-extrabold text-blue-700">
          {initials(name)}
        </div>
      )}
    </div>
    <div className="flex flex-col gap-1.5 sm:gap-2 p-4 sm:p-6">
      <div className="mb-1">
        <CardBar />
      </div>
      <h3 className="text-[15px] sm:text-lg font-bold leading-snug text-gray-800">{name}</h3>
      <p className="text-[13px] sm:text-[15px] font-bold text-blue-600">{position}</p>
      <p className="text-xs sm:text-sm text-gray-600">{degree}</p>
    </div>
  </div>
);

const ClinicalTeam = () => {
  return (
    <Section id="equipo" tone="800">
      <SectionHeading
        eyebrow="Dedicación · Compromiso · Valores"
        title="Nuestro"
        accent="Equipo Clínico"
        subtitle="Profesionales especializados en adicciones, comprometidos con tu bienestar y tu recuperación."
      />
      <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7" stagger={0.07}>
        {teamMembers.map((member) => (
          <TeamMemberCard key={member.name} {...member} />
        ))}
      </Stagger>
    </Section>
  );
};

export default ClinicalTeam;
