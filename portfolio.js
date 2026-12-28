const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const glyph = {
 bot:'M12 7V3H9M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM3 12H1v3h2m18-3h2v3h-2M8 12v2m8-2v2m-6 3h4',
 shield:'M12 2c2 2 6 3 8 3v6q0 7-8 11-8-4-8-11V5q4 0 8-3ZM8.5 12l2.5 2.5 4.5-5',
 camera:'M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM18 10h.5',
 tray:'M2 17h20M4 20h16M3 17a9 9 0 0 1 18 0M12 8V5m-2 0h4',
 coffee:'M3 9h14v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5ZM17 10h2a3 3 0 0 1 0 6h-2M2 22h17M6 5V2m4 3V2m4 3V2',
 laptop:'M4 17V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11M2 17h20v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM10 10l-2 2 2 2m4-4 2 2-2 2',
 expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
 menu:'M3 6h18M3 12h18M3 18h18', close:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 spark:'M10 3C9 11 8 12 1 13c7 1 8 2 9 9 1-7 2-8 9-9-7-1-8-2-9-10ZM19 1v7M15.5 4.5h7M20 17v5m-2.5-2.5h5',
 pause:'M9 5v14M15 5v14',play:'M7 4l12 8-12 8Z',send:'M22 2 2 10l8 4 4 8 8-20ZM10 14 22 2',
 award:'M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM8 15l-1 7 5-3 5 3-1-7M9 9l2 2 4-4',
 cup:'M6 3h12v5a6 6 0 1 1-12 0ZM6 5H2v2a5 5 0 0 0 5 5m11-7h4v2a5 5 0 0 1-5 5M12 14v5m-5 2h10',
 link:'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 1 0-7-7l-3 3M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 1 0 7 7l3-3',
 linkedin:'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.28 2.37 4.28 5.46zM5.32 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.1 20.45H3.54V9H7.1zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.72C24 .77 23.2 0 22.22 0Z',
 github:'M12 .3C5.37.3 0 5.67 0 12.3c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.38-1.34-1.75-1.34-1.75-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.1-.78.41-1.3.76-1.6-2.66-.31-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.4 11.4 0 0 1 6.01 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.86.12 3.17.78.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.69.83.58C20.57 22.09 24 17.59 24 12.3 24 5.67 18.63.3 12 .3Z'
};
function svg(k){
 const fill=['github','linkedin'].includes(k);
 return '<svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(k==='pause'?3:1.8)+'" '+(fill?'fill="currentColor"':'fill="none" stroke="currentColor"')+'><path d="'+glyph[k]+'"/></svg>';
}
const icon=k=>'<i>'+svg(k)+'</i>';
$$('i[data-icon]').forEach(i=>i.innerHTML=svg(i.dataset.icon));
const menu=$('.menu'), nav=$('#nav');
function toggleNav(show){
 nav.classList.toggle('open',show);
 menu.setAttribute('aria-expanded',show);
 menu.innerHTML=icon(show?'close':'menu');
}
menu.onclick=()=>toggleNav(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(menu)) toggleNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleNav(false);menu.focus()}});
const selections=$$('#nav a').map(a=>[a,$(a.hash)]);
function highlight(){
 const active=selections.filter(([,s])=>s.getBoundingClientRect().top<145).pop()||selections[0];
 for(const pair of selections){const a=pair[0];a.classList.toggle('current',pair===active);if(pair===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
window.addEventListener('scroll',highlight,{passive:true});highlight();
const projects=[
 {
  name:'NASA Space Explorer', cover:'c0', repo:'nasa-space-explorer',
  desc:'Explore NASA images and videos in an installable web app.',
  detail:'For this course project, I connected the interface to NASA’s API and added offline alerts so visitors know when a connection is needed. The app can be installed directly from a supported browser.',
  stack:['JavaScript','NASA API','PWA'], keywords:'nasa space explorer astronaut api pwa offline'
 },
 {
  name:'Grounds for Good', cover:'grounds', url:'grounds-for-good/index.html',
  desc:'Learn to compost used coffee grounds with a mix calculator and a quick quiz.',
  detail:'I built this independent guide to help people collect used grounds from local cafés. Visitors can move a slider to see how much other compost material to add, then check what they learned.',
  stack:['JavaScript','CSS','Sustainability'], keywords:'coffee grounds good compost composting sustainability garden recycling calculator quiz'
 },
 {
  name:'L’Oréal AI Beauty Advisor', cover:'c1', repo:'09-prj-loreal-routine-builder',
  desc:'Build a personalized beauty routine from a selection of products.',
  detail:'For this course project, I built a product filter, saved selections and a conversational routine builder. A Cloudflare Worker connects the JavaScript interface to the OpenAI API.',
  stack:['JavaScript','OpenAI API','Cloudflare'], topics:['AI'], keywords:'loreal beauty advisor ai chatbot openai artificial intelligence routine'
 },
 {
  name:'Intel Summit Check-In', cover:'c2', repo:'05-prj-intel-event-check-in',
  desc:'Check in attendees and track three teams at a sustainability summit.',
  detail:'For this course project, I built a check-in flow that updates team attendance and stores attendee records in the browser so a page refresh keeps the list intact.',
  stack:['JavaScript','Local storage','HTML'], keywords:'intel check in summit attendance event'
 },
 {
  name:'Intel Sustainability Timeline', cover:'c3', repo:'intel-site-localization',
  desc:'Explore sustainability milestones in English and Arabic.',
  detail:'I adapted the layout for right-to-left text, responsive screens and accessible validation on the signup form.',
  stack:['HTML','CSS','Localization'], topics:['Sustainability'], keywords:'intel sustainability arabic timeline bilingual localization'
 },
 {
  name:'Personal Portfolio', cover:'c5', repo:'my-website',
  desc:'Explore my work against a pixel-art New York skyline.',
  detail:'I used AI assistance to develop this GitHub Pages portfolio. Visitors can switch between seven pixel scenes, drag the ID card and ask a local guide about the projects.',
  stack:['HTML','CSS','JavaScript'], keywords:'site skyline website pixel portfolio design built'
 },
 {
  name:'Water Quest', cover:'water', repo:'charity-water-game-final1',
  desc:'Collect yellow water cans and dodge red obstacles before the clock runs out.',
  detail:'I built a keyboard-controlled game inspired by charity: water’s clean water mission. Players choose one of three difficulty levels and race to beat their score.',
  stack:['JavaScript','Game','Sustainability'], keywords:'water quest charity clean cans game difficulty score', action:'Play game'
 },
 {
  name:'Backpack Quest', url:'#backpack-quest',
  desc:'Collect three backpacks, dodge obstacles and unlock the exit.',
  detail:'I designed this platformer for AME 160 at Arizona State University. After playtesting, I adjusted the pacing and added an enemy, a sword and healing.',
  stack:['Endstar','Level design','Playtesting'], topics:['Game'], keywords:'backpack quest game games endstar design', action:'View Backpack Quest'
 }
];
const projectURL=p=>p.url||'https://lmehavan.github.io/'+p.repo+'/';
const tags=a=>'<div class="tags">'+a.map(t=>'<span>'+t+'</span>').join('')+'</div>';
const cover=p=>'<div class="cover '+p.cover+'" aria-hidden="true"></div>';
const projectCards=projects.map(p=>{
 if(p.url==='#backpack-quest')return $(p.url);
 const el=document.createElement('article');
 el.className='project';
 const url=projectURL(p), action=p.action||'Visit website';
 el.innerHTML=cover(p)+'<div class="cardbody"><h3><a href="'+url+'" aria-label="'+action+' — '+p.name+'" target="_blank" rel="noopener">'+p.name+'</a></h3><p>'+p.desc+'</p>'+tags(p.stack)+'<div class="cardfoot"><span>'+action+' ↗</span><button aria-label="About '+p.name+'">Details</button></div></div>';
 el.querySelector('button').onclick=()=>{
  const source=p.repo?'<a class="button" href="https://github.com/lmehavan/'+p.repo+'" target="_blank" rel="noopener">View source ↗</a>':'';
  $('#case').innerHTML=cover(p)+'<div class="casebody"><h2 id="projectTitle">'+p.name+'</h2><p>'+p.desc+'</p><p>'+p.detail+'</p>'+tags(p.stack)+'<div class="case-actions"><a class="button primary" href="'+url+'" target="_blank" rel="noopener">'+action+' ↗</a>'+source+'</div></div>';
  $('#project').showModal();$('#project').scrollTop=0;
 };
 $('#backpack-quest').before(el);
 return el;
});
// The same control returns each list to its short preview, even after filtering.
function listToggle(selector,render){
 const button=$(selector+' .more'),label=button.textContent;
 button.onclick=()=>render(button.getAttribute('aria-expanded')!=='true');
 return expanded=>{
  button.setAttribute('aria-expanded',String(expanded));
  button.innerHTML=expanded?'Show less'+icon('minus'):label+icon('plus');
 };
}
const filterProjects=(()=>{
 const root=$('#projects'),bar=$('#projectFilters');
 const updateToggle=listToggle('#projects',expanded=>filter(expanded?'All':'Featured'));
 const categories=['All','Sustainability','JavaScript','AI','Localization','Game'];
 bar.innerHTML=categories.map(name=>'<button type="button">'+name+'</button>').join('');
 const buttons=[...bar.querySelectorAll('button')];
 function filter(key){
  const featured=key==='Featured', all=key==='All';
  updateToggle(!featured);
  bar.hidden=featured;
  root.querySelector('h2').textContent=featured?'Featured projects':all?'All projects':'Projects · '+key;
  const visible=[];
  projects.forEach((p,i)=>{
   const card=projectCards[i];
   card.hidden=featured?i>=3:!(all||p.stack.includes(key)||p.topics?.includes(key));
   card.classList.remove('wide');
   if(!card.hidden)visible.push(card);
  });
  if(visible.length%3===2)visible.slice(-2).forEach(card=>card.classList.add('wide'));
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===key)));
 }
 buttons.forEach(b=>b.onclick=()=>filter(b.textContent));
 filter('Featured');
 return filter;
})();
$$('[data-panel]').forEach(b=>b.onclick=()=>$$('[data-panel]').forEach(o=>{o.setAttribute('aria-pressed',o===b);$('#'+o.dataset.panel).hidden=o!==b}));
const gca='Global Career Accelerator',certURL='https://www.credential.net/',coursera='https://coursera.org/verify/professional-cert/';
const certs=[
 ['AI-Powered JavaScript Certification',gca,'Dec 2026','Web & AI',certURL+'664b284b-789c-4960-8807-376f8593cdde'],
 ['AI Professional Skills Certification',gca,'Dec 2026','Web & AI',certURL+'667559e7-6cd3-4610-b529-d7c7674e74e0'],
 ['Intercultural Skills Certification',gca,'Dec 2026','Professional',certURL+'b0c022d7-0416-4747-ae76-cc7448c5ae2e'],
 ['Web Development Certification',gca,'Oct 2026','Web & AI',certURL+'2f36b734-4d91-40eb-b8f4-2fd01e832f85'],
 ['Cybersecurity Professional Certificate','Google · Coursera','Dec 2025','IT & security',coursera+'9LIVOU5DJKIQ'],
 ['IT Support Professional Certificate','Google · Coursera','Mar 2025','IT & security',coursera+'7RXKP7UC4J0R'],
 ['Technical Customer Support Specialist','Dell Technologies · Coursera','Apr 2025','IT & security',coursera+'VB5CH626ZWCG'],
 ['Customer Service Professional Certificate','Zendesk · LinkedIn Learning','Jan 2025','Professional'],
 ['Career Essentials in Generative AI','Microsoft & LinkedIn','Jan 2025','Web & AI'],
 ['Mastering Data Analysis Using Microsoft Excel','Alison','Dec 2024','Data','https://alison.com/certification/check/d77c9fc9da'],
 ['Data Entry Tools and Techniques','Alison','','Data','https://alison.com/certification/check/7afe3f72a7'],
 ['Food Protection Certificate','NYC Department of Health','Dec 2025','Professional']
];

