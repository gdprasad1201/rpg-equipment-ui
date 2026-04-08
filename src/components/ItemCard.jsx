import { useCallback, useRef } from "react";
import { getRarityClass } from "@/lib/rarity";
import { ItemIcon } from "@/components/ItemIcon";

export function ItemCard({
  item,
  isSelected,
  onEquip,
  onHoverStart,
  onHoverEnd,
  onSelect,
}) {
  const ref = useRef(null);

  const handleMouseEnter = useCallback(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      onHoverStart(item, {
        top: rect.top,
        left: rect.left,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
      });
    }
  }, [item, onHoverStart]);

  return (
    <div
      ref={ref}
      className={`inv-slot ${getRarityClass(item.rarity)} ${isSelected ? "selected" : ""}`}
      onBlur={onHoverEnd}
      onFocus={handleMouseEnter}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onHoverEnd}
      onClick={() => onSelect(item)}
      onDoubleClick={() => onEquip(item)}
      tabIndex={0}
      title={item.name}
    >
      <ItemIcon src={item.icon} name={item.name} />
    </div>
  );
}
