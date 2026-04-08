import { useCallback, useRef, useState } from "react";
import { getRarityClass } from "@/lib/rarity";
import { ItemIcon } from "@/components/ItemIcon";
import {
  canEquipToSlot,
  isShieldBlockedByTwoHanded,
} from "@/hooks/useEquipment";

export function EquipmentSlot({
  draggingItem,
  equipped,
  item,
  onDropOnSlot,
  onHoverEnd,
  onHoverStart,
  onUnequip,
  slot,
}) {
  const ref = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const isValidTarget = draggingItem && canEquipToSlot(draggingItem, slot.id);
  const blockedByTwoHanded =
    slot.id === "shield" && !item && isShieldBlockedByTwoHanded(equipped);

  const handleMouseEnter = useCallback(() => {
    if (!item || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    onHoverStart(item, {
      top: rect.top,
      left: rect.left,
      right: rect.right,
      bottom: rect.bottom,
      width: rect.width,
      height: rect.height,
    });
  }, [item, onHoverStart]);

  const handleDragOver = useCallback(
    (e) => {
      if (!isValidTarget) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      setDragOver(true);
    },
    [isValidTarget],
  );

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      if (!isValidTarget) return;

      try {
        const droppedItem = JSON.parse(
          e.dataTransfer.getData("application/json"),
        );
        onDropOnSlot(droppedItem, slot.id);
      } catch {
        // ignore malformed data
      }
    },
    [isValidTarget, onDropOnSlot, slot.id],
  );

  const slotClasses = [
    "slot-cell",
    !item && !blockedByTwoHanded && "slot-cell--empty",
    item && getRarityClass(item.rarity),
    blockedByTwoHanded && "slot-cell--blocked",
    isValidTarget && "slot-cell--valid-target",
    dragOver && "slot-cell--drag-over",
  ]
    .filter(Boolean)
    .join(" ");

  if (blockedByTwoHanded) {
    return (
      <div
        ref={ref}
        className={slotClasses}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <ItemIcon
          src={equipped.weapon.icon}
          name={equipped.weapon.name}
          className="slot-icon slot-icon--ghost"
        />
        <span className="slot-label">Two-Handed</span>
      </div>
    );
  }

  if (!item) {
    return (
      <div
        ref={ref}
        className={slotClasses}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <span className="slot-label">{slot.label}</span>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={slotClasses}
      onDragLeave={handleDragLeave}
      onDoubleClick={() => onUnequip(slot.id)}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onHoverEnd}
    >
      <button
        className="unequip-btn"
        type="button"
        onClick={() => onUnequip(slot.id)}
        title="Unequip"
      >
        &times;
      </button>
      <ItemIcon src={item.icon} name={item.name} className="slot-icon" />
      <span className="slot-item-name">{item.name}</span>
    </div>
  );
}
