import { useMemo, useState } from "react";
import { baseStats, equipmentSlots } from "@/data/equipment-slots";
import { items, starterEquipmentIds } from "@/data/items";

const statKeys = ["atk", "def", "hp", "spd"];

const getStarterState = () => {
  const equipped = {};
  const starterIds = new Set(Object.values(starterEquipmentIds));

  for (const slot of equipmentSlots) {
    const starterItem = items.find(
      (item) => item.id === starterEquipmentIds[slot.id],
    );
    equipped[slot.id] = starterItem ?? null;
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

    if (activeFilter === "shields") {
      return inventory.filter((item) => item.slot === "shield");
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
      const nextInventory = previousState.inventory.filter(
        (inventoryItem) => inventoryItem.id !== itemToEquip.id,
      );

      if (currentlyEquipped) {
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
