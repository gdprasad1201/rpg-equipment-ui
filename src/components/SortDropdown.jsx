const sortOptions = [
  { id: "none", label: "None" },
  { id: "name", label: "Name" },
  { id: "type", label: "Type" },
  { id: "rarity", label: "Rarity" },
  { id: "value", label: "Value" },
  { id: "weight", label: "Weight" },
];

export function SortDropdown({
  activeSort,
  sortDirection,
  onSortChange,
  onDirectionToggle,
}) {
  return (
    <div className="sort-controls">
      <span className="sort-label">Sort:</span>
      <select
        className="sort-dropdown"
        value={activeSort}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort inventory"
      >
        {sortOptions.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        className="sort-direction-btn"
        type="button"
        onClick={onDirectionToggle}
        title={sortDirection === "asc" ? "Ascending" : "Descending"}
        aria-label={`Sort ${sortDirection === "asc" ? "ascending" : "descending"}`}
      >
        {sortDirection === "asc" ? "\u25B2" : "\u25BC"}
      </button>
    </div>
  );
}
