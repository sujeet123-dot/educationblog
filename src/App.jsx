import { useState, useEffect } from 'react'
import { fetchPosts } from './services/api'
import Header from './components/Header'
import BreakingTicker from './components/BreakingTicker'
import CategoryFilter from './components/CategoryFilter'
import PostCard, { FeaturedCard } from './components/PostCard'
import Sidebar from './components/Sidebar'
import ArticleView from './components/ArticleView'
import Footer from './components/Footer'

const POSTS_PER_PAGE = 6

const CAT_MAP = {
  'learning-revolution': 'Learning Revolution',
  'careers': 'Careers',
  'reports-data': 'Reports & Data',
  'abroad': 'Abroad',
}

export default function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedPost, setSelectedPost] = useState(null)
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE)

  useEffect(() => {
    fetchPosts()
      .then(data => { setPosts(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); })
  }, [])

  useEffect(() => {
    document.body.style.overflow = selectedPost ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selectedPost])

  const featuredPost = posts.find(p => p.featured)

  const filteredPosts = activeCategory === 'all'
    ? posts.filter(p => !p.featured)
    : posts.filter(p => p.category === CAT_MAP[activeCategory])

  function handlePostClick(post) {
    setSelectedPost(post)
    window.scrollTo(0, 0)
  }

  function handleCategoryChange(cat) {
    setActiveCategory(cat)
    setVisibleCount(POSTS_PER_PAGE)
    window.scrollTo(0, 0)
  }

  function handleHomeClick() {
    setActiveCategory('all')
    setVisibleCount(POSTS_PER_PAGE)
    window.scrollTo(0, 0)
  }

  const relatedPosts = selectedPost
    ? posts.filter(p => p.id !== selectedPost.id && p.category === selectedPost.category)
    : []

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      <Header
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onHomeClick={handleHomeClick}
      />
      <BreakingTicker />

      <main className="flex-1">
        <CategoryFilter active={activeCategory} onChange={handleCategoryChange} />
        <div className="max-w-7xl mx-auto px-4 py-8">

          {loading && (
            <div className="text-center py-24">
              <div className="inline-block w-10 h-10 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-gray-500 text-sm">Loading articles…</p>
            </div>
          )}

          {error && (
            <div className="text-center py-24">
              <p className="text-5xl mb-4">⚠️</p>
              <p className="text-red-600 font-bold text-lg mb-1">Could not load articles</p>
              <p className="text-gray-400 text-sm mb-2">{error}</p>
              <p className="text-gray-400 text-xs">Make sure the backend server is running: <code className="bg-gray-100 px-1 rounded">cd server && npm start</code></p>
            </div>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_340px] gap-8">
              <section>
                {featuredPost && activeCategory === 'all' && (
                  <div className="mb-8">
                    <FeaturedCard post={featuredPost} onClick={handlePostClick} />
                  </div>
                )}
                <h2 className="text-lg font-bold mb-5 pb-2 border-b-2 border-blue-700 inline-block text-gray-800">
                  {activeCategory === 'all' ? 'Latest News' : CAT_MAP[activeCategory]}
                </h2>
                {filteredPosts.length === 0 ? (
                  <div className="text-center py-16 text-gray-400">
                    <p className="text-xl font-semibold text-gray-600 mb-1">No articles found</p>
                    <p className="text-sm">Try selecting a different category.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredPosts.slice(0, visibleCount).map(post => (
                      <PostCard key={post.id} post={post} onClick={handlePostClick} />
                    ))}
                  </div>
                )}
                {visibleCount < filteredPosts.length && (
                  <div className="text-center mt-8">
                    <button
                      onClick={() => setVisibleCount(v => v + POSTS_PER_PAGE)}
                      className="bg-blue-700 hover:bg-blue-900 text-white px-8 py-3 rounded-md font-semibold text-sm transition-colors cursor-pointer"
                    >
                      Load More Articles
                    </button>
                  </div>
                )}
              </section>

              <Sidebar
                popularPosts={posts.slice(0, 4)}
                onPostClick={handlePostClick}
                onCategoryChange={handleCategoryChange}
              />
            </div>
          )}
        </div>
      </main>

      {selectedPost && (
        <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
          <ArticleView
            post={selectedPost}
            onBack={() => setSelectedPost(null)}
            relatedPosts={relatedPosts}
            onRelatedClick={handlePostClick}
          />
        </div>
      )}

      <Footer onCategoryChange={handleCategoryChange} />
    </div>
  )
}
