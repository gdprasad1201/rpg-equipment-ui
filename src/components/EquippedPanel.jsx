import { EquipmentSlot } from "@/components/EquipmentSlot";
import { StatSummary } from "@/components/StatSummary";

const slots = [
  { id: "head", label: "Head", area: "head" },
  { id: "cloak", label: "Cloak", area: "cloak" },
  { id: "chest", label: "Chest", area: "chest" },
  { id: "hands", label: "Hands", area: "hands" },
  { id: "ring1", label: "Ring", area: "ring1" },
  { id: "ring2", label: "Ring", area: "ring2" },
  { id: "weapon", label: "Weapon", area: "weapon" },
  { id: "feet", label: "Feet", area: "feet" },
  { id: "shield", label: "Shield", area: "shield" },
];

export function EquippedPanel({
  draggingItem,
  equipped,
  onDropOnSlot,
  onHoverEnd,
  onHoverStart,
  onUnequip,
  totalStats,
}) {
  return (
    <section className="panel" aria-label="Equipped panel">
      <h2 className="panel-header">Equipment</h2>
      <div className="panel-content">
        <div className="equipment-body-grid">
          {slots.map((slot) => (
            <div
              className="equip-slot-wrapper"
              key={slot.id}
              style={{ gridArea: slot.area }}
            >
              <EquipmentSlot
                draggingItem={draggingItem}
                equipped={equipped}
                item={equipped[slot.id]}
                onDropOnSlot={onDropOnSlot}
                onHoverEnd={onHoverEnd}
                onHoverStart={onHoverStart}
                onUnequip={onUnequip}
                slot={slot}
              />
            </div>
          ))}
        </div>
        <StatSummary totalStats={totalStats} />
      </div>
    </section>
  );
}
