import ButtonLink from '@/components/ui/ButtonLink';
import { site } from '@/data/site';
import { Reveal } from '@/components/ui/Motion';

const FraseCTA = () => {
  return (
    <section className="bg-blue-700 px-6 py-[88px] text-center">
      <Reveal className="max-w-4xl mx-auto flex flex-col items-center gap-7">
        <p className="text-3xl md:text-5xl font-extrabold leading-tight text-white">
          “Pedir ayuda es el inicio de <span className="text-yellow-400">nuestra recuperación</span>.”
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <ButtonLink href={site.phoneHref}>Llamar: {site.phone}</ButtonLink>
          <ButtonLink href={site.whatsappHref} variant="yellow">
            Escribir por WhatsApp
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
};

export default FraseCTA;
