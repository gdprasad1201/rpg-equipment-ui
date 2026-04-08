// Weapons — Greatswords
import greatsword from "@/assets/weapons/greatswords/180px-Greatsword_Faded.png.webp";
import greatswordPlusTwo from "@/assets/weapons/greatswords/180px-Greatsword_PlusTwo_Icon.png.webp";
import sussurGreatsword from "@/assets/weapons/greatswords/180px-Sussur_Greatsword_Icon.png.webp";

// Weapons — Greataxes
import bloodedGreataxe from "@/assets/weapons/greataxes/180px-Blooded_Greataxe_Icon.png.webp";
import greataxePlusTwo from "@/assets/weapons/greataxes/180px-Greataxe_PlusTwo_Icon.png.webp";

// Weapons — Maces
import macePlusTwo from "@/assets/weapons/maces/180px-Mace_PlusTwo_Icon.png.webp";
import bloodOfLathander from "@/assets/weapons/maces/180px-The_Blood_of_Lathander_Icon.png.webp";

// Weapons — Scimitars
import scimitar from "@/assets/weapons/scimitars/180px-Scimitar_Icon.png.webp";
import theClover from "@/assets/weapons/scimitars/180px-The_Clover_Faded.png.webp";

// Weapons — Shortbows
import makeshiftBow from "@/assets/weapons/shortbows/180px-Makeshift_Bow_Faded.png.webp";

// Weapons — Shortswords
import shortsword from "@/assets/weapons/shortswords/180px-Shortsword_Faded.png.webp";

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
import kethericsShield from "@/assets/shields/180px-Ketheric's_Shield_Icon.png.webp";

// Cloaks
import cloakOfCunningBrume from "@/assets/cloaks/180px-Cloak_of_Cunning_Brume_Faded.png.webp";
import shadeSlayerCloak from "@/assets/cloaks/180px-Shade-Slayer_Cloak_Faded.webp";

// Hand armor
import darkJusticiarGauntlets from "@/assets/hand armor/180px-Dark_Justiciar_Gauntlets_Icon.png.webp";
import hracknirBracers from "@/assets/hand armor/180px-Hr'a'cknir_Bracers_Icon.png.webp";

// Rings
import ringOfAbsoluteForce from "@/assets/rings/180px-Ring_of_Absolute_Force_Icon.png.webp";
import ringOfEvasion from "@/assets/rings/180px-Ring_of_Evasion_Icon.png.webp";
import ringOfFreeAction from "@/assets/rings/180px-Ring_of_Free_Action_Icon.png.webp";
import ringOfJumping from "@/assets/rings/180px-Ring_of_Jumping_Icon.png.webp";
import ringOfProtection from "@/assets/rings/180px-Ring_of_Protection_Icon.png.webp";

