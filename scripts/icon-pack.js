const MODULE_ID = 'swse-icon-pack';
const ART_BASE = `modules/${MODULE_ID}/art`;

// Every picture in the pack, so nothing is ever pointed at a picture that isn't there.
const ART_FILES = new Set([
  "Feats.webp",
  "Talents.webp",
  "armor/categories/droid-armor.webp",
  "armor/categories/heavy-armor.webp",
  "armor/categories/light-armor.webp",
  "armor/categories/medium-armor.webp",
  "background/categories/event.webp",
  "background/categories/occupation.webp",
  "background/categories/planet-of-origin.webp",
  "class/ace-pilot.webp",
  "class/aggressive-follower.webp",
  "class/assassin.webp",
  "class/beast.webp",
  "class/bounty-hunter.webp",
  "class/charlatan.webp",
  "class/corporate-agent.webp",
  "class/crime-lord.webp",
  "class/defensive-follower.webp",
  "class/droid-commander.webp",
  "class/elite-trooper.webp",
  "class/enforcer.webp",
  "class/force-adept.webp",
  "class/force-disciple.webp",
  "class/force-prodigy.webp",
  "class/gladiator.webp",
  "class/gunslinger.webp",
  "class/imperial-knight.webp",
  "class/improviser.webp",
  "class/independent-droid.webp",
  "class/infiltrator.webp",
  "class/jedi-knight.webp",
  "class/jedi-master.webp",
  "class/jedi.webp",
  "class/martial-arts-master.webp",
  "class/master-privateer.webp",
  "class/medic.webp",
  "class/melee-duelist.webp",
  "class/military-engineer.webp",
  "class/noble.webp",
  "class/nonheroic.webp",
  "class/officer.webp",
  "class/outlaw.webp",
  "class/pathfinder.webp",
  "class/saboteur.webp",
  "class/scoundrel.webp",
  "class/scout.webp",
  "class/shaper.webp",
  "class/sith-apprentice.webp",
  "class/sith-lord.webp",
  "class/soldier.webp",
  "class/technician.webp",
  "class/utility-follower.webp",
  "class/vanguard.webp",
  "destiny/champion.webp",
  "destiny/corruption.webp",
  "destiny/creation.webp",
  "destiny/destruction.webp",
  "destiny/discovery.webp",
  "destiny/education.webp",
  "destiny/legacy.webp",
  "destiny/liberation.webp",
  "destiny/redemption.webp",
  "destiny/rescue.webp",
  "destiny/starshiplinked.webp",
  "equipment/categories/communications.webp",
  "equipment/categories/computers.webp",
  "equipment/categories/detection.webp",
  "equipment/categories/droid-hardened.webp",
  "equipment/categories/droid-shield.webp",
  "equipment/categories/droid-translator.webp",
  "equipment/categories/general-equipment.webp",
  "equipment/categories/life-support.webp",
  "equipment/categories/medical.webp",
  "equipment/categories/sith-artifact.webp",
  "equipment/categories/survival.webp",
  "equipment/categories/tools.webp",
  "equipment/categories/upgrade-accessory.webp",
  "equipment/categories/weapon-accessory.webp",
  "force-powers.webp",
  "species/bothan.webp",
  "species/human.webp",
  "species/republic-clone.webp",
  "talent/categories/combat.webp",
  "talent/categories/droid.webp",
  "talent/categories/force.webp",
  "talent/categories/general.webp",
  "talent/categories/jedi.webp",
  "talent/categories/military.webp",
  "talent/categories/sith.webp",
  "talent/categories/social.webp",
  "talent/categories/tech.webp",
  "weapon/categories/advanced-melee.webp",
  "weapon/categories/exotic-melee.webp",
  "weapon/categories/exotic-ranged.webp",
  "weapon/categories/explosive.webp",
  "weapon/categories/grenade.webp",
  "weapon/categories/heavy-weapon.webp",
  "weapon/categories/lightsaber.webp",
  "weapon/categories/mine.webp",
  "weapon/categories/pistol.webp",
  "weapon/categories/rifle.webp",
  "weapon/categories/simple-melee.webp",
  "weapon/categories/simple-ranged.webp"
]);

// Shown when nothing closer fits.
const TYPE_BADGE = { feat: 'Feats.webp', talent: 'Talents.webp', forcePower: 'force-powers.webp' };

