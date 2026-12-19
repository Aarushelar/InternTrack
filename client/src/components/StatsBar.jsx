const STAT_ITEMS = [
  { key: 'total', filter: 'All', label: 'Total', tone: 'neutral', icon: '📋' },
  { key: 'Applied', filter: 'Applied', label: 'Applied', tone: 'blue', icon: '📤' },
  { key: 'Interviewing', filter: 'Interviewing', label: 'Interviewing', tone: 'amber', icon: '💬' },
  { key: 'Offer', filter: 'Offer', label: 'Offers', tone: 'green', icon: '🎉' },
  { key: 'Rejected', filter: 'Rejected', label: 'Rejected', tone: 'red', icon: '✕' },
];

export default function StatsBar({ stats, activeStatus, onSelectStatus }) {
  return (
    <section className="stats-grid" aria-label="Application summary">
      {STAT_ITEMS.map((item) => {
        const isActive = activeStatus === item.filter;
        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onSelectStatus?.(item.filter)}
            className={`stat-card stat-${item.tone} ${isActive ? 'stat-active' : ''}`}
            title={`Filter by ${item.label}`}
          >
            <div className="stat-top">
              <span className="stat-label">{item.label}</span>
              <span className="stat-icon" aria-hidden="true">{item.icon}</span>
            </div>
            <span className="stat-value">{stats[item.key] ?? 0}</span>
          </button>
        );
      })}
    </section>
  );
}