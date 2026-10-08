export interface RouteInfo {
  path: string
  query: Record<string, string>
}

export function parseRoute(pathname: string, search: string = '', hash: string = ''): RouteInfo {
  let rawPath = pathname || '/'
  let queryStr = search ? search.replace(/^\?/, '') : ''

  // Hỗ trợ tương thích ngược nếu người dùng gõ link cũ có hash '#/...'
  if (hash && hash.startsWith('#/')) {
    const [hashPath, hashQuery] = hash.slice(1).split('?')
    if (hashPath) rawPath = hashPath
    if (hashQuery && !queryStr) queryStr = hashQuery
  }

  const query: Record<string, string> = {}
  if (queryStr) {
    const sp = new URLSearchParams(queryStr)
    sp.forEach((v, k) => {
      query[k] = v
    })
  }

  let path = (rawPath || '').trim().replace(/\/+$/, '')
  if (!path) path = '/'

  return { path, query }
}

export function getCurrentRoute(): RouteInfo {
  if (typeof window === 'undefined') return { path: '/', query: {} }
  return parseRoute(window.location.pathname, window.location.search, window.location.hash)
}

export function navigate(to: string) {
  if (typeof window === 'undefined') return
  if (to.startsWith('http://') || to.startsWith('https://')) {
    window.location.href = to
    return
  }
  window.history.pushState({}, '', to)
  window.scrollTo(0, 0)
  window.dispatchEvent(new PopStateEvent('popstate'))
}
