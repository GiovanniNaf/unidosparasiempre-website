import BlogCard from '@/components/BlogCard';
import ButtonLink from '@/components/ui/ButtonLink';
import { Reveal, Stagger } from '@/components/ui/Motion';
import { Section, SectionHeading } from '@/components/ui/Section';

// "Conoce más del tema": artículos recientes del blog en la portada.
// Recibe los posts desde getStaticProps de pages/index.js.
const ConoceMas = ({ posts }) => {
  if (!posts?.length) return null;

  return (
    <Section id="blog" tone="900">
      <SectionHeading
        title="Conoce más"
        accent="del tema"
        subtitle="Información clara sobre adicciones, codependencia y recuperación, escrita por nuestro equipo."
      />
      <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </Stagger>
      <Reveal className="mt-12 text-center">
        <ButtonLink href="/Blog" variant="yellow">
          Ver todos los artículos <span aria-hidden="true">→</span>
        </ButtonLink>
      </Reveal>
    </Section>
  );
};

export default ConoceMas;
