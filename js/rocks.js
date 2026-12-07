/* rawk: the rock list.
   Every page that shows rocks reads from this one list.

   To add a rock: copy one entry (from { to },), paste it at the end,
   and change the details. Leave a value as null if it isn't known yet.

   number      catalog number, as text: "A-010". The collection's first
               letter, a dash, then 3 digits.
   collection  the collection's name: "Arroyo"
   name        the rock's name
   size        "Scree" (smallest), "Talus" or "Murlin" (largest)
   price       a number, like 40 (no $ sign); shows as $40.00. null shows "$—"
   height, width, depth   numbers, in inches, like 2.5; shows as 2 1/2
   weight      a number, in ounces, like 20; shows as 1 lb 4 oz
   foundWhere  where it was found
   foundWhen   when it was found
   description a few sentences
   sold        true or false. Sold rocks stay listed, marked sold.
   featured    true shows it on the home page
   photos      file names in images/rocks/, first one is the main photo.
               [] shows the grey placeholder box.

   Names, size groups and photos come from the rawk photo desk. */

window.ROCKS = [
  { number: "A-001", collection: "Arroyo", name: "Redwood", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true, photos: ["A-001-1.jpg", "A-001-2.jpg"] },
  { number: "A-002", collection: "Arroyo", name: "Spume", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-002-1.jpg", "A-002-2.jpg"] },
  { number: "A-003", collection: "Arroyo", name: "Tepui", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-003-1.jpg", "A-003-2.jpg"] },
  { number: "A-004", collection: "Arroyo", name: "Pastèque", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true, photos: ["A-004-1.jpg", "A-004-2.jpg"] },
  { number: "A-005", collection: "Arroyo", name: "Brindle", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-005-1.jpg", "A-005-2.jpg"] },
  { number: "A-006", collection: "Arroyo", name: "Abri", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-006-1.jpg", "A-006-2.jpg"] },
  { number: "A-007", collection: "Arroyo", name: "Suffuse", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-007-1.jpg", "A-007-2.jpg"] },
  { number: "A-008", collection: "Arroyo", name: "Wintergreen", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true, photos: ["A-008-1.jpg", "A-008-2.jpg"] },
  { number: "A-009", collection: "Arroyo", name: "Xocolatl", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-009-1.jpg", "A-009-2.jpg"] },
  { number: "A-010", collection: "Arroyo", name: "Serac", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-010-1.jpg", "A-010-2.jpg"] },
  { number: "A-011", collection: "Arroyo", name: "Topo", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-011-1.jpg", "A-011-2.jpg"] },
  { number: "A-012", collection: "Arroyo", name: "Panforte", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-012-1.jpg", "A-012-2.jpg"] },
  { number: "A-013", collection: "Arroyo", name: "Rahat", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-013-1.jpg", "A-013-2.jpg"] },
  { number: "A-014", collection: "Arroyo", name: "O'api", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-014-1.jpg", "A-014-2.jpg"] },
  { number: "A-015", collection: "Arroyo", name: "Moraine", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-015-1.jpg", "A-015-2.jpg"] },
  { number: "A-016", collection: "Arroyo", name: "Labrador", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true, photos: ["A-016-1.jpg", "A-016-2.jpg"] },
  { number: "A-017", collection: "Arroyo", name: "Tanja", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-017-1.jpg", "A-017-2.jpg", "A-017-3.jpg"] },
  { number: "A-018", collection: "Arroyo", name: "Cerulean", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-018-1.jpg", "A-018-2.jpg"] },
  { number: "A-019", collection: "Arroyo", name: "Cantle", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-019-1.jpg", "A-019-2.jpg"] },
  { number: "A-020", collection: "Arroyo", name: "Lacunose", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-020-1.jpg", "A-020-2.jpg"] },
  { number: "A-021", collection: "Arroyo", name: "Schlieren", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-021-1.jpg", "A-021-2.jpg"] },
  { number: "A-022", collection: "Arroyo", name: "Acheulean", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-022-1.jpg", "A-022-2.jpg"] },
  { number: "A-023", collection: "Arroyo", name: "Ligneous", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-023-1.jpg", "A-023-2.jpg"] },
  { number: "A-024", collection: "Arroyo", name: "Con Leche", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-024-1.jpg", "A-024-2.jpg"] },
  { number: "A-025", collection: "Arroyo", name: "Cincture", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-025-1.jpg", "A-025-2.jpg"] },
  { number: "A-026", collection: "Arroyo", name: "Cordovan", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-026-1.jpg", "A-026-2.jpg"] },
  { number: "A-027", collection: "Arroyo", name: "Fibril", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-027-1.jpg", "A-027-2.jpg"] },
  { number: "A-028", collection: "Arroyo", name: "Steele", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-028-1.jpg", "A-028-2.jpg"] },
  { number: "A-029", collection: "Arroyo", name: "Gossamer", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-029-1.jpg", "A-029-2.jpg"] },
  { number: "A-030", collection: "Arroyo", name: "Scapular", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-030-1.jpg", "A-030-2.jpg", "A-030-3.jpg"] },
  { number: "A-031", collection: "Arroyo", name: "Liesegang", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-031-1.jpg", "A-031-2.jpg"] },
  { number: "A-032", collection: "Arroyo", name: "Schistose", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-032-1.jpg", "A-032-2.jpg"] },
  { number: "A-033", collection: "Arroyo", name: "Biseau", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-033-1.jpg", "A-033-2.jpg"] },
  { number: "A-034", collection: "Arroyo", name: "Selachian", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["A-034-1.jpg", "A-034-2.jpg"] },
];

/* Shipping, by size group, in dollars. The cart uses the highest one among
   the rocks in an order (one box). null shows "—" until it's decided. */
window.SHIPPING = { Scree: null, Talus: null, Murlin: null };
