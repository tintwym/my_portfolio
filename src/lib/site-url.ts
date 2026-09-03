function parseUrl(value: string): URL | null {
  try {
    const normalized = value.includes('://') ? value : `https://${value}`;
    return new URL(normalized.replace(/\/+$/, ''));
  } catch {
    return null;
  }
}

export function getSiteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    const url = parseUrl(configured);
    if (url) return url;
  }

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) {
    const url = parseUrl(productionHost);
    if (url) return url;
  }

  const deployHost = process.env.VERCEL_URL?.trim();
  if (deployHost) {
    const url = parseUrl(deployHost);
    if (url) return url;
  }

  return new URL('http://localhost:3000');
}
