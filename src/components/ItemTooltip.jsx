import { useLayoutEffect, useRef } from "react";
import { getRarityLabel, getRarityTextClass } from "@/lib/rarity";
import { ItemIcon } from "@/components/ItemIcon";

const statKeys = ["atk", "def", "hp", "spd"];
const statLabels = {
  atk: "Attack",
  def: "Defense",
  hp: "Health",
  spd: "Speed",
};
const TOOLTIP_GAP = 10;

function TooltipCard({ item, label, comparedItem }) {
  return (
    <div className="tooltip-card">
      <p className="tooltip-card-label">{label}</p>
      <div className="tooltip-header">
        <div className="tooltip-icon">
          <ItemIcon src={item.icon} name={item.name} />
        </div>
        <div className="tooltip-info">
          <h3 className="tooltip-name">{item.name}</h3>
          <span className={`rarity-pill ${getRarityTextClass(item.rarity)}`}>
            {getRarityLabel(item.rarity)}
          </span>
          <p className="tooltip-meta">
            {item.category} &mdash; {item.subcategory}
          </p>
        </div>
      </div>

      <div className="tooltip-stats">
        {statKeys.map((key) => {
          const value = item.stats[key] ?? 0;
          const delta = comparedItem
            ? value - (comparedItem.stats[key] ?? 0)
            : null;

          const valueClass =
            delta > 0 ? "delta-positive" : delta < 0 ? "delta-negative" : "";

          return (
            <div className="tooltip-stat-row" key={key}>
              <span className="tooltip-stat-label">{statLabels[key]}</span>
              <span className={`tooltip-stat-value ${valueClass}`}>
                {delta > 0 ? (
                  <span className="delta-arrow">&#9650; </span>
                ) : null}
                {delta < 0 ? (
                  <span className="delta-arrow">&#9660; </span>
                ) : null}
                {value}
              </span>
            </div>
          );
        })}
      </div>

      <div className="tooltip-ability">
        <h4 className="ability-name">{item.ability.name}</h4>
        <p className="ability-description">{item.ability.description}</p>
      </div>

      <div className="tooltip-footer">
        <span className="tooltip-footer-item">&#9878; {item.weight} lbs</span>
        <span className="tooltip-footer-item">&#9733; {item.value} gp</span>
      </div>
    </div>
  );
}

export function ItemTooltip({
  equippedItemsForSlot,
  item,
  onMouseEnter,
  onMouseLeave,
  position,
}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const tooltip = ref.current;
    if (!tooltip || !position) return;

    const tooltipRect = tooltip.getBoundingClientRect();
    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;

    let left = position.right + TOOLTIP_GAP;
    let top = position.top;

    if (left + tooltipRect.width > viewportW - 10) {
      left = position.left - tooltipRect.width - TOOLTIP_GAP;
    }

    if (top + tooltipRect.height > viewportH - 10) {
      top = viewportH - tooltipRect.height - 10;
    }

    top = Math.max(10, top);
    left = Math.max(10, left);

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
  }, [position]);

  const hasComparison = equippedItemsForSlot.length > 0;
  // Compare the new item against the first equipped item for stat deltas
  const comparedItem = hasComparison ? equippedItemsForSlot[0] : null;

  return (
    <div
      ref={ref}
      className="item-tooltip-wrapper"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <TooltipCard
        item={item}
        label={hasComparison ? "New Item" : "Item"}
        comparedItem={comparedItem}
      />
      {equippedItemsForSlot.map((equippedItem, index) => (
        <TooltipCard
          item={equippedItem}
          key={equippedItem.id}
          label={
            equippedItemsForSlot.length > 1
              ? `Equipped (Slot ${index + 1})`
              : "Equipped"
          }
        />
      ))}
    </div>
  );
}