// The GCA skills certificates also come with digital badges. Both views
// point to the same public credential. Never use a recipient or claim URL.
const badges=[
 {name:'AI-Powered JavaScript',image:'ai-javascript',issuer:gca,date:'Dec 2026',url:certs[0][4]},
 {name:'AI Professional Skills',image:'ai-skills',issuer:gca,date:'Dec 2026',url:certs[1][4]},
 {name:'Intercultural Skills',image:'intercultural',issuer:gca,date:'Dec 2026',url:certs[2][4]},
 {name:'Golden State',image:'golden-state',issuer:'Competitor · Fan engagement with AI',date:'Dec 2026',url:certURL+'089615d1-ef6e-4a55-a6c1-73a73e6d6254'},
 {name:'Web Development',image:'web-dev',issuer:gca,date:'Oct 2026',url:certs[3][4]},
 {name:'CoBank',image:'cobank',issuer:'Reimagine the Customer Experience',result:'Top 10 finalist',date:'Oct 2026',url:certURL+'2f1e5eaf-f3fc-43c9-acd7-cb60bc369b5d'},
 {name:'Wells Fargo',image:'wells-fargo',issuer:'Qualified · Meet the Moment',result:'Top 3 finalist',event:'Career Discovery · Dec 2026',date:'Sep 2026',url:certURL+'d2d62f80-9593-4908-8d75-f310d07f2442'},
 ];
