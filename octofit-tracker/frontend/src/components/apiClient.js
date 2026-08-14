const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim()

export const hasCodespaceName = Boolean(codespaceName)

const API_BASE_URL = hasCodespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api`
  : 'http://localhost:8000/api'

let fallbackWarningShown = false

function warnIfUsingFallback() {
  if (!hasCodespaceName && !fallbackWarningShown) {
    fallbackWarningShown = true
    console.warn(
      'VITE_CODESPACE_NAME is not set. Falling back to http://localhost:8000/api to avoid invalid URLs.',
    )
  }
}

export function getApiEndpoint(resource) {
  warnIfUsingFallback()
  return `${API_BASE_URL}/${resource}/`
}

function extractItems(payload) {
  if (Array.isArray(payload)) {
    return payload
  }

  if (!payload || typeof payload !== 'object') {
    return []
  }

  const candidates = [payload.items, payload.results, payload.data, payload.docs, payload.rows]
  const arrayCandidate = candidates.find((value) => Array.isArray(value))

  return arrayCandidate || []
}

function extractCount(payload, itemsLength) {
  if (!payload || typeof payload !== 'object') {
    return itemsLength
  }

  if (typeof payload.count === 'number') {
    return payload.count
  }

  if (typeof payload.total === 'number') {
    return payload.total
  }

  if (typeof payload.totalCount === 'number') {
    return payload.totalCount
  }

  if (payload.meta && typeof payload.meta.total === 'number') {
    return payload.meta.total
  }

  return itemsLength
}

function normalizeCollectionResponse(payload) {
  const items = extractItems(payload)

  return {
    items,
    count: extractCount(payload, items.length),
  }
}

export async function fetchCollection(resource) {
  const response = await fetch(getApiEndpoint(resource))

  if (!response.ok) {
    throw new Error(`Failed to fetch ${resource}: ${response.status} ${response.statusText}`)
  }

  const payload = await response.json()
  return normalizeCollectionResponse(payload)
}