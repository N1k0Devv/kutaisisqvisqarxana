'use strict';
document.documentElement.classList.add('js');
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

// Counts calls, messages and directions. Works only when _source/facts.mjs has a GoatCounter code.
function track(action) {
  if (window.goatcounter?.count) window.goatcounter.count({path: action + location.pathname, title: action, event: true});
}
document.addEventListener('click', e => {
  const link = e.target.closest?.('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  const action = href.startsWith('tel:') ? 'call' : href.startsWith('sms:') ? 'sms' : href.startsWith('mailto:') ? 'email' : href.includes('google.com/maps') ? 'directions' : '';
  if (action) track(action);
});

const menu = $('#menu');
const toggle = $('.menu-toggle');
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', e => {
  if (!toggle.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
});
matchMedia('(min-width:891px)').addEventListener('change', () => setMenu(false));
for (const dialog of $$('dialog')) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
}

if ($('#search')) {
  const search = $('#search');
  const cards = $$('.catalog-grid article');
  const filters = $$('[data-group]');
  let group = 'all';
  function render(updateURL = true) {
    const words = search.value.trim().toLowerCase().split(/\s+/);
    let count = 0;
    for (const f of filters) f.setAttribute('aria-pressed', String(f.dataset.group === group));
    for (const card of cards) {
      const category = group === 'all' || card.dataset.groups.split(' ').includes(group);
      card.hidden = !(category && words.every(w => card.dataset.terms.toLowerCase().includes(w)));
      if (!card.hidden) count++;
    }
    $('.empty').hidden = Boolean(count);
    $('#results').textContent = 'ნაპოვნია ' + count + ' პროდუქტი';
    if (updateURL && location.protocol !== 'file:') {
      const url = new URL(location.href);
      for (const [key,val] of [['group',group === 'all'?'':group],['q',search.value.trim()]]) {
        if (val) url.searchParams.set(key,val);
        else url.searchParams.delete(key);
      }
      history.replaceState(null,'',url);
    }
  }
  const params = new URLSearchParams(location.search);
  if (filters.some(b => b.dataset.group === params.get('group'))) group = params.get('group');
  search.value = params.get('q') || '';
  render(false);
  filters.forEach(f => f.addEventListener('click', () => { group = f.dataset.group; render(); }));
  search.addEventListener('input', () => render());
  $('#reset').addEventListener('click', () => {
    group = 'all'; search.value = ''; render(); search.focus();
  });
}