function badgeCard({name,image,issuer,date,url,result,event}){
 const distinction=result?`<div class="badge-result">${icon('cup')}<strong>${result}</strong>${event?`<span>${event}</span>`:''}</div>`:'';
 return `<article class="badge-card" id="badge-${image}">
  <div class="badge-art"><img loading="lazy" width="175" height="175" src="badge-${image}.webp" alt=""></div>
  <h3>${name}</h3><p class="meta">${issuer}</p>
  <div class="badge-foot"><time>${date}</time><a class="proof" href="${url}" aria-label="View badge for ${name} — ${issuer}" target="_blank" rel="noopener">View badge ↗</a></div>
  ${distinction}
 </article>`;
}
function row([name,issuer,date,category,link,label],symbol){
 return '<article class="row">'+(issuer.includes('Global Career Accelerator')?'<img class="row-brand" src="gca.png" alt="">':issuer.includes('Coursera')?'<img class="row-brand" src="coursera.png" alt="">':issuer.includes('LinkedIn')?'<img class="row-brand" src="linkedin.png" alt="">':issuer.includes('Alison')?'<img class="row-brand" src="alison.png" alt="">':issuer.includes('NYC')?'<img class="row-brand" src="nyc.png" alt="">':icon(symbol))+'<div><h3>'+name+'</h3><p class="meta">'+issuer+(date?' · '+date:'')+'</p></div>'+(link?'<a class="proof" aria-label="'+(label||'View credential')+' for '+name+'" href="'+link+'" target="_blank" rel="noopener">'+icon('link')+(label||'View credential')+'</a>':'')+'</article>';
}

