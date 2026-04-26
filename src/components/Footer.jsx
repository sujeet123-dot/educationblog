export default function Footer({ onNavigate, onCategoryChange }) {
  const year = new Date().getFullYear();

  const linkBtn = 'bg-transparent border-none text-gray-400 hover:text-white text-[13.5px] cursor-pointer p-0 text-left transition-colors';

  return (
    <footer className="bg-[#0D1B2A] text-gray-400 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="text-white text-lg font-extrabold mb-3">📚 Education Today 365</div>
            <p className="text-[13.5px] leading-[1.7] max-w-[240px] mb-4">
              Your trusted daily source for education news, career guidance, policy analysis, and global education insights.
            </p>
            <div className="flex gap-2">
              {['FB', 'TW', 'IG', 'YT'].map((s) => (
                <a key={s} href="#" className="bg-white/10 hover:bg-blue-700 text-white rounded px-2.5 py-1.5 text-xs font-semibold transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-[13.5px] font-bold uppercase tracking-wide mb-3.5">Quick Links</h4>
            <ul className="flex flex-col gap-2">
              <li><button className={linkBtn} onClick={() => onNavigate('home')}>Home</button></li>
              <li><button className={linkBtn} onClick={() => onNavigate('about')}>About Us</button></li>
              <li><button className={linkBtn} onClick={() => onNavigate('contact')}>Contact</button></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white text-[13.5px] font-bold uppercase tracking-wide mb-3.5">Categories</h4>
            <ul className="flex flex-col gap-2">
              {[
                ['learning-revolution', 'Learning Revolution'],
                ['careers', 'Careers'],
                ['reports-data', 'Reports & Data'],
                ['abroad', 'Abroad'],
              ].map(([id, label]) => (
                <li key={id}>
                  <button className={linkBtn} onClick={() => onCategoryChange(id)}>{label}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sources */}
          <div>
            <h4 className="text-white text-[13.5px] font-bold uppercase tracking-wide mb-3.5">Data Sources</h4>
            <ul className="flex flex-col gap-2">
              <li><a href="https://open-platform.theguardian.com/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-[13.5px] transition-colors">The Guardian API</a></li>
              <li><a href="https://dev.to" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-[13.5px] transition-colors">Dev.to API</a></li>
              <li><a href="https://unesco.org" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-[13.5px] transition-colors">UNESCO</a></li>
              <li><a href="https://education.gov.in" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-[13.5px] transition-colors">Ministry of Education</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-black/30 py-3.5">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center flex-wrap gap-1.5 text-[12.5px] text-gray-600">
          <p>© {year} Education Today 365. All rights reserved.</p>
          <p>Live news sourced from The Guardian API · Local content updated manually</p>
        </div>
      </div>
    </footer>
  );
}
