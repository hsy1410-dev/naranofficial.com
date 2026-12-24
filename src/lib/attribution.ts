type Visit = { landingPath: string; queryString: string; referrer: string; capturedAt: number }
// 저장소 사용이 제한된 브라우저에서도 현재 앱 실행 중에는 유입 정보를 메모리에 유지합니다.
let fallback: Visit | null = null
export function captureVisit(prefix = '/p/') {
  if (typeof window === 'undefined' || window.location.pathname.startsWith('/admin')) return
  let previous = fallback
  try {
    previous = JSON.parse(sessionStorage.getItem('naran-visit') || 'null') || previous
  } catch {
    /* private browsing */
  }
  const params = new URLSearchParams(window.location.search)
  const campaign =
    window.location.pathname.startsWith(prefix) ||
    ['n_keyword', 'n_query', 'NaPm', 'gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_term'].some((key) =>
      params.has(key),
    )
  const referrer =
    document.referrer && new URL(document.referrer).origin !== window.location.origin ? document.referrer : ''
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  const externalVisit = !fallback && referrer && (!navigation || navigation.type === 'navigate')
  // 30분 동안 최초 방문을 유지하되 새 외부 유입이나 광고 유입이면 갱신합니다.
  if (
    previous &&
    Date.now() - previous.capturedAt < 30 * 60 * 1000 &&
    !externalVisit &&
    (!campaign ||
      (previous.landingPath === window.location.pathname && previous.queryString === window.location.search))
  ) {
    fallback = previous
    return
  }
  fallback = {
    landingPath: window.location.pathname.slice(0, 1000),
    queryString: window.location.search.slice(0, 2000),
    referrer: referrer.slice(0, 1000),
    capturedAt: Date.now(),
  }
  try {
    sessionStorage.setItem('naran-visit', JSON.stringify(fallback))
  } catch {
    /* retain in memory */
  }
}
export function visitFields() {
  if (!fallback) captureVisit()
  return {
    landingPath: fallback?.landingPath || '/',
    queryString: fallback?.queryString || '',
    referrer: fallback?.referrer || '',
  }
}
