import Head from 'next/head';
import BlogCard from '@/components/BlogCard';
import Layout from '@/components/Layout';
import { Section, SectionHeading } from '@/components/ui/Section';
import { getAllPosts } from '@/lib/blog';
import { Reveal, Stagger } from '@/components/ui/Motion';

export async function getStaticProps() {
  return { props: { posts: getAllPosts() } };
}

const BlogIndex = ({ posts }) => {
  const featured = posts.find((post) => post.featured) ?? null;
  const rest = posts.filter((post) => post !== featured);

  return (
    <Layout>
      <Head>
        <title>Blog | Unidos Para Siempre</title>
        <meta
          name="description"
          content="Artículos sobre adicciones, codependencia y recuperación del equipo de Unidos Para Siempre."
          key="description"
        />
      </Head>
      <Section tone="900">
        <SectionHeading
          title="Nuestro"
          accent="Blog"
          subtitle="Artículos, consejos y experiencias para apoyarte en tu camino hacia la recuperación."
        />
        {featured && (
          <Reveal className="mb-10">
            <BlogCard post={featured} featured />
          </Reveal>
        )}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </Stagger>
      </Section>
    </Layout>
  );
};

export default BlogIndex;
