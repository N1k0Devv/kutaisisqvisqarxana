const slug = location.pathname.replace(/^\/+|\/+$/g, '');
if (["index","products","granite-tile","granite-steps","stone-flags","kitchen","granite-border","drainage","polished-tile","karnizebi","memorial","pool","table","stonework","kursebi","aboutus","contact"].includes(slug)) location.replace('/'+slug+'.html'+location.search+location.hash);
