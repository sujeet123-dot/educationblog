export default function AboutPage() {
  return (
    <div className="flex-1 pb-12">
      <div className="bg-gradient-to-br from-blue-700 to-blue-900 text-white text-center py-16 px-4">
        <h1 className="text-[clamp(26px,5vw,42px)] font-extrabold mb-3">About Education Today 365</h1>
        <p className="text-lg opacity-90">Your trusted daily resource for education news and insights</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-8">
          {/* Content */}
          <div>
            <h2 className="text-xl font-bold text-blue-700 mt-7 mb-3">Our Mission</h2>
            <p className="text-[15.5px] text-gray-500 leading-[1.8] mb-4">
              Education Today 365 is dedicated to keeping educators, students, parents, and policymakers
              informed about the rapidly evolving education landscape in India and around the world.
              We believe that access to quality information is the first step toward building better educational systems.
            </p>

            <h2 className="text-xl font-bold text-blue-700 mt-7 mb-3">What We Cover</h2>
            <ul className="list-disc ml-5 mb-4 flex flex-col gap-2.5">
              {[
                ['Learning Revolution', 'Technology in classrooms, digital learning platforms, EdTech innovations'],
                ['Careers', 'Job market trends, skill development, career guidance for students and educators'],
                ['Reports & Data', 'Policy analysis, research findings, education statistics and rankings'],
                ['Abroad', 'International education news, study abroad opportunities, global education models'],
              ].map(([term, desc]) => (
                <li key={term} className="text-[15px] text-gray-500 leading-relaxed">
                  <strong className="text-gray-700">{term}</strong> — {desc}
                </li>
              ))}
            </ul>

            <h2 className="text-xl font-bold text-blue-700 mt-7 mb-3">How We Source News</h2>
            <p className="text-[15.5px] text-gray-500 leading-[1.8] mb-4">
              Our content comes from two streams: our editorial team's manually curated articles and live feeds
              from trusted international sources like{' '}
              <a href="https://theguardian.com/education" target="_blank" rel="noreferrer" className="text-blue-700 underline">
                The Guardian's Education section
              </a>{' '}
              via their open API. All external articles link directly to their original source.
            </p>

            <h2 className="text-xl font-bold text-blue-700 mt-7 mb-3">Contact & Contributions</h2>
            <p className="text-[15.5px] text-gray-500 leading-[1.8]">
              We welcome article contributions, tip-offs, and corrections from our readers.
              If you have a story that matters to the education community, reach out via our Contact page.
            </p>
          </div>

          {/* Sidebar info */}
          <div className="flex flex-col gap-4">
            {[
              {
                title: 'Quick Facts',
                items: ['📅 Updated daily', '🌐 India-focused, globally aware', '📡 Live API-powered news feed', '✍️ Editorial team curation', '🔓 Free to read, always'],
              },
              {
                title: 'Data Sources',
                links: [
                  ['The Guardian Open Platform', 'https://open-platform.theguardian.com/'],
                  ['Dev.to API', 'https://dev.to'],
                ],
                plain: ['Ministry of Education, India', 'UNESCO Global Reports'],
              },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-lg p-5 shadow-sm">
                <h3 className="text-[15px] font-bold text-blue-700 mb-3">{card.title}</h3>
                <ul className="flex flex-col gap-2">
                  {card.items?.map(item => (
                    <li key={item} className="text-sm text-gray-500">{item}</li>
                  ))}
                  {card.links?.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} target="_blank" rel="noreferrer" className="text-sm text-blue-700 underline">{label}</a>
                    </li>
                  ))}
                  {card.plain?.map(item => (
                    <li key={item} className="text-sm text-gray-500">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
