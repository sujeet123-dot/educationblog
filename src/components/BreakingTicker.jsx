const TICKER_ITEMS = [
  'Jharkhand LMS goes live — 45 colleges connected from Day 1',
  'Kerala AI coaching: 1.5 lakh students enrolled in first week',
  'NEP 2026 review: 23 states achieve NIPUN Bharat milestones',
  'Record 1.3 million Indian students apply for foreign universities in 2026',
  'UNESCO: Global learning poverty falls 15% in five years',
  'IITs announce 12% increase in undergraduate seats for 2026–27',
  'CUET scores now accepted by 250+ universities across India',
  'India ranks 34th globally in QS Higher Education System Strength 2026',
];

export default function BreakingTicker() {
  const text = TICKER_ITEMS.join('   ●   ');
  return (
    <div className="bg-red-700 text-white py-2 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-3">
        <span className="bg-black/25 text-[11px] font-bold tracking-widest px-2 py-0.5 rounded shrink-0 uppercase">
          Breaking
        </span>
        <div className="overflow-hidden flex-1">
          <div className="ticker-track whitespace-nowrap text-[13px]">
            <span>{text}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{text}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
