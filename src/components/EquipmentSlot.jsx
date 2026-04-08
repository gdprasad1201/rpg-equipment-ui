import { getRarityClass } from "@/lib/rarity";
import { ItemIcon } from "@/components/ItemIcon";

export function EquipmentSlot({ item, slot, onUnequip }) {
  if (!item) {
    return (
      <div className="slot-cell slot-cell--empty">
        <span className="slot-label">{slot.label}</span>
      </div>
    );
  }

  return (
    <div className={`slot-cell ${getRarityClass(item.rarity)}`}>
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
