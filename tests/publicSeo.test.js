import test from 'node:test';
import assert from 'node:assert/strict';

// Missing normalization creates indexable duplicates; redirecting opaque paths would break assets or POSTs.
test('public path normalization preserves queries and opaque routes', async () => {
  const { canonicalPublicPath } = await import('../middleware/publicSeo.js');
  for (const [input, expected] of [
    ['/leistungen/', '/leistungen'], ['/ABOUT', '/about'], ['//kontakt///', '/kontakt'], ['/de', '/'],
    ['/blog/Scoll-Snapp-Galery-&-Zoom%E2%80%91on%E2%80%91View', '/blog/Scoll-Snapp-Galery-&-Zoom%E2%80%91on%E2%80%91View'],
    ['/images/LogoTransparent.webp', '/images/LogoTransparent.webp'], ['/admin/Page/', '/admin/Page/'], ['/api/Consent', '/api/Consent']
  ]) assert.equal(canonicalPublicPath(input), expected);
});

test('public SEO middleware redirects GET, preserves query, and never redirects POST', async () => {
  const { publicSeoMiddleware } = await import('../middleware/publicSeo.js');
  let redirect;
  const res = { redirect: (status, target) => { redirect = [status, target]; }, setHeader() {} };
  publicSeoMiddleware({ method: 'GET', originalUrl: '/ABOUT/?ref=Test', path: '/ABOUT/' }, res, () => {});
  assert.deepEqual(redirect, [301, '/about?ref=Test']);
  redirect = null;
  let continued = false;
  publicSeoMiddleware({ method: 'POST', originalUrl: '/ABOUT/', path: '/ABOUT/' }, res, () => { continued = true; });
  assert.equal(redirect, null);
  assert.equal(continued, true);
});

test('doppelte Schrägstriche in öffentlichen Routen behalten Suchparameter und lokale Ziele', async () => {
  const { publicSeoMiddleware } = await import('../middleware/publicSeo.js');
  for (const method of ['GET', 'HEAD']) {
    for (const [originalUrl, expected] of [
      ['//pakete?quelle=F%C3%BChrung&variante=1&variante=2', '/pakete?quelle=F%C3%BChrung&variante=1&variante=2'],
      ['/pakete//business', '/pakete/business'],
      ['///kontakt', '/kontakt'],
      ['/blog//Eintrag/', '/blog/Eintrag']
    ]) {
      let location;
      publicSeoMiddleware({ method, originalUrl }, {
        setHeader() {},
        redirect(status, target) { assert.equal(status, 301); location = target; }
      }, () => {});
      assert.equal(location, expected);
      assert.equal(new URL(location, 'https://kwd.test').origin, 'https://kwd.test');
    }
  }
  for (const originalUrl of ['//api/Consent/', '/pfad\\verzeichnis/', 'ohne/Anfang/']) {
    let continued = false;
    publicSeoMiddleware({ method: 'GET', originalUrl }, {
      setHeader() {}, redirect() { assert.fail('Eine nicht öffentliche oder ungültige Route soll nicht umgeleitet werden.'); }
    }, () => { continued = true; });
    assert.equal(continued, true);
  }
});

test('utility pages and untranslated districts emit noindex including static demo HTML', async () => {
  const { publicSeoMiddleware } = await import('../middleware/publicSeo.js');
  for (const path of ['/demo/cq-compare', '/booking', '/en/booking', '/en/booking/thankyou', '/return_policy', '/swipeandcook-support', '/en/webdesign-berlin/mitte']) {
    const headers = {};
    publicSeoMiddleware({ method: 'GET', path, originalUrl: path }, { setHeader: (k,v) => { headers[k] = v; }, redirect() {} }, () => {});
    assert.match(headers['X-Robots-Tag'] || '', /noindex/, path);
  }
});

test('alte Shop- und Kaufadressen führen in einem Schritt zur Paketübersicht', async () => {
  const { publicSeoMiddleware } = await import('../middleware/publicSeo.js');
  for (const originalUrl of ['/shop', '/SHOP/', '/shop/?alt=1', '/checkout/1', '/checkout/5/?billing=once']) {
    for (const method of ['GET', 'HEAD']) {
      const res = { redirect: (status, target) => assert.deepEqual([status, target], [301, '/pakete']) };
      publicSeoMiddleware({ method, originalUrl }, res, () => assert.fail(originalUrl));
    }
  }
  for (const originalUrl of ['/shop/cancel', '/shop/success?session_id=test', '/pakete']) {
    let continued = false;
    publicSeoMiddleware({ method: 'GET', originalUrl }, {}, () => { continued = true; });
    assert.ok(continued, originalUrl);
  }
});
