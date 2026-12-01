// URLs del sitio anterior (Wix) → páginas nuevas, para no perder enlaces
// compartidos ni posiciones en Google al cambiar el dominio.
// Ojo: las redirecciones de Next.js NO distinguen mayúsculas; no agregues
// '/blog' → '/Blog' (crea un bucle infinito).
const wixRedirects = [
  ['/post/qué-es-la-adicción-a-las-drogas', '/Blog/que-es-la-adiccion-a-las-drogas'],
  ['/post/qué-es-la-codependencia', '/Blog/que-es-la-codependencia'],
  ['/post/drogas-y-alcohol', '/Blog/que-son-las-drogas-y-el-alcohol'],
  ['/post/drogas', '/Blog/como-saber-si-un-ser-querido-consume-drogas'],
  ['/post/síndrome-de-abstinencia', '/Blog/sindrome-de-abstinencia'],
  ['/post/personalidad-adictiva', '/Blog/personalidad-adictiva'],
  ['/post/test-de-codependencia', '/Tests/codependencia'],
  ['/post/test-de-detección-de-consumo-de-drogas', '/Tests/consumo-de-drogas'],
  ['/conectadic', '/#online'],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return wixRedirects.flatMap(([source, destination]) => {
      const encoded = encodeURI(source);
      const sources = encoded === source ? [source] : [source, encoded];
      return sources.map((s) => ({ source: s, destination, permanent: true }));
    });
  },
};

export default nextConfig;
