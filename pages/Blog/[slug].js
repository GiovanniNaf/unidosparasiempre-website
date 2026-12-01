import Head from 'next/head';
import Link from 'next/link';
import BlogCard from '@/components/BlogCard';
import Layout from '@/components/Layout';
import ButtonLink from '@/components/ui/ButtonLink';
import { getAllPosts, getPostBySlug, getPostSlugs } from '@/lib/blog';
import { site } from '@/data/site';
import { Reveal, Stagger } from '@/components/ui/Motion';

export async function getStaticPaths() {
  return {
    paths: getPostSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) return { notFound: true };
  const related = getAllPosts()
    .filter((other) => other.slug !== post.slug)
    .slice(0, 3);
  return { props: { post, related } };
}

const BlogPost = ({ post, related }) => {
  const meta = [post.author, post.dateLabel, post.readTime && `${post.readTime} de lectura`]
    .filter(Boolean)
    .join(' · ');

  return (
    <Layout>
      <Head>
        <title>{`${post.title} | Unidos Para Siempre`}</title>
        <meta name="description" content={post.excerpt} key="description" />
      </Head>

      {/* Encabezado */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute w-96 h-96 -top-48 -left-32 bg-green-500 rounded-full mix-blend-multiply blur-3xl opacity-25" />
          <div className="absolute w-96 h-96 top-10 -right-40 bg-blue-400 rounded-full mix-blend-multiply blur-3xl opacity-30" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 pt-20 pb-36 text-center text-white">
          <span className="inline-block bg-green-500 text-black font-bold px-3 py-1 rounded-full text-sm">
            {post.category}
          </span>
          <h1 className="mt-5 text-4xl md:text-5xl font-extrabold leading-tight">{post.title}</h1>
          <p className="mt-4 text-blue-100">{meta}</p>
        </div>
      </section>

      {/* Contenido */}
      <section className="bg-blue-900 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Reveal y={40} className="-mt-24 relative">
            <article className="bg-white rounded-2xl border-t-4 border-green-500 shadow-xl p-6 sm:p-10">
              <div className="post-content" dangerouslySetInnerHTML={{ __html: post.content }} />
            </article>
          </Reveal>

          {/* Llamado a la acción */}
          <Reveal className="mt-10 rounded-2xl bg-blue-700 p-8 text-center text-white">
            <p className="text-2xl font-extrabold">¿Tú o un ser querido necesitan ayuda?</p>
            <p className="mt-2 text-blue-100">Te atendemos las 24 horas, los 365 días del año.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <ButtonLink href={site.phoneHref} size="md">
                Llamar: {site.phone}
              </ButtonLink>
              <ButtonLink href={site.whatsappHref} variant="yellow" size="md">
                Escribir por WhatsApp
              </ButtonLink>
            </div>
          </Reveal>

          <div className="mt-8 text-center">
            <Link href="/Blog" className="font-bold text-green-400 hover:text-green-300 transition-colors">
              ← Volver al blog
            </Link>
          </div>
        </div>

        {related.length > 0 && (
          <div className="max-w-7xl mx-auto px-6 mt-16">
            <h2 className="mb-8 text-center text-3xl font-extrabold text-white">
              Otros <span className="text-green-400">artículos</span>
            </h2>
            <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((other) => (
                <BlogCard key={other.slug} post={other} />
              ))}
            </Stagger>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default BlogPost;
