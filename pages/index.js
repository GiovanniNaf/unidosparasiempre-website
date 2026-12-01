import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import AcercaDe from '@/components/AcercaDe';
import TiposDeIngreso from '@/components/TiposdeIngreso';
import Services from '@/components/Services';
import ProgramaIntervencion from '@/components/Intervencion';
import ModalidadOnline from '@/components/ModOnline';
import Team from '@/components/Team';
import FraseCTA from '@/components/FraseCTA';
import Tests from '@/components/Tests';
import WhatsHappening from '@/components/WhatsHappening';
import Galeria from '@/components/Galeria';
import Contacto from '@/components/Contacto';
import ConoceMas from '@/components/ConoceMas';
import { getAllPosts } from '@/lib/blog';

export async function getStaticProps() {
  // Destacado primero, luego el resto; 3 artículos para la portada.
  const posts = getAllPosts();
  const ordered = [...posts.filter((p) => p.featured), ...posts.filter((p) => !p.featured)];
  return { props: { posts: ordered.slice(0, 3) } };
}

export default function Home({ posts }) {
  return (
    <Layout>
      <Hero />
      <AcercaDe />
      <TiposDeIngreso />
      <Services />
      <ProgramaIntervencion />
      <ModalidadOnline />
      <Team />
      <FraseCTA />
      <Tests />
      <ConoceMas posts={posts} />
      <WhatsHappening />
      <Galeria />
      <Contacto />
    </Layout>
  );
}
