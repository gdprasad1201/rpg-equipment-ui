import { equipmentSlots } from "@/data/equipment-slots";
import { EquipmentSlot } from "@/components/EquipmentSlot";
import { StatSummary } from "@/components/StatSummary";

export function EquippedPanel({ equipped, onUnequip, totalStats }) {
  return (
    <section className="panel" aria-label="Equipped panel">
      <h2 className="panel-header">Equipped</h2>
      <div className="panel-content">
        <div className="character-silhouette">Hero Status</div>
        <div className="slot-list">
          {equipmentSlots.map((slot) => (
            <EquipmentSlot
              item={equipped[slot.id]}
              key={slot.id}
              onUnequip={onUnequip}
              slot={slot}
            />
          ))}
        </div>
        <StatSummary totalStats={totalStats} />
      </div>
    </section>
  );
}
