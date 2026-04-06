import { getRarityClass } from "@/lib/rarity";

export function ItemCard({
  item,
  isEquipped,
  isSelected,
  onEquip,
  onHoverStart,
  onHoverEnd,
  onSelect,
}) {
  return (
    <article
      className={`item-card ${getRarityClass(item.rarity)} ${isSelected ? "selected" : ""}`}
      onBlur={onHoverEnd}
      onFocus={() => onHoverStart(item)}
      onMouseEnter={() => onHoverStart(item)}
      onMouseLeave={onHoverEnd}
      onClick={() => onSelect(item)}
      tabIndex={0}
    >
      <div className="item-top">
        <p className="item-name">{item.name}</p>
        <span className="item-icon" aria-hidden="true">
          {item.icon}
        </span>
      </div>
      <div className="item-meta">
        {item.category} - {item.subcategory}
      </div>
      <p className="item-ability">{item.ability.name}</p>
      {!isEquipped ? (
        <div className="item-actions">
          <button
            className="equip-btn"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onEquip(item);
            }}
          >
            Equip
          </button>
        </div>
      ) : null}
    </article>
  );
}
