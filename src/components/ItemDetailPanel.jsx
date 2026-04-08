import { StatComparisonRow } from "@/components/StatComparisonRow";
import { getRarityLabel, getRarityTextClass } from "@/lib/rarity";

const statKeys = ["atk", "def", "hp", "spd"];

export function ItemDetailPanel({ equippedItemForSlot, onEquip, previewItem }) {
  return (
    <section className="panel" aria-label="Item details panel">
      <h2 className="panel-header">Item Details</h2>
      <div className="panel-content">
        {!previewItem ? (
          <p className="empty-state">
            Hover or select an item to inspect it.
          </p>
        ) : (
          <div className="detail-panel">
            <div className="detail-item-header">
              <div className="detail-item-icon">{previewItem.icon}</div>
              <div className="detail-item-info">
                <h3 className="detail-item-name">{previewItem.name}</h3>
                <div
                  className={`rarity-pill ${getRarityTextClass(previewItem.rarity)}`}
                >
                  {getRarityLabel(previewItem.rarity)}
                </div>
                <p className="item-meta">
                  {previewItem.category} &mdash; {previewItem.subcategory}
                </p>
              </div>
            </div>

            <div className="stat-comparison">
              {statKeys.map((statKey) => (
                <StatComparisonRow
                  currentValue={equippedItemForSlot?.stats[statKey] ?? 0}
                  key={statKey}
                  nextValue={previewItem.stats[statKey] ?? 0}
                  statKey={statKey}
                />
              ))}
            </div>

            <div className="ability-block">
              <h4 className="ability-name">{previewItem.ability.name}</h4>
              <p className="ability-description">
                {previewItem.ability.description}
              </p>
            </div>

            <button
              className="equip-btn"
              type="button"
              onClick={() => onEquip(previewItem)}
            >
              Equip Item
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
