const records = {
  "sv": {
    "id": "sv",
    "cat": "lease",
    "label": "PROPERTY / FOR LEASE",
    "title": "Austin, Texas",
    "sub": "Bouldin Creek \u00b7 78704",
    "price": "$2,500",
    "unit": "/ MONTH",
    "desc": "A private bedroom with skyline views, dedicated full bath and attached covered parking in a three-story modern townhome.",
    "details": "1,700 sq. ft. end unit with abundant natural light, private backyard, balcony, 600 sq. ft. rooftop terrace, beverage station, firepit and downtown skyline views. LEED Gold, solar, pool, hot tub and community garden. Shared kitchen, living room, den/office and additional bath. Utilities, in-unit laundry and 1Gbps+ Google Fiber included. Available January 1, 2027 for 1\u20133 months; earlier move-in or longer term considered. Seeking a respectful, self-sufficient housemate. First advertised November 29, 2026; availability subject to confirmation.",
    "status": "LISTED NOV. 29",
    "image": "assets/sv-collage.jpg"
  },
  "s2000": {
    "id": "s2000",
    "cat": "wanted",
    "label": "WANTED / 01",
    "title": "Honda S2000",
    "sub": "2000\u20132003 \u00b7 AP1",
    "price": "WANTED",
    "desc": "Grand Prix White NH565 or Spa Yellow Pearl Y52P. Original condition, up to 70,000 miles.",
    "details": "Seeking an original-condition 2000\u20132003 AP1 Honda S2000, in Grand Prix White (NH565) or Spa Yellow Pearl (Y52P), with no more than 70,000 miles. No purchase price established.",
    "art": "roadster",
    "illustration": "assets/s2000.svg"
  },
  "stagea": {
    "id": "stagea",
    "cat": "wanted",
    "label": "WANTED / 02",
    "title": "Nissan Stagea",
    "sub": "1997\u20132001 \u00b7 260RS",
    "price": "WANTED",
    "desc": "Original condition preferred. Tasteful modifications considered.",
    "details": "Seeking a 1997\u20132001 Nissan Stagea 260RS. Original condition preferred; tasteful modifications considered. No purchase price established.",
    "art": "wagon",
    "illustration": "assets/stagea.svg"
  },
  "tacoma": {
    "id": "tacoma",
    "cat": "sell",
    "label": "MOTORING / SOFT SELL",
    "title": "Toyota Tacoma",
    "sub": "2005 \u00b7 PreRunner",
    "price": "INQUIRE",
    "desc": "Available for consideration. Price and specifications to be established.",
    "details": "Soft sell only; no asking price, mileage, condition report or public listing confirmed by the owner.",
    "art": "truck",
    "illustration": "assets/tacoma.svg"
  },
  "eames": {
    "id": "eames",
    "cat": "sell",
    "label": "FURNISHINGS / 01",
    "title": "Eames recliner",
    "price": "$3,000",
    "desc": "From the furnishings inventory.",
    "details": "Asking $3,000. Exact model, finish, condition and photographs not yet recorded. Availability subject to confirmation.",
    "art": "chair",
    "illustration": "assets/eames.svg"
  },
  "sofa": {
    "id": "sofa",
    "cat": "sell",
    "label": "FURNISHINGS / 02",
    "title": "Vintage sofa",
    "price": "$500",
    "desc": "Vintage seating. Details on request.",
    "details": "Asking $500. Dimensions, upholstery, condition and photographs not yet recorded. Availability subject to confirmation.",
    "art": "sofa",
    "illustration": "assets/sofa.svg"
  },
  "table": {
    "id": "table",
    "cat": "sell",
    "label": "FURNISHINGS / 03",
    "title": "Industrial coffee table",
    "price": "$1,750",
    "desc": "Industrial-style occasional table.",
    "details": "Asking $1,750. See the original Craigslist advertisement for additional product information. Availability subject to confirmation.",
    "art": "table",
    "illustration": "assets/table.svg"
  },
  "kallax": {
    "id": "kallax",
    "cat": "sell",
    "label": "HOUSEHOLD / 01",
    "title": "IKEA KALLAX",
    "price": "$70",
    "desc": "Storage / shelving.",
    "details": "Asking $70. Size, color, condition and photographs not yet recorded. Availability subject to confirmation.",
    "art": "shelf",
    "illustration": "assets/kallax.svg"
  },
  "bed": {
    "id": "bed",
    "cat": "sell",
    "label": "HOUSEHOLD / 02",
    "title": "Twin mattress & frame",
    "price": "$70",
    "desc": "Twin bedding and frame.",
    "details": "Asking $70. Condition, details and photographs not yet recorded. Availability subject to confirmation.",
    "art": "bed",
    "illustration": "assets/bed.svg"
  },
  "cart": {
    "id": "cart",
    "cat": "sell",
    "label": "HOUSEHOLD / 03",
    "title": "IKEA white cart",
    "price": "$70",
    "desc": "White utility cart.",
    "details": "Asking $70. Exact model, condition and photographs not yet recorded. Availability subject to confirmation.",
    "art": "cart",
    "illustration": "assets/cart.svg"
  },
  "smallcart": {
    "id": "smallcart",
    "cat": "sell",
    "label": "HOUSEHOLD / 04",
    "title": "IKEA small white cart",
    "price": "$20",
    "desc": "Small white utility cart.",
    "details": "Asking $20. Exact model, condition and photographs not yet recorded. Availability subject to confirmation.",
    "art": "smallcart",
    "illustration": "assets/smallcart.svg"
  }
};