const viewer = $('.viewer');
if (viewer && viewer.showModal) {
  const thumbnails = $$('.gallery .thumb');
  const expanded = $$('.viewer .thumb');
  const mainImage = $('.main-photo');
  const large = $('#large');
  let index = 0;
  function show(n) {
    index = (n + thumbnails.length) % thumbnails.length;
    const ref = thumbnails[index];
    [mainImage, $('.expanded')].forEach(image => {
      image.src = ref.href; image.alt = ref.dataset.caption;
    });
    $('.gallery figcaption').textContent = ref.dataset.caption;
    large.href = ref.href;
    [thumbnails,expanded].forEach(set => set.forEach((a,k) => a.setAttribute('aria-current', String(k === index))));
  }
  for (const set of [thumbnails,expanded]) set.forEach((a,k) => {
    a.addEventListener('click', e => { e.preventDefault(); show(k); });
  });
  large.addEventListener('click', e => { e.preventDefault(); viewer.showModal(); });
  document.addEventListener('keydown', e => {
    if (!viewer.open && !e.target.closest('.gallery')) return;
    if (['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();
      show(index + (e.key === 'ArrowRight' ? 1 : -1));
      if (e.target.matches('.thumb')) (viewer.open ? expanded : thumbnails)[index].focus();
    }
  });
}

let areaNote = '';
if ($('#area')) {
  const length = $('#length'), width = $('#width');
  const parse = el => {
    const v = el.value.trim().replace(',', '.');
    return /^(?:\d+\.?\d*|\.\d+)$/.test(v) ? Number(v) : NaN;
  };
  function calculate() {
    const a = parse(length), b = parse(width);
    areaNote = '';
    if (!length.value.trim() || !width.value.trim()) {
      $('#area').textContent = 'მიუთითეთ ზომები მეტრებში.';
    } else if (!(a > 0 && b > 0)) {
      $('#area').textContent = 'შეიყვანეთ ნულზე მეტი რიცხვები.';
    } else {
      const total = a * b;
      const shown = total < 0.01 ? '< 0,01' : String(Math.round((total + Number.EPSILON)*100)/100).replace('.',',');
      $('#area').textContent = 'ფართობი — ' + shown + ' მ²';
      areaNote = length.value.trim() + ' მ × ' + width.value.trim() + ' მ (' + shown + ' მ²)';
    }
  }
  [length,width].forEach(el => el.addEventListener('input',calculate));
  calculate();
}

const form = $('#quote');
if (form) {
  const dialog = $('.quote-dialog');
  const item = $('#item'), request = $('#request'), number = $('#number');
  const feedback = $('.feedback'), manual = $('.manual-copy');
  const email = form.getAttribute('action').slice(7);
  const sms = $('.sms'), smsLink = sms.getAttribute('href');
  const smsSeparator = /iPhone|iPad|iPod/.test(navigator.userAgent) ? '&' : '?';
  // Unsent text stays in this page. Keep different products' requests separate.
  const drafts = new Map();
  const areaProduct = $('#area') ? item.value : null;
  let current = item.value, lastArea = '';
  const productName = () => item.selectedOptions[0].textContent;
  function message() {
    return ['გამარჯობა,', item.value ? 'მაინტერესებს პროდუქტი „' + productName() + '“.' : 'მჭირდება კონსულტაცია გრანიტის ნაწარმზე.',
      request.value.trim(), 'გთხოვთ, შემატყობინოთ ფასი და დამზადების ვადა.',
      number.value.trim() ? 'ჩემი ნომერია ' + number.value.trim() : ''].filter(Boolean).join('\n');
  }
  function prepare() {
    feedback.textContent = '';
    manual.hidden = true;
    sms.href = smsLink + smsSeparator + 'body=' + encodeURIComponent(message());
  }
  function select(id,measurement = areaNote) {
    if (![...item.options].some(o => o.value === id)) return;
    drafts.set(current, request.value);
    item.value = id;
    current = id;
    request.placeholder = item.selectedOptions[0].dataset.example;
    request.value = drafts.get(id) || '';
    if (id === areaProduct && !measurement && lastArea) {
      request.value = request.value.replace(lastArea,'').trim();
      lastArea = '';
    }
    if (id === areaProduct && measurement && measurement !== lastArea && !request.value.includes(measurement)) {
      const old = request.value;
      const next = lastArea && old.includes(lastArea) ? old.replace(lastArea, measurement) : [measurement,old].filter(Boolean).join('\n');
      if (next.length <= request.maxLength) {
        request.value = next;
        lastArea = measurement;
      }
    }
    prepare();
  }
  item.addEventListener('change', () => select(item.value));
  form.addEventListener('input', prepare);
  select(new URLSearchParams(location.search).get('product') || item.value);
  if (dialog && dialog.showModal) {
    for (const a of $$('[data-quote]')) a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      select(a.dataset.quote,areaNote);
      dialog.showModal();
      dialog.scrollTop = 0;
    });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const subject = 'ფასის მოთხოვნა — ' + productName();
    const link = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message());
    feedback.textContent = 'თუ ელფოსტა არ გაიხსნა, დააკოპირეთ ტექსტი და მოგვწერეთ მისამართზე ' + email;
    track('quote-email');
    location.href = link;
  });
  $('[data-copy]').addEventListener('click', async () => {
    const text = message();
    try {
      await navigator.clipboard.writeText(text);
      feedback.textContent = 'ტექსტი დაკოპირდა. ჩასვით წერილში და გამოგვიგზავნეთ მისამართზე ' + email;
    } catch {
      manual.hidden = false;
      manual.value = text;
      manual.focus();
      manual.select();
      feedback.textContent = 'დააკოპირეთ ტექსტი და მოგვწერეთ მისამართზე ' + email;
    }
  });
}
const loadMap = $('[data-map]');
if (loadMap) loadMap.addEventListener('click', () => {
  const iframe = document.createElement('iframe');
  iframe.title = 'ქარხნის მდებარეობა რუკაზე';
  iframe.referrerPolicy = 'no-referrer-when-downgrade';
  iframe.allowFullscreen = true;
  iframe.src = loadMap.dataset.map;
  loadMap.replaceWith(iframe);
});
