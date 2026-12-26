import { Router } from 'express';
import locales from '../data/zinnenwacht.json' with { type: 'json' };

// Diese Seiten werden direkt aus dem App Store aufgerufen. Sie brauchen
// weder eine Sitzung noch Datenbankzugriffe, Marketing- oder Analyseskripte.
const router = Router();
const origin = 'https://www.komplettwebdesign.de';
const languages = Object.keys(locales);

function address(language, page) {
  const name = page === 'support' ? 'support' : language === 'de' ? 'datenschutz' : 'privacy';
  return '/zinnenwacht/' + (language === 'de' ? '' : language + '/') + name;
}

router.get('/', (_req, res) => res.redirect(302, address('de', 'support')));
for (const language of languages) {
  const copy = locales[language];
  for (const page of ['support', 'privacy']) {
    const current = address(language, page);
    const alternatives = languages.map(code => ({
      code, label: locales[code].name, path: address(code, page)
    }));
    router.get(current.slice('/zinnenwacht'.length), (_req, res) => {
      res.set({
        'Cache-Control': 'public, max-age=300, must-revalidate',
        'Content-Language': language,
        'X-Robots-Tag': 'noindex, follow',
        'Referrer-Policy': 'no-referrer',
        'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
      });
      res.render('static/zinnenwacht', {
        copy, language, page, alternatives, origin, current,
        supportPath: address(language, 'support'),
        privacyPath: address(language, 'privacy'),
        email: 'kontakt.towerdefense@komplettwebdesign.de'
      });
    });
  }
}
export default router;
