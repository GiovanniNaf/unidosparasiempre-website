// Botones CTA de la marca: verde ↔ amarillo al pasar el mouse.
import Link from 'next/link';

const variants = {
  green: 'bg-green-500 hover:bg-yellow-400',
  yellow: 'bg-yellow-400 hover:bg-green-500',
};

const sizes = {
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  xl: 'px-9 py-4 text-xl',
};

export default function ButtonLink({
  href,
  children,
  variant = 'green',
  size = 'lg',
  shape = 'rounded-full',
  className = '',
  onClick,
}) {
  const classes = `inline-flex items-center justify-center gap-2 min-h-[44px] font-bold text-black transition duration-300 transform hover:scale-105 ${variants[variant]} ${sizes[size]} ${shape} ${className}`;

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }
  if (href.startsWith('tel:')) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
