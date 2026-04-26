const CATEGORY_STYLES = {
  'Learning Revolution': 'bg-blue-700',
  'Careers': 'bg-green-700',
  'Reports & Data': 'bg-purple-800',
  'Abroad': 'bg-orange-700',
};

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

function CategoryBadge({ category }) {
  const color = CATEGORY_STYLES[category] || 'bg-blue-700';
  return (
    <span className={`inline-block ${color} text-white text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-sm`}>
      {category}
    </span>
  );
}

const FALLBACK = 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&auto=format&fit=crop';

export function FeaturedCard({ post, onClick }) {
  return (
    <article
      className="relative cursor-pointer rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
      style={{ height: '480px' }}
      onClick={() => onClick(post)}
    >
      <div className="absolute inset-0">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
          loading="eager"
          onError={(e) => { e.target.src = FALLBACK; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
        <CategoryBadge category={post.category} />
        <h1 className="text-2xl md:text-3xl font-extrabold leading-tight mt-2.5 mb-3 [text-shadow:0_1px_4px_rgba(0,0,0,0.4)]">
          {post.title}
        </h1>
        <p className="text-sm opacity-90 leading-relaxed mb-3 line-clamp-2">{post.excerpt}</p>
        <div className="flex items-center flex-wrap gap-1.5 text-xs text-white/80">
          <span>By {post.author}</span>
          <span className="opacity-50">·</span>
          <span>{formatDate(post.date)}</span>
        </div>
      </div>
    </article>
  );
}

export default function PostCard({ post, onClick, size = 'normal' }) {
  return (
    <article
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg cursor-pointer transition-all duration-250 hover:-translate-y-0.5 flex flex-col"
      onClick={() => onClick(post)}
    >
      <div className={`overflow-hidden shrink-0 ${size === 'small' ? 'aspect-video' : 'aspect-video'}`}>
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-400 hover:scale-105"
          loading="lazy"
          onError={(e) => { e.target.src = FALLBACK; }}
        />
      </div>
      <div className={`flex flex-col gap-2 flex-1 ${size === 'small' ? 'p-2.5' : 'p-4'}`}>
        <CategoryBadge category={post.category} />
        <h3 className={`font-bold leading-snug text-gray-900 line-clamp-3 ${size === 'small' ? 'text-[13px]' : 'text-[15px]'}`}>
          {post.title}
        </h3>
        {size !== 'small' && (
          <p className="text-[13.5px] text-gray-500 leading-relaxed line-clamp-2">{post.excerpt}</p>
        )}
        <div className="flex items-center flex-wrap gap-1 text-xs text-gray-400 mt-auto">
          <span>By {post.author}</span>
          <span className="opacity-50">·</span>
          <span>{formatDate(post.date)}</span>
        </div>
        <span className="text-[13px] text-blue-700 font-semibold">
          {post.source === 'manual' ? 'Read Full Article →' : 'Read on Source →'}
        </span>
      </div>
    </article>
  );
}
