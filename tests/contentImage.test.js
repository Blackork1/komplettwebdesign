import test from 'node:test';
import assert from 'node:assert/strict';

test('known guide assets use compressed responsive WebP with intrinsic dimensions', async () => {
  const { contentImage } = await import('../helpers/contentImage.js');
  for (const source of ['/images/ratgeber/Kosten.png', '/images/ratgeber/website-kosten-berlin.webp']) {
    const image = contentImage(source);
    assert.equal(image.src, '/images/ratgeber/Kosten.webp');
    assert.equal(image.width, 1200);
    assert.equal(image.height, 900);
    assert.equal(image.srcset, '/images/ratgeber/Kosten-600.webp 600w, /images/ratgeber/Kosten.webp 1200w');
  }
});

test('Cloudinary variants use automatic format and quality without changing unrelated or signed URLs', async () => {
  const { contentImage } = await import('../helpers/contentImage.js');
  const image = contentImage('https://res.cloudinary.com/example/image/upload/v123/photo.jpg');
  assert.match(image.src, /upload\/f_auto,q_auto,w_1200\//);
  assert.match(image.srcset, /w_600\/v123\/photo.jpg 600w/);
  assert.equal(contentImage('https://example.com/photo.jpg').srcset, '');
  const transformed = 'https://res.cloudinary.com/example/image/upload/c_fill,w_800/v123/photo.jpg';
  assert.equal(contentImage(transformed).src, transformed);
  assert.equal(contentImage(transformed).srcset, '');
  const signed = 'https://res.cloudinary.com/example/image/upload/s--signature--/v123/photo.jpg';
  assert.equal(contentImage(signed).src, signed);
});

test('das Artikelbild behält sein gemessenes Hochformat auf der Karte und wird nicht hochskaliert', async () => {
  const { renderFile } = await import('ejs');
  const { load } = await import('cheerio');
  const { fileURLToPath } = await import('node:url');
  const { contentImage } = await import('../helpers/contentImage.js');
  const source = 'https://res.cloudinary.com/dvd2cd2be/image/upload/v1757959183/blog_images/s5b7lec4arxyzxn6owq3.webp';
  const card = fileURLToPath(new URL('../views/blog/partials/post-card.ejs', import.meta.url));
  const image = load(await renderFile(card, { post: { title: 'Artikel', slug: 'artikel', image_url: source }, contentImage }))('img');
  assert.equal(image.attr('width'), '405');
  assert.equal(image.attr('height'), '720');
  assert.equal(image.attr('srcset'), image.attr('src') + ' 405w');
  assert.equal(image.attr('loading'), 'lazy');
  assert.equal(contentImage(source.replace('v1757959183', 'v1757959184')).width, undefined);
});

test('der Artikeltext ergänzt bekannte Originalmaße auch bei schon beschrifteten Bildern', async () => {
  const { ensureContentImageAlt } = await import('../services/blogPostPresentationService.js');
  const { load } = await import('cheerio');
  const src = 'https://res.cloudinary.com/dvd2cd2be/image/upload/v1756650496/admin_gallery/sbjnycvmfh90bx9r6nsm.webp';
  const html = ensureContentImageAlt('<img src="' + src + '" alt="A"><img src="https://example.org/b.jpg" alt="">');
  const images = load(html)('img');
  assert.equal(images.eq(0).attr('width'), '960');
  assert.equal(images.eq(0).attr('height'), '540');
  assert.equal(images.eq(1).attr('width'), undefined);
  assert.equal(images.eq(1).attr('alt'), '');
});
