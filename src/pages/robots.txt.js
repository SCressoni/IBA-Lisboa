// Só conta quando o site estiver na raiz de um domínio próprio; em github.io/IBA-Lisboa os motores de pesquisa não o leem.
export const GET = ({ site }) => {
  const raiz = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', raiz)}\n`);
};
