const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export async function fetchArticles(params?: Record<string, string>) {
  try {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const res = await fetch(`${API_BASE}/api/articles${query}`, { next: { revalidate: 60 } });
    if (!res.ok) return { data: [], meta: { total: 0, page: 1, limit: 12, hasMore: false } };
    return res.json();
  } catch {
    return { data: [], meta: { total: 0, page: 1, limit: 12, hasMore: false } };
  }
}

export async function fetchArticle(slug: string) {
  try {
    const res = await fetch(`${API_BASE}/api/articles/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchGames(params?: Record<string, string>) {
  try {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    const res = await fetch(`${API_BASE}/api/games${query}`, { next: { revalidate: 60 } });
    if (!res.ok) return { data: [], meta: { total: 0, page: 1, limit: 12, hasMore: false } };
    return res.json();
  } catch {
    return { data: [], meta: { total: 0, page: 1, limit: 12, hasMore: false } };
  }
}

export async function fetchGame(slug: string) {
  try {
    const res = await fetch(`${API_BASE}/api/games/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
