import { useCallback, useMemo, useState } from "react";
import { baseStats, equipmentSlots } from "@/data/equipment-slots";
import { items, starterEquipmentIds } from "@/data/items";

const statKeys = ["atk", "def", "hp", "spd"];

const rarityOrder = { common: 0, uncommon: 1, rare: 2, epic: 3, legendary: 4 };

function getSortFn(field, direction) {
  const dir = direction === "asc" ? 1 : -1;
  switch (field) {
    case "name":
      return (a, b) => dir * a.name.localeCompare(b.name);
    case "type":
      return (a, b) =>
        dir *
        (a.slot.localeCompare(b.slot) ||
          a.subcategory.localeCompare(b.subcategory) ||
          a.name.localeCompare(b.name));
    case "rarity":
      return (a, b) => dir * (rarityOrder[a.rarity] - rarityOrder[b.rarity]);
    case "value":
      return (a, b) => dir * (a.value - b.value);
    case "weight":
      return (a, b) => dir * (a.weight - b.weight);
    default:
      return null;
  }
}

// Maps item slot names to actual equipment slot IDs (handles ring1/ring2)
function getEquipSlotIds(itemSlot) {
  if (itemSlot === "ring") return ["ring1", "ring2"];
  return [itemSlot];
}

// Check if an item can go into a given equipment slot
export function canEquipToSlot(item, slotId) {
  return getEquipSlotIds(item.slot).includes(slotId);
}

// Check if a two-handed weapon is blocking the shield slot
export function isShieldBlockedByTwoHanded(equipped) {
  return !!equipped?.weapon?.twoHanded;
}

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
  const [activeSort, setActiveSort] = useState("none");
  const [sortDirection, setSortDirection] = useState("asc");
  const [hoveredItem, setHoveredItem] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = useMemo(() => {
    let result =
      activeFilter === "all"
        ? [...inventory]
        : inventory.filter((item) => item.slot === activeFilter);

    const sortFn = getSortFn(activeSort, sortDirection);
    if (sortFn) {
      result = [...result].sort(sortFn);
    } else if (sortDirection === "desc") {
      result = [...result].reverse();
    }

    return result;
  }, [activeFilter, activeSort, sortDirection, inventory]);

  const previewItem = hoveredItem ?? selectedItem;

  // For ring items, return all occupied slots for comparison
  const equippedForPreview = useMemo(() => {
    if (!previewItem) return [];
    const slotIds = getEquipSlotIds(previewItem.slot);
    return slotIds
      .filter((id) => equipped[id] && equipped[id].id !== previewItem.id)
      .map((id) => equipped[id]);
  }, [previewItem, equipped]);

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

  const setSort = (sortValue) => {
    setActiveSort(sortValue);
  };

  const toggleSortDirection = () => {
    setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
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

  // Equip to auto-selected slot (double-click behavior)
  const equipItem = useCallback((itemToEquip) => {
    setEquipmentState((previousState) => {
      const slotIds = getEquipSlotIds(itemToEquip.slot);

      let targetSlotId = slotIds[0];
      for (const id of slotIds) {
        if (!previousState.equipped[id]) {
          targetSlotId = id;
          break;
        }
      }

      return performEquip(previousState, itemToEquip, targetSlotId);
    });

    setSelectedItem(null);
    setHoveredItem(null);
  }, []);

  // Equip to a specific slot (drag-and-drop behavior)
  const equipItemToSlot = useCallback((itemToEquip, slotId) => {
    if (!canEquipToSlot(itemToEquip, slotId)) return;

    setEquipmentState((previousState) =>
      performEquip(previousState, itemToEquip, slotId),
    );

    setSelectedItem(null);
    setHoveredItem(null);
  }, []);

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
    activeSort,
    sortDirection,
    equipped,
    equippedForPreview,
    filteredItems,
    inventory,
    previewItem,
    setFilter,
    setSort,
    toggleSortDirection,
    setPreviewFromHover,
    clearHoverPreview,
    selectItem,
    equipItem,
    equipItemToSlot,
    unequipItem,
    totalStats,
  };
}

function performEquip(state, itemToEquip, targetSlotId) {
  const currentlyEquipped = state.equipped[targetSlotId];
  const swapIndex = state.inventory.findIndex(
    (inventoryItem) => inventoryItem.id === itemToEquip.id,
  );

  const nextInventory = [...state.inventory];
  const nextEquipped = { ...state.equipped };

  // Replace the item in inventory (swap or remove)
  if (swapIndex !== -1) {
    if (currentlyEquipped) {
      nextInventory[swapIndex] = currentlyEquipped;
    } else {
      nextInventory.splice(swapIndex, 1);
    }
  } else if (currentlyEquipped) {
    nextInventory.push(currentlyEquipped);
  }

  nextEquipped[targetSlotId] = itemToEquip;

  // Two-handed weapon conflict: unequip shield when equipping a two-handed weapon
  if (
    targetSlotId === "weapon" &&
    itemToEquip.twoHanded &&
    nextEquipped.shield
  ) {
    nextInventory.push(nextEquipped.shield);
    nextEquipped.shield = null;
  }

  // Shield conflict: unequip two-handed weapon when equipping a shield
  if (targetSlotId === "shield" && nextEquipped.weapon?.twoHanded) {
    nextInventory.push(nextEquipped.weapon);
    nextEquipped.weapon = null;
  }

  return {
    equipped: nextEquipped,
    inventory: nextInventory,
  };
}
