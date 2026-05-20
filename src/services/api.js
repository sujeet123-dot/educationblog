const API_BASE = import.meta.env.VITE_API_URL || '';

export async function fetchPosts(category = 'all') {
  const url = category && category !== 'all'
    ? `${API_BASE}/api/posts?category=${category}`
    : `${API_BASE}/api/posts`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch posts from server');
  return res.json();
}

export async function fetchPost(id) {
  const res = await fetch(`${API_BASE}/api/posts/${id}`);
  if (!res.ok) throw new Error('Post not found');
  return res.json();
}

export async function subscribeNewsletter(email) {
  const res = await fetch(`${API_BASE}/api/newsletter`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Subscription failed');
  return data;
}