// Maps Foundry SWSE item type strings to art subdirectory names
const TYPE_TO_DIR = {
  'species':        'species',
  'weapon':         'weapon',
  'armor':          'armor',
  'equipment':      'equipment',
  'class':          'class',
  'talent':         'talent',
  'feat':           'feat',
  'forcePower':     'force-power',
  'forceSecret':    'force-secret',
  'forceTechnique': 'force-technique',
  'forceRegimen':   'force-regimen',
  'background':     'background',
  'trait':          'trait',
  'destiny':        'destiny',
  'affiliation':    'affiliation',
  'implant':        'implant',
  'droid system':   'droid-system',
  'upgrade':        'upgrade',
  'hazard':         'hazard',
};

// ── Category mappings ─────────────────────────────────────────────────────────

// Weapons / Armor / Equipment: system.subType → category slug
// Category images: art/{type}/categories/{slug}.webp
const SUBTYPE_TO_CATEGORY = {
  // Weapons (12)
  'Lightsabers':                              'lightsaber',
  'Pistols':                                  'pistol',
  'Rifles':                                   'rifle',
  'Heavy Weapons':                            'heavy-weapon',
  'Grenades':                                 'grenade',
  'Mines':                                    'mine',
  'Explosives':                               'explosive',
  'Advanced Melee Weapons':                   'advanced-melee',
  'Simple Melee Weapons':                     'simple-melee',
  'Simple Ranged Weapons':                    'simple-ranged',
  'Exotic Melee Weapons':                     'exotic-melee',
  'Exotic Ranged Weapons':                    'exotic-ranged',
  // Armor (4)
  'Light Armor':                              'light-armor',
  'Medium Armor':                             'medium-armor',
  'Heavy Armor':                              'heavy-armor',
  'Droid Accessories (Droid Armor)':          'droid-armor',
  // Equipment (14)
  'Communications Devices':                   'communications',
  'Computers and Storage Devices':            'computers',
  'Detection and Surveillance Devices':       'detection',
  'Medical Gear':                             'medical',
  'Life Support':                             'life-support',
  'Survival Gear':                            'survival',
  'Tools':                                    'tools',
  'Sith Artifacts':                           'sith-artifact',
  'Weapon and Armor Accessories':             'weapon-accessory',
  'Equipment':                                'general-equipment',
  'Droid Accessories (Hardened Systems)':     'droid-hardened',
  'Droid Accessories (Shield Generator Systems)': 'droid-shield',
  'Droid Accessories (Translator Units)':     'droid-translator',
  'Armor Upgrade, Equipment Upgrade':         'upgrade-accessory',
};

// Backgrounds: system.subtype (lowercase field) → category slug
const BACKGROUND_SUBTYPE_TO_CATEGORY = {
  'occupation':       'occupation',
  'event':            'event',
  'planet of origin': 'planet-of-origin',
};

/**
 * Map a talent tree name to one of 9 broad category slugs using keyword matching.
 * 186 unique talent trees → 9 category images.
 */
function talentTreeToCategory(treeName) {
  if (!treeName) return 'general';
  const t = treeName.toLowerCase();

  if (t.includes('jedi'))                                          return 'jedi';
  if (t.includes('sith') || t.includes('dark side'))              return 'sith';
  if (t.includes('force') || t.includes('light side') ||
      t.includes('alter') || t.includes('control talent') ||
      t.includes('sense talent') || t.includes('telepath') ||
      t.includes('mystic') || t.includes('shaper of kro') ||
      t.includes('matukai') || t.includes('baran do') ||
      t.includes('aing-tii') || t.includes('chalactan') ||
      t.includes('tyia') || t.includes('white current') ||
      t.includes('korunnai') || t.includes('luka sene') ||
      t.includes('keetael') || t.includes('iron knight'))         return 'force';
  if (t.includes('droid'))                                         return 'droid';
  if (t.includes('combat') || t.includes('warrior') ||
      t.includes('duelist') || t.includes('brawler') ||
      t.includes('melee') || t.includes('gunslinger') ||
      t.includes('pistoleer') || t.includes('martial') ||
      t.includes('lightsaber') || t.includes('unarmed') ||
      t.includes('critical master') || t.includes('gladiator') ||
      t.includes('shockboxer') || t.includes('weapon master') ||
      t.includes('weapon specialist') || t.includes('vanguard') ||
      t.includes('run and gun'))                                   return 'combat';
  if (t.includes('commando') || t.includes('trooper') ||
      t.includes('scout') || t.includes('ranger') ||
      t.includes('pilot') || t.includes('spacer') ||
      t.includes('pathfinder') || t.includes('military') ||
      t.includes('squadron') || t.includes('jumptrooper') ||
      t.includes('republic commando') || t.includes('navy'))      return 'military';
  if (t.includes('tech') || t.includes('mechanic') ||
      t.includes('engineer') || t.includes('slicer') ||
      t.includes('outlaw tech') || t.includes('science') ||
      t.includes('shaper talent') || t.includes('implant') ||
      t.includes('cloner'))                                        return 'tech';
  if (t.includes('noble') || t.includes('senator') ||
      t.includes('influence') || t.includes('leadership') ||
      t.includes('corporate') || t.includes('smuggling') ||
      t.includes('privateer') || t.includes('outlaw') ||
      t.includes('spy') || t.includes('infiltrat') ||
      t.includes('mastermind') || t.includes('espionage') ||
      t.includes('trickery') || t.includes('provocateur') ||
      t.includes('crime') || t.includes('infamy') ||
      t.includes('piracy') || t.includes('procurement') ||
      t.includes('collaborator') || t.includes('ideologue'))      return 'social';

  return 'general';
}

