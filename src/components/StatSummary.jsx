const statEntries = [
  { key: "atk", label: "Attack" },
  { key: "def", label: "Defense" },
  { key: "hp", label: "Health" },
  { key: "spd", label: "Speed" },
];

export function StatSummary({ totalStats }) {
  return (
    <div className="stat-grid">
      {statEntries.map((entry) => (
        <div className="stat-tile" key={entry.key}>
          <div className="stat-name">{entry.label}</div>
          <div className="stat-value">{totalStats[entry.key]}</div>
        </div>
      ))}
    </div>
  );
}
