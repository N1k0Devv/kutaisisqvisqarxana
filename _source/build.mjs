import {writeFileSync,readFileSync,existsSync} from 'node:fs';
import {products,faq,groups} from './catalog.mjs';
import {fileURLToPath} from 'node:url';
import {dirname} from 'node:path';

const here=dirname(fileURLToPath(import.meta.url));
process.chdir(here);
const out=here.endsWith('_source')?'../':'dist/';
import {icon as i} from './icons.mjs';

const org=JSON.parse(readFileSync('business.json','utf8'));
const mapSrc=readFileSync('map.txt','utf8').trim();
const domain=org.url, phone=org.telephone, email=org.email;
const phones=org.contactPoint.map(p=>p.telephone);
const address='ქუთაისი, ახალგაზრდობის გამზ. 19';
const directions='https://www.google.com/maps/dir/?api=1&amp;destination=42.2359344%2C42.7157878';
const external='target="_blank" rel="noopener noreferrer"';
const pages={index:'მთავარი',products:'პროდუქცია',aboutus:'ჩვენ შესახებ',contact:'კონტაქტი'};
const urls=[];
const formatPhone=p=>p.replace(/^(\+995)(\d{3})(\d{2})(\d{2})(\d{2})$/,'$1 $2 $3 $4 $5');
const tel=(p=phone,cls='')=>`<a href="tel:${p}" class="tel ${cls}">${i('phone')}<span dir="ltr">${formatPhone(p)}</span></a>`;
const linkMap=`<a class="address" ${external} href="${org.hasMap}">${i('pin')}${address}</a>`;
const social=`<div class="social"><a href="${org.sameAs[1]}" ${external}>${i('facebook')}Facebook</a><a href="${org.sameAs[2]}" ${external}>${i('instagram')}Instagram</a></div>`;
const mail=`<a class="mail" href="mailto:${email}">${i('mail')}<span>${email}</span></a>`;
const mapButton=`<a class="btn outline" ${external} href="${directions}">${i('map')}მარშრუტის ნახვა</a>`;
const brand=`<a class="brand" href="index.html"><img src="images/logo-300.webp" width="300" height="164" alt=""><span>ქუთაისის<br>ქვის ქარხანა</span></a>`;
const catalogBtn=`<a href="products.html" class="btn catalog-btn">${i('grid')}<span class="full-label">პროდუქციის ნახვა</span><span class="short-label">კატალოგი</span></a>`;
const price=(id='',label='ფასის გაგება')=>`<a href="contact.html${id?'?product='+id:''}#quote" data-quote="${id}" class="btn gold">${i('calc')}${label}</a>`;
const productLink=p=>p.id+'.html';
const photo=(v,small=false)=>{
 const name=(/^\d{4}$/.test(v)?'gallery-IMG_'+v:v.includes('IMG_')?'gallery-'+v:v)+'.webp';
 return 'images/'+(small&&existsSync(out+'images/sm-'+name)?'sm-':'')+name
};
const nav=active=>Object.entries(pages).map(([key,title])=>`<a href="${key}.html"${key===active?' aria-current="page"':''}>${title}</a>`).join('');
function header(active){
 return `<a href="#main" class="skip">შინაარსზე გადასვლა</a>
<header class="site-header">
 <div class="wrap header-row">
  ${brand}
  <nav aria-label="მთავარი მენიუ" id="menu">${nav(active)}</nav>
  <a class="btn gold head-phone" href="tel:${phone}" aria-label="დარეკვა ${formatPhone(phone)}">${i('phone')}<span dir="ltr"><span class="prefix">${formatPhone(phone).slice(0,5)}</span>${formatPhone(phone).slice(5)}</span></a>
  <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="menu" aria-label="მენიუ">${i('menu')}${i('close')}</button>
 </div>
</header>`
}
const footer=`<footer class="site-footer"><div class="wrap">
 <div class="foot-main">
  <div>${brand}<p>გრანიტის დამუშავება ქუთაისში<br>2019 წლიდან</p></div>
  <nav aria-label="გვერდები">${nav('')}</nav>
  <div class="foot-contact">${phones.map(p=>tel(p)).join('')}${mail}</div>
  <div class="foot-contact">${linkMap}${social}</div>
 </div>
 <div class="foot-base"><span>© 2026 ${org.name}</span><a href="https://n1k0devv.github.io/N1kodevv/" ${external}>N1kodev</a></div>
</div></footer>`;
const crumbs=(title,parent=false)=>`<nav class="crumbs" aria-label="გვერდის მდებარეობა"><a href="index.html">მთავარი</a>${parent?'<a href="products.html">პროდუქცია</a>':''}<span aria-current="page">${title}</span></nav>`;
const cta=`<section class="cta"><div class="wrap cta-wrap"><div><h2>გჭირდებათ დახმარება არჩევაში?</h2><p>დაგვირეკეთ და ერთად შევარჩიოთ ქვა თქვენი პროექტისთვის.</p></div>${tel(phone,'btn gold')}</div></section>`;
function cards(list,home=false){
 return list.map((p,n)=>`<article class="product-card" data-groups="${p.groups}" data-terms="${p.name} ${p.use} ${p.tags}">
  <a href="${productLink(p)}" class="card-link">
   <img width="560" height="374" ${n>=4?'loading="lazy"':''} src="${photo(p.cover,true)}" srcset="${photo(p.cover,true)} 560w, ${photo(p.cover)} 940w" sizes="(max-width: 650px) 92vw, (max-width: 960px) 44vw, 23vw" alt="">
   <div class="card-title"><h3>${home && p.id==='kitchen'?'სამზარეულო':p.name}</h3>${i('plus')}</div>
  </a>
  ${home?'':`<p>${p.use}</p><div class="card-actions"><a href="${productLink(p)}" aria-label="${p.name} — დეტალები">დეტალები</a><a href="contact.html?product=${p.id}#quote" data-quote="${p.id}" aria-label="${p.name} — ფასის გაგება">${i('calc')}ფასის გაგება</a></div>`}
 </article>`).join('\n')
}
function quoteForm(p){
 return `<form id="quote" class="quote-form" action="mailto:${email}" method="post" enctype="text/plain">
   <label for="item">რა გაინტერესებთ?</label>
   <div class="select-wrap"><select id="item" name="პროდუქცია">
   <option value="" data-example="მაგ. ეზოსთვის მჭირდება გრანიტის ფილები">მჭირდება კონსულტაცია</option>
   ${products.map(t=>`<option value="${t.id}"${t===p?' selected':''} data-example="${t.example}">${t.name}</option>`).join('')}
   </select>${i('down')}</div>
   <label for="request">ზომები, რაოდენობა ან შეკითხვა</label>
   <textarea name="დეტალები" rows="3" id="request" placeholder="${p?.example||'მაგ. ეზოსთვის მჭირდება გრანიტის ფილები'}" maxlength="600"></textarea>
   <label for="number">თქვენი ტელეფონი <span>(სურვილისამებრ)</span></label>
   <input type="tel" name="ტელეფონი" autocomplete="tel" id="number" placeholder="5XX XX XX XX" maxlength="24">
   <div class="quote-buttons"><button type="submit" class="btn gold">${i('mail')}ელფოსტის გახსნა</button>
    <button type="button" class="btn outline copy-button js-only-button" data-copy>${i('copy')}კოპირება</button>
    <a class="btn outline sms js-only-button" href="sms:${phone}">${i('message')}SMS</a>
   </div>
   <p class="helper">წერილს თქვენი ელფოსტის აპში გახსნით. გაგზავნამდე შეგიძლიათ ფოტო ან ნახაზი დაურთოთ.</p>
   <div class="feedback" role="status" aria-live="polite"></div>
   <textarea class="manual-copy" aria-label="მოთხოვნის ტექსტი" rows="4" readonly hidden></textarea>
 </form>`
}
function quoteDialog(p){
 return `<dialog class="quote-dialog" aria-labelledby="quote-title">
 <div class="dialog-head"><h2 id="quote-title">ფასის გაგება</h2><button type="button" data-close class="close" aria-label="დახურვა">${i('close')}</button></div>
 <div class="quote-body"><p>უფასო კონსულტაციისთვის დაგვირეკეთ</p>
 ${tel(phone,'btn dark')}
 <div class="or">ან მოგვწერეთ</div>
 ${quoteForm(p)}</div></dialog>`
}
function page({id,title,description,body,image='images/cutting.webp',product,schema=[]}){
 const isHome=id==='index', error=id==='404', fullTitle=title+' | '+org.name;
 const url=domain+(isHome?'':id+'.html'), active=product?'products':id;
 if(!error) urls.push(url);
 const siteId=domain+'#website';
 const graph=[org,{'@type':'WebSite','@id':siteId,url:domain,name:org.name,inLanguage:'ka',publisher:{'@id':org['@id']}},
 {'@type':({products:'CollectionPage',contact:'ContactPage',aboutus:'AboutPage'})[id]||'WebPage','@id':url+'#webpage',url,name:fullTitle,description,inLanguage:'ka',isPartOf:{'@id':siteId},about:{'@id':org['@id']}},...schema];
 if(!isHome&&!error){
  const crumbs=[['მთავარი',domain],...(product?[['პროდუქცია',domain+'products.html']]:[]),[product?.name||pages[id],url]];
  graph.push({'@type':'BreadcrumbList',itemListElement:crumbs.map(([name,item],k)=>({'@type':'ListItem',position:k+1,name,item}))})
 }
 const html=`<!doctype html>
<html lang="ka">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${error?'<base href="/"><meta name="robots" content="noindex"><script src="legacy.js"></script>':'<meta name="robots" content="index, follow, max-image-preview:large">'}
<title>${fullTitle}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="images/icon.png">
<link rel="preload" href="fonts/NotoSansGeorgian-Bold.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="style.css">
<script src="site.js" defer></script>
${error?'':`<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="ka" href="${url}">
<meta property="og:site_name" content="${org.name}">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ka_GE">
<meta property="og:image" content="${domain+image}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>`}
</head>
<body class="page-${active}">
${header(active)}
<main id="main">${body}</main>
${footer}
${id==='contact'||error?'':quoteDialog(product)}
</body>
</html>\n`
 writeFileSync(out+id+'.html',html)
}
const homeSchema=[
 {'@type':'FAQPage','@id':domain+'#faq',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}
];
page({id:'index',title:'გრანიტის დამუშავება ქუთაისში',schema:homeSchema,
 description:'გრანიტის ფილები, კიბის საფეხურები, ქვაფენილი, სამზარეულოს ზედაპირები და საფლავის ქვა პირდაპირ ქუთაისის ქარხნიდან. შეკვეთა თქვენი ზომებით. დაგვირეკეთ 599 22 97 33.',
 body:`<section class="hero">
   <img class="hero-photo" src="images/cutting.webp" srcset="images/cutting-sm.webp 1280w, images/cutting.webp 2172w" sizes="(max-width: 700px) 1100px, 100vw" width="2172" height="724" alt="" fetchpriority="high">
   <div class="wrap hero-inner">
    ${linkMap}
    <h1>გრანიტის ნაწარმი<br>პირდაპირ ქარხნიდან</h1>
    <p><span class="full-label">ვამზადებთ გრანიტის ფილებს, საფეხურებს, ქვაფენილსა და სამზარეულოს ზედაპირებს თქვენი ზომებით.</span><span class="short-label">ფილები, საფეხურები, ქვაფენილი და სამზარეულოს ზედაპირები თქვენი ზომებით.</span></p>
    <div class="actions">${price()}${catalogBtn}</div>
   </div>
  </section>
  <section class="wrap featured" id="products">
   <div class="section-head"><h2><span class="full-label">ჩვენი </span>პროდუქცია</h2><a href="products.html" class="see-all">${i('grid')}<span class="full-label">სრული კატალოგი</span><span class="short-label">ყველას ნახვა</span></a></div>
   <div class="product-grid home-grid">${cards(products.slice(0,4),true)}</div>
   <div class="quick-links">${[4,5,6,7,8,9,11].map(n=>`<a href="${productLink(products[n])}">${products[n].name}</a>`).join('')}</div>
  </section>
  <section class="how"><div class="wrap split">
    <img src="images/gallery-IMG_0655.webp" width="1200" height="800" loading="lazy" alt="დამუშავებული გრანიტის დეტალი ქარხანაში">
    <div class="prose">
     <h2>როგორ გაიგოთ ფასი?</h2>
     <p>შეკვეთის ღირებულება დამოკიდებულია ქვის სახეობაზე, ზომაზე, რაოდენობასა და დამუშავებაზე.</p>
     <ul class="steps">
      <li>${i('grid')}<span>გვითხარით, რა გჭირდებათ და სად გამოიყენებთ ქვას.</span></li>
      <li>${i('ruler')}<span>მოგვაწოდეთ მიახლოებითი ზომები და რაოდენობა.</span></li>
      <li>${i('phone')}<span>ერთად შევარჩევთ ქვას და დავაზუსტებთ ფასსა და დამზადების ვადას.</span></li>
     </ul>
     <div class="actions">${tel(phone,'btn dark')}${price('','მოგვწერეთ')}</div>
    </div>
  </div></section>
  <section class="wrap faq-section" id="faq"><div><h2>ხშირი კითხვები</h2><p>კონსულტაცია უფასოა</p>${tel()}</div>
    <div class="faq">${faq.map(([q,a])=>`<details><summary>${q}${i('plus')}</summary><p>${a.replace(formatPhone(phone),'<a href="tel:'+phone+'">'+formatPhone(phone)+'</a>')}</p></details>`).join('')}</div>
  </section>`
});
page({id:'products',title:'გრანიტის პროდუქცია',description:'შეარჩიეთ გრანიტის ნაწარმი. იხილეთ ნიმუშები, შეიტყვეთ რა გაზომოთ და მოითხოვეთ ფასი ქარხნიდან.',image:photo('0844'),
 schema:[{'@type':'ItemList',name:'გრანიტის პროდუქცია',numberOfItems:products.length,itemListElement:products.map((p,k)=>({'@type':'ListItem',position:k+1,name:p.name,url:domain+productLink(p)}))}],
 body:`<section class="wrap inner-page catalog" id="products">
  ${crumbs(pages.products)}
  <div class="section-head"><h1>პროდუქციის კატალოგი</h1>${price()}</div>
  <p class="intro">აირჩიეთ პროდუქტი, ნახეთ ნიმუშები და გაიგეთ, რა ზომები დაგჭირდებათ ფასის დასაზუსტებლად.</p>
  <div class="tools js-only">
   <div class="filters" role="group" aria-label="დანიშნულება">${Object.entries(groups).map(([key,val])=>`<button type="button" data-group="${key}" aria-pressed="${key==='all'}">${val}</button>`).join('')}</div>
   <div class="search">${i('search')}<input id="search" type="search" placeholder="პროდუქტის ძიება" aria-label="პროდუქტის ძიება"></div>
  </div>
  <p class="sr" id="results" role="status"></p>
  <div class="product-grid catalog-grid">${cards(products)}</div>
  <div class="empty" hidden><h2>პროდუქტი ვერ მოიძებნა</h2><p>სცადეთ სხვა სიტყვა ან დაგვიკავშირდით ინდივიდუალური შეკვეთისთვის.</p>
    <button type="button" class="btn outline" id="reset">ყველას ჩვენება</button>${tel()}</div>
 </section>${cta}`
});

const areaCalc=`<details class="area-box js-only">
 <summary>${i('calc')}ფართობის გამოთვლა${i('plus')}</summary>
 <div class="area-content">
  <div class="fields"><label>სიგრძე (მ)<input id="length" type="text" inputmode="decimal" placeholder="მაგ. 5" maxlength="9"></label>
  <label>სიგანე (მ)<input id="width" type="text" inputmode="decimal" placeholder="მაგ. 3,5" maxlength="9"></label></div>
  <output id="area" aria-live="polite">მიუთითეთ ზომები მეტრებში.</output>
  <p class="helper">შედეგი ასახავს მართკუთხა მონაკვეთის ფართობს მარაგის გარეშე.</p>
 </div></details>`;
for(const p of products){
 const more=products.filter(t=>t!==p).sort((a,b)=>Number(b.groups.includes(p.groups.split(' ')[0]))-Number(a.groups.includes(p.groups.split(' ')[0]))).slice(0,4);
 const caption=(s,n)=>['tiles','stairs','pavers'].includes(s)?'საილუსტრაციო გამოსახულება':['garden','kitchen','pool','table'].includes(s)?'გამოყენების მაგალითი':p.id==='memorial' || ['table','pool','kitchen'].includes(p.id)?'გრანიტის ნიმუში':p.name+' • ნიმუში '+(n+1);
 const galleryPhotos=['tiles','stairs','pavers'].includes(p.cover)?[...p.photos,p.cover]:p.photos;
 const thumbs=galleryPhotos.map((v,k)=>`<a href="${photo(v)}" class="thumb" aria-label="${caption(v,k)} — ფოტო ${k+1}" data-caption="${caption(v,k)}" aria-current="${k===0}"><img src="${photo(v,true)}" alt=""></a>`).join('');
 page({id:p.id,title:p.name+' ქუთაისში',description:p.description,product:p,image:photo(p.photos[0]),
 schema:[{'@type':'Product',name:p.name,description:p.description,material:'გრანიტი',image:p.photos.map(v=>domain+photo(v)),url:domain+productLink(p),manufacturer:{'@id':org['@id']}}],
 body:`<section class="wrap inner-page detail">
  ${crumbs(p.name,true)}
  <div class="product-view">
   <figure class="gallery">
    <a href="${photo(p.photos[0])}" id="large" aria-label="ფოტოს გადიდება"><img class="main-photo" src="${photo(p.photos[0])}" alt="${caption(p.photos[0],0)}" fetchpriority="high"><span>${i('zoom')}</span></a>
    <div class="thumbs">${thumbs}</div><figcaption aria-live="polite">${caption(p.photos[0],0)}</figcaption>
   </figure>
   <div class="spec">
    <h1>${p.name}</h1><p class="intro">${p.description}</p>
    <div class="measure"><h2>${i('ruler')}რა გავზომოთ?</h2><p>${p.measure}</p></div>
    ${p.area?areaCalc:''}
    <div class="actions">${price(p.id)}${tel(phone,'btn outline')}</div>
    <p class="helper">კონსულტაცია უფასოა. ფასსა და ვადას შეკვეთამდე დაგიზუსტებთ.</p>
   </div>
  </div>
 </section>
 <section class="wrap related"><div class="section-head"><h2>სხვა პროდუქცია</h2><a href="products.html" class="see-all">${i('grid')}<span class="full-label">სრული კატალოგი</span><span class="short-label">ყველას ნახვა</span></a></div><div class="product-grid home-grid">${cards(more,true)}</div></section>
 <dialog class="viewer" aria-label="გადიდებული ფოტო"><button type="button" data-close class="close" aria-label="დახურვა">${i('close')}</button><img class="expanded" alt="" src="${photo(p.photos[0])}"><div class="thumbs">${thumbs}</div></dialog>`});
}
const partner=`<p class="partner">მეზობელი პარტნიორი საწარმო · <a href="https://thermoplast.ge/ka/" ${external}>თერმოპლასტი — EPS ფასადის დეკორი</a></p>`;
page({id:'aboutus',title:'ჩვენ შესახებ',description:org.description,image:photo('0655'),
 body:`<div class="wrap inner-page about">
   ${crumbs(pages.aboutus)}
   <section class="split">
    <div class="prose">
     <h1>ქუთაისის ქვის ქარხანა</h1>
     <p>2019 წლიდან ქუთაისში ბუნებრივ გრანიტს ვამუშავებთ. ვამზადებთ ქვის ნაწარმს სახლებისთვის, კომერციული ობიექტებისა და საზოგადოებრივი სივრცეებისთვის.</p>
     <p>ვმუშაობთ სხვადასხვა წარმოშობის გრანიტზე, მათ შორის კურსების ქვაზე. ფერისა და ტექსტურის შესადარებლად შეგიძლიათ ჩვენს საამქროში ნიმუშები ადგილზე ნახოთ.</p>
     ${linkMap}
     <div class="actions">${mapButton}${tel(phone,'btn gold')}</div>
    </div>
    <img src="images/gallery-IMG_0655.webp" width="1200" height="800" alt="დამუშავებული ქვა ქუთაისის საამქროში">
   </section>
   <section class="process"><h2>როგორ ვამუშავებთ ქვას</h2>
    <div class="three">
    ${[
    ['texture','ქვის შერჩევა','ვარჩევთ გრანიტის სახეობას, სისქესა და ფერს იმის მიხედვით, თუ სად გსურთ მისი გამოყენება.'],
    ['blocks','ზომაზე ჭრა','თქვენი ზომების ან ესკიზის მიხედვით ვჭრით ფილებს, საფეხურებსა და სხვა დეტალებს.'],
    ['0748','ზედაპირის დამუშავება','შეთანხმებული ფორმით ვამუშავებთ კიდეებს. სურვილის მიხედვით ზედაპირს მქრქალს ვტოვებთ ან ვაპოლირებთ.']
    ].map(([v,t,d])=>`<article><img src="${photo(v)}" alt="" width="600" height="400" loading="lazy"><h3>${t}</h3><p>${d}</p></article>`).join('')}
    </div>
   </section>
   ${partner}
  </div>${cta}`
});
page({id:'contact',title:'კონტაქტი და შეკვეთა',description:'დაგვირეკეთ +995 599 22 97 33 ან +995 595 63 88 28. ქუთაისი, ახალგაზრდობის გამზირი №19. ნახეთ მარშრუტი ან მოგვწერეთ ფასის გასაგებად.',image:photo('0655'),
 body:`<div class="wrap inner-page contact">
  ${crumbs(pages.contact)}
  <div class="contact-cols">
   <section class="contact-details">
    <h1>დაგვიკავშირდით</h1>
    <p class="intro">ფასის გასაგებად დაგვირეკეთ ან მოგვწერეთ. კონსულტაცია უფასოა.</p>
    <div class="phone-list">${phones.map(p=>tel(p)).join('')}</div>
    ${mail}
    ${linkMap}
    ${social}
   </section>
   <section class="contact-quote">
     <h2>ფასის მოთხოვნა</h2>
     ${quoteForm()}
   </section>
  </div>
  <section id="location" class="location"><div><h2>როგორ მოვიდეთ?</h2>${linkMap}<p>ვიზიტამდე დაგვირეკეთ და შევათანხმოთ თქვენთვის მოსახერხებელი დრო.</p>${mapButton}</div>
   <div class="map-frame">
    <button class="load-map" type="button" data-map="${mapSrc}">${i('map')}რუკის ჩვენება</button>
    <noscript><a href="${org.hasMap}" ${external}>Google Maps</a></noscript>
   </div>
  </section>${partner}
 </div>`
});
page({id:'404',title:'გვერდი ვერ მოიძებნა',description:'გვერდი ვერ მოიძებნა',body:`<section class="wrap inner-page missing"><p>404</p><h1>გვერდი ვერ მოიძებნა</h1><div class="actions"><a href="index.html" class="btn gold">მთავარი გვერდი</a><a href="products.html" class="btn outline">პროდუქციის ნახვა</a></div></section>`});
writeFileSync(out+'legacy.js',`const slug = location.pathname.replace(/^\\/+|\\/+$/g, '');\nif (${JSON.stringify(['index',...urls.slice(1).map(u=>u.slice(domain.length,-5))])}.includes(slug)) location.replace('/'+slug+'.html'+location.search+location.hash);\n`);
writeFileSync(out+'sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(loc=>`  <url><loc>${loc}</loc><lastmod>2026-12-23</lastmod></url>`).join('\n')}\n</urlset>\n`);
console.log('Built',urls.length,'pages plus 404.');