// ── Core path functions ───────────────────────────────────────────────────────

/**
 * Convert an item name to a filename slug.
 * "ACP Array Gun"            → "acp-array-gun"
 * "Darth Sidious' Lightsaber"→ "darth-sidious-lightsaber"
 * "Double-Bladed Lightsaber" → "doublebladed-lightsaber"
 */
function slugify(name) {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')     // strip combining accents (é → e)
    .replace(/[^a-z0-9\s]/g, '')         // strip punctuation, hyphens, apostrophes
    .replace(/\s+/g, '-')                // spaces → hyphens
    .replace(/-+/g, '-')                 // collapse duplicate hyphens
    .trim();
}

/**
 * Return the specific art path for an item.
 *   art/{type}/{slug}.webp
 */
function getArtPath(type, name) {
  const dir = TYPE_TO_DIR[type];
  if (!dir || !name) return null;
  return `${ART_BASE}/${dir}/${slugify(name)}.webp`;
}

/**
 * Return the path to the SWSE system's own icon for this item, if one exists.
 *   systems/swse/icon/{type}/{exact item name}.png
 * The system ships 119 feat icons (and a few others); HEAD check will confirm existence.
 */
function getSystemIconPath(item) {
  const SYSTEM_ICON_DIR = {
    'feat':    'feat',
    'talent':  'talent',
    'species': 'species',
  };
  const dir = SYSTEM_ICON_DIR[item.type];
  if (!dir || !item.name) return null;
  return `systems/swse/icon/${dir}/${item.name}.png`;
}

/**
 * Return the category fallback path for an item.
 *   art/{type}/categories/{category-slug}.webp
 *
 * Supported types and how category is determined:
 *   weapon / armor / equipment  →  system.subtype     (data field)
 *   background                  →  system.subtype     (data field)
 *   talent                      →  system.talentTree  (pattern-matched to 9 buckets)
 */
function getCategoryPath(item) {
  const dir = TYPE_TO_DIR[item.type];
  if (!dir) return null;

  let categorySlug = null;

  // background — uses a separate lookup table (values are lowercase: 'occupation', 'event', 'planet of origin')
  if (item.type === 'background' && item.system?.subtype) {
    categorySlug = BACKGROUND_SUBTYPE_TO_CATEGORY[item.system.subtype] ?? null;
  }
  // weapon, armor, equipment — system.subtype (all lowercase field name in SWSE)
  else if (item.system?.subtype) {
    categorySlug = SUBTYPE_TO_CATEGORY[item.system.subtype] ?? null;
  }
  // talent
  else if (item.type === 'talent' && item.system?.talentTree !== undefined) {
    categorySlug = talentTreeToCategory(item.system.talentTree);
  }

  if (!categorySlug) return null;
  return `${ART_BASE}/${dir}/categories/${categorySlug}.webp`;
}

/** The pack's own picture for an item: its own, then its category's. Null if there is none. */
function getPackPath(item) {
  return [getArtPath(item.type, item.name), getCategoryPath(item)]
    .find(path => path && ART_FILES.has(path.slice(ART_BASE.length + 1))) ?? null;
}

/**
 * Art paths to try for an item, best first:
 *   1. the item's own picture, 2. its category's picture,
 *   3. the SWSE system's icon, 4. a badge for the item type.
 */
function getArtPaths(item) {
  const badge = TYPE_BADGE[item.type];
  return [getPackPath(item), getSystemIconPath(item), badge ? `${ART_BASE}/${badge}` : null].filter(Boolean);
}

/** True for pictures the pack may replace: Foundry's and the system's stock icons, and its own. */
function isStockImage(img) {
  return !img || /^\/?(icons\/|systems\/swse\/|modules\/swse-icon-pack\/)/.test(img);
}

