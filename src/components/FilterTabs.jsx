import {
  Gem,
  Shield,
  ShieldCheck,
  Sparkles,
  Sword,
  UserCheck,
} from "lucide-react";

const filterButtons = [
  { id: "all", label: "All Items", icon: Sparkles },
  { id: "weapons", label: "Weapons", icon: Sword },
  { id: "armor", label: "Armor", icon: Shield },
  { id: "shields", label: "Shields", icon: ShieldCheck },
  { id: "accessories", label: "Accessories", icon: Gem },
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
            <Icon size={14} />
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
