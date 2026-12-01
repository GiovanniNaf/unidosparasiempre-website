// Sistema de tarjetas "blanca con acento".
// Uso típico:
//   <Card>
//     <CardIcon><IconUsers /></CardIcon>
//     <CardTitle>Terapias Familiares</CardTitle>
//     <CardText>…</CardText>
//     <CardLink href="…">Más información →</CardLink>
//   </Card>
import Link from 'next/link';

const isExternal = (href) => /^https?:\/\//.test(href);

export function Card({ children, className = '', padding = 'p-8' }) {
  return (
    <div
      className={`group flex h-full flex-col gap-4 bg-white rounded-2xl border-t-4 border-green-500 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

export function CardIcon({ children, size = 'md' }) {
  const dims = size === 'sm' ? 'w-14 h-14' : 'w-16 h-16';
  return (
    <div
      className={`${dims} shrink-0 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300`}
    >
      {children}
    </div>
  );
}

export function CardBar() {
  return (
    <div className="h-1 w-12 rounded-full bg-blue-500 group-hover:w-[72px] transition-all duration-300" />
  );
}

export function CardTitle({ children, bar = true, className = 'text-xl' }) {
  return (
    <>
      <h3 className={`font-bold text-gray-800 ${className}`}>{children}</h3>
      {bar && <CardBar />}
    </>
  );
}

export function CardText({ children, className = '' }) {
  return <p className={`text-base leading-relaxed text-gray-600 ${className}`}>{children}</p>;
}

export function CardLink({ href, children }) {
  const className = 'mt-auto font-bold text-blue-600 hover:text-blue-700 transition-colors';
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  if (href.startsWith('tel:')) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
