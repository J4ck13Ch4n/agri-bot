export interface RouteInfo {
  path: string
  query: Record<string, string>
}

export function parseHashRoute(hashString: string): RouteInfo {
  const hash = hashString || '#/'
  const [rawRoutePart, queryPart] = hash.split('?')
  const query: Record<string, string> = {}
  if (queryPart) {
    const sp = new URLSearchParams(queryPart)
    sp.forEach((v, k) => {
      query[k] = v
    })
  }

  let path = (rawRoutePart || '').trim().replace(/\/+$/, '')
  if (!path || path === '#' || path === '#/') {
    path = '#/'
  }

  return { path, query }
}

export function getCurrentHashRoute(): RouteInfo {
  return parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '#/')
}
