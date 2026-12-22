// Sprite collection data. Loaded by index.html before the main application script.
window.SPRITE_DATA = {

  // =========================================================================
  // INFINITE S1
  // =========================================================================
  infiniteS1: [
    // New Infinite S1 Sprites (image paths: Images/inf1_<sprite name>_<variant>.webp)
    {
      id: "nox", name: "Nox", rarity: "Legendary",
      desc: "Reduces all cooldown and recharge times.",
      image: "Images/inf1_nox_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" },
        { key: "frozen", name: "Frozen" },
        { key: "outoftime", name: "Out of Time" }
      ]
    },
    {
      id: "specks", name: "Specks", rarity: "Rare",
      desc: "Sprites in your inventory gain a percentage of the Sprite XP you earn.",
      image: "Images/inf1_specks_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "stitchup", name: "Stitchup", rarity: "Rare",
      desc: "Increases the healing from healing consumables.",
      image: "Images/inf1_stitchup_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "fixem", name: "Fixem", rarity: "Rare",
      desc: "Vehicles you ride have extra health and consume fuel more slowly.",
      image: "Images/inf1_fixem_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "burdie", name: "Burdie", rarity: "Epic",
      desc: "Nearby squadmates receive a portion of your healing consumables.",
      image: "Images/inf1_burdie_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "maddival", name: "Maddival", rarity: "Epic",
      desc: "Spawns a Shield Bubble Jr. when your shield breaks.",
      image: "Images/inf1_maddival_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "durrry", name: "Durrry", rarity: "Epic",
      desc: "Find food in containers and increase the healing food provides.",
      image: "Images/inf1_durrry_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "cammo", name: "Cammo", rarity: "Legendary",
      desc: "Gain ammo with each level-up. At max level, eliminations grant ammo.",
      image: "Images/inf1_cammo_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "dirk", name: "Dirk", rarity: "Legendary",
      desc: "Remain crouched for a few seconds to become cloaked.",
      image: "Images/inf1_dirk_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "fin", name: "Fin", rarity: "Mythic",
      desc: "At max level, lets you equip two Infinite Rarity items while you are an Infinite.",
      image: "Images/inf1_fin_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "pepp", name: "Pepp", rarity: "Rare",
      desc: "Gives you the Spicy Pepper effect so you sprint faster.",
      image: "Images/inf1_pepp_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "chiri", name: "Chiri", rarity: "Epic",
      desc: "You get back up faster when knocked, and revive teammates faster too.",
      image: "Images/inf1_chiri_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "snowbud", name: "Snowbud", rarity: "Legendary",
      desc: "Grants faster sliding.",
      image: "Images/inf1_snowbud_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    {
      id: "glitch", name: "Glitch", rarity: "Mythic",
      desc: "Upgrades a random item at each level.",
      image: "Images/inf1_glitch_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "infinite", name: "Infinite" }
      ]
    },
    // Returning / unvaulted Sprites — IDs and variant keys match C7 S3 for shared progress.
    {
      id: "water", name: "Water", rarity: "Rare",
      desc: "Replenishes shields while in water for you and nearby squadmates.",
      image: "Images/inf1_water_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "gem", name: "Gem" },
        { key: "holofoil", name: "Holo" },
        { key: "quack", name: "Quack" }
      ]
    },
    {
      id: "ghost", name: "Ghost", rarity: "Epic",
      desc: "Briefly cloaks you when reloading a weapon.",
      image: "Images/inf1_ghost_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" }
      ]
    },
    {
      id: "peely", name: "Peeky Peely", rarity: "Legendary",
      desc: "Pings nearby players carrying rare Sprites, but also reveals your location.",
      image: "Images/inf1_peeky_peely_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" }
      ]
    },
    {
      id: "air", name: "Air", rarity: "Rare",
      desc: "Sprint faster, jump higher while sprinting, and take no fall damage.",
      image: "Images/inf1_air_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" }
      ]
    },
    {
      id: "seven", name: "Seven", rarity: "Legendary",
      desc: "Reveals enemy footsteps so your whole squad can track them.",
      image: "Images/inf1_seven_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" }
      ]
    },
    {
      id: "aura", name: "Aura", rarity: "Epic",
      desc: "Charges a Shock Rock as you deal damage.",
      image: "Images/inf1_aura_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "gem", name: "Gem" }
      ]
    },
    {
      id: "zero", name: "Zero Point", rarity: "Mythic",
      desc: "Spawns a Shield Bubble Jr. when you use healing items.",
      image: "Images/inf1_zero_point_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "gem", name: "Gem" },
        { key: "holofoil", name: "Holo" },
        { key: "cube", name: "Cube" },
        { key: "quack", name: "Quack" }
      ]
    }
  ],

  // =========================================================================
  // TREASURE HUNTERS (MINI)
  // =========================================================================
  mini: [
    {
      id: "halfpeeld", name: "Halfpeel'd", rarity: "Rare",
      desc: "Marks eliminations on the map. Effect radius increases with each level.",
      image: "Images/th_halfpeeld_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "repete", name: "Re-Pete", rarity: "Rare",
      desc: "Increases reload speed with a chance that reloading refunds ammo.",
      image: "Images/th_repete_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "barryofish", name: "Barry O'Fish", rarity: "Rare",
      desc: "Reduces tactical sprint stamina drain when in water. Gain slap effect at max level.",
      image: "Images/th_barryofish_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "wayfinder", name: "Wayfinder", rarity: "Rare",
      desc: "Reveals nearby Sprites and grants more items when opening Buried Chests.",
      image: "Images/th_wayfinder_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "chester", name: "Chester", rarity: "Epic",
      desc: "Grants a chance to spawn extra loot from Treasure Chests and nullifies fall damage.",
      image: "Images/th_chester_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "kelper", name: "Kelper", rarity: "Epic",
      desc: "Restores health overtime when in water. Increased amount of health with each level.",
      image: "Images/th_kelper_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "exmarks", name: "Exmarks", rarity: "Epic",
      desc: "Reveals Treasure Maps and Wanted Posters. Spawns a Treasure Map at max level.",
      image: "Images/th_exmarks_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "lilsquibbly", name: "Lil' Squibbly", rarity: "Epic",
      desc: "Jumping into a fishing hole fishes it and gives some bonus loot.",
      image: "Images/th_lilsquibbly_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "squiplash", name: "Squiplash", rarity: "Epic",
      desc: "Activates a healing smoke when your health is low.",
      image: "Images/th_squiplash_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "lilflacko", name: "Lil' Flacko", rarity: "Legendary",
      desc: "Creates a small shockwave on landing, knocking back enemies.",
      image: "Images/th_lilflacko_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "liluzivertjr", name: "Lil' Uzi Vert Jr.", rarity: "Legendary",
      desc: "Generates a Chug Splash effect when restoring shields.",
      image: "Images/th_liluzivertjr_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "siroscarthesecond", name: "Sir Oscar the Second", rarity: "Legendary",
      desc: "Increases Pickaxe damage and gives a temporary speed boost when your Shield breaks.",
      image: "Images/th_siroscarthesecond_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "transpondersnail", name: "Transponder Snail", rarity: "Legendary",
      desc: "Grants extra resources on pickup, and teammates with this Sprite get some too.",
      image: "Images/th_transpondersnail_basic.webp",
      variants: [
        { key: "basic", name: "Basic" }
      ]
    },
    {
      id: "plundarrgh", name: "Plundarrgh", rarity: "Mythic",
      desc: "Opening Chests boosts your Pickaxe and movement speed.",
      image: "Images/th_plundarrgh_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "minimiku", name: "Mini Miku", rarity: "Mythic",
      desc: "Grants a Friendship Bubble when you emote with other players.",
      image: "Images/th_minimiku_basic.webp",
      variants: [
        { key: "basic", name: "Basic" },
        { key: "fortune", name: "Fortune" },
        { key: "cursed", name: "Cursed" },
        { key: "gold", name: "Gold" }
      ]
    },
    {
      id: "sweetdreams", name: "Sweet Dreams", rarity: "Mythic",
      desc: "Grants a random item at each level, exploding at Mythic rarity and extracting.",
      image: "Images/th_sweetdreams_basic.webp",
      variants: [
        { key: "basic", name: "Basic" }
      ]
    },
    {
      id: "zee", name: "Zee", rarity: "Mythic",
      desc: "Grants regenerating Zero Point dash charges.",
      image: "Images/th_zee_basic.webp",
      variants: [
        { key: "basic", name: "Basic" }
      ]
    }
  ],

  // =========================================================================
  // CHAPTER 7 SEASON 4 (C7 S4)
  // =========================================================================
  c7s4: [
    {
      id: "jonesy", name: "Jonesy", rarity: "Rare",
      desc: "Recovers health or shield a short while after you take damage.",
      image: "Images/s4_jonesy_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" },
        { key: "quack", name: "Quack" }
      ]
    },
    {
      id: "adventure", name: "Adventure", rarity: "Rare",
      desc: "Upgrade a random item in your inventory at each level.",
      image: "Images/s4_adventure_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" },
        { key: "quack", name: "Quack" }
      ]
    },
    {
      id: "bush", name: "Bush", rarity: "Rare",
      desc: "Spawns a Bush on you after a delay. At max level, gain a Bush on elimination.",
      image: "Images/s4_bush_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" },
        { key: "quack", name: "Quack" }
      ]
    },
    {
      id: "8bit", name: "8-Bit", rarity: "Rare",
      desc: "Find an 8-Bit Shotgun in your first Chest and gain a score multiplier for it.",
      image: "Images/s4_8bit_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "stormscout", name: "Storm Scout", rarity: "Rare",
      desc: "Applies Overdrive after taking enough Storm damage. Reveals future Storm Circles at max level.",
      image: "Images/s4_stormscout_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "megaman", name: "Mega Man", rarity: "Rare",
      desc: "Slide with reduced friction, going farther at each level.",
      image: "Images/s4_megaman_basic.webp",
      variants: [
        { key: "normal", name: "Basic" }
      ]
    },
    {
      id: "overshield", name: "Overshield", rarity: "Epic",
      desc: "Grants Overshield, with the amount increasing as the Sprite levels up.",
      image: "Images/s4_overshield_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "onigiri", name: "Onigiri", rarity: "Rare",
      desc: "Applies Overdrive after eating or drinking a consumable.",
      image: "Images/s4_onigiri_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "sonic", name: "Sonic", rarity: "Epic",
      desc: "Gotta Go Fast! Sprint faster with every level.",
      image: "Images/s4_sonic_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "tails", name: "Tails", rarity: "Epic",
      desc: "Hover in the air with the help of Tails, faster at each level.",
      image: "Images/s4_tails_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "shadow", name: "Shadow", rarity: "Epic",
      desc: "Automatically reloads your unequipped weapons over time.",
      image: "Images/s4_shadow_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "jackrabbit", name: "Jackrabbit", rarity: "Legendary",
      desc: "Perform another jump while mid-air.",
      image: "Images/s4_jackrabbit_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "xray", name: "X-Ray", rarity: "Legendary",
      desc: "Periodically marks enemies around you.",
      image: "Images/s4_xray_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "killswitch", name: "Killswitch", rarity: "Legendary",
      desc: "Aim while jumping or falling to enter Hangtime with improved accuracy.",
      image: "Images/s4_killswitch_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "crown", name: "Crown", rarity: "Mythic",
      desc: "Only levels up by winning matches. New variants unlock once it is mastered.",
      image: "Images/s4_crown_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "klombo", name: "Klombo", rarity: "Mythic",
      desc: "Grants a random item at each level, but only levels up when you eat or drink.",
      image: "Images/s4_klombo_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" },
        { key: "quack", name: "Quack" }
      ]
    },
    {
      id: "birthday", name: "Birthday", rarity: "Epic",
      desc: "A celebratory Sprite added to the C7S4 collection.",
      image: "Images/s4_birthday_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "pond", name: "Pond", rarity: "Epic",
      desc: "A pond-themed Sprite in the C7S4 collection.",
      image: "Images/s4_pond_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "morgana", name: "Morgana", rarity: "Epic",
      desc: "A mysterious Sprite in the C7S4 collection.",
      image: "Images/s4_morgana_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "dumpsterdive", name: "Dumpster Dive", rarity: "Epic",
      desc: "A scavenging-themed Sprite in the C7S4 collection.",
      image: "Images/s4_dumpsterdive_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "honey", name: "Honey", rarity: "Epic",
      desc: "A honey-themed Sprite in the C7S4 collection.",
      image: "Images/s4_honey_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "crashbandicoot", name: "Crash Bandicoot", rarity: "Legendary",
      desc: "A crossover Sprite in the C7S4 collection.",
      image: "Images/s4_crash_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "blinky", name: "Blinky", rarity: "Legendary",
      desc: "A character Sprite in the C7S4 collection.",
      image: "Images/s4_blinky_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "thedeer", name: "The Deer", rarity: "Legendary",
      desc: "A deer-themed Sprite in the C7S4 collection.",
      image: "Images/s4_deer_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "vampire", name: "Vampire", rarity: "Legendary",
      desc: "A vampire-themed Sprite in the C7S4 collection.",
      image: "Images/s4_vampire_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    },
    {
      id: "spookydash", name: "Spooky Dash", rarity: "Mythic",
      desc: "A spooky Mythic Sprite in the C7S4 collection.",
      image: "Images/s4_spookydash_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" },
        { key: "quack", name: "Quack" }
      ]
    },
    {
      id: "onewishwillow", name: "One Wish Willow", rarity: "Mythic",
      desc: "A Mythic Sprite in the C7S4 collection.",
      image: "Images/s4_onewishwillow_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "cheatmaster", name: "Cheat Master" },
        { key: "loothacker", name: "Loot Hacker" },
        { key: "bountyhunter", name: "Bounty Hunter" },
        { key: "trickortreat", name: "Trick or Treat" }
      ]
    }
  ],

  // =========================================================================
  // CHAPTER 7 SEASON 3 (C7 S3)
  // =========================================================================
  c7s3: [
    {
      id: "johnwick", name: "John Wick", rarity: "Mythic",
      desc: "Knocking a player briefly reveals other enemies nearby.",
      image: "Images/wick_basic.webp",
      variants: [
        { key: "normal", name: "Basic" }
      ]
    },
    {
      id: "batman", name: "Batman", rarity: "Mythic",
      desc: "Deploy the Bat Cape midair to glide, and find rare Sprites in Chests more often.",
      image: "Images/batman_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" },
        { key: "cube", name: "Cube" }
      ]
    },
    {
      id: "water", name: "Water", rarity: "Rare",
      desc: "Replenishes shields while in water, extending to nearby squad members.",
      image: "Images/water_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" },
        { key: "gem", name: "Gem" },
        { key: "quack", name: "Quack" }
      ]
    },
    {
      id: "earth", name: "Earth", rarity: "Rare",
      desc: "Chance for extra rare items when opening chests.",
      image: "Images/earth_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "gem", name: "Gem" },
        { key: "cube", name: "Cube" },
        { key: "quack", name: "Quack" }
      ]
    },
    {
      id: "fire", name: "Fire", rarity: "Rare",
      desc: "Unleashes a fiery damage burst after you deal enough damage.",
      image: "Images/fire_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" },
        { key: "cube", name: "Cube" },
        { key: "quack", name: "Quack" }
      ]
    },
    {
      id: "duck", name: "Duck", rarity: "Epic",
      desc: "Regenerates shield when emoting or jamming.",
      image: "Images/duck_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "gem", name: "Gem" }
      ]
    },
    {
      id: "ghost", name: "Ghost", rarity: "Epic",
      desc: "Briefly cloaks you when reloading.",
      image: "Images/ghost_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" }
      ]
    },
    {
      id: "demon", name: "Demon", rarity: "Epic",
      desc: "Siphons health and shield on eliminations.",
      image: "Images/demon_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "gem", name: "Gem" }
      ]
    },
    {
      id: "king", name: "King", rarity: "Epic",
      desc: "Increases pickaxe damage.",
      image: "Images/king_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" }
      ]
    },
    {
      id: "vini", name: "Vini Jr.", rarity: "Mythic",
      desc: "Sprinting briefly makes your slide destructive; slide-kicking boosts fire rate and reload speed.",
      image: "Images/vinijr_basic.webp",
      variants: [
        { key: "normal", name: "Basic" }
      ]
    },
    {
      id: "zero", name: "Zero Point", rarity: "Mythic",
      desc: "Spawns a Shield Bubble Jr. when you use healing items.",
      image: "Images/zeropoint_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" },
        { key: "gem", name: "Gem" },
        { key: "cube", name: "Cube" },
        { key: "quack", name: "Quack" }
      ]
    },
    {
      id: "burnt", name: "Burnt Peanut", rarity: "Mythic",
      desc: "Extra loot on eliminations, scaling up to a Mythic chance at max level.",
      image: "Images/theburntpeanut_basic.webp",
      variants: [
        { key: "normal", name: "Basic" }
      ]
    },
    {
      id: "fishy", name: "Fishy", rarity: "Rare",
      desc: "Boosts swim speed and grants movement speed when damaged.",
      image: "Images/fishy_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "cube", name: "Cube" }
      ]
    },
    {
      id: "striker", name: "Striker", rarity: "Epic",
      desc: "Grants Overdrive from mantling and hurdling.",
      image: "Images/striker_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" }
      ]
    },
    {
      id: "aura", name: "Aura", rarity: "Epic",
      desc: "Charges a Shock Rock as you deal damage.",
      image: "Images/aura_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "gem", name: "Gem" }
      ]
    },
    {
      id: "boss", name: "Boss", rarity: "Legendary",
      desc: "Increases maximum health and shield.",
      image: "Images/boss_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "cube", name: "Cube" }
      ]
    },
    {
      id: "grim", name: "Grim", rarity: "Mythic",
      desc: "Marks players who attack you for a short duration.",
      image: "Images/grim_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" },
        { key: "gem", name: "Gem" },
        { key: "cube", name: "Cube" }
      ]
    },
    {
      id: "air", name: "Air", rarity: "Rare",
      desc: "Sprint faster, jump higher while sprinting, and take no fall damage.",
      image: "Images/air_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" }
      ]
    },
    {
      id: "ironmouse", name: "Ironmouse", rarity: "Mythic",
      desc: "Regenerates health when you are low, with Cloak and low gravity while it heals.",
      image: "Images/ironmouse_basic.webp",
      variants: [
        { key: "normal", name: "Basic" }
      ]
    },
    {
      id: "seven", name: "Seven", rarity: "Legendary",
      desc: "Reveals enemy footsteps so your whole squad can track them.",
      image: "Images/seven_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" }
      ]
    },
    {
      id: "pollo", name: "Pollo", rarity: "Mythic",
      desc: "Replenishes shield for you and nearby squad after an elimination.",
      image: "Images/pollo_basic.webp",
      variants: [
        { key: "normal", name: "Basic" }
      ]
    },
    {
      id: "llama", name: "Lootin' Llama", rarity: "Legendary",
      desc: "Chance of a weapon upgrade when you open an ammo box.",
      image: "Images/llama_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "gem", name: "Gem" }
      ]
    },
    {
      id: "peely", name: "Peeky Peely", rarity: "Legendary",
      desc: "Pings nearby players carrying rare Sprites — and marks you on the map in return.",
      image: "Images/peely_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "holofoil", name: "Holo" }
      ]
    },
    {
      id: "dream", name: "Dream", rarity: "Legendary",
      desc: "Grants a random item each time the Sprite levels up. At max level, it bursts with high-rarity loot and extracts.",
      image: "Images/dream_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "cube", name: "Cube" }
      ]
    },
    {
      id: "punk", name: "Punk", rarity: "Legendary",
      desc: "Unlocks its special effect at Level 5.",
      image: "Images/punk_basic.webp",
      variants: [
        { key: "normal", name: "Basic" },
        { key: "gold", name: "Gold" },
        { key: "gummy", name: "Gummy" },
        { key: "galaxy", name: "Galaxy" },
        { key: "cube", name: "Cube" }
      ]
    }
  ]
};

// Display names for categories.
window.SPRITE_CATEGORY_LABELS = {
  infiniteS1: "Infinite S1",
  mini: "Treasure Hunters",
  c7s4: "C7 S4",
  c7s3: "C7 S3"
};
