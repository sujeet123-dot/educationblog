const CATEGORIES = [
  { id: 'all', label: 'All Topics' },
  { id: 'learning-revolution', label: 'Learning Revolution' },
  { id: 'careers', label: 'Careers' },
  { id: 'reports-data', label: 'Reports & Data' },
  { id: 'abroad', label: 'Abroad' },
];

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="bg-white border-b-2 border-blue-50 overflow-x-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex min-w-max">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onChange(cat.id)}
              className={`px-5 py-3.5 text-[13.5px] font-medium whitespace-nowrap transition-all cursor-pointer border-b-[3px] -mb-0.5 border-none bg-transparent
                ${active === cat.id
                  ? 'text-blue-700 border-b-blue-700 font-semibold border-b-[3px]'
                  : 'text-gray-500 border-b-transparent hover:text-blue-700'}`}
              style={{ borderBottomWidth: '3px', borderBottomStyle: 'solid', borderBottomColor: active === cat.id ? '#1d4ed8' : 'transparent' }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
