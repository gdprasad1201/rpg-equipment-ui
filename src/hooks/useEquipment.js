import { useMemo, useState } from "react";
import { baseStats, equipmentSlots } from "@/data/equipment-slots";
import { items, starterEquipmentIds } from "@/data/items";

const statKeys = ["atk", "def", "hp", "spd"];

const getStarterState = () => {
  const equipped = {};
  const starterIds = new Set(
    Object.values(starterEquipmentIds).filter(Boolean),
  );

  for (const slot of equipmentSlots) {
    const starterId = starterEquipmentIds[slot.id];
    equipped[slot.id] = starterId
      ? (items.find((item) => item.id === starterId) ?? null)
      : null;
  }

  const inventory = items.filter((item) => !starterIds.has(item.id));

  return { equipped, inventory };
};

export function useEquipment() {
  const [{ equipped, inventory }, setEquipmentState] =
    useState(getStarterState);
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredItem, setHoveredItem] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") {
      return inventory;
    }

    if (activeFilter === "equipped") {
      return Object.values(equipped).filter(Boolean);
    }

    return inventory.filter((item) => item.category === activeFilter);
  }, [activeFilter, equipped, inventory]);

  const previewItem = hoveredItem ?? selectedItem;

  const totalStats = useMemo(() => {
    const totals = { ...baseStats };

    for (const slotItem of Object.values(equipped)) {
      if (!slotItem) {
        continue;
      }

      for (const key of statKeys) {
        totals[key] += slotItem.stats[key] ?? 0;
      }
    }

    return totals;
  }, [equipped]);

  const setFilter = (filterValue) => {
    setActiveFilter(filterValue);
  };

  const setPreviewFromHover = (item) => {
    setHoveredItem(item);
  };

  const clearHoverPreview = () => {
    setHoveredItem(null);
  };

  const selectItem = (item) => {
    setSelectedItem(item);
  };

  const equipItem = (itemToEquip) => {
    setEquipmentState((previousState) => {
      const currentlyEquipped = previousState.equipped[itemToEquip.slot];
      const swapIndex = previousState.inventory.findIndex(
        (inventoryItem) => inventoryItem.id === itemToEquip.id,
      );

      const nextInventory = [...previousState.inventory];

      if (swapIndex !== -1) {
        if (currentlyEquipped) {
          nextInventory[swapIndex] = currentlyEquipped;
        } else {
          nextInventory.splice(swapIndex, 1);
        }
      } else if (currentlyEquipped) {
        nextInventory.push(currentlyEquipped);
      }

      return {
        equipped: {
          ...previousState.equipped,
          [itemToEquip.slot]: itemToEquip,
        },
        inventory: nextInventory,
      };
    });

    setSelectedItem(itemToEquip);
  };

  const unequipItem = (slotId) => {
    setEquipmentState((previousState) => {
      const equippedItem = previousState.equipped[slotId];

      if (!equippedItem) {
        return previousState;
      }

      return {
        equipped: {
          ...previousState.equipped,
          [slotId]: null,
        },
        inventory: [...previousState.inventory, equippedItem],
      };
    });
  };

  return {
    activeFilter,
    equipped,
    filteredItems,
    inventory,
    previewItem,
    setFilter,
    setPreviewFromHover,
    clearHoverPreview,
    selectItem,
    equipItem,
    unequipItem,
    totalStats,
  };
}
