import { FilterTabs } from "@/components/FilterTabs";
import { ItemCard } from "@/components/ItemCard";
import { SortDropdown } from "@/components/SortDropdown";

export function InventoryPanel({
  activeFilter,
  activeSort,
  sortDirection,
  filteredItems,
  onDragEnd,
  onDragStart,
  onEquipItem,
  onFilterChange,
  onHoverEnd,
  onHoverStart,
  onSelectItem,
  onSortChange,
  onDirectionToggle,
  previewItem,
}) {
  return (
    <section className="panel" aria-label="Inventory panel">
      <h2 className="panel-header">Player&apos;s Bag</h2>
      <div className="panel-content">
        <div className="inventory-toolbar">
          <FilterTabs
            activeFilter={activeFilter}
            onFilterChange={onFilterChange}
          />
          <SortDropdown
            activeSort={activeSort}
            sortDirection={sortDirection}
            onSortChange={onSortChange}
            onDirectionToggle={onDirectionToggle}
          />
        </div>
        {filteredItems.length === 0 ? (
          <p className="empty-state">No items in this category.</p>
        ) : (
          <div className="inventory-grid-container">
            <div className="inventory-grid">
              {filteredItems.map((item) => (
                <ItemCard
                  isSelected={previewItem?.id === item.id}
                  item={item}
                  key={item.id}
                  onDragEnd={onDragEnd}
                  onDragStart={onDragStart}
                  onEquip={onEquipItem}
                  onHoverEnd={onHoverEnd}
                  onHoverStart={onHoverStart}
                  onSelect={onSelectItem}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
