const statLabels = {
  atk: "Attack",
  def: "Defense",
  hp: "Health",
  spd: "Speed",
};

export function StatComparisonRow({ statKey, nextValue, currentValue }) {
  const delta = nextValue - currentValue;
  const deltaClass =
    delta > 0
      ? "delta-positive"
      : delta < 0
        ? "delta-negative"
        : "delta-neutral";

  const deltaPrefix = delta > 0 ? "+" : "";

  return (
    <div className="comparison-row">
      <strong>{statLabels[statKey]}</strong>
      <div className="comparison-track">
        {currentValue} {"->"} {nextValue}
      </div>
      <span className={deltaClass}>
        {deltaPrefix}
        {delta}
      </span>
    </div>
  );
}
