import { Section, SectionHeading } from '@/components/ui/Section';
import { Stagger } from '@/components/ui/Motion';

// Para agregar fotos: súbelas a public/images/galeria/ y añade una entrada aquí.
const fotos = [
  { src: '/images/hero-bg.jpg', alt: 'Celebración del XXIV aniversario de Unidos Para Siempre' },
  { src: '/images/BANNER.jpg', alt: 'Fachada del centro Unidos Para Siempre' },
];

const Galeria = () => {
  return (
    <Section id="galeria" tone="900">
      <SectionHeading
        title="Nuestra"
        accent="Galería"
        subtitle="Conoce nuestras instalaciones y la vida en comunidad."
      />
      <Stagger
        className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${fotos.length > 2 ? 'lg:grid-cols-3' : ''}`}
      >
        {fotos.map((foto) => (
          <figure
            key={foto.src}
            className="group overflow-hidden rounded-2xl border-t-4 border-green-500 bg-blue-100 shadow-md hover:shadow-xl transition-shadow duration-300 aspect-[4/3]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- galería simple sin optimización */}
            <img
              src={foto.src}
              alt={foto.alt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </figure>
        ))}
      </Stagger>
    </Section>
  );
};

export default Galeria;
