import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import ButtonLink from '@/components/ui/ButtonLink';
import { IconClose, IconMenu } from '@/components/ui/Icons';
import { EASE } from '@/components/ui/Motion';
import { site } from '@/data/site';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/#acerca', label: 'Nosotros' },
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#equipo', label: 'Equipo' },
  { href: '/#tests', label: 'Tests' },
  { href: '/Blog', label: 'Blog' },
  { href: '/#contacto', label: 'Contacto' },
];

// Logo en una insignia blanca: sus letras son azul marino y no se leerían
// directamente sobre el azul del header.
export const Logo = ({ className = 'h-16' }) => (
  <span className={`inline-flex items-center rounded-2xl bg-white p-1 shadow-md ${className}`}>
    {/* eslint-disable-next-line @next/next/no-img-element -- logo pequeño en WebP */}
    <img src="/images/logo-ups.webp" alt={site.name} width={293} height={321} className="h-full w-auto" />
  </span>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Franja de urgencias */}
      <div className="bg-white px-6 py-3 text-center text-[15px] font-semibold text-blue-900 flex flex-wrap justify-center gap-x-6 gap-y-1">
        <span>Urgencias las 24 horas, los 365 días del año</span>
        <a href={site.phoneHref} className="font-extrabold text-blue-700 hover:text-blue-900">
          Línea de ayuda: {site.phone}
        </a>
      </div>

      <header
        className={`sticky top-0 z-50 text-white transition-[background-color,box-shadow] duration-300 ${
          scrolled ? 'bg-blue-700/95 backdrop-blur shadow-lg shadow-blue-950/30' : 'bg-blue-700'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex h-20 items-center justify-between gap-4">
            <Link href="/" onClick={closeMenu} className="transition-transform duration-300 hover:scale-105">
              <Logo />
            </Link>

            {/* Navegación desktop */}
            <nav className="hidden lg:block" aria-label="Principal">
              <ul className="flex gap-7 font-medium">
                {navLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="relative py-1 hover:text-yellow-200 transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-yellow-200 after:transition-transform after:duration-300 hover:after:scale-x-100"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden lg:block">
              <ButtonLink href="/#contacto" size="md" shape="rounded-lg">
                Contáctanos
              </ButtonLink>
            </div>

            {/* Botón de menú móvil */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg hover:bg-blue-600 transition-colors"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
              aria-controls="menu-movil"
            >
              {isMenuOpen ? <IconClose className="w-6 h-6" /> : <IconMenu className="w-6 h-6" />}
            </button>
          </div>

          {/* Menú móvil (se despliega con animación) */}
          <AnimatePresence initial={false}>
            {isMenuOpen && (
              <motion.div
                id="menu-movil"
                key="menu-movil"
                className="lg:hidden overflow-hidden border-t border-blue-600"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <nav className="py-4" aria-label="Principal (móvil)">
                  <ul className="space-y-1">
                    {navLinks.map(({ href, label }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          onClick={closeMenu}
                          className="block py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                    <li className="px-4 pt-3">
                      <ButtonLink href="/#contacto" size="md" shape="rounded-lg" className="w-full" onClick={closeMenu}>
                        Contáctanos
                      </ButtonLink>
                    </li>
                  </ul>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
};

export default Header;
