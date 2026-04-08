import {
  Hand,
  Shield,
  Sparkles,
  Sword,
  UserCheck,
  Wind,
} from "lucide-react";

const filterButtons = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "weapons", label: "Weapons", icon: Sword },
  { id: "armor", label: "Armor", icon: Shield },
  { id: "cloaks", label: "Cloaks", icon: Wind },
  { id: "hands", label: "Hands", icon: Hand },
  { id: "equipped", label: "Equipped", icon: UserCheck },
];

export function FilterTabs({ activeFilter, onFilterChange }) {
  return (
    <div
      className="filter-row"
      role="tablist"
      aria-label="Inventory category filters"
    >
      {filterButtons.map((filter) => {
        const Icon = filter.icon;

        return (
          <button
            aria-selected={activeFilter === filter.id}
            className={`filter-btn ${activeFilter === filter.id ? "active" : ""}`}
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            role="tab"
            type="button"
          >
            <Icon size={12} />
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
