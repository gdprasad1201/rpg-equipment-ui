import { useCallback, useRef, useState } from "react";
import { EquippedPanel } from "@/components/EquippedPanel";
import { InventoryPanel } from "@/components/InventoryPanel";
import { ItemTooltip } from "@/components/ItemTooltip";
import { useEquipment } from "@/hooks/useEquipment";

const HOVER_CLOSE_DELAY = 100;

export function EquipmentPage() {
  const {
    activeFilter,
    activeSort,
    sortDirection,
    clearHoverPreview,
    equipItem,
    equipItemToSlot,
    equipped,
    equippedForPreview,
    filteredItems,
    previewItem,
    selectItem,
    setFilter,
    setPreviewFromHover,
    setSort,
    toggleSortDirection,
    totalStats,
    unequipItem,
  } = useEquipment();

  const [tooltipPos, setTooltipPos] = useState(null);
  const [draggingItem, setDraggingItem] = useState(null);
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

  const handleDragStart = useCallback((item) => {
    setDraggingItem(item);
  }, []);

  const handleDragEnd = useCallback(() => {
    setDraggingItem(null);
  }, []);

  const handleDropOnSlot = useCallback(
    (item, slotId) => {
      equipItemToSlot(item, slotId);
      setDraggingItem(null);
    },
    [equipItemToSlot],
  );

  return (
    <main className="equipment-app">
      <div className="equipment-header">
        <h1 className="equipment-title">Equipment</h1>
      </div>
      <div className="panel-grid">
        <EquippedPanel
          draggingItem={draggingItem}
          equipped={equipped}
          onDropOnSlot={handleDropOnSlot}
          onHoverEnd={scheduleClose}
          onHoverStart={handleHoverStart}
          onUnequip={unequipItem}
          totalStats={totalStats}
        />
        <InventoryPanel
          activeFilter={activeFilter}
          activeSort={activeSort}
          sortDirection={sortDirection}
          filteredItems={filteredItems}
          onDragEnd={handleDragEnd}
          onDragStart={handleDragStart}
          onEquipItem={equipItem}
          onFilterChange={setFilter}
          onHoverEnd={scheduleClose}
          onHoverStart={handleHoverStart}
          onSelectItem={selectItem}
          onSortChange={setSort}
          onDirectionToggle={toggleSortDirection}
          previewItem={previewItem}
        />
      </div>
      {previewItem && tooltipPos && !draggingItem ? (
        <ItemTooltip
          equippedItemsForSlot={equippedForPreview}
          item={previewItem}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          position={tooltipPos}
        />
      ) : null}
    </main>
  );
}
