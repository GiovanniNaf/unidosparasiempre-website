import { Card, CardIcon, CardLink } from '@/components/ui/Card';
import { IconChat, IconClock, IconMapPin, IconPhone } from '@/components/ui/Icons';
import { Section, SectionHeading } from '@/components/ui/Section';
import { site } from '@/data/site';
import { Reveal, Stagger } from '@/components/ui/Motion';

const Contacto = () => {
  return (
    <Section id="contacto" tone="800">
      <SectionHeading
        title="Ponte en"
        accent="Contacto"
        subtitle="Estamos para ayudarte a cualquier hora. Llámanos, escríbenos o visítanos."
      />

      <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card padding="p-7" className="!gap-3">
          <CardIcon size="sm">
            <IconPhone className="w-6 h-6" />
          </CardIcon>
          <h3 className="text-xl font-bold text-gray-800">Línea de ayuda</h3>
          <p className="text-lg font-bold text-gray-800">{site.phone}</p>
          <CardLink href={site.phoneHref}>Llamar ahora →</CardLink>
        </Card>

        <Card padding="p-7" className="!gap-3">
          <CardIcon size="sm">
            <IconChat className="w-6 h-6" />
          </CardIcon>
          <h3 className="text-xl font-bold text-gray-800">WhatsApp</h3>
          <p className="text-lg font-bold text-gray-800">{site.whatsapp}</p>
          <CardLink href={site.whatsappHref}>Enviar mensaje →</CardLink>
        </Card>

        <Card padding="p-7" className="!gap-3">
          <CardIcon size="sm">
            <IconMapPin className="w-6 h-6" />
          </CardIcon>
          <h3 className="text-xl font-bold text-gray-800">Dirección</h3>
          <p className="text-[15px] leading-normal text-gray-600">{site.address}</p>
          <CardLink href={site.mapsUrl}>Cómo llegar →</CardLink>
        </Card>

        <Card padding="p-7" className="!gap-3">
          <CardIcon size="sm">
            <IconClock className="w-6 h-6" />
          </CardIcon>
          <h3 className="text-xl font-bold text-gray-800">Horario</h3>
          <p className="text-lg font-bold text-gray-800">{site.hours}</p>
          <p className="text-[15px] leading-normal text-gray-600">Urgencias los 365 días del año.</p>
        </Card>
      </Stagger>

      <Reveal className="overflow-hidden rounded-2xl border-t-4 border-green-500 bg-blue-100 shadow-md h-[380px]">
        <iframe
          src={site.mapsEmbed}
          title={`Mapa: ${site.address}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
        />
      </Reveal>
    </Section>
  );
};

export default Contacto;
