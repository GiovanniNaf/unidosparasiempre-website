import React from 'react';
import { Card, CardIcon, CardLink, CardText, CardTitle } from '@/components/ui/Card';
import {
  IconActivity,
  IconClinic,
  IconGroup,
  IconShield,
  IconSmile,
  IconUsers,
} from '@/components/ui/Icons';
import { Section, SectionHeading } from '@/components/ui/Section';
import { site } from '@/data/site';
import { Stagger } from '@/components/ui/Motion';

const services = [
  {
    icon: <IconClinic />,
    title: 'Clínica de Adicciones',
    description:
      'Un espacio seguro y profesional, con instalaciones adecuadas para comenzar el camino hacia la recuperación.',
  },
  {
    icon: <IconActivity />,
    title: 'Tratamiento',
    description:
      'Programa de tratamiento integrado, con terapia individual y familiar, adaptado a las necesidades de cada paciente.',
  },
  {
    icon: <IconSmile />,
    title: 'Atención Psicológica',
    description:
      'Sesiones personalizadas con especialistas capacitados en adicciones para los desafíos emocionales de la recuperación.',
  },
  {
    icon: <IconUsers />,
    title: 'Terapias Familiares',
    description:
      'Psicoterapia para mejorar la comunicación, resolver conflictos y fortalecer los vínculos durante la recuperación.',
  },
  {
    icon: <IconShield />,
    title: 'Prevención',
    description:
      'Educación y talleres para evitar la aparición de adicciones y fomentar un estilo de vida saludable.',
  },
  {
    icon: <IconGroup />,
    title: 'Terapias Grupales',
    description:
      'Espacios de encuentro para compartir experiencias y motivarse mutuamente en un ambiente de comunidad.',
  },
];

const Services = () => {
  return (
    <Section id="servicios" tone="900">
      <SectionHeading
        title="Nuestros"
        accent="Servicios"
        subtitle="Un enfoque integral para tu recuperación, combinando terapias individuales, familiares y grupales con apoyo constante."
      />
      <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <Card key={service.title}>
            <CardIcon>{service.icon}</CardIcon>
            <CardTitle>{service.title}</CardTitle>
            <CardText>{service.description}</CardText>
            <CardLink href={site.whatsappHref}>Más información →</CardLink>
          </Card>
        ))}
      </Stagger>
    </Section>
  );
};

export default Services;