const updateBadges=listToggle('#badges',showBadges);
function showBadges(expanded){
 updateBadges(expanded);
 $('#badgeList').innerHTML=(expanded?badges:badges.slice(0,3)).map(badgeCard).join('');
}
showBadges(false);
// Existing bookmarks for the former awards section still reach both results.
function openResults(){
 if(location.hash!=='#recognition')return;
 showBadges(true);
 $('#badge-cobank').scrollIntoView({block:'center'});
}
window.addEventListener('hashchange',openResults);
if(location.hash==='#recognition')window.addEventListener('load',openResults,{once:true});
const groups=[
 [gca,certs.slice(0,4)],['Coursera',certs.slice(4,7)],['Alison',certs.slice(9,11)],['LinkedIn Learning',certs.slice(7,9)],['NYC Health',certs.slice(11)]
];
const featuredCerts=[certs[0],certs[4],certs[5]];
const updateCerts=listToggle('#certifications',expanded=>filterCerts(expanded?'All':'Featured'));
function filterCerts(category='Featured'){
 const featured=category==='Featured';
 updateCerts(!featured);
 $('#certFilters').hidden=featured;
 $('#credentials').innerHTML=featured?featuredCerts.map(c=>row(c,'award')).join(''):groups.filter(([name])=>category==='All'||category===name).map(([name,list])=>
  '<section class="provider"><h3>'+(name===gca?'<img class="org-icon" src="gca.png" alt="">':name==='Coursera'?'<img class="org-icon" src="coursera.png" alt="">':'')+name+'</h3>'+list.map(c=>row(c,'award')).join('')+'</section>').join('');
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.provider===category));
}
for(const type of ['All',...groups.map(g=>g[0])]){
 const b=document.createElement('button');b.dataset.provider=type;b.textContent=type===gca?'GCA':type;
 b.onclick=()=>filterCerts(type);$('.filters').append(b);
}
filterCerts();
const shots=[
 ['quest-start.webp','The leap between sky islands'],
 ['quest-crossing.webp','The backpack collectible'],
 ['quest-view.webp','The unlocked exit at twilight']
];
const gallery=$('#gallery'), quest=$('#backpack-quest');
quest.innerHTML='<div class="screens">'+shots.map(([src,alt],i)=>'<button aria-label="Enlarge illustration '+(i+1)+' — '+alt+'"><img src="'+src+'" alt="'+alt+'" loading="lazy">'+(i===0?'<span>Concept art · 3 images</span>':'')+'</button>').join('')+'</div>'+
 '<div class="cardbody"><h3>Backpack Quest</h3><p>Jump between floating islands and collect three backpacks to unlock the exit in my ASU platformer.</p>'+tags(projects.find(p=>p.url==='#backpack-quest').stack)+
 '<div class="cardfoot"><a id="seeGame" href="#backpack-quest-gallery">View concept art →</a><button aria-label="About Backpack Quest">Details</button></div></div>';
