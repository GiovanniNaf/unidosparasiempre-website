import Link from 'next/link';

// Imagen con tratamiento "duotono" azul de la marca: unifica fotos de distinta
// calidad y recupera el color al pasar el mouse.
const CoverImage = ({ post, className = '' }) => (
  <Link
    href={`/Blog/${post.slug}`}
    tabIndex={-1}
    aria-hidden="true"
    className={`relative block overflow-hidden bg-blue-800 ${className}`}
  >
    {/* eslint-disable-next-line @next/next/no-img-element -- imágenes WebP locales ya optimizadas */}
    <img
      src={post.image}
      alt=""
      loading="lazy"
      className="absolute inset-0 w-full h-full object-cover grayscale contrast-110 transition duration-500 group-hover:grayscale-0 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-blue-700 mix-blend-multiply opacity-70 transition-opacity duration-500 group-hover:opacity-10" />
    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
    <span className="absolute top-4 left-4 bg-green-500 text-black font-bold px-3 py-1 rounded-full text-sm">
      {post.category}
    </span>
  </Link>
);

const Meta = ({ post }) => (
  <p className="text-sm text-gray-600">
    {post.dateLabel}
    {post.readTime && ` · ${post.readTime} de lectura`}
  </p>
);

const ReadMore = ({ post }) => (
  <Link
    href={`/Blog/${post.slug}`}
    className="mt-auto pt-1 font-bold text-blue-600 hover:text-blue-700 transition-colors"
    aria-label={`Leer más: ${post.title}`}
  >
    Leer más →
  </Link>
);

const cardBase =
  'group flex h-full overflow-hidden bg-white rounded-2xl border-t-4 border-green-500 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300';

const BlogCard = ({ post, featured = false }) => {
  if (featured) {
    return (
      <article className={`${cardBase} flex-col md:flex-row`}>
        <CoverImage post={post} className="aspect-[16/10] md:aspect-auto md:w-1/2 md:min-h-[360px]" />
        <div className="flex flex-col gap-4 p-7 md:p-10 md:w-1/2">
          <span className="text-sm font-bold tracking-widest uppercase text-blue-600">Artículo destacado</span>
          <h2 className="text-2xl md:text-3xl font-extrabold leading-tight text-gray-800">
            <Link href={`/Blog/${post.slug}`} className="hover:text-blue-700 transition-colors">
              {post.title}
            </Link>
          </h2>
          <Meta post={post} />
          <p className="text-[17px] leading-relaxed text-gray-600">{post.excerpt}</p>
          <ReadMore post={post} />
        </div>
      </article>
    );
  }

  return (
    <article className={`${cardBase} flex-col`}>
      <CoverImage post={post} className="aspect-[16/10]" />
      <div className="flex flex-col flex-1 gap-3 p-6">
        <Meta post={post} />
        <h3 className="text-xl font-bold text-gray-800">
          <Link href={`/Blog/${post.slug}`} className="hover:text-blue-700 transition-colors">
            {post.title}
          </Link>
        </h3>
        <p className="text-gray-600 leading-relaxed">{post.excerpt}</p>
        <ReadMore post={post} />
      </div>
    </article>
  );
};

export default BlogCard;
