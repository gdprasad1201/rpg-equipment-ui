import { useCallback, useRef, useState } from "react";
import { EquippedPanel } from "@/components/EquippedPanel";
import { InventoryPanel } from "@/components/InventoryPanel";
import { ItemTooltip } from "@/components/ItemTooltip";
import { useEquipment } from "@/hooks/useEquipment";

const HOVER_CLOSE_DELAY = 100;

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

  const [tooltipPos, setTooltipPos] = useState(null);
  const closeTimer = useRef(null);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      clearHoverPreview();
      setTooltipPos(null);
    }, HOVER_CLOSE_DELAY);
  }, [cancelClose, clearHoverPreview]);

  const handleHoverStart = useCallback(
    (item, rect) => {
      cancelClose();
      setPreviewFromHover(item);
      setTooltipPos(rect);
    },
    [cancelClose, setPreviewFromHover],
  );

  const equippedItemForPreviewSlot = previewItem
    ? equipped[previewItem.slot]
    : null;

  return (
    <main className="equipment-app">
      <div className="equipment-header">
        <h1 className="equipment-title">Equipment</h1>
      </div>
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
          onHoverEnd={scheduleClose}
          onHoverStart={handleHoverStart}
          onSelectItem={selectItem}
          previewItem={previewItem}
        />
      </div>
      {previewItem && tooltipPos ? (
        <ItemTooltip
          equippedItemForSlot={equippedItemForPreviewSlot}
          item={previewItem}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          position={tooltipPos}
        />
      ) : null}
    </main>
  );
}
