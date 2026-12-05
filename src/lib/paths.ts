export function getParam(name: string): string | null {
  return new URLSearchParams(window.location.search).get(name);
}

export function pageFromHash(): string {
  const h = window.location.hash.replace(/^#\/?/, '');
  return h || 'home';
}

export function goTo(page: string): void {
  window.location.hash = page === 'home' ? '/' : `/${page}`;
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
