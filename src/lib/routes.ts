const EXACT_ROUTE_PAIRS: ReadonlyArray<readonly [es: string, en: string]> = [
  ["/", "/en/"],
  ["/servicios/", "/en/services/"],
  ["/servicios/sistemas-gestion-erp/", "/en/services/erp-systems/"],
  ["/servicios/sistemas-gestion-ventas/", "/en/services/sales-management-systems/"],
  ["/servicios/landing-pages/", "/en/services/landing-pages/"],
  ["/servicios/automatizacion-ia/", "/en/services/ai-automation/"],
  ["/nosotros/", "/en/about/"],
  ["/proyectos/", "/en/projects/"],
  ["/contacto/", "/en/contact/"],
  ["/privacidad/", "/en/privacy/"],
  ["/diagnostico/", "/en/diagnostico/"],
];

const ROUTE_LOOKUP = new Map<string, { es: string; en: string }>();
for (const [es, en] of EXACT_ROUTE_PAIRS) {
  const pair = { es, en };
  ROUTE_LOOKUP.set(es, pair);
  ROUTE_LOOKUP.set(en, pair);
}

function normalizePathname(rawPathname: string): string {
  const withLeading = rawPathname.startsWith("/") ? rawPathname : `/${rawPathname}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

/**
 * Resolves the canonical ES and EN pathnames for any localized page.
 * Maps every static route, service slug pair, and project detail slug
 * bidirectionally so neither hreflang links nor the navbar language
 * switcher can emit 404 URLs.
 */
export function getAlternatePaths(rawPathname: string): { es: string; en: string } {
  const pathname = normalizePathname(rawPathname);

  const exact = ROUTE_LOOKUP.get(pathname);
  if (exact) return exact;

  const esProjectMatch = pathname.match(/^\/proyectos\/([^/]+)\/$/);
  if (esProjectMatch) {
    const slug = esProjectMatch[1];
    return {
      es: `/proyectos/${slug}/`,
      en: `/en/projects/${slug}/`,
    };
  }

  const enProjectMatch = pathname.match(/^\/en\/projects\/([^/]+)\/$/);
  if (enProjectMatch) {
    const slug = enProjectMatch[1];
    return {
      es: `/proyectos/${slug}/`,
      en: `/en/projects/${slug}/`,
    };
  }

  return { es: "/", en: "/en/" };
}

/**
 * Target hrefs for the navbar ES/EN language switcher.
 * Contact routes include `#formulario` so visitors land directly on the form.
 */
export function getSwitcherLinks(rawPathname: string): { es: string; en: string } {
  const { es, en } = getAlternatePaths(rawPathname);
  return {
    es: es === "/contacto/" ? `${es}#formulario` : es,
    en: en === "/en/contact/" ? `${en}#formulario` : en,
  };
}
