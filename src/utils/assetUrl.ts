const BASE = import.meta.env.BASE_URL;
const BASE_PREFIX = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;

/** Resolve a public/ asset path against Vite's BASE_URL for GitHub Pages compatibility. */
export function assetUrl(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) {
    return path;
  }
  return `${BASE}${path.replace(/^\/+/, '')}`;
}

/** Strip Vite's BASE_URL prefix from window.location.pathname. */
export function stripBasePath(pathname: string): string {
  if (BASE_PREFIX && pathname.startsWith(BASE_PREFIX)) {
    const rest = pathname.slice(BASE_PREFIX.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return pathname || '/';
}

/** Prefix an internal app route (e.g. `/blog` or `/#products`) with BASE_URL. */
export function withBasePath(target: string): string {
  const [rawPath, hash] = target.split('#');
  const cleanPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const fullPath = `${BASE_PREFIX}${cleanPath}` || '/';
  return hash ? `${fullPath}#${hash}` : fullPath;
}
