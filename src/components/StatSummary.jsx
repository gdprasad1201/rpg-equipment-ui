const statEntries = [
  { key: "atk", label: "Attack", icon: "\u2694" },
  { key: "def", label: "Defense", icon: "\u26E8" },
  { key: "hp", label: "Health", icon: "\u2764" },
  { key: "spd", label: "Speed", icon: "\u2699" },
];

export function StatSummary({ totalStats }) {
  return (
    <div className="stat-block">
      <h3 className="stat-block-title">Attributes</h3>
      <div className="stat-list">
        {statEntries.map((entry) => (
          <div className="stat-row" key={entry.key}>
            <span className="stat-label">
              {entry.icon} {entry.label}
            </span>
            <span className="stat-value">{totalStats[entry.key]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
