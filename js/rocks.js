/* rawk: the rock list.
   Every page that shows rocks reads from this one list.

   To add a rock: copy one entry (from { to },), paste it at the end,
   and change the details. Leave a value as null if it isn't known yet.

   number      catalog number, as text: "0010"
   name        the rock's name
   size        "Beginner" (smallest), "Intermediate" or "Advanced" (largest)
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

   Everything below is placeholder until the real rocks are photographed. */

window.ROCKS = [
  { number: "0001", name: "Name", size: "Beginner",     price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true,  photos: [] },
  { number: "0002", name: "Name", size: "Advanced",     price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true,  photos: [] },
  { number: "0003", name: "Name", size: "Intermediate", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true,  photos: [] },
  { number: "0004", name: "Name", size: "Beginner",     price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: true,  photos: [] },
  { number: "0005", name: "Name", size: "Intermediate", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: true,  featured: false, photos: [] },
  { number: "0006", name: "Name", size: "Advanced",     price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: [] },
  { number: "0007", name: "Name", size: "Beginner",     price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: true,  featured: false, photos: [] },
  { number: "0008", name: "Name", size: "Intermediate", price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: [] },
  { number: "0009", name: "Name", size: "Advanced",     price: null, height: null, width: null, depth: null, weight: null, foundWhere: null, foundWhen: null, description: null, sold: false, featured: false, photos: [] },
];

/* Shipping, by size group, in dollars. The cart uses the highest one among
   the rocks in an order (one box). null shows "—" until it's decided. */
window.SHIPPING = { Beginner: null, Intermediate: null, Advanced: null };
