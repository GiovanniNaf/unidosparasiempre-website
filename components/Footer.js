import Link from 'next/link';
import { Logo } from '@/components/Header';
import { site } from '@/data/site';

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white pt-16 pb-7">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/25">
          <div className="flex flex-col gap-3">
            <Link href="/" className="self-start">
              <Logo className="h-20" />
            </Link>
            <p className="text-[15px] leading-relaxed text-blue-50">
              Centro integral para las adicciones. Tratamiento y prevención con {site.yearsOfService} años
              de experiencia.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 text-[15px]">
            <span className="text-sm font-extrabold tracking-wider uppercase">Contacto</span>
            <a href={site.phoneHref} className="hover:text-yellow-200 transition-colors">
              Línea de ayuda: {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-200 transition-colors"
            >
              WhatsApp: {site.whatsapp}
            </a>
            <span className="leading-normal text-blue-50">{site.address}</span>
          </div>

          <div className="flex flex-col gap-2.5 text-[15px]">
            <span className="text-sm font-extrabold tracking-wider uppercase">Enlaces</span>
            <Link href="/#servicios" className="hover:text-yellow-200 transition-colors">
              Servicios
            </Link>
            <Link href="/#equipo" className="hover:text-yellow-200 transition-colors">
              Equipo clínico
            </Link>
            <Link href="/Blog" className="hover:text-yellow-200 transition-colors">
              Blog
            </Link>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-200 transition-colors"
            >
              Facebook
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-blue-50">
          &copy; {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
