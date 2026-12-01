import { motion } from 'framer-motion';
import ButtonLink from '@/components/ui/ButtonLink';
import { IconChat, IconPhone } from '@/components/ui/Icons';
import { EASE } from '@/components/ui/Motion';
import { site } from '@/data/site';

// Entrada escalonada del contenido del hero al cargar la página.
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const Hero = () => {
  return (
    <section id="inicio" className="relative overflow-hidden">
      {/* Fondo con un acercamiento lento (efecto "Ken Burns") */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/BANNER.jpg')" }}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: EASE }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-700/90 via-blue-700/55 to-blue-700/25" />

      <div className="relative z-10 min-h-[580px] flex items-center justify-center px-6 pt-24 pb-36 text-center text-white">
        <motion.div
          className="max-w-3xl flex flex-col items-center gap-5"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.span
            variants={item}
            className="px-4 py-2 rounded-full border border-white/35 bg-white/15 text-sm font-bold tracking-widest uppercase backdrop-blur-sm"
          >
            Centro integral para las adicciones
          </motion.span>
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-[68px] font-extrabold leading-none tracking-tight"
          >
            Unidos Para Siempre
          </motion.h1>
          <motion.p variants={item} className="max-w-2xl text-lg sm:text-xl leading-relaxed text-blue-50">
            Centro de Rehabilitación especializado en la recuperación de adicciones. Estamos aquí para
            ayudarte a comenzar una nueva vida.
          </motion.p>
          <motion.div variants={item} className="mt-2 flex flex-wrap justify-center gap-4">
            <ButtonLink href={site.phoneHref}>
              <IconPhone className="w-5 h-5" />
              Línea de ayuda
            </ButtonLink>
            <ButtonLink href={site.whatsappHref} variant="yellow">
              <IconChat className="w-5 h-5" />
              Más información
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