// ── File existence & apply ────────────────────────────────────────────────────

const checked = new Map();

/** Check whether an art file exists on the server (each file is asked for once). */
async function artExists(path) {
  if (path.startsWith(`${ART_BASE}/`)) return ART_FILES.has(path.slice(ART_BASE.length + 1));
  if (!checked.has(path)) {
    checked.set(path, fetch(foundry.utils.getRoute(path), { method: 'HEAD' }).then(r => r.ok, () => false));
  }
  return checked.get(path);
}

/** The first art path that exists for an item, or null if it already has it or has a picture of its own. */
async function findArt(item) {
  if (!isStockImage(item.img)) return null;
  for (const path of getArtPaths(item)) {
    if (item.img === path) return null;
    if (await artExists(path)) return path;
  }
  return null;
}

/** Update one item's picture. Returns true if it changed. */
async function applyArtToItem(item) {
  const img = await findArt(item);
  if (img) await item.update({ img });
  return !!img;
}

/**
 * Give every world item, and every item on a world actor, the best available art.
 * Pictures somebody chose themselves are kept.
 */
async function applyArtToWorld() {
  if (!game.user.isGM) {
    ui.notifications.warn('SWSE Icon Pack | Only the GM can apply art to the world.');
    return 0;
  }
  ui.notifications.info('SWSE Icon Pack | Looking for items to update…');

  const collect = async items => {
    const updates = [];
    for (const item of items) {
      const img = await findArt(item);
      if (img) updates.push({ _id: item.id, img });
    }
    return updates;
  };

  const worldUpdates = await collect(game.items);
  if (worldUpdates.length) await Item.implementation.updateDocuments(worldUpdates);
  let updated = worldUpdates.length;

  for (const actor of game.actors) {
    const updates = await collect(actor.items);
    if (updates.length) await actor.updateEmbeddedDocuments('Item', updates);
    updated += updates.length;
  }

  ui.notifications.info(`SWSE Icon Pack | Done: ${updated} item(s) updated.`);
  return updated;
}

// ── Settings ──────────────────────────────────────────────────────────────────

async function confirmApply() {
  const yes = await foundry.applications.api.DialogV2.confirm({
    window: { title: 'Apply SWSE Icon Pack art' },
    content: `<p>Give every item in this world, and on its actors, the best matching picture from the pack.</p>
      <p>Only stock Foundry and SWSE icons are replaced. Pictures you chose yourself are kept.</p>`,
    rejectClose: false,
  });
  if (yes) await applyArtToWorld();
}

Hooks.once('init', () => {
  // The settings button only needs to ask and run, so this window never draws itself.
  class ApplyArtMenu extends foundry.applications.api.ApplicationV2 {
    async render() {
      confirmApply();
      return this;
    }
  }

  game.settings.registerMenu(MODULE_ID, 'applyArtMenu', {
    name: 'Apply art to this world',
    label: 'Apply now',
    hint: 'Give existing items, including those on actors, the best matching picture. Pictures you chose yourself are kept.',
    icon: 'fas fa-paint-brush',
    type: ApplyArtMenu,
    restricted: true,
  });

  game.settings.register(MODULE_ID, 'autoAssign', {
    name: 'Add art to new items',
    hint: 'Give new items a picture from the pack when they still have a stock icon, for example when dragged from a compendium.',
    scope: 'world',
    config: true,
    type: Boolean,
    default: true,
  });
});

// ── Hooks ─────────────────────────────────────────────────────────────────────

Hooks.on('preCreateItem', (item, _data, options, userId) => {
  if (userId !== game.userId || options?.pack || item.pack) return;
  if (!game.settings.get(MODULE_ID, 'autoAssign') || !isStockImage(item.img)) return;
  // The type's badge is only for items without any icon, so the system's own feat icons stay.
  const blank = !item.img || item.img === 'icons/svg/item-bag.svg';
  const badge = blank && TYPE_BADGE[item.type] ? `${ART_BASE}/${TYPE_BADGE[item.type]}` : null;
  const img = getPackPath(item) ?? badge;
  if (img) item.updateSource({ img });
});

// ── Global API ────────────────────────────────────────────────────────────────

Hooks.once('ready', () => {
  game.swseIconPack = {
    getArtPath,
    getCategoryPath,
    getSystemIconPath,
    getArtPaths,
    slugify,
    talentTreeToCategory,
    artExists,
    applyArtToWorld,
    applyArtToItem,
    SUBTYPE_TO_CATEGORY,
    BACKGROUND_SUBTYPE_TO_CATEGORY,
  };
});