const dialog = document.querySelector('dialog');
const $ = selector => document.querySelector(selector);
let current = null;
let opener = null;

for (const button of document.querySelectorAll('[data-open]')) {
  button.addEventListener('click', () => {
    current = records[button.dataset.open];
    if (!current) return;
    opener = button;
    $('#d-label').textContent = current.label;
    $('#d-title').textContent = current.title;
    $('#d-sub').textContent = current.sub || '';
    $('#d-price').textContent = [current.price, current.unit].filter(Boolean).join(' ');
    $('#d-desc').textContent = current.details;
    $('#d-status').textContent = current.cat === 'lease'
      ? 'Availability subject to confirmation. Property photography supplied by the owner.'
      : current.cat === 'wanted'
        ? 'Seeking. Not an acquisition commitment. Illustration is not an actual vehicle.'
        : 'Availability subject to confirmation. Illustration is not a photograph of the item.';
    const image = document.createElement('img');
    image.src = current.image || current.illustration;
    image.className = current.image ? 'dialog-img' : 'dialog-art';
    image.alt = current.image ? 'Original property photograph collage' : `Illustrative sketch of ${current.title}, not the actual item`;
    $('#d-visual').replaceChildren(image);
    $('#d-source').href = 'mailto:desk@ojas.net?subject=' + encodeURIComponent('Fleet Mgmt — ' + current.title);
    dialog.querySelector('textarea')?.remove();
    $('#copy').textContent = 'Copy listing';
    dialog.showModal();
  });
}
$('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
dialog.addEventListener('close', () => opener?.focus());
$('#copy').addEventListener('click', async () => {
  if (!current) return;
  const text = [current.title, current.sub, current.price, current.details].filter(Boolean).join('\n');
  try {
    await navigator.clipboard.writeText(text);
    $('#copy').textContent = 'Copied';
  } catch {
    // A selectable field gives a useful fallback without deprecated copy APIs.
    let fallback = dialog.querySelector('textarea');
    if (!fallback) {
      fallback = document.createElement('textarea');
      fallback.setAttribute('aria-label', 'Listing text to copy');
      fallback.style.cssText = 'width:100%;height:150px;margin-top:16px;font:14px/1.4 Arial';
      dialog.append(fallback);
    }
    fallback.value = text;
    fallback.focus();
    fallback.select();
    $('#copy').textContent = 'Select text to copy';
  }
});
$('#print').addEventListener('click', () => window.print());

function searchListings() {
  const query = $('#search').value.trim().toLocaleLowerCase();
  let count = 0;
  for (const item of document.querySelectorAll('.ad[data-id]')) {
    const record = records[item.dataset.id];
    const searchable = [record.title, record.sub, record.label, record.desc, record.details, record.price].filter(Boolean).join(' ').toLocaleLowerCase();
    const matches = !query || searchable.includes(query);
    item.hidden = !matches;
    if (matches) count++;
  }
  for (const id of ['residency', 'inventory', 'motoring', 'wanted']) {
    const section = document.getElementById(id);
    section.hidden = !section.querySelector('.ad[data-id]:not([hidden])');
  }
  const furnishings = document.querySelectorAll('#inventory .ad:not([hidden])').length;
  $('.circular-strip span').textContent = `${furnishings} USEFUL ${furnishings === 1 ? 'THING' : 'THINGS'}`;
  $('.inventory-total').hidden = Boolean(query);
  $('#count').textContent = `${count} ${count === 1 ? 'classified' : 'classifieds'}`;
  $('#search-status').hidden = !query;
  $('#search-status').textContent = `${count} ${count === 1 ? 'classified matches' : 'classifieds match'} “${$('#search').value.trim()}”.`;
  $('#clear-search').hidden = !query;
}
$('.search').addEventListener('submit', event => {
  event.preventDefault();
  searchListings();
  const target = document.querySelector('.ad[data-id]:not([hidden])') || $('#search-status');
  target.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start'});
});
$('#search').addEventListener('input', searchListings);
$('#clear-search').addEventListener('click', () => {
  $('#search').value = '';
  searchListings();
  $('#search').focus();
});
