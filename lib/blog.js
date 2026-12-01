// Lectura de artículos del blog desde content/blog/*.html.
// Cada archivo tiene un frontmatter YAML (title, excerpt, date, author,
// readTime, category, image) seguido del HTML del artículo.
// Solo se usa en getStaticProps / getStaticPaths (lado servidor).
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

const formatDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

const readPost = (slug) => {
  const file = fs.readFileSync(path.join(BLOG_DIR, `${slug}.html`), 'utf8');
  const { data, content } = matter(file);
  return {
    slug,
    title: data.title,
    excerpt: data.excerpt ?? '',
    date: data.date,
    dateLabel: formatDate(data.date),
    author: data.author ?? null,
    readTime: data.readTime ?? null,
    category: data.category ?? 'Blog',
    image: data.image,
    featured: Boolean(data.featured),
    content,
  };
};

export const getPostSlugs = () =>
  fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.html'))
    .map((file) => file.replace(/\.html$/, ''));

// Lista sin el HTML completo (para listados).
export const getAllPosts = () =>
  getPostSlugs()
    .map((slug) => {
      const { content, ...post } = readPost(slug);
      return post;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'es'));

export const getPostBySlug = (slug) => (getPostSlugs().includes(slug) ? readPost(slug) : null);
