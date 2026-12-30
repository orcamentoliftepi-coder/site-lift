// Worker do site LIFT: serve os arquivos estáticos e responde /api/ca/<número>,
// que confere no consultaca.com se o C.A. existe (o navegador não pode consultar direto por causa do CORS).
// C.A. inexistente: o consultaca redireciona para a página inicial. Existente: título "CA <número> - ...".
const json = (obj, cache) => new Response(JSON.stringify(obj), {
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache || 'no-store' }
});

async function confereCA(n) {
  const r = await fetch('https://consultaca.com/' + n, {
    redirect: 'manual',
    headers: { 'user-agent': 'Mozilla/5.0 (compatible; LIFT-EPI-site)', 'accept': 'text/html' },
    cf: { cacheTtl: 86400, cacheEverything: true }
  });
  if (r.status >= 300 && r.status < 400) return false;      // redirecionou para a home = não existe
  if (r.status === 404) return false;
  if (r.status !== 200) return null;                          // fora do ar / bloqueio: não sabemos
  const html = await r.text();
  const t = (html.match(/<title[^>]*>([^<]*)<\/title>/i) || [])[1] || '';
  if (new RegExp('^\\s*CA\\s*' + n + '\\b', 'i').test(t)) return true;
  if (/Portal de Consulta/i.test(t)) return false;            // caiu na home
  return null;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    // www.liftepi.com.br -> liftepi.com.br (301), para o Google indexar um endereço só
    if (url.hostname === 'www.liftepi.com.br') {
      url.hostname = 'liftepi.com.br';
      return Response.redirect(url.toString(), 301);
    }
    const m = url.pathname.match(/^\/api\/ca\/(\d{1,7})\/?$/);
    if (m) {
      const n = String(parseInt(m[1], 10));
      try {
        const existe = await confereCA(n);
        return json({ ca: n, existe }, existe === null ? 'no-store' : 'public, max-age=86400');
      } catch (e) {
        return json({ ca: n, existe: null });
      }
    }
    if (url.pathname.startsWith('/api/')) return json({ erro: 'não encontrado' });
    return env.ASSETS.fetch(req);
  }
};
