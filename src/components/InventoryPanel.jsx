import { FilterTabs } from "@/components/FilterTabs";
import { ItemCard } from "@/components/ItemCard";

export function InventoryPanel({
  activeFilter,
  filteredItems,
  onEquipItem,
  onFilterChange,
  onHoverEnd,
  onHoverStart,
  onSelectItem,
  previewItem,
}) {
  return (
    <section className="panel" aria-label="Inventory panel">
      <h2 className="panel-header">Player&apos;s Bag</h2>
      <div className="panel-content">
        <FilterTabs
          activeFilter={activeFilter}
          onFilterChange={onFilterChange}
        />
        {filteredItems.length === 0 ? (
          <p className="empty-state">No items in this category.</p>
        ) : (
          <div className="inventory-grid-container">
            <div className="inventory-grid">
              {filteredItems.map((item) => (
                <ItemCard
                  isEquipped={activeFilter === "equipped"}
                  isSelected={previewItem?.id === item.id}
                  item={item}
                  key={item.id}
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
