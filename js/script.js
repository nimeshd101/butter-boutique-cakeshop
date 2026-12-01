(() => {
  const MESSENGER_URL = 'https://m.me/487130154797968';
  const STORAGE_KEY = 'butter_boutique_bag_v1';
  const REVIEWS_STORAGE_KEY = 'butter_boutique_reviews_v1';

  const CAKES = [
    {
      id: 'floral-vanilla-tier',
      name: 'Floral Vanilla & Fig Tier',
      category: ['signature', 'wedding'],
      dietary: ['nut-free'],
      badge: 'Signature',
      image: 'assets/images/hero-floral-cake.jpg',
      notes: 'Velvety vanilla bean sponge layered with whipped buttercream, fresh figs, and florals.',
      description:
        'A Butter Boutique showstopper crafted with Madagascar vanilla bean sponge, silky Swiss meringue buttercream, and delicate floral accents.',
      tastingNotes: 'Rich butter vanilla, caramel fig, light cream',
      allergens: 'Wheat, Dairy, Eggs',
      sizes: [
        { label: '1 kg (Serves 10)', price: 6800 },
        { label: '1.5 kg (Serves 16)', price: 9600 },
        { label: '2-Tier (Serves 35)', price: 21500 },
      ],
    },
    {
      id: 'dark-chocolate-ganache',
      name: 'Belgian Chocolate Ganache',
      category: ['signature', 'celebration', 'eggless-gf'],
      dietary: ['eggless', 'nut-free'],
      badge: 'Bestseller',
      image: 'assets/images/chocolate-ganache-cake.jpg',
      notes: 'Deep cocoa sponge drenched in glossy dark chocolate ganache drip and fresh berries.',
      description:
        'Naturally eggless, ultra-moist chocolate fudge sponge coated in smooth dark chocolate ganache and topped with chocolate curls.',
      tastingNotes: 'Dark cocoa, roasted coffee note, silky fudge',
      allergens: 'Wheat, Dairy (Eggless)',
      sizes: [
        { label: '1 kg (Serves 10)', price: 6500 },
        { label: '1.5 kg (Serves 16)', price: 9200 },
        { label: '2 kg (Serves 24)', price: 12400 },
      ],
    },
    {
      id: 'strawberry-chantilly',
      name: 'Strawberry Chantilly Cream',
      category: ['signature', 'celebration'],
      dietary: ['nut-free'],
      badge: 'Fresh Favorite',
      image: 'assets/images/strawberry-chantilly-cake.jpg',
      notes: 'Light sponge layered with whipped cream peaks and fresh halved strawberries.',
      description:
        'A light, airy celebration cake balanced with fresh whipped chantilly cream and sweet seasonal berries.',
      tastingNotes: 'Fresh strawberry, light whipped cream, soft sponge',
      allergens: 'Wheat, Dairy, Eggs',
      sizes: [
        { label: '1 kg (Serves 10)', price: 6200 },
        { label: '1.5 kg (Serves 16)', price: 8900 },
        { label: '2 kg (Serves 24)', price: 11800 },
      ],
    },
    {
      id: 'pistachio-rose',
      name: 'Pistachio & Rosewater Cake',
      category: ['celebration', 'eggless-gf'],
      dietary: ['gluten-free'],
      badge: 'Artisan Pick',
      image: 'assets/images/pistachio-rose-cake.jpg',
      notes: 'Almond-pistachio sponge frosted in pastel green cream and crushed roasted pistachios.',
      description:
        'Crafted with almond flour and roasted pistachios, subtly scented with rosewater and finished with dried rose petals.',
      tastingNotes: 'Roasted pistachio, warm cardamom, soft rose',
      allergens: 'Tree Nuts (Pistachio, Almond), Dairy, Eggs',
      sizes: [
        { label: '1 kg (Serves 10)', price: 7400 },
        { label: '1.5 kg (Serves 16)', price: 10500 },
        { label: '2 kg (Serves 24)', price: 13900 },
      ],
    },
    {
      id: 'lemon-elderflower',
      name: 'Lemon & Honey Blossom',
      category: ['wedding', 'celebration'],
      dietary: ['nut-free'],
      badge: 'Citrus Bright',
      image: 'assets/images/lemon-elderflower-cake.jpg',
      notes: 'Zesty lemon curd filling, ivory buttercream, candied citrus, and golden honeycomb.',
      description:
        'Bright citrus sponge layered with tangy house-made lemon curd and silky buttercream, crowned with honeycomb shards.',
      tastingNotes: 'Fresh lemon zest, wildflower honey, creamy butter',
      allergens: 'Wheat, Dairy, Eggs',
      sizes: [
        { label: '1 kg (Serves 10)', price: 6600 },
        { label: '1.5 kg (Serves 16)', price: 9400 },
        { label: '2-Tier (Serves 35)', price: 20500 },
      ],
    },
    {
      id: 'cupcake-tart-box',
      name: 'Cupcakes & Fruit Tart Box',
      category: ['tarts', 'eggless-gf'],
      dietary: ['eggless'],
      badge: 'Gift Box',
      image: 'assets/images/patisserie-assortment.jpg',
      notes: 'Assorted box of buttercream swirl cupcakes, lemon meringue tartlets, and berry tarts.',
      description:
        'Ideal for gifting, tea gatherings, and birthdays. Available in boxes of 6 or 12 freshly baked treats.',
      tastingNotes: 'Buttery pastry crust, citrus meringue, vanilla swirl',
      allergens: 'Wheat, Dairy (Eggless option)',
      sizes: [
        { label: 'Box of 6', price: 3900 },
        { label: 'Box of 12', price: 7400 },
      ],
    },
  ];

  const GOOGLE_REVIEWS = [
    {
      name: 'Gamitha Senanayake',
      meta: 'Local Guide · 17 reviews · 4 months ago',
      rating: 5,
      avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjXkLyREPV8l7pckgcXRd0b7ldjPJU81M2PnEe3AxL6Ed18kT3Hf=w30-h30-p-rp-mo-ba12-br100',
      text: 'We ordered the cheesecake and a matcha latte. They were a bit on the expensive side, but both were absolutely delicious and worth trying. The flavors were rich, and everything was beautifully prepared.',
      tags: ['Dine-in', 'Rs 2,000–3,000', 'Food 5/5 · Service 5/5 · Atmosphere 5/5', 'Recommended: Blueberry Cheesecake Full'],
    },
    {
      name: 'Osanda Vidanapathirana',
      meta: 'Local Guide · 205 reviews · 4 months ago',
      rating: 4,
      avatar: '',
      text: 'Paris brest and hot matcha latte was superb, ice tea was good too, portion size of beverages wasn’t enough for the price, overall foods taste great, unfortunately they haven’t had cinnamon rolls, parking available for 4–5 vehicles.',
      tags: ['Dine-in', 'Rs 2,000–3,000', 'Food 4/5 · Service 4/5 · Atmosphere 5/5'],
    },
    {
      name: 'Nilupuli H',
      meta: 'Local Guide · 13 reviews · 2 months ago',
      rating: 5,
      avatar: '',
      text: 'We tried Arabian Knight (vanilla cake soaked in rose water and layered with lychee and raspberry. Topped w pistachios) AND passion fruit cake (vanilla base, passion fruit curd). Both were so very delicious and a must try 🍰 Absolutely loved the service by Sohan!',
      tags: ['Arabian Knight', 'Passion Fruit Cake', 'Service by Sohan'],
    },
    {
      name: 'Savidya Wickramasingha',
      meta: 'Local Guide · 10 reviews · 6 months ago',
      rating: 5,
      avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjW6WHn-QIrZ76po4oyvqHQfREHK06gzL5l91N0iA3EO3xUehS-M=w30-h30-p-rp-mo-ba12-br100',
      text: 'Tried the Coffee and Milk Tres Leches and it was absolutely yummy! 😍✨ The cake was soft, rich, and perfectly moist with amazing flavor. Every bite melted in my mouth. Definitely a must-try dessert for sweet lovers! 🍰☕',
      tags: ['Coffee and Milk Tres Leches'],
    },
    {
      name: 'Mohan Fernando',
      meta: 'Local Guide · 903 reviews · 3 months ago',
      rating: 5,
      avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjV416xc8CCZeh8Pv5EeCtgfdzl3ZAsGelBvX-SFi9mg6MqN3eyG6w=w30-h30-p-rp-mo-ba12-br100',
      text: 'The go to place for superb desserts, coffee and drinks. Their cakes are uncompromising in quality and size. Most people share a 🍰 of cake. Chilled atmosphere and efficient staff. Do try it.',
      tags: ['Takeout', 'Dinner', 'Rs 1,000–2,000'],
    },
    {
      name: 'Dilini Hasangika',
      meta: '9 reviews · 1 photo · 4 months ago',
      rating: 5,
      avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjUXv2CIZoh4TXKKE52D6-WgBtFoA5fCeZlbNN5_-crrXcF7JkHP=w30-h30-p-rp-mo-br100',
      text: 'Butter Boutique is one of my favorite places, and without a doubt, one of the best spots for matcha in the country. As a huge matcha fan, I’ve tried it in many places, and theirs is consistently excellent. The cakes are absolutely delicious, and every coffee I’ve had has been amazing. The quality of the food and drinks is always top-notch. What truly makes this place special is the staff. Every team member is warm, friendly, and genuinely committed to providing the best customer service. They always make you feel welcome, and their attention to detail keeps me coming back. Highly recommended for anyone who loves great matcha, delicious cakes, excellent coffee, and outstanding service!',
      tags: ['Matcha', 'Cakes', 'Coffee', 'Food 5/5 · Service 5/5 · Atmosphere 5/5'],
    },
    {
      name: 'Mayukha de Silva',
      meta: 'Local Guide · 100 reviews · 1 month ago',
      rating: 5,
      avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjWCJbLwQjUis9NwsJwDXAXQE6g-EqeDWVVydr0V1X3K4mf6FTE=w30-h30-p-rp-mo-ba12-br100',
      text: 'Highly recommended for anyone looking for something special, delicious, and made with love. The quality, taste, and overall presentation truly reflect the care and passion behind their work. The service was also impressive, making the entire experience even more enjoyable. Wishing Butter Boutique continued success and many more happy customers! ❤️',
      tags: ['Dine-in', 'Rs 1,000–2,000', 'Food 5/5 · Service 5/5 · Atmosphere 5/5', 'Recommended: Cakes, Cheesecake, Pistachio Cake'],
    },
    {
      name: 'Induwaraa Madhavi',
      meta: 'Local Guide · 13 reviews · 1 month ago',
      rating: 5,
      avatar: '',
      text: 'It was my first time visiting this beautiful place, and I absolutely loved it! ✨ The ambiance was lovely, the staff were so warm and welcoming, and the food was simply amazing. I’m not usually a big fan of cakes, but I genuinely enjoyed every bit of the wonderful variety they had to offer. 🍰❤️ Such a lovely experience, and I’m definitely looking forward to visiting again!',
      tags: ['Rs 1,000–2,000', 'Food 5/5 · Service 5/5 · Atmosphere 5/5'],
    },
    {
      name: 'Chathumini Kuruppu',
      meta: 'Local Guide · 17 reviews · 35 photos · 4 months ago',
      rating: 5,
      avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjWusRy-zAxVhZLQyqrZSA2-h1uB0USWwT4mkEQdGGvGh5dFRUr5Eg=w30-h30-p-rp-mo-ba12-br100',
      text: 'Go to cafe for coffee and cakes. Their creme brulee iced coffee and tres leches are the best. Regular at this place!!!',
      tags: ['Dine-in', 'Creme Brulee Iced Coffee', 'Tres Leches'],
    },
    {
      name: 'Shireez Lehmann',
      meta: 'Local Guide · 33 reviews · 20 photos · 3 months ago',
      rating: 5,
      avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjVBN3xb3xCS5TLuIh_pCb66T0FK4yrHrw0So8esNxzQRMwz1PwcRA=w30-h30-p-rp-mo-ba12-br100',
      text: '⭐⭐⭐⭐⭐ The staff at Butter Boutique, especially the team at the Rosemead outlet, are absolutely amazing. I accidentally placed my pickup order at the Nawala outlet instead of Rosemead, and there wasn’t any way to cancel or change it. Even though the mistake was completely mine, the boys at the Rosemead outlet were so kind and understanding. They went out of their way to prepare the exact same order for me without charging me again. Their kindness, patience, and excellent customer service truly stood out. It’s rare to come across staff who are so genuinely helpful. Thank you for turning my mistake into such a positive experience. I’ll definitely be coming back!',
      tags: ['Rosemead outlet', 'Customer service', 'Food 5/5 · Service 5/5 · Atmosphere 5/5'],
    },
    {
      name: 'Dasikaran Selvaraj',
      meta: '4 reviews · 4 months ago',
      rating: 5,
      avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjUpILAw2eDoh-iBoA7NvXbd8rm0JENnrV4O4_kDLwng9OdUSs6-=w30-h30-p-rp-br100',
      text: 'I highly recommend this wonderful place! The customer service is truly exceptional. I ordered a full birthday cake, and they paid close attention to every single detail. They even stayed with me until I got into my vehicle, making sure everything was perfectly taken care of. Such thoughtful and outstanding service. Highly recommended! ❤️',
      tags: ['Birthday cake', 'Food 5/5 · Service 5/5 · Atmosphere 5/5'],
    },
  ];

  const OFFERING_DETAILS = {
    signature: {
      description: 'Choose a cake size, sponge, filling, colors, and theme. Share your celebration date and inspiration in the order form, and the team can confirm the design and final price.',
      orderService: 'Signature & Theme Cakes',
      note: 'Interested in a signature or themed celebration cake.',
    },
    tiered: {
      description: 'Plan a two- or three-tier cake for weddings and engagements. Include your event date, guest count, flavor choices, and decoration ideas so the team can discuss the details with you.',
      orderService: 'Bespoke Tiered Cakes',
      note: 'Interested in a bespoke wedding or tiered cake.',
    },
    'treat-box': {
      description: 'Order an assorted box of cupcakes and tartlets for gifting, tea, or events. Mention the box size, preferred flavors, and any dietary requests in your inquiry.',
      orderService: 'Cupcakes & Dessert Boxes',
      note: 'Interested in cupcakes or a dessert treat box.',
    },
  };
  const CUSTOM_STUDIO = {
    tiers: [
      { id: 'single-1kg', label: '1-Tier (1 kg)', servings: 'Serves 8–10', price: 5800, tierCount: 1 },
      { id: 'single-15kg', label: '1-Tier (1.5 kg)', servings: 'Serves 12–16', price: 8200, tierCount: 1 },
      { id: 'two-tier', label: '2-Tier (3 kg)', servings: 'Serves 28–35', price: 18500, tierCount: 2 },
      { id: 'three-tier', label: '3-Tier Wedding (5 kg)', servings: 'Serves 55–70', price: 34000, tierCount: 3 },
    ],
    sponges: [
      { id: 'vanilla', label: 'Butter Vanilla', color: '#f4e3b8', price: 0 },
      { id: 'chocolate', label: 'Rich Chocolate', color: '#4d2c24', price: 500 },
      { id: 'lemon', label: 'Zesty Lemon', color: '#f6df7e', price: 500 },
      { id: 'pistachio', label: 'Pistachio', color: '#9eb48c', price: 900 },
      { id: 'red-velvet', label: 'Red Velvet', color: '#a83846', price: 750 },
    ],
    fillings: [
      { id: 'buttercream', label: 'Vanilla Buttercream', color: '#fffaf0', price: 0 },
      { id: 'strawberry', label: 'Strawberry Cream', color: '#f29eb6', price: 650 },
      { id: 'caramel', label: 'Salted Caramel', color: '#d79b60', price: 750 },
      { id: 'ganache', label: 'Dark Ganache', color: '#3b241d', price: 900 },
      { id: 'lemon-curd', label: 'Lemon Curd', color: '#f5d25c', price: 650 },
    ],
    finishes: [
      { id: 'smooth', label: 'Smooth Pastel Frosting', detail: 'Clean modern finish', price: 0 },
      { id: 'semi-naked', label: 'Semi-Naked Rustic', detail: 'Light buttercream', price: 450 },
      { id: 'cocoa-drip', label: 'Chocolate Drip Crown', detail: 'Glossy ganache drip', price: 950 },
      { id: 'floral-gold', label: 'Florals & Gold Accents', detail: 'Celebration style', price: 1800 },
    ],
    dietaryUpgrades: {
      standard: { label: 'Classic Recipe', price: 0 },
      eggless: { label: 'Eggless Recipe', price: 900 },
      'gluten-free': { label: 'Gluten-Free Almond', price: 1200 },
    },
  };

  const state = {
    category: 'all',
    dietary: new Set(),
    search: '',
    sort: 'featured',
    selectedSizes: Object.fromEntries(CAKES.map((cake) => [cake.id, 0])),
    custom: {
      tierId: 'single-15kg',
      spongeId: 'vanilla',
      fillingId: 'buttercream',
      finishId: 'smooth',
      inscription: 'Happy Birthday',
      dietary: 'standard',
    },
    cart: loadCart(),
    fulfillment: 'pickup',
    quickViewCakeId: null,
  };

  const els = {
    cakeGrid: document.getElementById('cake-grid'),
    categoryTabs: document.getElementById('category-tabs'),
    dietaryPills: document.querySelectorAll('.pill-filter'),
    cakeSearch: document.getElementById('cake-search'),
    cakeSort: document.getElementById('cake-sort'),
    cartCount: document.getElementById('cart-count'),
    cartSubtitle: document.getElementById('cart-subtitle'),
    cartItemsContainer: document.getElementById('cart-items-container'),
    cartFooter: document.getElementById('cart-footer'),
    cartSubtotal: document.getElementById('cart-subtotal'),
    cartDelivery: document.getElementById('cart-delivery'),
    cartTotal: document.getElementById('cart-total'),
    cartDrawer: document.getElementById('cart-drawer'),
    cartBackdrop: document.getElementById('cart-backdrop'),
    openCartBtn: document.getElementById('open-cart-btn'),
    closeCartBtn: document.getElementById('close-cart-btn'),
    orderDate: document.getElementById('order-date'),
    orderSlot: document.getElementById('order-slot'),
    checkoutBtn: document.getElementById('checkout-btn'),
    quickViewModal: document.getElementById('quick-view-modal'),
    closeQvBtn: document.getElementById('close-qv-btn'),
    qvImage: document.getElementById('qv-image'),
    qvBadges: document.getElementById('qv-badges'),
    qvTitle: document.getElementById('qv-title'),
    qvPrice: document.getElementById('qv-price'),
    qvDesc: document.getElementById('qv-desc'),
    qvNotes: document.getElementById('qv-notes'),
    qvAllergens: document.getElementById('qv-allergens'),
    qvSizes: document.getElementById('qv-sizes'),
    qvGiftNote: document.getElementById('qv-gift-note'),
    qvAddBtn: document.getElementById('qv-add-btn'),
    orderModal: document.getElementById('order-modal'),
    orderConfirmSummary: document.getElementById('order-confirm-summary'),
    orderReceipt: document.getElementById('order-receipt'),
    orderWaLink: document.getElementById('order-wa-link'),
    closeOrderModalBtn: document.getElementById('close-order-modal-btn'),
    tierOptions: document.getElementById('tier-options'),
    spongeOptions: document.getElementById('sponge-options'),
    fillingOptions: document.getElementById('filling-options'),
    finishOptions: document.getElementById('finish-options'),
    customInscription: document.getElementById('custom-inscription'),
    inscriptionCounter: document.getElementById('inscription-counter'),
    customDietary: document.getElementById('custom-dietary'),
    customServings: document.getElementById('custom-servings'),
    customPrice: document.getElementById('custom-price'),
    customSpecsSummary: document.getElementById('custom-specs-summary'),
    customSvgWrap: document.getElementById('custom-cake-svg-wrap'),
    plaquePreview: document.getElementById('plaque-preview'),
    addCustomCakeBtn: document.getElementById('add-custom-cake-btn'),
    addTastingBoxBtn: document.getElementById('add-tasting-box-btn'),
    inquiryForm: document.getElementById('order-form'),
    inquiryServiceSelect: document.getElementById('inq-service'),
    inquiryFulfillmentSelect: document.getElementById('inq-fulfillment'),
    inquiryDateLabel: document.getElementById('inq-date-label'),
    inquiryTimeField: document.getElementById('inq-time-field'),
    inquiryTimeInput: document.getElementById('inq-time'),
    inquiryFlavorSelect: document.getElementById('inq-flavor'),
    inquiryWeightSelect: document.getElementById('inq-weight'),
    inquiryThemeSelect: document.getElementById('inq-theme'),
    serviceDetailModal: document.getElementById('service-detail-modal'),
    serviceDetailTag: document.getElementById('service-detail-tag'),
    serviceDetailTitle: document.getElementById('service-detail-title'),
    serviceDetailCopy: document.getElementById('service-detail-copy'),
    serviceDetailPrice: document.getElementById('service-detail-price'),
    closeServiceDetailBtn: document.getElementById('close-service-detail-btn'),
    serviceOrderBtn: document.getElementById('service-order-btn'),
    inquiryFeedback: document.getElementById('inquiry-feedback'),
    orderMessagePreview: document.getElementById('order-message-preview'),
    orderMessengerButton: document.getElementById('order-messenger-button'),
    reviewsGrid: document.getElementById('reviews-grid'),
    reviewForm: document.getElementById('review-form'),
    reviewStarPicker: document.getElementById('review-star-picker'),
    reviewFeedback: document.getElementById('review-feedback'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileNav: document.getElementById('mobile-nav'),
    toastContainer: document.getElementById('toast-container'),
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }


  function openServiceDetails(card) {
    const offering = OFFERING_DETAILS[card.dataset.serviceId];
    if (!offering) return;
    els.serviceDetailTag.textContent = card.querySelector('.service-tag').textContent;
    els.serviceDetailTitle.textContent = card.querySelector('h3').textContent;
    els.serviceDetailCopy.textContent = offering.description;
    els.serviceDetailPrice.textContent = card.querySelector('.service-price').textContent;
    els.serviceOrderBtn.dataset.serviceId = card.dataset.serviceId;
    els.serviceDetailModal.hidden = false;
    els.closeServiceDetailBtn.focus();
  }

  function closeServiceDetails() {
    els.serviceDetailModal.hidden = true;
  }

  function renderOrderServiceOptions() {
    const cakeOptions = CAKES.map(
      (cake) => `<option value="${escapeHtml(cake.name)}">${escapeHtml(cake.name)}</option>`
    ).join('');
    const packageOptions = [
      'Signature & Theme Cakes',
      'Custom Theme Cake',
      'Custom Cake Builder',
      'Bespoke Tiered Cakes',
      'Cupcakes & Dessert Boxes',
      'Butter Boutique Treat Box',
    ].map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`).join('');

    els.inquiryServiceSelect.innerHTML = `
      <option value="" disabled selected>Select a cake or package</option>
      <optgroup label="Cakes from the menu">${cakeOptions}</optgroup>
      <optgroup label="Custom cakes &amp; packages">${packageOptions}</optgroup>
    `;
  }

  function renderOrderFlavorOptions() {
    const options = CUSTOM_STUDIO.sponges.map(
      (sponge) => `<option value="${escapeHtml(sponge.label)}">${escapeHtml(sponge.label)}</option>`
    ).join('');
    els.inquiryFlavorSelect.insertAdjacentHTML('beforeend', options);
  }

  function updateOrderSizeOptions() {
    const selected = els.inquiryServiceSelect.value;
    const menuCake = CAKES.find((cake) => cake.name === selected);
    let sizes = [];

    if (menuCake) {
      sizes = menuCake.sizes.map((size) => size.label);
    } else if (selected === 'Cupcakes & Dessert Boxes') {
      sizes = CAKES.find((cake) => cake.id === 'cupcake-tart-box').sizes.map((size) => size.label);
    } else if (selected === 'Butter Boutique Treat Box') {
      sizes = ['Box of 6 assorted'];
    } else if (selected === 'Bespoke Tiered Cakes') {
      sizes = CUSTOM_STUDIO.tiers.filter((tier) => tier.tierCount > 1).map((tier) => tier.label);
    } else if (selected) {
      sizes = CUSTOM_STUDIO.tiers.map((tier) => tier.label);
    }

    const placeholder = selected ? 'Choose a size (optional)' : 'Select a cake or package first';
    els.inquiryWeightSelect.innerHTML = `<option value="">${placeholder}</option>${sizes
      .map((size) => `<option value="${escapeHtml(size)}">${escapeHtml(size)}</option>`)
      .join('')}`;
  }

  function updateOrderFulfillmentFields() {
    const fulfillment = els.inquiryFulfillmentSelect.value;
    const dineIn = fulfillment === 'dine-in';
    els.inquiryTimeField.hidden = !dineIn;
    els.inquiryTimeInput.required = dineIn;
    if (!dineIn) els.inquiryTimeInput.value = '';
    els.inquiryDateLabel.textContent = dineIn
      ? 'Dine-in Date'
      : fulfillment === 'takeaway'
        ? 'Pickup Date'
        : 'Order Date';
  }
  function formatLKR(amount) {
    return `LKR ${Math.round(Number(amount)).toLocaleString('en-US')}`;
  }

  function buildMessengerUrl() {
    return MESSENGER_URL;
  }

  async function copyToClipboard(text) {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const fallback = document.createElement('textarea');
      fallback.value = text;
      fallback.setAttribute('readonly', '');
      fallback.style.position = 'fixed';
      fallback.style.opacity = '0';
      document.body.appendChild(fallback);
      fallback.select();
      const copied = document.execCommand('copy');
      fallback.remove();
      return copied;
    }
  }

  function loadCart() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage errors
    }
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  function getFilteredCakes() {
    const query = state.search.trim().toLowerCase();
    const list = CAKES.filter((cake) => {
      const matchesCat = state.category === 'all' || cake.category.includes(state.category);
      const matchesDiet =
        state.dietary.size === 0 || [...state.dietary].every((tag) => cake.dietary.includes(tag));
      const matchesSearch =
        !query ||
        cake.name.toLowerCase().includes(query) ||
        cake.notes.toLowerCase().includes(query) ||
        cake.tastingNotes.toLowerCase().includes(query);
      return matchesCat && matchesDiet && matchesSearch;
    });

    if (state.sort === 'price-asc') {
      list.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => b.sizes[0].price - a.sizes[0].price);
    }

    return list;
  }

  function renderCakes() {
    const filtered = getFilteredCakes();
    if (!filtered.length) {
      els.cakeGrid.innerHTML = `
        <div class="empty-state">
          <h3>No cakes match those filters</h3>
          <p>Try clearing a dietary tag or searching for chocolate, vanilla, strawberry, or lemon.</p>
          <button type="button" class="btn btn-secondary" id="reset-filters-btn">Reset Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'all';
          state.dietary.clear();
          state.search = '';
          state.sort = 'featured';
          els.cakeSearch.value = '';
          els.cakeSort.value = 'featured';
          els.categoryTabs.querySelectorAll('.tab-btn').forEach((btn) => {
            const active = btn.dataset.category === 'all';
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-selected', String(active));
          });
          els.dietaryPills.forEach((pill) => pill.classList.remove('active'));
          renderCakes();
        });
      }
      return;
    }

    els.cakeGrid.innerHTML = filtered
      .map((cake) => {
        const selectedIdx = state.selectedSizes[cake.id] || 0;
        const activeSize = cake.sizes[selectedIdx] || cake.sizes[0];
        const dietChips = cake.dietary
          .map((tag) => `<span class="diet-chip">${escapeHtml(tag.replace('-', ' '))}</span>`)
          .join('');
        const sizePills = cake.sizes
          .map(
            (size, idx) => `
            <button
              type="button"
              class="size-pill ${idx === selectedIdx ? 'active' : ''}"
              data-action="select-size"
              data-cake-id="${cake.id}"
              data-size-idx="${idx}"
            >${escapeHtml(size.label.split(' (')[0])}</button>
          `
          )
          .join('');

        return `
          <article class="cake-card" data-cake-id="${cake.id}">
            <div class="cake-media">
              <img src="${cake.image}" alt="${escapeHtml(cake.name)}" loading="lazy" />
              <span class="cake-tag-top">${escapeHtml(cake.badge)}</span>
              <button type="button" class="quick-view-trigger" data-action="quick-view" data-cake-id="${cake.id}">
                Quick View
              </button>
            </div>
            <div class="cake-body">
              <div class="cake-diet-row">${dietChips}</div>
              <div class="cake-title-row">
                <h3 class="cake-title">${escapeHtml(cake.name)}</h3>
                <span class="cake-price">${formatLKR(activeSize.price)}</span>
              </div>
              <p class="cake-notes">${escapeHtml(cake.notes)}</p>
              <div class="cake-card-footer">
                <div class="size-pills" aria-label="Cake sizes">${sizePills}</div>
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-action="add-cake"
                  data-cake-id="${cake.id}"
                >Add to Bag</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function addToCart(item) {
    const existing = state.cart.find((entry) => entry.key === item.key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...item, qty: 1 });
    }
    saveCart();
    renderCart();
    showToast(`Added "${item.name}" to your bag`);
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    els.cartCount.textContent = String(totalCount);
    els.cartSubtitle.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'} selected`;

    if (!state.cart.length) {
      els.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <h3>Your order bag is empty</h3>
          <p>Select a signature cake from the menu or create your own in the Custom Builder.</p>
        </div>
      `;
      els.cartFooter.hidden = true;
      return;
    }

    els.cartFooter.hidden = false;
    els.cartItemsContainer.innerHTML = state.cart
      .map(
        (item) => `
        <div class="cart-item" data-key="${escapeHtml(item.key)}">
          ${
            item.image
              ? `<img class="cart-item-thumb" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />`
              : `<div class="cart-item-custom-thumb">Custom<br/>Cake</div>`
          }
          <div>
            <div class="cart-item-head">
              <strong>${escapeHtml(item.name)}</strong>
              <strong>${formatLKR(item.price * item.qty)}</strong>
            </div>
            <p class="cart-item-meta">${escapeHtml(item.meta)}</p>
            <div class="cart-item-actions">
              <div class="qty-control">
                <button type="button" data-cart-action="dec" data-key="${escapeHtml(item.key)}" aria-label="Decrease quantity">-</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-action="inc" data-key="${escapeHtml(item.key)}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-btn" data-cart-action="remove" data-key="${escapeHtml(item.key)}">Remove</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = 0;
    els.cartSubtotal.textContent = formatLKR(subtotal);
    els.cartDelivery.textContent = state.fulfillment === 'dinein' ? 'Dine-in' : 'Takeaway';
    els.cartTotal.textContent = formatLKR(subtotal + deliveryFee);
  }

  function openCart() {
    els.cartBackdrop.hidden = false;
    els.cartDrawer.hidden = false;
    els.openCartBtn.setAttribute('aria-expanded', 'true');
  }

  function closeCart() {
    els.cartBackdrop.hidden = true;
    els.cartDrawer.hidden = true;
    els.openCartBtn.setAttribute('aria-expanded', 'false');
  }

  function openQuickView(cakeId) {
    const cake = CAKES.find((entry) => entry.id === cakeId);
    if (!cake) return;
    state.quickViewCakeId = cakeId;
    const sizeIdx = state.selectedSizes[cakeId] || 0;
    const activeSize = cake.sizes[sizeIdx] || cake.sizes[0];

    els.qvImage.src = cake.image;
    els.qvImage.alt = cake.name;
    els.qvTitle.textContent = cake.name;
    els.qvDesc.textContent = cake.description;
    els.qvNotes.textContent = cake.tastingNotes;
    els.qvAllergens.textContent = cake.allergens;
    els.qvPrice.textContent = formatLKR(activeSize.price);
    els.qvGiftNote.value = '';
    els.qvBadges.innerHTML = cake.dietary
      .map((tag) => `<span class="diet-chip">${escapeHtml(tag.replace('-', ' '))}</span>`)
      .join('');

    els.qvSizes.innerHTML = cake.sizes
      .map(
        (size, idx) => `
        <button
          type="button"
          class="size-pill ${idx === sizeIdx ? 'active' : ''}"
          data-qv-size-idx="${idx}"
        >${escapeHtml(size.label)} &middot; ${formatLKR(size.price)}</button>
      `
      )
      .join('');

    els.quickViewModal.hidden = false;
  }

  function closeQuickView() {
    els.quickViewModal.hidden = true;
    state.quickViewCakeId = null;
  }

  function renderStudioOptions() {
    els.tierOptions.innerHTML = CUSTOM_STUDIO.tiers
      .map(
        (t) => `
        <button type="button" class="studio-option ${state.custom.tierId === t.id ? 'active' : ''}" data-studio-group="tierId" data-value="${t.id}">
          <div class="option-meta">
            <strong>${escapeHtml(t.label)}</strong>
            <span>${escapeHtml(t.servings)} &middot; ${formatLKR(t.price)}</span>
          </div>
        </button>
      `
      )
      .join('');

    els.spongeOptions.innerHTML = CUSTOM_STUDIO.sponges
      .map(
        (s) => `
        <button type="button" class="studio-option ${state.custom.spongeId === s.id ? 'active' : ''}" data-studio-group="spongeId" data-value="${s.id}">
          <span class="swatch" style="background:${s.color}"></span>
          <div class="option-meta">
            <strong>${escapeHtml(s.label)}</strong>
            <span>${s.price ? `+${formatLKR(s.price)}` : 'Included'}</span>
          </div>
        </button>
      `
      )
      .join('');

    els.fillingOptions.innerHTML = CUSTOM_STUDIO.fillings
      .map(
        (f) => `
        <button type="button" class="studio-option ${state.custom.fillingId === f.id ? 'active' : ''}" data-studio-group="fillingId" data-value="${f.id}">
          <span class="swatch" style="background:${f.color}"></span>
          <div class="option-meta">
            <strong>${escapeHtml(f.label)}</strong>
            <span>${f.price ? `+${formatLKR(f.price)}` : 'Included'}</span>
          </div>
        </button>
      `
      )
      .join('');

    els.finishOptions.innerHTML = CUSTOM_STUDIO.finishes
      .map(
        (fin) => `
        <button type="button" class="studio-option ${state.custom.finishId === fin.id ? 'active' : ''}" data-studio-group="finishId" data-value="${fin.id}">
          <div class="option-meta">
            <strong>${escapeHtml(fin.label)}</strong>
            <span>${escapeHtml(fin.detail)}${fin.price ? ` (+${formatLKR(fin.price)})` : ''}</span>
          </div>
        </button>
      `
      )
      .join('');
  }

  function renderCustomCakePreview() {
    const tier = CUSTOM_STUDIO.tiers.find((t) => t.id === state.custom.tierId);
    const sponge = CUSTOM_STUDIO.sponges.find((s) => s.id === state.custom.spongeId);
    const filling = CUSTOM_STUDIO.fillings.find((f) => f.id === state.custom.fillingId);
    const finish = CUSTOM_STUDIO.finishes.find((fin) => fin.id === state.custom.finishId);
    const diet = CUSTOM_STUDIO.dietaryUpgrades[state.custom.dietary];

    const total = tier.price + sponge.price + filling.price + finish.price + diet.price;
    els.customServings.textContent = tier.servings;
    els.customPrice.textContent = formatLKR(total);

    const inscription = state.custom.inscription.trim();
    els.plaquePreview.textContent = inscription || 'Your Cake Message';
    els.inscriptionCounter.textContent = `${state.custom.inscription.length} / 32`;

    els.customSpecsSummary.innerHTML = `
      <span class="spec-chip">${escapeHtml(tier.label)}</span>
      <span class="spec-chip">${escapeHtml(sponge.label)} Sponge</span>
      <span class="spec-chip">${escapeHtml(filling.label)}</span>
      <span class="spec-chip">${escapeHtml(finish.label)}</span>
      <span class="spec-chip">${escapeHtml(diet.label)}</span>
    `;

    const outerColor = state.custom.finishId === 'semi-naked' ? sponge.color : filling.color;
    const bandColor = sponge.color;
    const isDrip = state.custom.finishId === 'cocoa-drip';
    const isFloral = state.custom.finishId === 'floral-gold';

    let tiersSvg = '';
    if (tier.tierCount >= 1) {
      tiersSvg += `
        <rect x="65" y="160" width="170" height="58" rx="10" fill="${outerColor}" stroke="#2b1e24" stroke-opacity="0.18" stroke-width="1.5" />
        <rect x="65" y="185" width="170" height="8" fill="${bandColor}" fill-opacity="0.72" />
      `;
    }
    if (tier.tierCount >= 2) {
      tiersSvg += `
        <rect x="92" y="108" width="116" height="52" rx="9" fill="${outerColor}" stroke="#2b1e24" stroke-opacity="0.18" stroke-width="1.5" />
        <rect x="92" y="131" width="116" height="7" fill="${bandColor}" fill-opacity="0.72" />
      `;
    }
    if (tier.tierCount >= 3) {
      tiersSvg += `
        <rect x="115" y="62" width="70" height="46" rx="8" fill="${outerColor}" stroke="#2b1e24" stroke-opacity="0.18" stroke-width="1.5" />
        <rect x="115" y="82" width="70" height="6" fill="${bandColor}" fill-opacity="0.72" />
      `;
    }

    const topY = tier.tierCount === 3 ? 62 : tier.tierCount === 2 ? 108 : 160;
    const topX = tier.tierCount === 3 ? 115 : tier.tierCount === 2 ? 92 : 65;
    const topW = tier.tierCount === 3 ? 70 : tier.tierCount === 2 ? 116 : 170;

    let accentSvg = '';
    if (isDrip) {
      accentSvg = `
        <path d="M${topX} ${topY + 6} Q${topX + 14} ${topY + 28} ${topX + 24} ${topY + 10} Q${topX + 40} ${topY + 34} ${topX + 54} ${topY + 12} Q${topX + topW - 14} ${topY + 30} ${topX + topW} ${topY + 8} L${topX + topW} ${topY} L${topX} ${topY} Z" fill="#3a211b" />
      `;
    } else if (isFloral) {
      accentSvg = `
        <g transform="translate(150, ${topY - 2})">
          <circle cx="-18" cy="0" r="10" fill="#f39ab8" />
          <circle cx="-18" cy="0" r="5" fill="#e45286" />
          <circle cx="2" cy="-5" r="12" fill="#fbd0df" />
          <circle cx="2" cy="-5" r="6" fill="#e45286" />
          <circle cx="20" cy="1" r="9" fill="#f39ab8" />
          <path d="M-32 4 Q-24 -8 -14 -4" stroke="#4a7c59" stroke-width="2.5" fill="none" stroke-linecap="round" />
          <path d="M16 4 Q26 -8 34 0" stroke="#4a7c59" stroke-width="2.5" fill="none" stroke-linecap="round" />
          <polygon points="8,-17 12,-13 7,-10" fill="#f7df34" />
        </g>
      `;
    }

    els.customSvgWrap.innerHTML = `
      <svg viewBox="0 0 300 260" width="100%" height="230" role="img" aria-label="Custom cake preview">
        <ellipse cx="150" cy="222" rx="108" ry="11" fill="#f8ecd9" stroke="#2b1e24" stroke-opacity="0.16" />
        <path d="M134 228 L166 228 L174 246 L126 246 Z" fill="#efe0c9" />
        <ellipse cx="150" cy="246" rx="42" ry="6" fill="#e5d0b3" />
        ${tiersSvg}
        ${accentSvg}
      </svg>
    `;
  }

  function bindEvents() {
    els.categoryTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      state.category = btn.dataset.category;
      els.categoryTabs.querySelectorAll('.tab-btn').forEach((tab) => {
        const active = tab === btn;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      renderCakes();
    });

    els.dietaryPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const tag = pill.dataset.diet;
        if (state.dietary.has(tag)) {
          state.dietary.delete(tag);
          pill.classList.remove('active');
        } else {
          state.dietary.add(tag);
          pill.classList.add('active');
        }
        renderCakes();
      });
    });

    els.inquiryServiceSelect.addEventListener('change', updateOrderSizeOptions);
    els.inquiryFulfillmentSelect.addEventListener('change', updateOrderFulfillmentFields);

    const resetPreparedOrder = () => {
      if (els.orderMessengerButton.hidden) return;
      els.orderMessengerButton.hidden = true;
      els.orderMessagePreview.hidden = true;
      els.inquiryFeedback.textContent = 'Order details changed. Copy the updated message before opening Messenger.';
      els.inquiryFeedback.className = 'form-feedback';
    };
    els.inquiryForm.addEventListener('input', resetPreparedOrder);
    els.inquiryForm.addEventListener('change', resetPreparedOrder);
    els.inquiryForm.addEventListener('reset', () => {
      window.setTimeout(() => {
        els.orderMessagePreview.value = '';
        els.orderMessagePreview.hidden = true;
        els.orderMessengerButton.hidden = true;
        els.inquiryFeedback.textContent = '';
        els.inquiryFeedback.className = 'form-feedback';
        initDates();
        updateOrderSizeOptions();
        updateOrderFulfillmentFields();
      }, 0);
    });

    els.cakeSearch.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderCakes();
    });


    document.querySelectorAll('[data-service-card]').forEach((card) => {
      card.addEventListener('click', () => openServiceDetails(card));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openServiceDetails(card);
        }
      });
    });

    els.closeServiceDetailBtn.addEventListener('click', closeServiceDetails);
    els.serviceDetailModal.addEventListener('click', (event) => {
      if (event.target === els.serviceDetailModal) closeServiceDetails();
    });
    els.serviceOrderBtn.addEventListener('click', () => {
      const offering = OFFERING_DETAILS[els.serviceOrderBtn.dataset.serviceId];
      if (!offering) return;
      document.getElementById('inq-service').value = offering.orderService;
      els.inquiryServiceSelect.dispatchEvent(new Event('change'));
      const notesField = document.getElementById('inq-notes');
      if (!notesField.value.includes(offering.note)) {
        notesField.value = notesField.value.trim()
          ? `${notesField.value.trim()}\n${offering.note}`
          : offering.note;
      }
      closeServiceDetails();
      els.inquiryForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => document.getElementById('inq-name').focus({ preventScroll: true }), 300);
    });
    els.cakeSort.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCakes();
    });

    els.cakeGrid.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const { action, cakeId, sizeIdx } = target.dataset;

      if (action === 'select-size') {
        state.selectedSizes[cakeId] = Number(sizeIdx);
        renderCakes();
      } else if (action === 'quick-view') {
        openQuickView(cakeId);
      } else if (action === 'add-cake') {
        const cake = CAKES.find((c) => c.id === cakeId);
        const idx = state.selectedSizes[cakeId] || 0;
        const size = cake.sizes[idx];
        addToCart({
          key: `${cake.id}:${size.label}`,
          name: cake.name,
          price: size.price,
          image: cake.image,
          meta: size.label,
        });
      }
    });

    els.qvSizes.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-qv-size-idx]');
      if (!btn || !state.quickViewCakeId) return;
      const idx = Number(btn.dataset.qvSizeIdx);
      state.selectedSizes[state.quickViewCakeId] = idx;
      openQuickView(state.quickViewCakeId);
      renderCakes();
    });

    els.qvAddBtn.addEventListener('click', () => {
      const cake = CAKES.find((c) => c.id === state.quickViewCakeId);
      if (!cake) return;
      const idx = state.selectedSizes[cake.id] || 0;
      const size = cake.sizes[idx];
      const note = els.qvGiftNote.value.trim();
      addToCart({
        key: `${cake.id}:${size.label}:${note}`,
        name: cake.name,
        price: size.price,
        image: cake.image,
        meta: note ? `${size.label} · Message: "${note}"` : size.label,
      });
      closeQuickView();
      openCart();
    });

    els.closeQvBtn.addEventListener('click', closeQuickView);
    els.quickViewModal.addEventListener('click', (e) => {
      if (e.target === els.quickViewModal) closeQuickView();
    });

    document.querySelector('.studio-controls').addEventListener('click', (e) => {
      const btn = e.target.closest('.studio-option');
      if (!btn) return;
      const { studioGroup, value } = btn.dataset;
      state.custom[studioGroup] = value;
      renderStudioOptions();
      renderCustomCakePreview();
    });

    els.customInscription.addEventListener('input', (e) => {
      state.custom.inscription = e.target.value;
      renderCustomCakePreview();
    });

    els.customDietary.addEventListener('change', (e) => {
      state.custom.dietary = e.target.value;
      renderCustomCakePreview();
    });

    els.addCustomCakeBtn.addEventListener('click', () => {
      const tier = CUSTOM_STUDIO.tiers.find((t) => t.id === state.custom.tierId);
      const sponge = CUSTOM_STUDIO.sponges.find((s) => s.id === state.custom.spongeId);
      const filling = CUSTOM_STUDIO.fillings.find((f) => f.id === state.custom.fillingId);
      const finish = CUSTOM_STUDIO.finishes.find((fin) => fin.id === state.custom.finishId);
      const diet = CUSTOM_STUDIO.dietaryUpgrades[state.custom.dietary];
      const price = tier.price + sponge.price + filling.price + finish.price + diet.price;
      const inscription = state.custom.inscription.trim() || 'No plaque';

      addToCart({
        key: `custom:${tier.id}:${sponge.id}:${filling.id}:${finish.id}:${state.custom.dietary}:${inscription}`,
        name: `Custom ${tier.label}`,
        price,
        image: null,
        meta: `${sponge.label}, ${filling.label}, ${finish.label} (${diet.label}) · "${inscription}"`,
      });
      openCart();
    });

    els.addTastingBoxBtn.addEventListener('click', () => {
      addToCart({
        key: 'butter-boutique-treat-box',
        name: 'Butter Boutique Treat Box',
        price: 4200,
        image: 'assets/images/patisserie-assortment.jpg',
        meta: '6 Assorted Signature Flavors',
      });
      openCart();
    });

    els.openCartBtn.addEventListener('click', openCart);
    els.closeCartBtn.addEventListener('click', closeCart);
    els.cartBackdrop.addEventListener('click', closeCart);

    els.cartItemsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cart-action]');
      if (!btn) return;
      const { cartAction, key } = btn.dataset;
      const idx = state.cart.findIndex((item) => item.key === key);
      if (idx === -1) return;

      if (cartAction === 'inc') {
        state.cart[idx].qty += 1;
      } else if (cartAction === 'dec') {
        state.cart[idx].qty -= 1;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      } else if (cartAction === 'remove') {
        state.cart.splice(idx, 1);
      }

      saveCart();
      renderCart();
    });

    document.querySelectorAll('.fulfillment-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fulfillment = btn.dataset.method;
        document.querySelectorAll('.fulfillment-btn').forEach((el) => {
          el.classList.toggle('active', el === btn);
        });
        renderCart();
      });
    });

    els.checkoutBtn.addEventListener('click', () => {
      if (!state.cart.length) return;
      const orderNum = `BB-${Math.floor(1000 + Math.random() * 9000)}`;
      const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const total = subtotal;
      const dateVal = els.orderDate.value || 'To be confirmed';
      const slotVal = els.orderSlot.value;
      const methodLabel =
        state.fulfillment === 'dinein'
          ? 'Dine-in Pre-Order (70 Rosmead Pl)'
          : 'Takeaway Pickup (70 Rosmead Pl)';

      const orderLines = [
        `Hello Butter Boutique! 🎂`,
        `I would like to place an order (${orderNum}):`,
        ...state.cart.map(
          (item) => `• ${item.qty}x ${item.name} (${item.meta}) - ${formatLKR(item.price * item.qty)}`
        ),
        `Fulfillment: ${methodLabel}`,
        `Date & Time: ${dateVal} (${slotVal})`,
        `Estimated Total: ${formatLKR(total)}`,
      ];
      const orderMessage = orderLines.join('\n');
      const messengerUrl = buildMessengerUrl();

      els.orderConfirmSummary.textContent = `Order ${orderNum} is ready. Copy the details into Messenger, or call 0117 755 377 to update your order.`;
      els.orderWaLink.href = messengerUrl;
      copyToClipboard(orderMessage).then((copied) => {
        els.orderConfirmSummary.textContent = copied
          ? `Order ${orderNum} details copied. Open Messenger and paste the message, or call 0117 755 377 to update your order.`
          : `Order ${orderNum} is ready. Open Messenger and share your order details, or call 0117 755 377.`;
      });

      els.orderReceipt.innerHTML = `
        ${state.cart
          .map(
            (item) =>
              `<div class="total-row"><span>${item.qty}x ${escapeHtml(item.name)}</span><span>${formatLKR(
                item.price * item.qty
              )}</span></div>`
          )
          .join('')}
        <div class="total-row total-row-grand"><strong>Estimated Total</strong><strong>${formatLKR(
          total
        )}</strong></div>
      `;

      state.cart = [];
      saveCart();
      renderCart();
      closeCart();
      els.orderModal.hidden = false;
    });

    els.closeOrderModalBtn.addEventListener('click', () => {
      els.orderModal.hidden = true;
    });

    // Prepare a plain-text order message, then let the customer open and send it in Messenger.
    els.inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inq-name').value.trim();
      const phone = document.getElementById('inq-phone').value.trim();
      const service = document.getElementById('inq-service').value;
      const date = document.getElementById('inq-date').value;
      const fulfillment = els.inquiryFulfillmentSelect.value;
      const time = els.inquiryTimeInput.value;
      const flavor = els.inquiryFlavorSelect.value;
      const weight = els.inquiryWeightSelect.value;
      const theme = els.inquiryThemeSelect.value;
      const notes = document.getElementById('inq-notes').value.trim();

      if (!name || !phone || !date || !service || !fulfillment || (fulfillment === 'dine-in' && !time)) {
        els.inquiryFeedback.textContent = 'Please enter your name, phone number, cake/package, order type, and date. Choose a time for dine-in orders.';
        els.inquiryFeedback.className = 'form-feedback error';
        els.orderMessengerButton.hidden = true;
        els.orderMessagePreview.hidden = true;
        return;
      }

      const messageLines = [
        'Hello Butter Boutique! I would like to place an order.',
        '',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Cake / Package: ${service}`,
        `Flavor preference: ${flavor || 'No preference'}`,
        `Cake size / weight: ${weight || 'To be discussed'}`,
        `Theme / occasion: ${theme || 'Not specified'}`,
        `Order type: ${fulfillment === 'dine-in' ? 'Dine-in' : 'Takeaway'}`,
        fulfillment === 'dine-in' ? `Dine-in date: ${date}` : `Pickup date: ${date}`,
        ...(fulfillment === 'dine-in' ? [`Preferred time: ${time}`] : []),
      ];
      if (notes) messageLines.push(`Order details: ${notes}`);
      const orderMessage = messageLines.join('\n');

      els.orderMessagePreview.value = orderMessage;
      els.orderMessagePreview.hidden = false;
      els.orderMessengerButton.hidden = true;
      els.inquiryFeedback.textContent = 'Preparing your message…';
      els.inquiryFeedback.className = 'form-feedback';

      copyToClipboard(orderMessage).then((copied) => {
        els.orderMessengerButton.hidden = false;
        if (copied) {
          els.inquiryFeedback.textContent = 'Order message copied. Choose Order via Messenger, paste the message into the chat, then tap Send.';
          els.inquiryFeedback.className = 'form-feedback success';
        } else {
          els.orderMessagePreview.select();
          els.inquiryFeedback.textContent = 'Your message is ready below. Copy it, then choose Order via Messenger and paste it into the chat.';
          els.inquiryFeedback.className = 'form-feedback error';
        }
      });
    });
    // Interactive Leave a Review widget
    if (els.reviewStarPicker && els.reviewForm) {
      const starBtns = els.reviewStarPicker.querySelectorAll('.star-btn');
      const paintStars = (rating) => {
        starBtns.forEach((btn) => {
          btn.classList.toggle('active', Number(btn.dataset.rating) <= rating);
        });
      };

      els.reviewStarPicker.addEventListener('click', (e) => {
        const btn = e.target.closest('.star-btn');
        if (!btn) return;
        selectedReviewRating = Number(btn.dataset.rating);
        paintStars(selectedReviewRating);
      });

      els.reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('rev-name').value.trim();
        const visit = document.getElementById('rev-visit').value;
        const item = document.getElementById('rev-item').value.trim();
        const text = document.getElementById('rev-text').value.trim();

        if (!name || !text) {
          els.reviewFeedback.textContent = 'Please enter your name and review message.';
          els.reviewFeedback.className = 'form-feedback error';
          return;
        }

        const tags = [visit];
        if (item) tags.push(`Recommended: ${item}`);

        const newReview = {
          name,
          meta: 'Guest Review · Just now',
          rating: selectedReviewRating,
          avatar: '',
          text,
          tags,
        };

        const current = loadUserReviews();
        current.unshift(newReview);
        saveUserReviews(current);
        renderReviews();

        els.reviewForm.reset();
        selectedReviewRating = 5;
        paintStars(5);
        els.reviewFeedback.textContent = `Thank you, ${name}! Your review has been posted.`;
        els.reviewFeedback.className = 'form-feedback success';
        showToast('Review posted to Butter Boutique');
      });
    }

    els.mobileMenuBtn.addEventListener('click', () => {
      const isHidden = els.mobileNav.hidden;
      els.mobileNav.hidden = !isHidden;
      els.mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });

    els.mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        els.mobileNav.hidden = true;
        els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeQuickView();
        closeCart();
        closeServiceDetails();
        els.orderModal.hidden = true;
      }
    });
  }

  function initDates() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const isoToday = `${yyyy}-${mm}-${dd}`;
    if (els.orderDate) {
      els.orderDate.min = isoToday;
      els.orderDate.value = isoToday;
    }
    const inqDate = document.getElementById('inq-date');
    if (inqDate) {
      inqDate.min = isoToday;
    }
    const yearEl = document.getElementById('year-now');
    if (yearEl) {
      yearEl.textContent = String(yyyy);
    }
  }

  function loadUserReviews() {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveUserReviews(reviews) {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage errors
    }
  }

  let selectedReviewRating = 5;

  function renderReviews() {
    if (!els.reviewsGrid) return;
    const allReviews = [...loadUserReviews(), ...GOOGLE_REVIEWS];
    if (!allReviews.length) {
      els.reviewsGrid.innerHTML = `
        <div class="review-card-placeholder">
          <strong>Customer Google Reviews &amp; Profile Photos</strong>
          <p>Verified guest reviews and original Google profile photos will appear right here as soon as they are added.</p>
        </div>
      `;
      return;
    }

    els.reviewsGrid.innerHTML = allReviews.map((review) => {
      const initials = review.name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0] || '')
        .join('')
        .toUpperCase();
      const avatarHtml = review.avatar
        ? `<img class="review-avatar" src="${escapeHtml(review.avatar)}" alt="${escapeHtml(review.name)}" loading="lazy" />`
        : `<span class="review-avatar-fallback" aria-hidden="true">${escapeHtml(initials)}</span>`;
      const tagsHtml = (review.tags || [])
        .map((tag) => `<span class="review-tag">${escapeHtml(tag)}</span>`)
        .join('');

      return `
      <article class="review-card">
        <div class="review-author">
          ${avatarHtml}
          <div>
            <strong>${escapeHtml(review.name)}</strong>
            <span class="review-meta">${escapeHtml(review.meta)}</span>
          </div>
        </div>
        <div class="review-card-rating">
          <div class="review-stars" aria-label="${review.rating} out of 5 stars">
            ${'&#9733;'.repeat(review.rating)}${'&#9734;'.repeat(5 - review.rating)}
          </div>
          <span class="review-source" aria-label="Google review"><b>G</b> Google</span>
        </div>
        <p class="review-text">&ldquo;${escapeHtml(review.text)}&rdquo;</p>
        ${tagsHtml ? `<div class="review-tags">${tagsHtml}</div>` : ''}
      </article>
    `;
    }).join('');
  }

  initDates();
  renderOrderServiceOptions();
  renderOrderFlavorOptions();
  updateOrderSizeOptions();
  updateOrderFulfillmentFields();
  renderCakes();
  renderReviews();
  renderStudioOptions();
  renderCustomCakePreview();
  renderCart();
  bindEvents();
})();

// Back-to-top button: reveal after scrolling and return smoothly to the page start.
(() => {
  const pageUpButton = document.getElementById('page-up-btn');
  if (!pageUpButton) return;

  const updatePageUpButton = () => {
    pageUpButton.classList.toggle('is-visible', window.scrollY > 420);
  };

  window.addEventListener('scroll', updatePageUpButton, { passive: true });
  pageUpButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  updatePageUpButton();
})();