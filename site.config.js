// All content for the demo lives here. To turn this into a real client site,
// change this file (and the photos), not the component.
//
// Mistwood Café is a MADE-UP café used as a sample design for cold calls.
// Every price, timing and address below is sample content.

// Free Unsplash photos, linked directly (Unsplash licence: free to use, no permission needed).
const u = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const photos = {
  hero: u('1728761390316-935ffeb3fbcc', 2000),   // airy cafe with trees
  mist: u('1660294534543-eb2bb92ed40f'),          // misty forest road
  chai: u('1761483281417-778013dc0177'),          // chai into clay cups
  strawberry: u('1723241663275-9a44318e367f'),    // strawberries and cream
  vadapav: u('1769030905851-c0e0a4fe5c51'),       // vada pav
  coffee: u('1636920272028-c27f1ae474c3'),        // spiced coffee
  counter: u('1511081692775-05d0f180a065'),       // cafe counter
  jar: u('1769434128978-05cff39dd5c1'),           // strawberry cream jar
};

export const site = {
  name: 'Mistwood Café',
  place: 'Mahabaleshwar',
  // Shown at the very top. Keep it on the demo so nobody mistakes it for a real café.
  demoBanner: 'Sample design · Mistwood Café is a made-up café, created to show what your café’s website could look like.',

  // Your own contact for "Want a site like this?" (leave empty to hide that strip).
  // Example: maker: { name: 'Suraj', whatsapp: '919800000000' }
  maker: { name: '', whatsapp: '' },

  address: 'Main Market Road, Mahabaleshwar (sample address)',
  phone: '+91 00000 00000',
  instagram: 'mistwood.cafe', // sample handle, links are disabled on the demo
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Mahabaleshwar,+Maharashtra',
  mapEmbed: 'https://maps.google.com/maps?q=Mahabaleshwar,%20Maharashtra&z=14&output=embed',

  hero: {
    eyebrow: 'Chai · Coffee · Strawberry specials',
    title: 'Hot chai, fresh strawberries and a window on the mist.',
    lead: 'A small hill café for slow mornings and rainy afternoons. Breakfast, snacks and seasonal strawberry treats, a short walk from the market.',
  },

  info: [
    { label: 'Open daily', value: '8:00 AM – 10:00 PM' },
    { label: 'Find us', value: 'Main Market Road' },
    { label: 'Price for two', value: '₹400 – ₹600' },
    { label: 'Food', value: 'Pure veg · Jain on request' },
  ],

  about: {
    tag: 'Our café',
    title: 'Made for misty mornings',
    text: 'Wooden tables, big windows and the smell of fresh chai. Come in from the viewpoints, warm up, and stay as long as you like.',
    features: [
      { title: 'Window seating', text: 'Watch the clouds roll over the hills while you eat.' },
      { title: 'Strawberry season', text: 'Fresh local strawberries with cream, in shakes and in waffles.' },
      { title: 'Family friendly', text: 'Space for groups, high chairs, and a kids’ menu.' },
    ],
  },

  menuNote: 'Sample menu and prices. Your real menu goes here, and is easy to update.',
  menu: [
    { cat: 'Chai & Coffee', items: [
      { name: 'Cutting chai', desc: 'Ginger and cardamom, served in a kulhad', price: 30 },
      { name: 'Masala chai pot', desc: 'For two, with a plate of Parle-G', price: 90 },
      { name: 'Filter coffee', desc: 'Strong, South Indian style', price: 70 },
      { name: 'Cinnamon cappuccino', desc: 'With star anise and cinnamon', price: 140 },
      { name: 'Hot chocolate', desc: 'Thick and rich, for rainy days', price: 160 },
    ] },
    { cat: 'Breakfast', items: [
      { name: 'Poha', desc: 'With peanuts, sev and lemon', price: 70 },
      { name: 'Upma', desc: 'With coconut chutney', price: 70 },
      { name: 'Paneer bhurji pav', desc: 'Spiced scrambled paneer, two pav', price: 140 },
      { name: 'Cheese chilli toast', desc: 'On thick bread, crisp edges', price: 120 },
    ] },
    { cat: 'Snacks', items: [
      { name: 'Vada pav', desc: 'With dry garlic chutney and fried chilli', price: 40 },
      { name: 'Corn pattice', desc: 'A Mahabaleshwar favourite', price: 90 },
      { name: 'Bombay sandwich', desc: 'Grilled, with green chutney', price: 120 },
      { name: 'Maggi, hill style', desc: 'With veggies and cheese', price: 100 },
    ] },
    { cat: 'Strawberry specials', items: [
      { name: 'Strawberries & cream', desc: 'Fresh local strawberries, chilled cream', price: 150, tag: 'Season' },
      { name: 'Strawberry thick shake', desc: 'With a scoop of vanilla ice cream', price: 170 },
      { name: 'Strawberry waffle', desc: 'Warm waffle, cream, fresh berries', price: 190 },
      { name: 'Mulberry & strawberry cooler', desc: 'Light and fizzy', price: 130 },
    ] },
  ],

  specials: {
    tag: 'House favourites',
    title: 'What people come back for',
    items: [
      { title: 'Chai in a kulhad', text: 'Brewed all day with ginger and cardamom.', photo: 'chai' },
      { title: 'Strawberries & cream', text: 'The Mahabaleshwar classic, made fresh.', photo: 'strawberry' },
      { title: 'Vada pav', text: 'Hot, crisp, with our own garlic chutney.', photo: 'vadapav' },
    ],
  },

  gallery: [
    { photo: 'counter', caption: 'The counter' },
    { photo: 'coffee', caption: 'Cinnamon cappuccino' },
    { photo: 'mist', caption: 'Monsoon outside' },
    { photo: 'jar', caption: 'Strawberry cream jar' },
    { photo: 'chai', caption: 'Chai time' },
    { photo: 'hero', caption: 'Window seats' },
  ],

  reviews: {
    tag: 'Guests',
    title: 'Your Google reviews, right here',
    text: 'On your site, your real Google reviews appear in this section. We never write reviews for you.',
    count: 3,
  },

  reserve: {
    tag: 'Reserve',
    title: 'Book a table',
    text: 'Send your details and the café confirms on WhatsApp.',
  },
};
