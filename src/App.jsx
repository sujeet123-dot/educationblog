import { useState } from 'react'
import { manualPosts } from './data/posts'
import Header from './components/Header'
import BreakingTicker from './components/BreakingTicker'
import CategoryFilter from './components/CategoryFilter'
import PostCard, { FeaturedCard } from './components/PostCard'
import Sidebar from './components/Sidebar'
import ArticleView from './components/ArticleView'
import Footer from './components/Footer'
import AboutPage from './components/AboutPage'
import ContactPage from './components/ContactPage'

const POSTS_PER_PAGE = 6

const CAT_MAP = {
  'learning-revolution': 'Learning Revolution',
  'careers': 'Careers',
  'reports-data': 'Reports & Data',
  'abroad': 'Abroad',
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedPost, setSelectedPost] = useState(null)
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE)

  const featuredPost = manualPosts.find(p => p.featured)

  const filteredPosts = activeCategory === 'all'
    ? manualPosts.filter(p => !p.featured)
    : manualPosts.filter(p => p.category === CAT_MAP[activeCategory])

  function handlePostClick(post) {
    setSelectedPost(post)
    setCurrentPage('article')
    window.scrollTo(0, 0)
  }

  function handleNavigate(page) {
    setCurrentPage(page)
    setSelectedPost(null)
    window.scrollTo(0, 0)
  }

  function handleCategoryChange(cat) {
    setActiveCategory(cat)
    setCurrentPage('home')
    setVisibleCount(POSTS_PER_PAGE)
    window.scrollTo(0, 0)
  }

  const relatedPosts = selectedPost
    ? manualPosts.filter(p => p.id !== selectedPost.id && p.category === selectedPost.category)
    : []

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans">
      <Header
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />
      <BreakingTicker />

      {currentPage === 'home' && (
        <main className="flex-1">
          <CategoryFilter active={activeCategory} onChange={handleCategoryChange} />
          <div className="max-w-7xl mx-auto px-4 py-8">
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
                popularPosts={manualPosts.slice(0, 4)}
                onPostClick={handlePostClick}
                onCategoryChange={handleCategoryChange}
              />
            </div>
          </div>
        </main>
      )}

      {currentPage === 'article' && selectedPost && (
        <ArticleView
          post={selectedPost}
          onBack={() => handleNavigate('home')}
          relatedPosts={relatedPosts}
          onRelatedClick={handlePostClick}
        />
      )}

      {currentPage === 'about' && <AboutPage />}
      {currentPage === 'contact' && <ContactPage />}

      <Footer onNavigate={handleNavigate} onCategoryChange={handleCategoryChange} />
    </div>
  )
}
