// Prepend Next.js basePath to inline-style URLs and other strings
// that Next.js doesn't automatically rewrite (background-image, plain <img src>, etc.).
// Keep this in sync with next.config.ts's basePath.
export const BASE_PATH = '/the-clearing';

export function assetPath(path: string): string {
  return `${BASE_PATH}${path.startsWith('/') ? '' : '/'}${path}`;
}