export const items = [
  // === WEAPONS ===
  {
    id: "greatsword",
    name: "Greatsword",
    category: "weapons",
    subcategory: "greatsword",
    slot: "weapon",
    rarity: "common",
    twoHanded: true,
    weight: 6,
    value: 50,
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
    twoHanded: true,
    weight: 6,
    value: 150,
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
    subcategory: "shortbow",
    slot: "weapon",
    rarity: "common",
    twoHanded: true,
    weight: 2,
    value: 15,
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
    twoHanded: true,
    weight: 7,
    value: 500,
    icon: sussurGreatsword,
    stats: { atk: 15, def: 1, hp: 0, spd: -2 },
    ability: {
      name: "Sussur Bloom",
      description:
        "Strikes silence the target, preventing spellcasting for 1 turn.",
    },
  },
  {
    id: "blooded-greataxe",
    name: "Blooded Greataxe",
    category: "weapons",
    subcategory: "greataxe",
    slot: "weapon",
    rarity: "uncommon",
    twoHanded: true,
    weight: 7,
    value: 120,
    icon: bloodedGreataxe,
    stats: { atk: 11, def: 0, hp: 0, spd: -2 },
    ability: {
      name: "Blood Frenzy",
      description:
        "Gain +2 attack when below 50% HP. Kills restore a small amount of health.",
    },
  },
  {
    id: "greataxe-plus-two",
    name: "Greataxe +2",
    category: "weapons",
    subcategory: "greataxe",
    slot: "weapon",
    rarity: "uncommon",
    twoHanded: true,
    weight: 7,
    value: 180,
    icon: greataxePlusTwo,
    stats: { atk: 13, def: 0, hp: 0, spd: -2 },
    ability: {
      name: "Brutal Cleave",
      description:
        "Critical hits deal maximum damage instead of rolling bonus dice.",
    },
  },
  {
    id: "mace-plus-two",
    name: "Mace +2",
    category: "weapons",
    subcategory: "mace",
    slot: "weapon",
    rarity: "uncommon",
    weight: 4,
    value: 140,
    icon: macePlusTwo,
    stats: { atk: 10, def: 1, hp: 0, spd: 0 },
    ability: {
      name: "Concussive Smash",
      description:
        "On hit, the target must succeed a Constitution save or be dazed for 1 turn.",
    },
  },
  {
    id: "blood-of-lathander",
    name: "The Blood of Lathander",
    category: "weapons",
    subcategory: "mace",
    slot: "weapon",
    rarity: "legendary",
    weight: 4,
    value: 4400,
    icon: bloodOfLathander,
    stats: { atk: 14, def: 3, hp: 15, spd: 0 },
    ability: {
      name: "Lathander's Blessing",
      description:
        "When reduced to 0 HP, regain 2-12 hit points once per long rest. Nearby allies regain 1-6.",
    },
  },
  {
    id: "scimitar",
    name: "Scimitar",
    category: "weapons",
    subcategory: "scimitar",
    slot: "weapon",
    rarity: "common",
    weight: 3,
    value: 25,
    icon: scimitar,
    stats: { atk: 6, def: 0, hp: 0, spd: 2 },
    ability: {
      name: "Flourish",
      description:
        "Light weapon. Can be dual-wielded for a bonus action attack.",
    },
  },
  {
    id: "the-clover",
    name: "The Clover",
    category: "weapons",
    subcategory: "scimitar",
    slot: "weapon",
    rarity: "rare",
    weight: 3,
    value: 400,
    icon: theClover,
    stats: { atk: 10, def: 0, hp: 4, spd: 3 },
    ability: {
      name: "Lucky Strike",
      description:
        "On a natural 19 or 20, the next attack against the same target has advantage.",
    },
  },
  {
    id: "shortsword",
    name: "Shortsword",
    category: "weapons",
    subcategory: "shortsword",
    slot: "weapon",
    rarity: "common",
    weight: 2,
    value: 20,
    icon: shortsword,
    stats: { atk: 5, def: 0, hp: 0, spd: 2 },
    ability: {
      name: "Nimble Strike",
      description:
        "Finesse weapon. Can use Dexterity for attack rolls. Ideal for rogues.",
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
    weight: 4,
    value: 30,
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
    weight: 3,
    value: 160,
    icon: helmOfArcaneGate,
    stats: { atk: 1, def: 6, hp: 10, spd: 1 },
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
    weight: 1,
    value: 600,
    icon: diademOfArcaneSynergy,
    stats: { atk: 3, def: 5, hp: 10, spd: 2 },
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
    weight: 1,
    value: 1500,
    icon: assassinOfBhaalCowl,
    stats: { atk: 5, def: 6, hp: 12, spd: 3 },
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
    weight: 12,
    value: 45,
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
    weight: 18,
    value: 200,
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
    weight: 25,
    value: 750,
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
    weight: 20,
    value: 1800,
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
    weight: 2,
    value: 15,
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
    weight: 2,
    value: 100,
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
    weight: 3,
    value: 450,
    icon: githyankiMetalBoots,
    stats: { atk: 1, def: 5, hp: 10, spd: 3 },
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
    weight: 2,
    value: 3600,
    icon: disintegratingNightwalkers,
    stats: { atk: 3, def: 6, hp: 14, spd: 5 },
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
    weight: 5,
    value: 40,
    icon: studdedShield,
    stats: { atk: 0, def: 7, hp: 10, spd: 0 },
    ability: {
      name: "Shield Bash",
      description:
        "As a bonus action, bash a nearby enemy to knock them off balance.",
    },
  },
  {
    id: "ketherics-shield",
    name: "Ketheric's Shield",
    category: "armor",
    subcategory: "shield",
    slot: "shield",
    rarity: "legendary",
    weight: 6,
    value: 4000,
    icon: kethericsShield,
    stats: { atk: 2, def: 12, hp: 16, spd: -1 },
    ability: {
      name: "Ketheric's Resolve",
      description:
        "When the wielder has 50% HP or less, gain resistance to all damage until the end of their next turn.",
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
    weight: 1,
    value: 350,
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
    weight: 1,
    value: 1200,
    icon: shadeSlayerCloak,
    stats: { atk: 4, def: 4, hp: 8, spd: 3 },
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
    weight: 3,
    value: 500,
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
    weight: 2,
    value: 1400,
    icon: hracknirBracers,
    stats: { atk: 5, def: 5, hp: 10, spd: 2 },
    ability: {
      name: "Psionic Overload",
      description:
        "On a critical hit, deal psychic damage to all nearby enemies.",
    },
  },

  // === RINGS ===
  {
    id: "ring-of-absolute-force",
    name: "Ring of Absolute Force",
    category: "rings",
    subcategory: "ring",
    slot: "ring",
    rarity: "uncommon",
    weight: 0.1,
    value: 150,
    icon: ringOfAbsoluteForce,
    stats: { atk: 3, def: 0, hp: 0, spd: 1 },
    ability: {
      name: "Absolute Force",
      description:
        "Thunderwave and Repelling Blast deal additional force damage and push targets further.",
    },
  },
  {
    id: "ring-of-evasion",
    name: "Ring of Evasion",
    category: "rings",
    subcategory: "ring",
    slot: "ring",
    rarity: "rare",
    weight: 0.1,
    value: 550,
    icon: ringOfEvasion,
    stats: { atk: 0, def: 2, hp: 4, spd: 3 },
    ability: {
      name: "Evasion",
      description:
        "Three charges per long rest: succeed on a failed Dexterity saving throw as a reaction.",
    },
  },
  {
    id: "ring-of-free-action",
    name: "Ring of Free Action",
    category: "rings",
    subcategory: "ring",
    slot: "ring",
    rarity: "rare",
    weight: 0.1,
    value: 500,
    icon: ringOfFreeAction,
    stats: { atk: 0, def: 1, hp: 6, spd: 2 },
    ability: {
      name: "Free Action",
      description:
        "Cannot be paralyzed or restrained. Difficult terrain does not reduce movement speed.",
    },
  },
  {
    id: "ring-of-jumping",
    name: "Ring of Jumping",
    category: "rings",
    subcategory: "ring",
    slot: "ring",
    rarity: "common",
    weight: 0.1,
    value: 40,
    icon: ringOfJumping,
    stats: { atk: 0, def: 0, hp: 2, spd: 2 },
    ability: {
      name: "Enhanced Leap",
      description:
        "Triple jump distance. Cast Jump on yourself at will without expending a spell slot.",
    },
  },
  {
    id: "ring-of-protection",
    name: "Ring of Protection",
    category: "rings",
    subcategory: "ring",
    slot: "ring",
    rarity: "epic",
    weight: 0.3,
    value: 1600,
    icon: ringOfProtection,
    stats: { atk: 0, def: 4, hp: 8, spd: 1 },
    ability: {
      name: "Protection",
      description: "Gain +1 bonus to armor class and all saving throws.",
    },
  },
];

export const starterEquipmentIds = {
  head: "assassin-of-bhaal-cowl",
  cloak: "cloak-of-cunning-brume",
  chest: "dark-justiciar-mail",
  hands: "dark-justiciar-gauntlets",
  weapon: "greatsword-plus-two",
  feet: "disintegrating-nightwalkers",
  shield: null,
  ring1: "ring-of-evasion",
  ring2: "ring-of-free-action",
};
