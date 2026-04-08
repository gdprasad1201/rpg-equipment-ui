import { EquipmentSlot } from "@/components/EquipmentSlot";
import { StatSummary } from "@/components/StatSummary";

const slots = [
  { id: "head", label: "Head", area: "head" },
  { id: "cloak", label: "Cloak", area: "cloak" },
  { id: "chest", label: "Chest", area: "chest" },
  { id: "hands", label: "Hands", area: "hands" },
  { id: "weapon", label: "Weapon", area: "weapon" },
  { id: "feet", label: "Feet", area: "feet" },
  { id: "shield", label: "Shield", area: "shield" },
];

export function EquippedPanel({ equipped, onUnequip, totalStats }) {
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
                item={equipped[slot.id]}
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
