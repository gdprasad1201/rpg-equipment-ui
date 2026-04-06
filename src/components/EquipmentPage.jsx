import { EquippedPanel } from "@/components/EquippedPanel";
import { InventoryPanel } from "@/components/InventoryPanel";
import { ItemDetailPanel } from "@/components/ItemDetailPanel";
import { useEquipment } from "@/hooks/useEquipment";

export function EquipmentPage() {
  const {
    activeFilter,
    clearHoverPreview,
    equipItem,
    equipped,
    filteredItems,
    previewItem,
    selectItem,
    setFilter,
    setPreviewFromHover,
    totalStats,
    unequipItem,
  } = useEquipment();

  const equippedItemForPreviewSlot = previewItem
    ? equipped[previewItem.slot]
    : null;

  return (
    <main className="equipment-app">
      <h1 className="equipment-title">RPG Equipment Manager</h1>
      <p className="equipment-subtitle">
        Compare gear, review abilities on hover, and equip upgrades instantly.
      </p>
      <div className="panel-grid">
        <EquippedPanel
          equipped={equipped}
          onUnequip={unequipItem}
          totalStats={totalStats}
        />
        <InventoryPanel
          activeFilter={activeFilter}
          filteredItems={filteredItems}
          onEquipItem={equipItem}
          onFilterChange={setFilter}
          onHoverEnd={clearHoverPreview}
          onHoverStart={setPreviewFromHover}
          onSelectItem={selectItem}
          previewItem={previewItem}
        />
        <ItemDetailPanel
          equippedItemForSlot={equippedItemForPreviewSlot}
          previewItem={previewItem}
        />
      </div>
    </main>
  );
}
