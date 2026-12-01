import React from 'react';
import { Card, CardIcon, CardText, CardTitle } from '@/components/ui/Card';
import { IconAlert, IconFile, IconHeart } from '@/components/ui/Icons';
import { Section, SectionHeading } from '@/components/ui/Section';
import { Stagger } from '@/components/ui/Motion';

const tiposDeIngreso = [
  {
    icon: <IconHeart />,
    tipo: 'Voluntario',
    descripcion:
      'Cuando el usuario solicita recibir atención de manera voluntaria. La persona decide buscar ayuda por iniciativa propia.',
  },
  {
    icon: <IconAlert />,
    tipo: 'Situación de Urgencia',
    descripcion:
      'Cuando un usuario necesita atención inmediata por una amenaza grave y directa para su seguridad o la de otras personas.',
  },
  {
    icon: <IconFile />,
    tipo: 'Obligatorio',
    descripcion:
      'Cuando una autoridad legal competente (como un juez o médico) solicita que se brinde atención, en situaciones donde la ley lo requiere.',
  },
];

const TiposDeIngreso = () => {
  return (
    <Section id="ingreso" tone="800">
      <SectionHeading title="Tipos de" accent="Ingreso" />
      <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tiposDeIngreso.map((ingreso) => (
          <Card key={ingreso.tipo}>
            <CardIcon>{ingreso.icon}</CardIcon>
            <CardTitle>{ingreso.tipo}</CardTitle>
            <CardText>{ingreso.descripcion}</CardText>
          </Card>
        ))}
      </Stagger>
      <p className="mt-8 text-center text-sm text-blue-100">
        Con base en la NOM-028-SSA2-2009 para la prevención, tratamiento y control de las adicciones.
      </p>
    </Section>
  );
};

export default TiposDeIngreso;