quest.querySelector('.cardfoot button').onclick=()=>{
 const p=projects.find(p=>p.url==='#backpack-quest');
 $('#case').innerHTML='<img class="cover" src="quest-start.webp" alt="Floating islands in Backpack Quest"><div class="casebody"><h2 id="projectTitle">'+p.name+'</h2><p>'+p.desc+'</p><p>'+p.detail+'</p>'+tags(p.stack)+'<div class="case-actions"><a class="button primary" href="#backpack-quest-gallery">View concept art →</a></div></div>';
 $('#case a').onclick=()=>$('#project').close();
 $('#project').showModal();$('#project').scrollTop=0;
};
let shot=0;
function showShot(i){
 shot=(i+shots.length)%shots.length;
 const [src,alt]=shots[shot];$('#fullShot').src=src;$('#fullShot').alt=alt;
 $('#caption').textContent=(shot+1)+' / '+shots.length+'  ·  '+alt+'  ·  AI concept art';
 if(!gallery.open)gallery.showModal();
}
$$('.screens button').forEach((b,i)=>b.onclick=()=>showShot(i));
function openGalleryLink(){
 const showGallery=location.hash==='#backpack-quest-gallery';
 if(!showGallery&&gallery.open)gallery.close();
 if(showGallery||location.hash==='#backpack-quest'){
  if(quest.hidden)filterProjects('Game');
  quest.scrollIntoView({behavior:'instant',block:'center'});
  if(showGallery)showShot(0);
 }
}
gallery.addEventListener('close',()=>{
 if(location.hash==='#backpack-quest-gallery')history.replaceState(null,'','#backpack-quest');
});
window.addEventListener('hashchange',openGalleryLink);
window.addEventListener('load',openGalleryLink,{once:true});
$$('#gallery .controls button').forEach((b,i)=>b.onclick=()=>showShot(shot+(i?1:-1)));
gallery.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showShot(shot+(e.key==='ArrowLeft'?-1:1))}};
let swipe;
gallery.ontouchstart=e=>swipe=e.touches[0].clientX;
gallery.ontouchend=e=>{const dx=e.changedTouches[0].clientX-swipe;if(Math.abs(dx)>48)showShot(shot-Math.sign(dx))};
$$('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()});
});
// Retrieve the closest matching portfolio topic with a local, weighted text index.
const guide=[
 ['who about introduce background bio overview hello hi yourself','Luka Mzhavanadze is a Computer Science student at Arizona State University based in New York City. He builds web apps and has experience in customer support, team leadership and training.','#experience','See experience'],
 ['projects project portfolio made created built build coded developed apps examples show work','Luka built Grounds for Good, a coffee composting guide, and Water Quest, a clean water game. His other projects include a NASA media explorer, an AI beauty advisor, two Intel websites and Backpack Quest.', '#projects','Explore projects'],
 ['skills languages programming technical technologies stack tools know strongest coding codes python java javascript css html linux sql security cybersecurity','Luka works with HTML, CSS, JavaScript, REST APIs, GitHub and Cloudflare Workers. He also has foundational Java, Python and SQL skills, and training in Linux, networking and IT support.','#skills','See technical skills'],
 ['work jobs roles experience career employed employment company where worked professional history','Luka works at Starbucks, where he has also been a shift supervisor. He previously trained more than 40 photographers at Deluxe Photo and worked in hospitality in Greece.','#experience','See work history'],
 ['university education degree currently study studies major school college asu arizona student studying computer science','Luka is pursuing a B.S. in Computer Science at Arizona State University. He completed the Global Career Accelerator web development track in December 2026.','#education','See education'],
 ['certifications certification certificates credentials certificate badges google dell training certified courses','Luka holds Google IT Support and Cybersecurity certificates, Dell technical support training and four Global Career Accelerator certifications. You can filter the full list by provider.','#certifications','Browse certifications'],
 ['gca global accelerator intercultural recent latest new december javascript badge','Luka earned Global Career Accelerator certifications in Web Development, AI-Powered JavaScript, AI Professional Skills and Intercultural Skills.','#certifications','View credentials'],
 ['awards recognition achievements competitions honor finalist won earned results accomplishments','Luka was one of three finalists in the Wells Fargo Career Discovery competition and a top 10 finalist in CoBank’s customer experience competition. He also competed in the Golden State challenge.','#badges','View competition results'],
 ['contact reach email phone linkedin message hire hiring opportunities available connect get touch interview','You can contact Luka on LinkedIn about web development, technical support or cybersecurity opportunities.',$('.social a:last-of-type').href,'Connect on LinkedIn'],
 ['location based city lives live nyc york located resides','Luka is based in New York City.','#contact','Connect with Luka'],
 ['resume cv pdf download','You can review Luka’s experience here or reach out on LinkedIn to request a résumé.','#experience','View experience'],
 ['github repositories code source repos','You can explore Luka’s code on GitHub. His username is lmehavan.','https://github.com/lmehavan','Open GitHub'],
 ['speak spoken languages fluent georgian greek english multilingual','Luka speaks Georgian natively, English at an upper-intermediate level and basic Greek.','#certifications','See training and languages'],
 ['starbucks leadership barista supervisor','At Starbucks, Luka handles point-of-sale issues and helps customers. As a shift supervisor he also trained employees, assigned tasks and managed opening and closing routines.','#experience','See experience'],
 ['photographer photography photo trained training deluxe mentoring leadership','Luka trained over 40 photographers on equipment, customer service, photography workflows and point-of-sale systems.','#experience','See experience'],
 ['wells fargo bank challenge','Luka was one of three finalists in the Wells Fargo Career Discovery Early Talent Competition in December 2026. He also qualified for Meet the Moment in September.','#badges','View competition results'],
 ['cobank customer experience','Luka reached the top 10 in CoBank’s Reimagine the Customer Experience competition.','#badges','View competition results'],
 ['golden state warriors proposal','Luka competed in the Golden State Early Talent Competition with an AI-assisted fan engagement proposal.','#badges','View badge'],
 ['data excel analytics analysis','Luka’s training covers Excel, including PivotTables and lookup functions, data entry and foundational SQL.','#certifications','See credentials'],
 ['support helpdesk troubleshooting it technician hardware','Luka has Google IT Support and Dell technical customer support credentials. He solves point-of-sale issues at Starbucks and trained photographers on equipment and checkout systems.','#experience','See experience'],
 ...projects.map(p=>[p.keywords,p.name+'. '+p.detail.replace(/\bI /g,'Luka ').replace('my work','his work'),projectURL(p),p.action||'Visit website'])
];
const words=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').match(/[a-z0-9]+/g)||[];
const stop=new Set(words('what which when how a an has his him luka lukas mzhavanadze he her did do does can you she your are is have for me tell give of the to some more any and with has this from it was where'));
const tokenize=s=>[...new Set(words(s).filter(w=>!stop.has(w)))];
const topics=guide.map(g=>tokenize(g[0]));
const weights={};
for(const term of new Set(topics.flat()))weights[term]=Math.log(1+topics.length/topics.filter(t=>t.includes(term)).length);
function answer(q){
 let query=tokenize(q.replace(/\bIT\b/g,'helpdesk').replace(/l['’ ]or[ée]al/gi,'loreal'));
 const original=words(q).join(' ');
 if(/\b(waiter|waiting tables|server|hospitality)\b/.test(original))return ['','Luka worked at Blue Sea Beach Bar in Greece from 2021 to 2023. He started as a server assistant, handled beach rentals and trained new hires in service and payments.','#experience','See work history'];
 if(/\b(water|charity)\b/.test(original))return guide.find(g=>g[0].startsWith('water quest'));
 if(/\b(grounds|compost\w*|coffee)\b/.test(original)||(/\bsustainability\b/.test(original)&&!/(intel|timeline|summit)/.test(original)))return guide.find(g=>g[0].startsWith('coffee grounds'));
 if(/\b(backpack|endstar)\b/.test(original))return ['','Luka designed Backpack Quest in Endstar. Players jump across floating platforms and collect three backpacks to open the exit. He added a sword, an enemy and healing after playtesting.','#backpack-quest','View Backpack Quest'];
 if(/\bbadges?\b/.test(original))return ['','Luka’s digital badges cover AI, JavaScript, web development and intercultural skills. He also earned competition badges for Golden State, CoBank and Wells Fargo.','#badges','View badges'];
 if(/\b(alison|alyson)\b/.test(original))return ['','Luka earned Alison certificates in data analysis with Excel and data entry.','#certifications','View Alison certificates'];
 if(/\bcoursera\b/.test(original))return ['','Luka completed Google IT Support, Google Cybersecurity and Dell Technical Customer Support on Coursera.','#certifications','View Coursera certificates'];
 if(/\btop (3|three|10|ten)\b/.test(original))return guide[7];
 if(/\b(hello|hey|hi)\b/.test(original)&&query.length<=2)return guide[0];
 if(/\b(programming|code|coding)\b/.test(original)&&original.includes('language'))return guide[2];
 if(/\b(work experience|work history|past jobs|previous jobs|employment history|worked|career history)\b/.test(original)||original.includes('where')&&original.includes('work'))return guide[3];
 if(/\b(speak|fluent|spoken)\b/.test(original))return guide[12];
 if(/\b(awards|recognitions|achievements|competitions)\b/.test(original)&&!/(wells|fargo|cobank|golden)/.test(original))return guide[7];
 if(/\b(education|school|college|university|degree|study|studying|major)\b/.test(original))return guide[4];
 if(/\b(contact|hire|hiring|reach|email|phone|linkedin|interview)\b/.test(original))return guide[8];
 if(/\b(latest|new|december|gca)\b/.test(original)&&/cert|badge|credential/.test(original))return guide[6];
 if(/\b(projects|built|build)\b/.test(original)&&!query.some(t=>['nasa','ai','beauty','intel','skyline','website','game','loreal'].includes(t)))return guide[1];
 if(/\b(certificates|certifications|certified|credentials)\b/.test(original)&&!original.includes('gca'))return guide[5];
 if(original.includes('about')&&original!=='about'&&query.length>1)query=query.filter(w=>w!=='about');
 let best=0,idx=-1;
 topics.forEach((topic,i)=>{
  const score=query.reduce((n,t)=>n+(topic.includes(t)?weights[t]:0),0)/Math.pow(topic.length,.12);
  if(score>best){best=score;idx=i}
 });
 return guide[idx]||['','I couldn’t find that in Luka’s public portfolio. Try asking about his projects, education, jobs or certifications.','#contact','Contact Luka'];
}
const chat=$('#chat'),input=chat.querySelector('input');
$$('[data-ask]').forEach(b=>b.onclick=()=>{chat.showModal();input.focus({preventScroll:true})});
function ask(q){
 if(!q.trim())return;
 const [,reply,url,label]=answer(q),log=$('#messages');
 const mine=document.createElement('p'),bot=document.createElement('p'),a=document.createElement('a');
 mine.className='me';mine.textContent=q;bot.textContent=reply;a.textContent=label;a.href=url;
 if(url.startsWith('#'))a.onclick=()=>{
  chat.close();
  if(label==='See training and languages')$('#certifications details').open=true;
  if(url==='#education')$('[data-panel=education]').click();
  if(url==='#experience')$('[data-panel=work]').click();
  if(url==='#skills')$('#skills').open=true;
  if(url==='#badges')showBadges(true);
  if(url==='#certifications'){filterCerts(label==='View Alison certificates'?'Alison':label==='View Coursera certificates'?'Coursera':'All')}
  if(url==='#projects'||url==='#backpack-quest')filterProjects('All');
  requestAnimationFrame(()=>{
   if(label==='View competition results')$('#badge-cobank').scrollIntoView({block:'center'});
   else $(url).scrollIntoView();
  });
 };
 else {a.target='_blank';a.rel='noopener'}
 bot.append(a);log.append(mine,bot);input.value='';
 $('.prompts').hidden=true;$('.chatbody').scrollTop=$('.chatbody').scrollHeight;
}
chat.querySelector('form').onsubmit=e=>{e.preventDefault();ask(input.value)};
$$('.prompts button').forEach(b=>b.onclick=()=>ask(b.textContent));
// The starfield uses a capped frame rate and stops when the hero leaves view.
const hero=$('.hero'),canvas=$('#stars'),ctx=canvas.getContext('2d'),motion=$('.motion');
let still=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,w,h,stars=[],frame,last=0;
function resize(){
 w=hero.clientWidth;h=hero.clientHeight;
 const d=Math.min(devicePixelRatio,2);
 canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);
 let seed=77;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 stars=Array.from({length:Math.ceil(w*h/2300)},()=>[rand()*w,rand()*h,.28+rand()**3*1.1,rand()*6.28]);
 paint(0);
}
function paint(t){
 ctx.clearRect(0,0,w,h);
 for(const [x,y,r,phase] of stars){
  const alpha=(.42+.34*Math.sin(t*.0012+phase))*Math.max(0,1-y/h*1.35);
  ctx.fillStyle=phase<3?'#e6e5ff':'#bd9afc';ctx.globalAlpha=alpha;
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  if(r>1.32){ctx.globalAlpha=alpha*.65;ctx.fillRect(x-4,y-.42,8,.84);ctx.fillRect(x-.42,y-4,.84,8)}
 }
 // Narrow glints along the water, below the skyline.
 const mobile=w<=680;
 for(let i=0;i<70;i++){
  const x=w*((i*71%101)/101),y=h*(1-(.015+.11*(i*31%73)/73)*(mobile?.49:1));
  if(!mobile&&x<w*.42)continue;
  const light=Math.max(0,Math.cos(i*7+t*.0025));
  ctx.globalAlpha=light*light*.5;
  ctx.fillStyle=i%3?'#ffcea3':'#d6a8ff';
  ctx.fillRect(x+2*Math.sin(t*.001+i),y,2+i%9,1);
 }
 ctx.globalAlpha=1;
}

// A small transparent pixel layer keeps the artwork crisp at every size.
// Advance only on visible hero frames. Manual scene choices stop auto-rotation.
const pixelScenes=(()=>{
 const controls=$$('.scene-buttons button'),art=$$('#pixelScene img');
 const layer=$('#pixelScene canvas'),g=layer.getContext('2d');
 const heart=['01100110','12211221','13222221','12222221','01222210','00122100','00011000'];
 const note=['0011111','0010001','0010001','0110011','1110111','0100010'];
 let scene=0,elapsed=0,manual=false,prev=-1;
 function dot(x,y,color,size=1){
  g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),size,size);
 }
 function sprite(rows,x,y,palette,size){
  rows.forEach((row,i)=>[...row].forEach((n,j)=>{
   if(n!=='0')dot(x+j*size,y+i*size,palette[Number(n)-1],size);
  }));
 }
 function sparkle(x,y,r,c){
  for(let d=-r;d<=r;d++){
   dot(x+d,y,c);dot(x,y+d,c);
  }
  if(r>3)for(const a of [-1,1])for(const b of [-1,1])dot(x+a,y+b,c);
  dot(x,y,'#fff9d5');
 }
 function light(x,y,r,color,intensity){
  const halo=g.createRadialGradient(x,y,0,x,y,r);
  halo.addColorStop(0,color);halo.addColorStop(1,'transparent');
  g.save();g.globalAlpha=intensity;g.globalCompositeOperation='lighter';
  g.fillStyle=halo;g.fillRect(x-r,y-r,2*r,2*r);
  g.restore();
 }
 function steam(x,y,frame){
  for(let i=0;i<3;i++){
   const k=(frame+i*11)%33;
   g.globalAlpha=.5*(1-k/33);
   const offset=Math.round(3*Math.sin(.27*k+i*2));
   dot(x+offset,y-k,'#ffe3d7',2);dot(x+offset+1,y-k+2,'#fff3df');
  }
  g.globalAlpha=1;
 }
 function draw(frame){
  g.clearRect(0,0,layer.width,layer.height);
  const role=controls[scene].dataset.scene;
  const wave=Math.round(2*Math.sin(frame*.27)),beat=frame%30;
  const glints=[[103,27],[269,51],[88,46],[295,28],[110,17]];
  glints.forEach(([x,y],i)=>{
   const tick=(frame+11*i)%38;
   if(tick<10)sparkle(x,y,Math.min(tick,9-tick),i%2?'#ffdfa4':'#dab4ff');
  });
  switch(role){
   case 'barista':{
    sprite(heart,231,30+wave,['#9f406e','#ff839d','#ffefd8'],2);
    steam(230,74,frame);
    if(beat<9)sparkle(60,86,Math.min(beat,8-beat),'#fff8ce');
    dot(156,106+frame%10,'#fffde1');
    const radius=2+(frame%14)*.46;
    g.globalAlpha=1-(frame%14)/14;
    for(let j=0;j<22;j++)dot(157+radius*Math.cos(j*.29),117+radius*.38*Math.sin(j*.29),'#fff1c9');
    g.globalAlpha=1;
    break;
   }
   case 'study':
    sprite(note,231,34+wave,['#eac8ff'],2);
    steam(230,87,frame);
    if(beat<8)sparkle(196,111,Math.min(beat,7-beat),'#fcf4ff');
    light(71,88,30,'#ffbf60',.18+.05*wave);
    break;
   case 'ai':{
    // Send small packets of light through the network.
    const nodes=[[239,73],[262,62],[287,75],[262,101],[238,87],[262,88],[287,88],[262,75]];
    const i=Math.floor(frame/10)%nodes.length,t=frame%10/10;
    const [x,y]=nodes[i],[u,v]=nodes[(i+1)%nodes.length];
    const px=x+(u-x)*t,py=y+(v-y)*t;
    light(px,py,9,'#5defff',.65);dot(px,py,'#fff',2);
    light(84,99,10,'#46faff',.38+.15*wave);
    if(beat<8)sparkle(40,67,Math.min(beat,7-beat),'#98fffb');
    break;
   }
   case 'developer':
    for(let n=0;n<3;n++){
     const key=(Math.floor(frame/3)+n*7)%16;
     light(120+key*5.5,128+n*2,7,'#a2eaff',.5);
    }
    if(frame%12<7)dot(79,90,'#b3fff6',3);
    sprite(note,240,81+wave,['#ffd36e'],2);
    break;
   case 'cybersecurity':
    for(let n=0;n<3;n++){
     const x=235+4*((Math.floor(frame/3)+n)%4),y=99+n*11;
     light(x,y,6,'#6cffec',.7);dot(x,y,'#d3fff4',2);
    }
    light(65,94,23,'#00ffdc',.17+.06*wave);
    if(beat<10)sparkle(55,81,Math.min(beat,9-beat),'#bffff9');
    break;
   case 'photographer':{
    const tick=frame%42;
    if(tick<14){
     sparkle(167,116,Math.min(tick,13-tick),'#cefff9');
     light(167,116,17,'#cbffff',.4*Math.sin(tick*Math.PI/14));
    }
    light(72,125,8,'#f08afe',.25+.09*wave);
    break;
   }
   case 'waiter':
    light(219,79,17+wave,'#ffab31',.58+.07*wave);
    if(beat<12)sparkle(78,68,Math.min(beat,11-beat),'#fff3c1');
    sprite(heart,231,30+wave,['#ab305e','#ff6084','#ffeacf'],2);
    break;
  }
 }
 function select(i){
  scene=i;elapsed=0;prev=0;
  art.forEach((img,j)=>{img.hidden=i!==j;controls[j].setAttribute('aria-pressed',String(i===j))});
  draw(0);
 }
 const picker=$('.scene-buttons');
 controls.forEach((button,i)=>{
  button.onclick=()=>{manual=true;select(i)};
  button.onkeydown=e=>{
   const target={ArrowRight:(i+1)%art.length,ArrowLeft:(i-1+art.length)%art.length,Home:0,End:art.length-1}[e.key];
   if(target===undefined)return;
   e.preventDefault();
   controls[target].focus();
   controls[target].click();
  };
 });
 draw(0);
 return {advance(dt){
  elapsed+=dt;
  if(!manual&&elapsed>=6000&&!picker.matches(':hover,:focus-within'))select((scene+1)%art.length);
  const frame=Math.floor(elapsed/85);
  if(prev!==frame){draw(frame);prev=frame}
 }};
})();

