export default function Footer({ onCategoryChange }) {
  const year = new Date().getFullYear();
  const linkBtn = 'bg-transparent border-none text-gray-400 hover:text-white text-[13.5px] cursor-pointer p-0 text-left transition-colors';

  return (
    <footer className="bg-[#0D1B2A] text-gray-400 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8 mb-10">

          {/* Brand */}
          <div>
            <div className="text-white text-lg font-extrabold mb-3">📚 Education4GenZ</div>
            <p className="text-[13.5px] leading-[1.7] max-w-[240px] mb-4">
              Your trusted daily source for education news, career guidance, policy analysis, and global education insights — written by our in-house editorial team.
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
            <h4 className="text-white text-[13.5px] font-bold uppercase tracking-wide mb-3.5">Navigate</h4>
            <ul className="flex flex-col gap-2">
              <li><button className={linkBtn} onClick={() => onCategoryChange('all')}>Home</button></li>
              <li><button className={linkBtn} onClick={() => onCategoryChange('learning-revolution')}>Learning Revolution</button></li>
              <li><button className={linkBtn} onClick={() => onCategoryChange('careers')}>Careers</button></li>
              <li><button className={linkBtn} onClick={() => onCategoryChange('reports-data')}>Reports & Data</button></li>
              <li><button className={linkBtn} onClick={() => onCategoryChange('abroad')}>Abroad</button></li>
            </ul>
          </div>

          {/* Topics */}
          <div>
            <h4 className="text-white text-[13.5px] font-bold uppercase tracking-wide mb-3.5">Topics</h4>
            <ul className="flex flex-col gap-2 text-[13.5px]">
              <li>NEP 2020</li>
              <li>AI in Education</li>
              <li>Study Abroad</li>
              <li>EdTech Market</li>
              <li>Online Learning</li>
            </ul>
          </div>

          {/* Sources */}
          <div>
            <h4 className="text-white text-[13.5px] font-bold uppercase tracking-wide mb-3.5">References</h4>
            <ul className="flex flex-col gap-2">
              <li><span className="text-[13.5px]">Education Desk (In-house)</span></li>
              <li><a href="https://unesco.org" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-[13.5px] transition-colors">UNESCO</a></li>
              <li><a href="https://education.gov.in" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-[13.5px] transition-colors">Ministry of Education</a></li>
              <li><a href="https://ugc.ac.in" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white text-[13.5px] transition-colors">UGC India</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-black/30 py-3.5">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center flex-wrap gap-1.5 text-[12.5px] text-gray-600">
          <p>© {year} Education4GenZ. All rights reserved.</p>
          <p>Independent education journalism · Powered by our editorial team</p>
        </div>
      </div>
    </footer>
  );
}
