import React from 'react';
import ButtonLink from '@/components/ui/ButtonLink';
import { Card, CardText, CardTitle } from '@/components/ui/Card';
import { Section, SectionHeading } from '@/components/ui/Section';
import { site } from '@/data/site';
import { Stagger } from '@/components/ui/Motion';

const ProgramaIntervencion = () => {
  return (
    <Section id="intervencion" tone="800">
      <SectionHeading title="Programa de" accent="Intervención en Crisis" />
      <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-8" stagger={0.15}>
        <Card padding="p-8 md:p-10">
          <CardTitle className="text-2xl">¿Qué es?</CardTitle>
          <CardText className="text-[17px]">
            Es un modelo de intervención para acercarse al adicto, ayudando a las familias a lograr que
            sus seres queridos venzan sus resistencias y acepten recibir tratamiento.
          </CardText>
          <CardText className="text-[17px]">
            Se realiza con un equipo multidisciplinario —familiares, amigos y miembros significativos de
            la comunidad— acompañados por un profesional en adicciones especialmente entrenado.
          </CardText>
        </Card>

        <Card padding="p-8 md:p-10">
          <CardTitle className="text-2xl">¿Cómo contratarlo?</CardTitle>
          <CardText className="text-[17px]">
            Llame a nuestra línea de ayuda. Estamos disponibles las 24 horas del día, los 7 días de la
            semana, para atender cualquier emergencia. Podemos ir a cualquier parte de la república.
          </CardText>
          <CardText className="text-[17px]">
            Los costos difieren de acuerdo con el presupuesto y el plan de intervención.
          </CardText>
          <div className="mt-auto pt-2">
            <ButtonLink href={site.phoneHref} size="md" shape="rounded-lg">
              Llamar a la línea de ayuda
            </ButtonLink>
          </div>
        </Card>
      </Stagger>
    </Section>
  );
};

export default ProgramaIntervencion;
