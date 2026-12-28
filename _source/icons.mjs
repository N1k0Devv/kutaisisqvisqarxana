const paths={
 phone:'<path d="M8.5 3.7 10 7.5a2 2 0 0 1-.5 2.2l-1.4 1.4a14 14 0 0 0 5 5l1.4-1.4a2 2 0 0 1 2.2-.5l3.7 1.5c.9.4 1.3 1.2 1.2 2.1l-.4 2.5c-.2 1-1.1 1.7-2.1 1.6A19 19 0 0 1 2.3 5.1c-.1-1 .6-1.9 1.6-2.1l2.5-.5a2 2 0 0 1 2.1 1.2Z"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 grid:[3,13.5].flatMap(x=>[3,13.5].map(y=>`<rect x="${x}" y="${y}" width="7.5" height="7.5" rx="1.2"/>`)).join(''),
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6.5h8M8 11h.1m3.9 0h.1m3.9 0h.1M8 14.5h.1m3.9 0h.1M16 14.5V18M8 18h.1m3.9 0h.1"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>',
 message:'<path d="M20 16a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2Z"/><path d="M7 8h9M7 12h6"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5.5 5.5"/>',
 zoom:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5.5 5.5M7 10.5h7M10.5 7v7"/>',
 map:'<path d="M3 5 9 2l6 3 6-3v17l-6 3-6-3-6 3zM9 2v17M15 5v17"/>',
 ruler:'<path d="m2 16 14-14 6 6-14 14zM6 12l2 2m1-5 3 3m0-6 2 2m1-5 3 3"/>',
 check:'<path d="M4 12l5 5 11-11"/>',
 factory:'<path d="M2 21V10l7-4v4l7-4v6h6v9zM17 12l1-10h3l.8 10M6 16h1m4 0h1m4 0h1"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
 star:'<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3L3 9.7l6.2-.9z"/>',
 list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h.5M3 12h.5M3 19h.5"/>',
 instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
 facebook:'<path fill="currentColor" stroke="none" d="M14 22v-9h3l.5-3.5H14V7c0-1.1.3-1.9 1.9-1.9h2V2.2C17.4 2.1 16.3 2 15 2c-3.1 0-5 1.9-5 5v2.5H7V13h3v9z"/>'
};
export function icon(id) {
 if(!paths[id]) throw Error(id);
 return `<svg class="icon i-${id}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[id]}</svg>`
}
