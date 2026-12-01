import { Card, CardText } from '@/components/ui/Card';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Stagger } from '@/components/ui/Motion';

const videos = [
  {
    src: 'https://drive.google.com/file/d/1-ioYPQ7Ch3oCUWw_0nRsOc2zls4aV6GB/preview',
    title: 'Celebración de Navidad',
    description: 'Los momentos destacados de nuestra cena navideña.',
  },
  // TODO: el video de "Día de Muertos" ya no existe en Google Drive
  // (1zkdj2i70BsuSQjUL7tHp6CSgYdZUxCIO). Sube uno nuevo y agrégalo aquí:
  // {
  //   src: 'https://drive.google.com/file/d/<ID>/preview',
  //   title: 'Día de Muertos',
  //   description:
  //     'Momentos compartidos entre nuestros miembros y sus seres queridos, honrando a quienes ya no están.',
  // },
];

const WhatsHappening = () => {
  return (
    <Section id="videos" tone="800">
      <SectionHeading title="¿Qué está pasando en" accent="Unidos Para Siempre?" />
      <Stagger
        className={
          videos.length > 1 ? 'grid grid-cols-1 md:grid-cols-2 gap-8' : 'max-w-2xl mx-auto'
        }
      >
        {videos.map((video) => (
          <Card key={video.src} padding="p-5" className="!gap-3.5">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-blue-800">
              <iframe
                src={video.src}
                title={video.title}
                allow="autoplay"
                loading="lazy"
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
            <div className="flex flex-col gap-1.5 px-2 pb-2">
              <h3 className="text-xl font-bold text-gray-800">{video.title}</h3>
              <CardText>{video.description}</CardText>
            </div>
          </Card>
        ))}
      </Stagger>
    </Section>
  );
};

export default WhatsHappening;
