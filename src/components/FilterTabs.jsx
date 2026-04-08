import {
  CircleDot,
  Crown,
  Footprints,
  Hand,
  ShieldHalf,
  Shirt,
  Sparkles,
  Sword,
  Wind,
} from "lucide-react";

const filterButtons = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "weapon", label: "Weapons", icon: Sword },
  { id: "head", label: "Head", icon: Crown },
  { id: "chest", label: "Chest", icon: Shirt },
  { id: "feet", label: "Feet", icon: Footprints },
  { id: "shield", label: "Shields", icon: ShieldHalf },
  { id: "cloak", label: "Cloaks", icon: Wind },
  { id: "hands", label: "Hands", icon: Hand },
  { id: "ring", label: "Rings", icon: CircleDot },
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
