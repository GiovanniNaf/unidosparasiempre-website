import { useEffect, useRef } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { MotionConfig, motion } from 'framer-motion';
import '@/styles/globals.css';

export default function App({ Component, pageProps }) {
  const router = useRouter();
  // La primera carga se muestra de inmediato (mejor rendimiento y sin pantalla
  // en blanco); el fundido solo se aplica al navegar entre páginas.
  const firstRender = useRef(true);
  useEffect(() => {
    firstRender.current = false;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Unidos Para Siempre | Centro de Rehabilitación</title>
        <meta
          name="description"
          content="Centro de Rehabilitación especializado en la recuperación de adicciones. Urgencias las 24 horas, los 365 días del año."
          key="description"
        />
      </Head>
      <motion.div
        key={router.pathname + JSON.stringify(router.query)}
        initial={firstRender.current ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <Component {...pageProps} />
      </motion.div>
    </MotionConfig>
  );
}
