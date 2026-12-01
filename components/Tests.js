import { Card, CardIcon, CardLink, CardText, CardTitle } from '@/components/ui/Card';
import { IconClipboard } from '@/components/ui/Icons';
import { Section, SectionHeading } from '@/components/ui/Section';
import { tests as interactiveTests } from '@/data/tests';
import { Stagger } from '@/components/ui/Motion';

const tests = interactiveTests.map((test) => ({
  title: test.title,
  description: test.description,
  href: `/Tests/${test.slug}`,
}));

const Tests = () => {
  return (
    <Section id="tests" tone="800">
      <SectionHeading
        title="Haz un"
        accent="Test"
        subtitle="Herramientas de orientación para identificar señales de alerta. No sustituyen una valoración profesional."
      />
      <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tests.map((test) => (
          <Card key={test.href}>
            <CardIcon>
              <IconClipboard />
            </CardIcon>
            <CardTitle>{test.title}</CardTitle>
            <CardText>{test.description}</CardText>
            <CardLink href={test.href}>Realizar test →</CardLink>
          </Card>
        ))}
      </Stagger>
    </Section>
  );
};

export default Tests;
