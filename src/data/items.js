// Weapons
import greatsword from "@/assets/weapons/180px-Greatsword_Faded.png.webp";
import greatswordPlusTwo from "@/assets/weapons/180px-Greatsword_PlusTwo_Icon.png.webp";
import makeshiftBow from "@/assets/weapons/180px-Makeshift_Bow_Faded.png.webp";
import sussurGreatsword from "@/assets/weapons/180px-Sussur_Greatsword_Icon.png.webp";

// Head armor
import watchMetalHelm from "@/assets/head armor/180px-Item_ARM_Helmet_BG_Watch_Metal_A.png.webp";
import assassinOfBhaalCowl from "@/assets/head armor/180px-Assassin_of_Bhaal_Cowl_Icon.png.webp";
import diademOfArcaneSynergy from "@/assets/head armor/180px-Diadem_of_Arcane_Synergy_Icon.png.webp";
import helmOfArcaneGate from "@/assets/head armor/180px-Helm_of_Arcane_Gate_Faded.png.webp";

// Chest armor
import hideArmourPlusOne from "@/assets/chest armor/180px-Hide_Armour_PlusOne_Icon.png.webp";
import scaleMailPlusOne from "@/assets/chest armor/180px-Scale_Mail_B_PlusOne_Icon.png.webp";
import plateArmourPlusOne from "@/assets/chest armor/180px-Plate_Armour_PlusOne_Icon.png.webp";
import darkJusticiarMail from "@/assets/chest armor/180px-Dark_Justiciar_Mail_Icon.png.webp";

// Feet armor
import leatherBoots from "@/assets/feet armor/180px-Boots_Leather_2_Faded.png.webp";
import bootsOfArcaneBolstering from "@/assets/feet armor/180px-Boots_of_Arcane_Bolstering_Icon.png.webp";
import githyankiMetalBoots from "@/assets/feet armor/180px-Boots_Metal_Githyanki_B_Magic_Faded.png.webp";
import disintegratingNightwalkers from "@/assets/feet armor/180px-Disintegrating_Nightwalkers_Icon.png.webp";

// Shields
import studdedShield from "@/assets/shields/180px-Studded_Shield_Icon.png.webp";

// Cloaks
import cloakOfCunningBrume from "@/assets/cloaks/180px-Cloak_of_Cunning_Brume_Faded.png.webp";
import shadeSlayerCloak from "@/assets/cloaks/180px-Shade-Slayer_Cloak_Faded.webp";

// Hand armor
import darkJusticiarGauntlets from "@/assets/hand armor/180px-Dark_Justiciar_Gauntlets_Icon.png.webp";
import hracknirBracers from "@/assets/hand armor/180px-Hr'a'cknir_Bracers_Icon.png.webp";

