import { Card, CardIcon, CardText, CardTitle } from '@/components/ui/Card';
import { IconAward, IconHome, IconUsers } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/Section';
import { site } from '@/data/site';
import { Reveal, Stagger } from '@/components/ui/Motion';


const stats = [
  { value: `${site.yearsOfService} años`, label: 'de servicio y formación profesional' },
  { value: '24/7', label: 'atención todos los días de la semana' },
  { value: '365 días', label: 'de urgencias al año' },
];

const pilares = [
  {
    icon: <IconAward />,
    title: 'Experiencia',
    text: `${site.yearsOfService} años de servicio y formación profesional nos posicionan como un centro pionero en el país.`,
  },
  {
    icon: <IconUsers />,
    title: 'Profesionales',
    text: 'Equipo multidisciplinario de médicos, psicólogos, terapeutas y grupos de apoyo para adictos y sus familias.',
  },
  {
    icon: <IconHome />,
    title: 'Métodos',
    text: 'Programa de modelo residencial con respeto a la integridad física y apoyo incondicional.',
  },
];

const AcercaDe = () => {
  return (
    <section id="acerca" className="bg-blue-900 pb-24 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Cifras: la tarjeta sube sobre el hero */}
        <Reveal y={40} className="relative z-10 -mt-[72px] mb-16 grid grid-cols-1 sm:grid-cols-3 gap-6 rounded-2xl border-t-4 border-green-500 bg-white p-8 text-center shadow-xl">
          {stats.map((stat) => (
            <div key={stat.value} className="flex flex-col gap-1">
              <span className="text-3xl sm:text-[44px] sm:leading-tight font-extrabold text-blue-700">
                {stat.value}
              </span>
              <span className="text-[15px] text-gray-600">{stat.label}</span>
            </div>
          ))}
        </Reveal>

        <SectionHeading
          title="Acerca de"
          accent="Nosotros"
          subtitle={`${site.name}: tratamiento y prevención de adicciones. El acceso a nuestros servicios se realiza mediante estudios socioeconómicos.`}
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pilares.map((pilar) => (
            <Card key={pilar.title}>
              <CardIcon>{pilar.icon}</CardIcon>
              <CardTitle>{pilar.title}</CardTitle>
              <CardText>{pilar.text}</CardText>
            </Card>
          ))}
        </Stagger>
      </div>
    </section>
  );
};

export default AcercaDe;
