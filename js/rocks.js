/* rawk: the rock list.
   Every page that shows rocks reads from this one list.

   To add a rock: copy one entry (from { to },), paste it at the end,
   and change the details. Leave a value as null if it isn't known yet.

   number      catalog number, as text: "0010"
   name        the rock's name
   size        "Scree" (smallest), "Talus" or "Murlin" (largest)
   price       a number, like 40 (no $ sign). null shows "$—"
   height, width, depth   numbers, in inches
   weight      a number, in ounces
   foundWhere  where it was found
   foundWhen   when it was found
   description a few sentences
   sold        true or false. Sold rocks stay listed, marked sold.
   featured    true shows it on the home page
   photos      file names in images/rocks/, first one is the main photo.
               [] shows the grey placeholder box.

   Names, size groups and photos come from the rawk photo desk. */

window.ROCKS = [
  { number: "0002", name: "Redwood", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true, photos: ["0002-1.jpg", "0002-2.jpg"] },
  { number: "0003", name: "Spume", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0003-1.jpg", "0003-2.jpg"] },
  { number: "0004", name: "Tepui", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0004-1.jpg", "0004-2.jpg"] },
  { number: "0005", name: "Pastèque", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true, photos: ["0005-1.jpg", "0005-2.jpg"] },
  { number: "0006", name: "Brindle", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0006-1.jpg", "0006-2.jpg"] },
  { number: "0007", name: "Abri", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0007-1.jpg", "0007-2.jpg"] },
  { number: "0008", name: "Suffuse", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0008-1.jpg", "0008-2.jpg"] },
  { number: "0009", name: "Wintergreen", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true, photos: ["0009-1.jpg", "0009-2.jpg"] },
  { number: "0010", name: "Xocolatl", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0010-1.jpg", "0010-2.jpg"] },
  { number: "0011", name: "Serac", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0011-1.jpg", "0011-2.jpg"] },
  { number: "0012", name: "Topo", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0012-1.jpg", "0012-2.jpg"] },
  { number: "0013", name: "Panforte", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0013-1.jpg", "0013-2.jpg"] },
  { number: "0014", name: "Rahat", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0014-1.jpg", "0014-2.jpg"] },
  { number: "0015", name: "O'api", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0015-1.jpg", "0015-2.jpg"] },
  { number: "0016", name: "Moraine", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0016-1.jpg", "0016-2.jpg"] },
  { number: "0017", name: "Labrador", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true, photos: ["0017-1.jpg", "0017-2.jpg"] },
  { number: "0018", name: "Tanja", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0018-1.jpg", "0018-2.jpg", "0018-3.jpg"] },
  { number: "0019", name: "Cerulean", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0019-1.jpg", "0019-2.jpg"] },
  { number: "0020", name: "Cantle", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0020-1.jpg", "0020-2.jpg"] },
  { number: "0021", name: "Lacunose", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0021-1.jpg", "0021-2.jpg"] },
  { number: "0022", name: "Schlieren", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0022-1.jpg", "0022-2.jpg"] },
  { number: "0023", name: "Acheulean", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0023-1.jpg", "0023-2.jpg"] },
  { number: "0024", name: "Ligneous", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0024-1.jpg", "0024-2.jpg"] },
  { number: "0025", name: "Con Leche", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0025-1.jpg", "0025-2.jpg"] },
  { number: "0026", name: "Cincture", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0026-1.jpg", "0026-2.jpg"] },
  { number: "0027", name: "Cordovan", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0027-1.jpg", "0027-2.jpg"] },
  { number: "0028", name: "Fibril", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0028-1.jpg", "0028-2.jpg"] },
  { number: "0029", name: "Steele", size: "Scree", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0029-1.jpg", "0029-2.jpg"] },
  { number: "0030", name: "Gossamer", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0030-1.jpg", "0030-2.jpg"] },
  { number: "0031", name: "Scapular", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0031-1.jpg", "0031-2.jpg", "0031-3.jpg"] },
  { number: "0032", name: "Liesegang", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0032-1.jpg", "0032-2.jpg"] },
  { number: "0033", name: "Schistose", size: "Talus", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0033-1.jpg", "0033-2.jpg"] },
  { number: "0034", name: "Biseau", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0034-1.jpg", "0034-2.jpg"] },
  { number: "0035", name: "Selachian", size: "Murlin", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: ["0035-1.jpg", "0035-2.jpg"] },
];

/* Shipping, by size group, in dollars. The cart uses the highest one among
   the rocks in an order (one box). null shows "—" until it's decided. */
window.SHIPPING = { Scree: null, Talus: null, Murlin: null };