export const items = [
  // === WEAPONS ===
  {
    id: "greatsword",
    name: "Greatsword",
    category: "weapons",
    subcategory: "greatsword",
    slot: "weapon",
    rarity: "common",
    icon: greatsword,
    stats: { atk: 8, def: 0, hp: 0, spd: -1 },
    ability: {
      name: "Heavy Swing",
      description: "Basic attacks cleave in a wide arc, hitting adjacent foes.",
    },
  },
  {
    id: "greatsword-plus-two",
    name: "Greatsword +2",
    category: "weapons",
    subcategory: "greatsword",
    slot: "weapon",
    rarity: "uncommon",
    icon: greatswordPlusTwo,
    stats: { atk: 12, def: 0, hp: 0, spd: -1 },
    ability: {
      name: "Keen Edge",
      description: "Critical hit threshold reduced by 2.",
    },
  },
  {
    id: "makeshift-bow",
    name: "Makeshift Bow",
    category: "weapons",
    subcategory: "bow",
    slot: "weapon",
    rarity: "common",
    icon: makeshiftBow,
    stats: { atk: 6, def: 0, hp: 0, spd: 3 },
    ability: {
      name: "Quick Shot",
      description: "First ranged attack each turn costs no action point.",
    },
  },
  {
    id: "sussur-greatsword",
    name: "Sussur Greatsword",
    category: "weapons",
    subcategory: "greatsword",
    slot: "weapon",
    rarity: "rare",
    icon: sussurGreatsword,
    stats: { atk: 15, def: 1, hp: 0, spd: -2 },
    ability: {
      name: "Sussur Bloom",
      description:
        "Strikes silence the target, preventing spellcasting for 1 turn.",
    },
  },

  // === HEAD ARMOR ===
  {
    id: "watch-metal-helm",
    name: "Watch Metal Helm",
    category: "armor",
    subcategory: "helm",
    slot: "head",
    rarity: "common",
    icon: watchMetalHelm,
    stats: { atk: 0, def: 5, hp: 8, spd: 0 },
    ability: {
      name: "Vigilance",
      description: "Reduces the chance of being surprised in ambushes.",
    },
  },
  {
    id: "helm-of-arcane-gate",
    name: "Helm of Arcane Gate",
    category: "armor",
    subcategory: "helm",
    slot: "head",
    rarity: "uncommon",
    icon: helmOfArcaneGate,
    stats: { atk: 1, def: 4, hp: 5, spd: 0 },
    ability: {
      name: "Arcane Gate",
      description:
        "Once per battle, teleport to a visible location within medium range.",
    },
  },
  {
    id: "diadem-of-arcane-synergy",
    name: "Diadem of Arcane Synergy",
    category: "armor",
    subcategory: "circlet",
    slot: "head",
    rarity: "rare",
    icon: diademOfArcaneSynergy,
    stats: { atk: 2, def: 3, hp: 6, spd: 1 },
    ability: {
      name: "Arcane Synergy",
      description:
        "After inflicting a condition, gain bonus damage equal to your spellcasting modifier.",
    },
  },
  {
    id: "assassin-of-bhaal-cowl",
    name: "Assassin of Bhaal Cowl",
    category: "armor",
    subcategory: "hood",
    slot: "head",
    rarity: "epic",
    icon: assassinOfBhaalCowl,
    stats: { atk: 3, def: 2, hp: 4, spd: 3 },
    ability: {
      name: "Bhaal's Embrace",
      description:
        "Kills grant invisibility for one turn and restore an action point.",
    },
  },

  // === CHEST ARMOR ===
  {
    id: "hide-armour-plus-one",
    name: "Hide Armour +1",
    category: "armor",
    subcategory: "chest",
    slot: "chest",
    rarity: "common",
    icon: hideArmourPlusOne,
    stats: { atk: 0, def: 6, hp: 12, spd: 0 },
    ability: {
      name: "Natural Resilience",
      description:
        "Grants advantage on Constitution saving throws against poison.",
    },
  },
  {
    id: "scale-mail-plus-one",
    name: "Scale Mail +1",
    category: "armor",
    subcategory: "chest",
    slot: "chest",
    rarity: "uncommon",
    icon: scaleMailPlusOne,
    stats: { atk: 0, def: 8, hp: 14, spd: -1 },
    ability: {
      name: "Scaled Defense",
      description: "Reduces slashing damage taken by a flat amount.",
    },
  },
  {
    id: "plate-armour-plus-one",
    name: "Plate Armour +1",
    category: "armor",
    subcategory: "chest",
    slot: "chest",
    rarity: "rare",
    icon: plateArmourPlusOne,
    stats: { atk: 0, def: 11, hp: 18, spd: -2 },
    ability: {
      name: "Fortress",
      description:
        "Incoming critical hits are treated as normal hits once per battle.",
    },
  },
  {
    id: "dark-justiciar-mail",
    name: "Dark Justiciar Mail",
    category: "armor",
    subcategory: "chest",
    slot: "chest",
    rarity: "epic",
    icon: darkJusticiarMail,
    stats: { atk: 1, def: 13, hp: 22, spd: -1 },
    ability: {
      name: "Shar's Aegis",
      description:
        "While obscured or in shadow, gain additional armor class and advantage on stealth.",
    },
  },

  // === FEET ARMOR ===
  {
    id: "leather-boots",
    name: "Leather Boots",
    category: "armor",
    subcategory: "boots",
    slot: "feet",
    rarity: "common",
    icon: leatherBoots,
    stats: { atk: 0, def: 2, hp: 4, spd: 2 },
    ability: {
      name: "Sure-Footed",
      description: "Immune to slipping on grease and ice surfaces.",
    },
  },
  {
    id: "boots-of-arcane-bolstering",
    name: "Boots of Arcane Bolstering",
    category: "armor",
    subcategory: "boots",
    slot: "feet",
    rarity: "uncommon",
    icon: bootsOfArcaneBolstering,
    stats: { atk: 0, def: 3, hp: 6, spd: 2 },
    ability: {
      name: "Arcane Bolstering",
      description:
        "When you cast a cantrip, gain temporary hit points equal to your level.",
    },
  },
  {
    id: "githyanki-metal-boots",
    name: "Githyanki Metal Boots",
    category: "armor",
    subcategory: "boots",
    slot: "feet",
    rarity: "rare",
    icon: githyankiMetalBoots,
    stats: { atk: 1, def: 5, hp: 8, spd: 1 },
    ability: {
      name: "Astral Step",
      description:
        "Misty Step can be cast once per short rest without expending a spell slot.",
    },
  },
  {
    id: "disintegrating-nightwalkers",
    name: "Disintegrating Nightwalkers",
    category: "armor",
    subcategory: "boots",
    slot: "feet",
    rarity: "legendary",
    icon: disintegratingNightwalkers,
    stats: { atk: 2, def: 4, hp: 10, spd: 4 },
    ability: {
      name: "Night Walker",
      description:
        "Cannot be enwebbed, entangled, or restrained. Gain Misty Step at will.",
    },
  },

  // === SHIELD ===
  {
    id: "studded-shield",
    name: "Studded Shield",
    category: "armor",
    subcategory: "shield",
    slot: "shield",
    rarity: "common",
    icon: studdedShield,
    stats: { atk: 0, def: 7, hp: 10, spd: 0 },
    ability: {
      name: "Shield Bash",
      description:
        "As a bonus action, bash a nearby enemy to knock them off balance.",
    },
  },

  // === CLOAKS ===
  {
    id: "cloak-of-cunning-brume",
    name: "Cloak of Cunning Brume",
    category: "cloaks",
    subcategory: "cloak",
    slot: "cloak",
    rarity: "rare",
    icon: cloakOfCunningBrume,
    stats: { atk: 1, def: 3, hp: 6, spd: 2 },
    ability: {
      name: "Cunning Brume",
      description:
        "When hit by a melee attack, create a fog cloud around yourself as a reaction.",
    },
  },
  {
    id: "shade-slayer-cloak",
    name: "Shade-Slayer Cloak",
    category: "cloaks",
    subcategory: "cloak",
    slot: "cloak",
    rarity: "epic",
    icon: shadeSlayerCloak,
    stats: { atk: 3, def: 2, hp: 4, spd: 3 },
    ability: {
      name: "Shade Slayer",
      description:
        "While hiding, your next attack deals additional necrotic damage and applies vulnerability.",
    },
  },

  // === HAND ARMOR ===
  {
    id: "dark-justiciar-gauntlets",
    name: "Dark Justiciar Gauntlets",
    category: "hands",
    subcategory: "gauntlets",
    slot: "hands",
    rarity: "rare",
    icon: darkJusticiarGauntlets,
    stats: { atk: 2, def: 5, hp: 8, spd: 0 },
    ability: {
      name: "Umbral Strike",
      description:
        "Unarmed and weapon attacks deal additional necrotic damage in darkness.",
    },
  },
  {
    id: "hracknir-bracers",
    name: "Hr'a'cknir Bracers",
    category: "hands",
    subcategory: "bracers",
    slot: "hands",
    rarity: "epic",
    icon: hracknirBracers,
    stats: { atk: 4, def: 3, hp: 6, spd: 1 },
    ability: {
      name: "Psionic Overload",
      description:
        "On a critical hit, deal psychic damage to all nearby enemies.",
    },
  },
];

export const starterEquipmentIds = {
  head: "watch-metal-helm",
  cloak: null,
  chest: "hide-armour-plus-one",
  hands: null,
  weapon: "greatsword",
  feet: "leather-boots",
  shield: "studded-shield",
};
