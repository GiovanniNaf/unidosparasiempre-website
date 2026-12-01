// Animaciones de aparición al hacer scroll (framer-motion).
// - <Reveal>: un bloque que aparece subiendo suavemente.
// - <Stagger>: contenedor (p. ej. una cuadrícula) cuyos hijos aparecen en cascada.
// Respetan "reducir movimiento" del sistema (MotionConfig en pages/_app.js).
import { Children } from 'react';
import { motion } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1];

const viewport = { once: true, amount: 0.15 };

export function Reveal({ children, className = '', delay = 0, y = 28, as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

const container = (stagger) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger } },
});

const item = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

// Cada hijo se envuelve en un elemento animado con `h-full`, para que las
// tarjetas sigan ocupando toda la altura de su celda en la cuadrícula.
export function Stagger({ children, className = '', stagger = 0.09, itemClassName = 'h-full' }) {
  return (
    <motion.div
      className={className}
      variants={container(stagger)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {Children.map(children, (child) =>
        child ? (
          <motion.div variants={item} className={itemClassName}>
            {child}
          </motion.div>
        ) : null
      )}
    </motion.div>
  );
}