function step(t){
 if(t-last>42){paint(t);pixelScenes.advance(last?Math.min(t-last,100):0);last=t}
 frame=requestAnimationFrame(step);
}
function playback(){
 cancelAnimationFrame(frame);hero.classList.toggle('still',still||!visible);
 if(!still&&visible&&!document.hidden)frame=requestAnimationFrame(step);
 motion.innerHTML=icon(still?'play':'pause');motion.title=(still?'Play':'Pause')+' animations';motion.setAttribute('aria-label',motion.title);
}
motion.onclick=()=>{still=!still;playback()};
new ResizeObserver(resize).observe(hero);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;playback()}).observe(hero);
document.addEventListener('visibilitychange',playback);
resize();playback();

// AI connection draft: leave blank until the Worker is reviewed and deployed.
(()=>{
const AI_ENDPOINT='';
if(!AI_ENDPOINT)return;
const chat=document.querySelector('#chat'),form=chat.querySelector('form'),input=form.querySelector('input'),send=form.querySelector('button'),log=chat.querySelector('#messages'),body=chat.querySelector('.chatbody'),prompts=chat.querySelector('.prompts');
chat.querySelector('small').textContent='Questions and recent messages are sent to Cloudflare Workers AI. Avoid private information.';
let busy=false,history=[];
async function askAI(value){
const question=value.trim();if(!question||busy)return;
busy=true;send.disabled=true;input.value='';
const mine=document.createElement('p'),bot=document.createElement('p');mine.className='me';mine.textContent=question;bot.textContent='Thinking…';log.append(mine,bot);prompts.hidden=true;body.scrollTop=body.scrollHeight;
const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
try{
const response=await fetch(AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify({question,history}),signal:controller.signal});
if(!response.ok)throw new Error('unavailable');const data=await response.json();if(typeof data.answer!=='string'||!data.answer.trim())throw new Error('empty');
bot.textContent=data.answer;history.push({role:'user',content:question},{role:'assistant',content:data.answer.slice(0,700)});history=history.slice(-4);
}catch{bot.textContent='The AI guide is unavailable right now. Please try again later.'}
finally{clearTimeout(timer);busy=false;send.disabled=false;body.scrollTop=body.scrollHeight}
}
form.onsubmit=e=>{e.preventDefault();askAI(input.value)};
prompts.querySelectorAll('button').forEach(button=>button.onclick=()=>askAI(button.textContent));
})();

