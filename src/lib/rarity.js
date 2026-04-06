const rarityDisplay = {
  common: "Common",
  uncommon: "Uncommon",
  rare: "Rare",
  epic: "Epic",
  legendary: "Legendary",
};

export function getRarityClass(rarity) {
  return `rarity-${rarity}`;
}

export function getRarityTextClass(rarity) {
  return `text-rarity-${rarity}`;
}

export function getRarityLabel(rarity) {
  return rarityDisplay[rarity] ?? rarity;
}
