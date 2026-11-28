import { getReferenceProjectBySlug, referenceProjects } from '../data/referenceProjects.js';

const overviewDescription = 'Drei Berliner Webdesign-Projekte im Detail. Sieh den Relaunch von TM Sauber & Mehr im Vorher-Nachher-Vergleich sowie Websites für Café und Filmfestival.';

function baseUrlFrom(res) {
  return (res.locals.canonicalBaseUrl || process.env.CANONICAL_BASE_URL || 'https://www.komplettwebdesign.de').replace(/\/$/, '');
}

function absoluteUrl(baseUrl, pathOrUrl) {
  if (!pathOrUrl) return '';
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${baseUrl}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

function overviewStructuredData(baseUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Referenzen',
    description: overviewDescription,
    url: `${baseUrl}/referenzen`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: referenceProjects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.name,
        url: `${baseUrl}/referenzen/${project.slug}`
      }))
    }
  };
}

function detailStructuredData(project, baseUrl, canonicalUrl) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.name,
      headline: project.title,
      description: project.metaDescription,
      url: canonicalUrl,
      image: absoluteUrl(baseUrl, project.image),
      about: project.industry,
      creator: { '@id': `${baseUrl}/#organization` },
      ...(project.liveUrl ? { sameAs: project.liveUrl } : {})
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Startseite',
          item: `${baseUrl}/`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Referenzen',
          item: `${baseUrl}/referenzen`
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: project.name,
          item: canonicalUrl
        }
      ]
    }
  ];
}

export function listReferences(req, res) {
  const baseUrl = baseUrlFrom(res);

  res.render('references/index', {
    title: 'Webdesign-Referenzen aus Berlin | Komplett Webdesign',
    description: overviewDescription,
    canonicalUrl: `${baseUrl}/referenzen`,
    structuredDataBlocks: overviewStructuredData(baseUrl),
    projects: referenceProjects
  });
}

export function showReference(req, res) {
  const project = getReferenceProjectBySlug(req.params.slug);
  if (!project) return res.status(404).send('Referenz nicht gefunden');

  const baseUrl = baseUrlFrom(res);
  const canonicalUrl = `${baseUrl}/referenzen/${project.slug}`;

  return res.render('references/show', {
    title: project.metaTitle || project.title,
    description: project.metaDescription,
    canonicalUrl,
    structuredDataBlocks: detailStructuredData(project, baseUrl, canonicalUrl),
    project,
    otherProjects: referenceProjects.filter((item) => item.slug !== project.slug)
  });
}