// The hanging badge moves independently of the surrounding text.
(()=>{
 const rig=$('.id-rig'), card=$('#idCard'), dialog=$('#idDialog');
 dialog.append(card.querySelector('.pass').cloneNode(true));
 const expand=()=>dialog.showModal();
 $('#idEnlarge').onclick=expand;
 let drag=null, moved=false;
 function pull(dx,dy){
  rig.classList.remove('released');
  const clamp=(v,min,max)=>Math.max(min,Math.min(v,max));
  rig.style.setProperty('--tilt',clamp(5-dx/10,-12,20)+'deg');
  rig.style.setProperty('--pull',clamp(dy,-18,70)+'px');
 }
 function release(){
  drag=null;
  rig.classList.remove('dragging');
  if(rig.style.getPropertyValue('--tilt'))rig.classList.add('released');
  rig.style.removeProperty('--tilt');
  rig.style.removeProperty('--pull');
 }
 rig.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  const target=e.target.closest('button,.lanyard');
  if(!target)return;
  target.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};
  moved=false;
  rig.classList.remove('released');
  rig.classList.add('dragging');
 });
 rig.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(Math.hypot(x,y)>6)moved=true;
  if(moved)pull(x,y);
 });
 rig.addEventListener('lostpointercapture',release);
 card.onclick=e=>{if(!moved||!e.detail)expand()};
 const keys={ArrowLeft:[-100,0],ArrowRight:[100,0],ArrowDown:[0,55],ArrowUp:[0,-18]};
 card.onkeydown=e=>{if(keys[e.key]){e.preventDefault();pull(...keys[e.key])}};
 card.onkeyup=card.onblur=release;
 rig.addEventListener('transitionend',e=>{if(e.target===rig)rig.classList.remove('released')});
})();
