import { getRarityTextClass } from "@/lib/rarity";

export function EquipmentSlot({ item, slot, onUnequip }) {
  const slotName = slot.label;

  if (!item) {
    return (
      <div className="slot-card">
        <div>
          <div className="slot-label">{slotName}</div>
          <div className="slot-item">Empty</div>
        </div>
      </div>
    );
  }

  return (
    <div className="slot-card">
      <div>
        <div className="slot-label">{slotName}</div>
        <div className={`slot-item ${getRarityTextClass(item.rarity)}`}>
          {item.name}
        </div>
      </div>
      <button
        className="unequip-btn"
        type="button"
        onClick={() => onUnequip(slot.id)}
      >
        Unequip
      </button>
    </div>
  );
}
