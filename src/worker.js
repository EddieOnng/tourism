/**
 * Cloudflare Worker entry point.
 *
 * Serves the static site from ./dist (declared as [assets] in wrangler.toml)
 * and handles the inquiry form endpoint at POST /api/inquiry.
 *
 * Static assets are served first by the platform; this Worker runs for
 * /api/* and for anything that does not match a file in ./dist
 * (unknown paths fall through to the 404 page).
 */
import { handleInquiry } from './inquiry.js';

function jsonResponse(body, status = 404) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';

    if (path === '/api/inquiry') {
      return handleInquiry(request, env);
    }

    if (path.startsWith('/api/')) {
      return jsonResponse({ ok: false, error: 'not_found' });
    }

    // Permanent redirects for retired page URLs (path is already slash-trimmed).
    // Kept in sync with buildRedirects() in build.mjs (the _redirects file is
    // the primary mechanism; this map covers requests that reach the Worker).
    const legacyPairs = [
      ['independence-and-pricing', 'independence'],
      ['pricing', 'independence'],
      ['about-us', 'about'],
      ['contact-us', 'contact'],
      ['clinical-updates', 'guides/updates'],
      ['guides/clinical-updates', 'guides/updates'],
      ['privacy', 'legal/privacy'],
      ['terms', 'legal/terms'],
      ['disclaimer', 'legal/disclaimer'],
      ['cookies', 'legal/cookies'],
      ['hospital-network', 'cities'],
      ['case-notes', 'guides/cases'],
      ['guides/case-notes', 'guides/cases']
    ];
    const legacy = {};
    for (const [from, to] of legacyPairs) {
      legacy['/' + from] = '/' + to + '/';
      legacy['/zh/' + from] = '/zh/' + to + '/';
      legacy['/es/' + from] = '/es/' + to + '/';
    }
    if (legacy[path]) {
      return Response.redirect(url.origin + legacy[path] + url.search, 301);
    }

    // Everything else: static assets (includes the 404 page via not_found_handling)
    if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Static assets are not bound (env.ASSETS missing).', {
      status: 500,
      headers: { 'content-type': 'text/plain; charset=utf-8' }
    });
  }
};
