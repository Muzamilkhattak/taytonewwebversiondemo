/* Tayto menu. Names, prices and descriptions from taytodelivery.com (DHA Phase 2 branch), 25 Dec 2026.
   id is also the image name in /img. big = double-width card. */
window.TAYTO = {
  sections: [
    { id: 'kids', name: 'Kids meals', items: [
      { id: 'kid-chicken', n: 'Kids meal, chicken', p: 749, d: 'Chicken burger, golden fries and a mango juice.', big: 1 },
      { id: 'kid-fish', n: 'Kids meal, fish', p: 749, d: 'Fish burger, golden fries and a mango juice.', big: 1 } ] },
    { id: 'starters', name: 'Starters', items: [
      { id: 'wings-platter', n: 'Wings platter', p: 1299, d: '3 BBQ, 3 honey and 3 fried wings.', big: 1, tag: 'Popular' },
      { id: 'chicken-strips', n: 'Chicken strips', p: 849, d: 'Fried with herbs, served with cocktail sauce.' },
      { id: 'loaded-fries', n: 'Loaded fries', p: 1099, d: '' },
      { id: 'chicken-wings', n: 'Chicken wings', p: 849, d: '6 pieces.' },
      { id: 'stuffed-strips', n: 'Stuffed chicken strips', p: 999, d: 'Fried with herbs, served with cocktail sauce.' },
      { id: 'meat-trilogy', n: 'Meat trilogy', p: 1399, d: '3 fish strips, 3 chicken strips and a piece of fried chicken.', big: 1 },
      { id: 'nachos', n: 'Chicken nachos', p: 949, d: 'Spicy nachos, grilled chicken chunks, salsa and sour cream.', tag: 'Popular' },
      { id: 'fish-strips', n: 'Fish strips', p: 949, d: 'With fries and a tartar dip.' },
      { id: 'fries', n: 'Plain french fries', p: 399, d: '' },
      { id: 'curly-fries', n: 'Curly french fries', p: 499, d: '' } ] },
    { id: 'soups', name: 'Soups and salads', items: [
      { id: 'mushroom-soup', n: 'Creamy chicken mushroom soup', p: 849, d: 'Creamy chicken and wild mushroom, served in a bread bowl.', big: 1 },
      { id: 'hot-sour-soup', n: 'Hot and sour soup', p: 699, d: 'Our traditional hot and sour.', photo: 1 },
      { id: 'caesar', n: 'Caesar chicken salad', p: 899, d: 'Grilled chicken, caesar dressing, jalapeños, olives and a garlic bread roll.' } ] },
    { id: 'pasta', name: 'Pasta', items: [
      { id: 'parmesan', n: 'Chicken parmesan', p: 1849, d: 'Penne and crumb-fried chicken in creamy mushroom sauce with parmesan.' },
      { id: 'crispy-penne', n: 'Crispy penne pasta', p: 1849, d: 'Penne, crumb-fried chicken, bell peppers and mushroom sauce.' },
      { id: 'pesto', n: 'Chicken pesto', p: 1849, d: 'Alfredo with crumb-fried chicken in pesto basil sauce.' },
      { id: 'fettuccine', n: 'Chicken fettuccine', p: 1849, d: 'Grilled chicken breast fillet topped with creamy pasta sauce.' } ] },
    { id: 'chicken', name: 'Chicken burgers', items: [
      { id: 'la-honey', n: 'LA crispy honey', p: 1045, d: '125g crumb-fried breast fillet with honey mustard sauce.' },
      { id: 'zapper', n: 'Zapper chicken', p: 999, d: 'Crispy golden fried chicken burger.' },
      { id: 'mushroom-burger', n: 'Loaded chicken mushroom', p: 999, d: '250g grilled chicken patty with sautéed mushroom sauce.', tag: 'Hot selling' },
      { id: 'vegas', n: 'Vegas chicken cheese', p: 1099, d: '125g grilled breast fillet with BBQ Delight sauce.' },
      { id: 'spicy-fried', n: 'Spicy fried chicken', p: 999, d: 'Crumb-fried breast fillet with spicy signature sauce.' },
      { id: 'california', n: 'California crispy', p: 999, d: '125g crumb-fried breast fillet with garlic mayo.' },
      { id: 'jalapeno', n: 'Loaded chicken jalapeño', p: 1045, d: '250g grilled chicken patty with loaded jalapeño sauce.' },
      { id: 'maryland', n: 'Maryland fillet', p: 849, d: 'Crispy chicken fillet with cocktail sauce.' } ] },
    { id: 'smash', name: 'Beef smash burgers', items: [
      { id: 'classic', n: 'Classic smash', p: 799, p2: 1149, d: 'Smashed beef patty, cheese, lettuce and mayo mustard sauce.', photo: 1 },
      { id: 'smoke-show', n: 'Smoke show', p: 849, p2: 1199, d: 'Cheese, lettuce, mayo mustard and smoky BBQ sauce with jalapeño chunks.', photo: 1 },
      { id: 'oklahoma', n: 'Oklahoma smash', p: 849, p2: 1199, d: 'Cheese, onion jam, pickled jalapeños, lettuce and a hot, tangy sauce.', photo: 1 },
      { id: 'shroom', n: 'Shroom affair', p: 899, p2: 1249, d: 'Cheese, creamy mushroom sauce, lettuce and mayo.', photo: 1 },
      { id: 'baconator', n: 'Baconator', p: 1199, p2: 1549, d: 'Cheese, beef bacon, onion rings, onion jam, lettuce and BBQ sauce.', photo: 1 },
      { id: 'popper', n: 'The popper smash', p: 1199, p2: 1549, d: 'Cheese, two jalapeño popper sticks, lettuce and a hot, tangy sauce.', photo: 1 } ] },
    { id: 'fish', name: 'Fish', items: [
      { id: 'fish-chips', n: 'Fish and chips', p: 1699, d: 'Golden fried fish with tartar sauce and fries.', big: 1 },
      { id: 'fish-burger', n: 'Fish patty burger', p: 999, d: 'Crispy fried fish patty with tartar sauce.', tag: 'Popular' },
      { id: 'moroccan-fish', n: 'Moroccan fish', p: 1699, d: 'Fried fillet, Moroccan sauce, sautéed veggies and a side.' } ] },
    { id: 'grill', name: 'Steak and grill', items: [
      { id: 'steak', n: 'Herb olive beef steak', p: 2999, d: 'Undercut marinated in olive oil, with sautéed veggies, garlic rice and a side.', big: 1 },
      { id: 'peri-half', n: 'Peri peri half chicken', p: 1849, d: 'With sautéed veggies, garlic rice and a side.' },
      { id: 'peri-quarter', n: 'Peri peri quarter chicken', p: 1199, d: 'Served with garlic rice.' },
      { id: 'mexican-flame', n: 'Mexican flame', p: 1849, d: 'Grilled breast fillet topped with spicy Mexican sauce.' },
      { id: 'moroccan-delight', n: 'Moroccan delight', p: 1849, d: 'Grilled breast fillet, mildly spicy Moroccan sauce.' },
      { id: 'tarragon', n: 'Vintage tarragon', p: 1849, d: 'Grilled breast fillet topped with tarragon sauce.' },
      { id: 'mississippi', n: 'Mississippi chicken', p: 1849, d: 'Grilled breast fillet topped with creamy mushroom sauce.' } ] },
    { id: 'quick', name: 'Quick bites', items: [
      { id: 'wrap', n: 'Crispy crunch wrap', p: 999, d: 'Fried chicken wrap with cocktail sauce and fries.', big: 1 },
      { id: 'club', n: 'Club house sandwich', p: 999, d: 'Grilled chicken, iceberg, cheese and signature sauce.', big: 1 } ] },
    { id: 'desserts', name: 'Desserts', items: [
      { id: 'lava', n: 'Molten lava', p: 749, d: '', big: 1 },
      { id: 'choc-cake', n: 'Chocolate cake', p: 649, d: '' },
      { id: 'milky-cake', n: 'Milky cake', p: 699, d: '' },
      { id: 'cheese-cake', n: 'Cheese cake', p: 699, d: '' },
      { id: 'brownie', n: 'Chocolate walnut brownie', p: 649, d: '' },
      { id: 'ice-vanilla', n: 'Vanilla ice cream', p: 249, d: '2 scoops.' },
      { id: 'ice-choc', n: 'Chocolate ice cream', p: 249, d: '2 scoops.' } ] }
  ],
  drinks: [
    { name: 'Lemonade and mojitos', items: [
      { id: 'mint-margarita', n: 'Mint margarita', p: 545 }, { id: 'blue-lagoon', n: 'Blue lagoon mojito', p: 649 },
      { id: 'straw-lemonade', n: 'Strawberry lemonade', p: 545 }, { id: 'blueberry-mojito', n: 'Blueberry mojito', p: 649 },
      { id: 'straw-mojito', n: 'Strawberry mojito', p: 649 }, { id: 'mint-diet', n: 'Mint margarita (diet)', p: 545 } ] },
    { name: 'Smoothies and shakes', items: [
      { id: 'oreo-shake', n: 'Oreo chocolate shake', p: 599 }, { id: 'straw-smoothie', n: 'Strawberry smoothie', p: 699 },
      { id: 'mango-smoothie', n: 'Mango smoothie', p: 699 }, { id: 'choc-shake', n: 'Chocolate shake', p: 599 },
      { id: 'blueberry-smoothie', n: 'Blueberry smoothie', p: 699 }, { id: 'straw-shake', n: 'Strawberry shake', p: 599 },
      { id: 'rasp-smoothie', n: 'Raspberry smoothie', p: 699 }, { id: 'banana-shake', n: 'Banana shake', p: 599 } ] },
    { name: 'Cold coffee', items: [
      { id: 'ice-latte', n: 'Ice latte', p: 549 }, { id: 'caramel-frappe', n: 'Caramel frappe', p: 699 },
      { id: 'cold-coffee', n: 'Blended cold coffee', p: 599 }, { id: 'hazelnut-frappe', n: 'Hazelnut frappe', p: 699, img: 'tayto' } ] },
    { name: 'Hot coffee', items: [
      { id: 'caramel-latte', n: 'Caramel latte', p: 649 }, { id: 'cafe-latte', n: 'Cafe latte', p: 549 },
      { id: 'hot-choc', n: 'Hot chocolate', p: 649 }, { id: 'hazelnut-latte', n: 'Hazelnut latte', p: 649 },
      { id: 'spanish-latte', n: 'Spanish latte', p: 549 }, { id: 'americano', n: 'Americano', p: 549 },
      { id: 'cappuccino', n: 'Cappuccino', p: 549, img: 'tayto' } ] },
    { name: 'Tea', items: [
      { id: 'lemon-tea', n: 'Lemon ice tea', p: 549, d: '600ml' }, { id: 'peach-tea', n: 'Peach ice tea', p: 549 },
      { id: 'pak-tea', n: 'Pakistani mix tea', p: 299 }, { id: 'cardamom-tea', n: 'Cardamom mix tea', p: 299 },
      { id: 'green-tea', n: 'Green tea', p: 175 }, { id: 'black-tea', n: 'Black tea', p: 175 } ] },
    { name: 'Soft drinks and water', items: [
      { id: 'soft-drink', n: 'Soft drinks', p: 199 }, { id: 'diet-can', n: 'Diet can', p: 219 }, { id: 'water', n: 'Mineral water', p: 129 } ] }
  ],
  /* sold from the hero banner */
  deals: [{ id: 'hunger-duo', n: 'Hunger duo', p: 1699, d: 'Two chicken burgers, fries and two drinks.', photo: 1, tag: 'Deal' }],
  popular: ['mushroom-burger', 'wings-platter', 'fish-burger', 'nachos'],
  goesWith: ['curly-fries', 'mint-margarita', 'lemon-tea', 'water'],
  fee: 149,
  areas: ['DHA Phase 2', 'Amazon Mall', 'Dhok Rajgan', 'Jeddah Town', 'Zaraj Housing Society'],
  branches: [
    { n: 'DHA Central Park', city: 'Islamabad', a: 'Food Court, Central Park, DHA Phase 2', t: '0311 1444095', s: ['bike Delivery', 'bag Pickup', 'dine Dine-in'], m: '33.5300646,73.1656119' },
    { n: 'F-6 Markaz', city: 'Islamabad', a: 'Plot 16-A, Shop 1, 2 and 3, Mount View Plaza, Ground Floor', t: '0305 5552815', s: ['bag Pickup'], m: '33.7317431,73.0792725' },
    { n: 'I-8 Markaz', city: 'Islamabad', a: 'Plot 27, Vista, Shop 119-FF', t: '0305 5552807', s: ['bag Pickup'], m: '33.6676419,73.0745900' },
    { n: 'G-9 Pak China Mall', city: 'Islamabad', a: 'Plot 25-A, Pak China Mall, Shop 14, 5th Floor, G-9 Markaz', t: '0305 5552819', s: ['bag Pickup'], m: '33.6893127,73.0341126' },
    { n: 'Emporium Mall', city: 'Lahore', a: 'Outlet 214, Emporium Mall, Johar Town', t: '0305 5552826', s: ['bag Pickup'], m: '31.4669524,74.2653023' }
  ],
  whatsapp: '923445611117'
};
