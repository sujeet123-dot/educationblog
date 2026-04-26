// Public API integrations for live education news
// Guardian API: get a free key at https://open-platform.theguardian.com/access/
// Dev.to API: no key needed — public endpoint

const GUARDIAN_API_KEY = import.meta.env.VITE_GUARDIAN_API_KEY;
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour cache in localStorage

const CATEGORY_CONFIG = {
  all:                 { section: 'education',  q: 'education' },
  'learning-revolution': { section: 'education',  q: 'education technology digital learning' },
  careers:             { section: 'careers',     q: 'education careers jobs skills' },
  'reports-data':      { section: 'education',   q: 'education report data research statistics' },
  abroad:              { section: 'world',        q: 'international education abroad university' },
};

const DEFAULT_IMAGES = {
  education:  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop',
  careers:    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop',
  science:    'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=600&auto=format&fit=crop',
  world:      'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=600&auto=format&fit=crop',
  technology: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&auto=format&fit=crop',
  default:    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop',
};

function guardianSectionToCategory(sectionId) {
  const map = {
    education:  'Learning Revolution',
    careers:    'Careers',
    science:    'Reports & Data',
    world:      'Abroad',
    technology: 'Learning Revolution',
  };
  return map[sectionId] || 'Learning Revolution';
}

function getCache(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw);
    if (Date.now() - ts < CACHE_DURATION) return data;
    localStorage.removeItem(key);
  } catch { /* ignore */ }
  return null;
}

function setCache(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({ data, ts: Date.now() }));
  } catch { /* ignore quota errors */ }
}

export async function fetchGuardianPosts(category = 'all') {
  const cacheKey = `edu365_guardian_${category}`;
  const cached = getCache(cacheKey);
  if (cached) return cached;

  const cfg = CATEGORY_CONFIG[category] || CATEGORY_CONFIG.all;
  const params = new URLSearchParams({
    q: cfg.q,
    section: cfg.section,
    'api-key': GUARDIAN_API_KEY,
    'show-fields': 'thumbnail,trailText,byline,headline',
    'page-size': '12',
    'order-by': 'newest',
  });

  const res = await fetch(`https://content.guardianapis.com/search?${params}`);
  if (!res.ok) throw new Error(`Guardian API ${res.status}`);
  const json = await res.json();

  const posts = (json.response?.results || []).map((item) => ({
    id: `guardian-${item.id}`,
    title: item.fields?.headline || item.webTitle,
    excerpt: (item.fields?.trailText || '').replace(/<[^>]+>/g, ''),
    content: '',
    category: guardianSectionToCategory(item.sectionId),
    author: item.fields?.byline || 'The Guardian',
    date: item.webPublicationDate?.split('T')[0] || '',
    image: item.fields?.thumbnail || DEFAULT_IMAGES[item.sectionId] || DEFAULT_IMAGES.default,
    url: item.webUrl,
    tags: [item.sectionName],
    featured: false,
    source: 'guardian',
  }));

  setCache(cacheKey, posts);
  return posts;
}

export async function fetchDevtoPosts(tag = 'education') {
  const cacheKey = `edu365_devto_${tag}`;
  const cached = getCache(cacheKey);
  if (cached) return cached;

  const res = await fetch(`https://dev.to/api/articles?tag=${tag}&per_page=8&state=rising`);
  if (!res.ok) throw new Error(`Dev.to API ${res.status}`);
  const json = await res.json();

  const posts = json.map((item) => ({
    id: `devto-${item.id}`,
    title: item.title,
    excerpt: item.description || '',
    content: '',
    category: 'Learning Revolution',
    author: item.user?.name || 'Dev.to',
    date: item.published_at?.split('T')[0] || '',
    image: item.cover_image || DEFAULT_IMAGES.default,
    url: item.url,
    tags: item.tag_list || [],
    featured: false,
    source: 'devto',
  }));

  setCache(cacheKey, posts);
  return posts;
}

export function clearApiCache() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith('edu365_'))
      .forEach((k) => localStorage.removeItem(k));
  } catch { /* ignore */ }
}
