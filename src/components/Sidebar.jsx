import { useState } from 'react';
import { subscribeNewsletter } from '../services/api';
import PostCard from './PostCard';

const CATEGORIES_SIDEBAR = [
  { id: 'learning-revolution', label: 'Learning Revolution', icon: '🎓' },
  { id: 'careers', label: 'Careers', icon: '💼' },
  { id: 'reports-data', label: 'Reports & Data', icon: '📊' },
  { id: 'abroad', label: 'Abroad', icon: '🌍' },
];

const TAGS = ['NEP 2020', 'AI in Education', 'CUET', 'Study Abroad', 'EdTech',
  'Online Learning', 'Scholarships', 'IIT', 'Digital India', 'CBSE', 'Skills', 'Research'];

function WidgetHeader({ title }) {
  return (
    <div className="bg-blue-700 px-4 py-3">
      <h2 className="text-white text-[13px] font-bold tracking-wide uppercase m-0">{title}</h2>
    </div>
  );
}

function NewsletterWidget() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    try {
      const data = await subscribeNewsletter(email);
      setStatus('success');
      setMessage(data.message);
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err.message);
    }
  }

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      <WidgetHeader title="Daily Newsletter" />
      <div className="p-4">
        <p className="text-[13.5px] text-gray-500 mb-3">
          Get the latest education news delivered to your inbox every morning.
        </p>
        {status === 'success' ? (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-md px-3 py-2.5 font-medium">
            {message}
          </div>
        ) : (
          <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Your email address"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="border border-gray-200 rounded-md px-3 py-2.5 text-sm outline-none focus:border-blue-700 transition-colors"
            />
            {status === 'error' && (
              <p className="text-red-600 text-xs">{message}</p>
            )}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="bg-blue-700 hover:bg-blue-900 disabled:opacity-60 text-white rounded-md py-2.5 text-sm font-semibold transition-colors cursor-pointer border-none"
            >
              {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Sidebar({ popularPosts, onPostClick, onCategoryChange }) {
  return (
    <aside className="flex flex-col gap-6">
      {/* About */}
      <div className="bg-white rounded-lg overflow-hidden shadow-sm">
        <WidgetHeader title="About Us" />
        <div className="p-4">
          <div className="text-[15px] font-bold text-blue-700 mb-2">📚 Education4GenZ</div>
          <p className="text-[13.5px] text-gray-500 leading-relaxed">
            Your trusted daily source for education news, career insights, policy analysis, and global education updates.
          </p>
          <div className="flex mt-4 pt-3 border-t border-gray-200">
            {[['50K+', 'Readers'], ['365', 'Days/Year'], ['10+', 'Categories']].map(([val, label]) => (
              <div key={label} className="flex-1 text-center border-r border-gray-200 last:border-r-0 px-2">
                <strong className="block text-lg text-blue-700 font-extrabold">{val}</strong>
                <span className="text-[11px] text-gray-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white rounded-lg overflow-hidden shadow-sm">
        <WidgetHeader title="Categories" />
        <ul className="py-2">
          {CATEGORIES_SIDEBAR.map((cat) => (
            <li key={cat.id}>
              <button
                className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-pointer bg-transparent border-none font-medium"
                onClick={() => onCategoryChange(cat.id)}
              >
                <span className="text-base">{cat.icon}</span>
                <span className="flex-1 text-left">{cat.label}</span>
                <span className="text-gray-400 text-base">›</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Popular Posts */}
      {popularPosts.length > 0 && (
        <div className="bg-white rounded-lg overflow-hidden shadow-sm">
          <WidgetHeader title="Popular Posts" />
          <div className="p-3 flex flex-col gap-3">
            {popularPosts.slice(0, 4).map((post) => (
              <PostCard key={post.id} post={post} onClick={onPostClick} size="small" />
            ))}
          </div>
        </div>
      )}

      <NewsletterWidget />

      {/* Tags */}
      <div className="bg-white rounded-lg overflow-hidden shadow-sm">
        <WidgetHeader title="Popular Tags" />
        <div className="p-4 flex flex-wrap gap-2">
          {TAGS.map((tag) => (
            <span
              key={tag}
              className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
