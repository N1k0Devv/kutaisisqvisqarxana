// Facts only the factory knows. Fill in what is true, then run: node _source/build.mjs
// Anything left empty stays off the site.
export const facts = {
  // Usual time to make an order. Example: '10–15 სამუშაო დღე'
  leadTime: '',

  // Delivery, as a full sentence. Adds a question to the home page.
  // Example: 'ნაწარმს მთელ საქართველოში ვაწვდით.'
  delivery: '',

  // Colours of Kursebi stone in stock, as a full sentence. Shown on kursebi.html.
  // Example: 'გვაქვს ნაცრისფერი და მუქი ნაცრისფერი ქვა.'
  kursebiColors: '',

  // GoatCounter site code, for counting visits and calls. Example: 'qutstone'
  goatcounter: '',

  // Lowest price in GEL, without installation. Leave null to hide it.
  // Units: m2 = per square metre, m = per metre, pc = per piece.
  prices: {
    kursebi: {from: null, unit: 'm2'},
    'granite-tile': {from: null, unit: 'm2'},
    'granite-steps': {from: null, unit: 'pc'},
    'stone-flags': {from: null, unit: 'm2'},
    kitchen: {from: null, unit: 'm2'},
    'granite-border': {from: null, unit: 'm'},
    drainage: {from: null, unit: 'm'},
    'polished-tile': {from: null, unit: 'm2'},
    karnizebi: {from: null, unit: 'm'},
    memorial: {from: null, unit: 'pc'},
    pool: {from: null, unit: 'm2'},
    table: {from: null, unit: 'm2'},
    stonework: {from: null, unit: 'pc'}
  }
};
