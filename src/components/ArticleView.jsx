const FALLBACK = 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900&auto=format&fit=crop';

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

function renderContent(content) {
  if (!content) return null;
  return content.split('\n\n').map((para, i) => {
    if (para.startsWith('**') && para.endsWith('**')) {
      return <h3 key={i} className="text-[19px] font-bold text-gray-900 mt-7 mb-3">{para.slice(2, -2)}</h3>;
    }
    const parts = para.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className="mb-5 text-gray-600 leading-[1.8]">
        {parts.map((part, j) =>
          part.startsWith('**') && part.endsWith('**')
            ? <strong key={j} className="text-gray-900 font-semibold">{part.slice(2, -2)}</strong>
            : part
        )}
      </p>
    );
  });
}

export default function ArticleView({ post, onBack, relatedPosts, onRelatedClick }) {
  function share(platform) {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(post.title);
    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${title}&url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`,
    };
    window.open(urls[platform], '_blank', 'width=600,height=400');
  }

  return (
    <article className="py-8 flex-1">
      <div className="max-w-7xl mx-auto px-4">
        <button
          className="bg-blue-50 hover:bg-blue-100 text-blue-700 border-none px-4 py-2 rounded-md text-sm font-semibold cursor-pointer mb-6 transition-colors"
          onClick={onBack}
        >
          ← Back to News
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
          {/* Main */}
          <div>
            <header className="mb-5">
              <span className="inline-block bg-blue-700 text-white text-[11px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-sm mb-3.5">
                {post.category}
              </span>
              <h1 className="text-[clamp(22px,4vw,34px)] font-extrabold leading-tight text-gray-900 mb-3.5">
                {post.title}
              </h1>
              <div className="flex items-center flex-wrap gap-1.5 text-sm text-gray-400 pb-4 border-b border-gray-200">
                <span>By <strong className="text-gray-600">{post.author}</strong></span>
                <span className="opacity-50">·</span>
                <span>{formatDate(post.date)}</span>
                {post.tags?.length > 0 && (
                  <>
                    <span className="opacity-50">·</span>
                    <span>{post.tags.slice(0, 3).join(', ')}</span>
                  </>
                )}
              </div>
            </header>

            <div className="rounded-lg overflow-hidden mb-5">
              <img
                src={post.image}
                alt={post.title}
                className="w-full max-h-[480px] object-cover"
                onError={(e) => { e.target.src = FALLBACK; }}
              />
            </div>

            <div className="flex items-center flex-wrap gap-2.5 mb-6 text-sm text-gray-400 font-medium">
              <span>Share:</span>
              <button onClick={() => share('twitter')} className="bg-black text-white text-xs font-semibold px-3.5 py-1.5 rounded hover:opacity-80 transition-opacity cursor-pointer border-none">Twitter/X</button>
              <button onClick={() => share('facebook')} className="bg-[#1877F2] text-white text-xs font-semibold px-3.5 py-1.5 rounded hover:opacity-80 transition-opacity cursor-pointer border-none">Facebook</button>
              <button onClick={() => share('linkedin')} className="bg-[#0A66C2] text-white text-xs font-semibold px-3.5 py-1.5 rounded hover:opacity-80 transition-opacity cursor-pointer border-none">LinkedIn</button>
            </div>

            <div className="text-base max-w-[720px]">
              {renderContent(post.content)}
            </div>

            {post.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-8 pt-5 border-t border-gray-200">
                {post.tags.map((tag) => (
                  <span key={tag} className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Related */}
          {relatedPosts.length > 0 && (
            <aside>
              <h2 className="text-base font-bold mb-4 pb-2 border-b-2 border-blue-700 text-gray-800">
                Related Articles
              </h2>
              <div className="flex flex-col gap-0">
                {relatedPosts.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    className="flex gap-3 py-4 border-b border-gray-200 last:border-b-0 cursor-pointer group"
                    onClick={() => onRelatedClick(p)}
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-20 h-14 object-cover rounded-md shrink-0"
                      onError={(e) => { e.target.src = FALLBACK; }}
                    />
                    <div>
                      <span className="text-[11px] text-blue-700 font-semibold uppercase tracking-wide block mb-1">
                        {p.category}
                      </span>
                      <p className="text-[13px] font-semibold text-gray-800 leading-snug line-clamp-3 group-hover:text-blue-700 transition-colors">
                        {p.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          )}
        </div>
      </div>
    </article>
  );
}
