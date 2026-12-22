const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const glyph = {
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
const menu=$('.menu'), nav=$('nav');
function toggleNav(show){
 nav.classList.toggle('open',show);
 menu.setAttribute('aria-expanded',show);
 menu.innerHTML=icon(show?'close':'menu');
}
menu.onclick=()=>toggleNav(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleNav(false);menu.focus()}});
const selections=$$('nav a').map(a=>[a,$(a.hash)]);
function highlight(){
 const active=selections.filter(([,s])=>s.getBoundingClientRect().top<145).pop()||selections[0];
 for(const pair of selections){const a=pair[0];a.classList.toggle('current',pair===active);if(pair===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
window.addEventListener('scroll',highlight,{passive:true});highlight();
const projects=[
 ['NASA Space Explorer','Browse NASA imagery and videos in an installable web app.','I connected the interface to NASA’s API and added offline alerts so visitors know when a connection is needed. The app can be installed directly from a supported browser.',['JavaScript','NASA API','PWA'],'nasa-space-explorer'],
 ['L’Oréal AI Beauty Advisor','Get a personalized routine from a selection of beauty products.','I built a product filter, saved selections and a conversational routine builder. A Cloudflare Worker connects the JavaScript interface to the OpenAI API.',['JavaScript','OpenAI API','Cloudflare'],'09-prj-loreal-routine-builder'],
 ['Intel Summit Check-In','Track attendance across three teams at a sustainability summit.','I built a check-in flow that updates team attendance and stores attendee records in the browser so a page refresh keeps the list intact.',['JavaScript','Local storage','HTML'],'05-prj-intel-event-check-in'],
 ['Intel Sustainability Timeline','Explore sustainability milestones in English and Arabic.','I adapted the layout for right-to-left text, responsive screens and accessible validation on the signup form.',['HTML','CSS','Localization'],'intel-site-localization'],
 ['Backpack Quest','Collect three backpacks, dodge obstacles and unlock the exit.','For this game prototype, I tested the pacing with players and adjusted the challenge. I added an enemy, a starting sword and healing mechanics based on what happened during playtesting.',['Endstar','Level design','Playtesting'],''],
 ['Personal Portfolio','Explore my work in a starfield with an optional spider.','I used AI assistance to develop this GitHub Pages portfolio. It features responsive layouts, a spider that crawls around the page and a local search guide that answers questions about my work.',['HTML','CSS','JavaScript'],'my-website']
];
const live=slug=>'https://lmehavan.github.io/'+slug+'/';
const tags=a=>'<div class="tags">'+a.map(t=>'<span>'+t+'</span>').join('')+'</div>';
const cover=i=>'<div class="cover c'+i+'" aria-hidden="true"></div>';
projects.forEach(([name,desc,detail,stack,repo],i)=>{
 if(i===4)return;

 const el=document.createElement('article');el.className='project';
 const url=live(repo);
 el.innerHTML=cover(i)+'<div class="cardbody"><h3><a href="'+url+'" aria-label="Visit '+name+' website" target="_blank" rel="noopener">'+name+'</a></h3><p>'+desc+'</p>'+tags(stack)+'<div class="cardfoot"><span>Visit website ↗</span><button aria-label="About '+name+'">Details</button></div></div>';
 el.querySelector('button').onclick=()=>{
  $('#case').innerHTML=cover(i)+'<div class="casebody"><h2 id="projectTitle">'+name+'</h2><p>'+desc+'</p><p>'+detail+'</p>'+tags(stack)+'<a class="button primary" href="'+url+'" target="_blank" rel="noopener">Visit website ↗</a></div>';
  $('#project').showModal();$('#project').scrollTop=0;
 };
 $(i<3?'#featured':'#extra').append(el);
});
$('.sectiontop .more').onclick=function(){
 const show=$('#extra').hidden;$('#extra').hidden=!show;this.setAttribute('aria-expanded',show);
 this.innerHTML=(show?'Show featured':'View all projects')+icon(show?'minus':'plus');
 $('#projects h2').textContent=show?'All projects':'Featured projects';
};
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

const badges=[
 ['Golden State','Competitor · AI-assisted fan engagement proposal','Dec 2026','',certURL+'089615d1-ef6e-4a55-a6c1-73a73e6d6254','View badge'],
 ['CoBank','Qualified · Reimagine the Customer Experience','Oct 2026','',certURL+'2f1e5eaf-f3fc-43c9-acd7-cb60bc369b5d','View badge'],
 ['Wells Fargo','Qualified · Meet the Moment','Sep 2026','',certURL+'d2d62f80-9593-4908-8d75-f310d07f2442','View badge']
];
function row([name,issuer,date,category,link,label],symbol){
 return '<article class="row">'+icon(symbol)+'<div><h3>'+name+'</h3><p class="meta">'+issuer+(date?' · '+date:'')+'</p></div>'+(link?'<a class="proof" aria-label="'+(label||'View credential')+' for '+name+'" href="'+link+'" target="_blank" rel="noopener">'+icon('link')+(label||'View credential')+'</a>':'')+'</article>';
}

$('#badgeList').innerHTML=badges.map(a=>row(a,'award')).join('');
const groups=[
 [gca,certs.slice(0,4)],['Coursera',certs.slice(4,7)],['Alison',certs.slice(9,11)],['LinkedIn Learning',certs.slice(7,9)],['NYC Health',certs.slice(11)]
];
function filterCerts(category='All'){
 $('#credentials').innerHTML=groups.filter(([name])=>category==='All'||category===name).map(([name,list])=>
  '<section class="provider"><h3>'+name+'</h3>'+list.map(c=>row(c,'award')).join('')+'</section>').join('');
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
 '<div class="quest-copy"><h3>Backpack Quest</h3><p>I designed this platformer for AME 160 at Arizona State University. Jump between floating platforms, collect three backpacks and unlock the exit.</p><p>After watching players try the level, I adjusted the pacing, added an enemy and gave players a sword and a way to heal.</p>'+tags(projects[4][3])+
 '<div class="actions"><a class="button primary" id="seeGame" href="#backpack-quest-gallery">View concept art</a></div></div>';
let shot=0;
function showShot(i){
 shot=(i+shots.length)%shots.length;
 const [src,alt]=shots[shot];$('#fullShot').src=src;$('#fullShot').alt=alt;
 $('#caption').textContent=(shot+1)+' / '+shots.length+'  ·  '+alt+'  ·  AI concept art';
 if(!gallery.open)gallery.showModal();
}
$$('.screens button').forEach((b,i)=>b.onclick=()=>showShot(i));
function openGalleryLink(){
 if(location.hash==='#backpack-quest-gallery'){
  quest.scrollIntoView({behavior:'instant',block:'center'});showShot(0);
 }else if(gallery.open)gallery.close();
}
gallery.addEventListener('close',()=>{
 if(location.hash==='#backpack-quest-gallery')history.replaceState(null,'','#backpack-quest');
});
window.addEventListener('hashchange',openGalleryLink);
if(location.hash==='#backpack-quest-gallery')window.addEventListener('load',openGalleryLink,{once:true});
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
 ['projects project portfolio made created built build coded developed apps examples show work','Luka built a NASA media explorer, a beauty advisor powered by the OpenAI API, an event check-in app and a bilingual website. He also designed a game called Backpack Quest.','#projects','Explore projects'],
 ['skills languages programming technical technologies stack tools know strongest coding codes python java javascript css html linux sql security cybersecurity','Luka works with HTML, CSS, JavaScript, REST APIs, GitHub and Cloudflare Workers. He also has foundational Java, Python and SQL skills, and training in Linux, networking and IT support.','#skills','See technical skills'],
 ['work jobs roles experience career employed employment company where worked professional history','Luka works at Starbucks, where he has also been a shift supervisor. He previously trained more than 40 photographers at Deluxe Photo and worked in hospitality in Greece.','#experience','See work history'],
 ['university education degree currently study studies major school college asu arizona student studying computer science','Luka is pursuing a B.S. in Computer Science at Arizona State University. He completed the Global Career Accelerator web development track in December 2026.','#education','See education'],
 ['certifications certification certificates credentials certificate badges google dell training certified courses','Luka holds Google IT Support and Cybersecurity certificates, Dell technical support training and four Global Career Accelerator certifications. You can filter the full list by provider.','#certifications','Browse certifications'],
 ['gca global accelerator intercultural recent latest new december javascript badge','Luka earned Global Career Accelerator certifications in Web Development, AI-Powered JavaScript, AI Professional Skills and Intercultural Skills.','#certifications','View credentials'],
 ['awards recognition achievements competitions honor finalist won earned results accomplishments','Luka was one of three finalists in the Wells Fargo Career Discovery competition and a top 10 finalist in CoBank’s customer experience competition. He also competed in the Golden State challenge.','#recognition','View recognition'],
 ['contact reach email phone linkedin message hire hiring opportunities available connect get touch interview','You can contact Luka on LinkedIn about web development, technical support or cybersecurity opportunities.',$('.social a:last-of-type').href,'Connect on LinkedIn'],
 ['location based city lives live nyc york located resides','Luka is based in New York City.','#contact','Connect with Luka'],
 ['resume cv pdf download','You can review Luka’s experience here or reach out on LinkedIn to request a résumé.','#experience','View experience'],
 ['github repositories code source repos','You can explore Luka’s code on GitHub. His username is lmehavan.','https://github.com/lmehavan','Open GitHub'],
 ['speak spoken languages fluent georgian greek english multilingual','Luka speaks Georgian natively, English at an upper-intermediate level and basic Greek.','#certifications','See training and languages'],
 ['starbucks leadership barista supervisor','At Starbucks, Luka handles point-of-sale issues and helps customers. As a shift supervisor he also trained employees, assigned tasks and managed opening and closing routines.','#experience','See experience'],
 ['photographer photo trained training deluxe mentoring leadership','Luka trained over 40 photographers on equipment, customer service, photography workflows and point-of-sale systems.','#experience','See experience'],
 ['wells fargo bank challenge','Luka was one of three finalists in the Wells Fargo Career Discovery Early Talent Competition in December 2026. He also qualified for Meet the Moment in September.','#recognition','See recognition'],
 ['cobank customer experience','Luka reached the top 10 in CoBank’s Reimagine the Customer Experience competition.','#recognition','See recognition'],
 ['golden state warriors proposal','Luka competed in the Golden State Early Talent Competition with an AI-assisted fan engagement proposal.','#badges','View badge'],
 ['data excel analytics analysis','Luka’s training covers Excel, including PivotTables and lookup functions, data entry and foundational SQL.','#certifications','See credentials'],
 ['support helpdesk troubleshooting it technician hardware','Luka has Google IT Support and Dell technical customer support credentials. He solves point-of-sale issues at Starbucks and trained photographers on equipment and checkout systems.','#experience','See experience'],
 ...projects.map(([name,desc,detail,stack,repo],i)=>[
 ['nasa space explorer astronaut api pwa offline','loreal beauty advisor ai chatbot openai artificial intelligence routine','intel check in summit attendance event','sustainability arabic timeline bilingual localization','backpack quest game games design','site spider website starfield portfolio design built'][i],
 name+'. '+detail.replace(/\bI /g,'Luka ').replace('my work','his work'),repo?live(repo):'#backpack-quest',repo?'Visit website':'View Backpack Quest'])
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
 if(/\b(backpack|quest|endstar)\b/.test(original))return ['','Luka designed Backpack Quest in Endstar. Players jump across floating platforms and collect three backpacks to open the exit. He added a sword, an enemy and healing after playtesting.','#backpack-quest','View Backpack Quest'];
 if(/\b(alison|alyson)\b/.test(original))return ['','Luka earned Alison certificates in data analysis with Excel and data entry.','#certifications','View Alison certificates'];
 if(/\bcoursera\b/.test(original))return ['','Luka completed Google IT Support, Google Cybersecurity and Dell Technical Customer Support on Coursera.','#certifications','View Coursera certificates'];
 if(/\b(badge|badges)\b/.test(original)&&!/gca|certification/.test(original))return ['','Luka has competition badges from Golden State, CoBank and Wells Fargo. Each links to the issuing platform.','#badges','View badges'];
 if(/\btop (3|three|10|ten)\b/.test(original))return guide[7];
 if(/\b(hello|hey|hi)\b/.test(original)&&query.length<=2)return guide[0];
 if(/\b(programming|code|coding)\b/.test(original)&&original.includes('language'))return guide[2];
 if(/\b(work experience|work history|past jobs|previous jobs|employment history|worked|career history)\b/.test(original)||original.includes('where')&&original.includes('work'))return guide[3];
 if(/\b(speak|fluent|spoken)\b/.test(original))return guide[12];
 if(/\b(awards|recognitions|achievements|competitions)\b/.test(original)&&!/(wells|fargo|cobank|golden)/.test(original))return guide[7];
 if(/\b(education|school|college|university|degree|study|studying|major)\b/.test(original))return guide[4];
 if(/\b(contact|hire|hiring|reach|email|phone|linkedin|interview)\b/.test(original))return guide[8];
 if(/\b(latest|new|december|gca)\b/.test(original)&&/cert|badge|credential/.test(original))return guide[6];
 if(/\b(projects|built|build)\b/.test(original)&&!query.some(t=>['nasa','ai','beauty','intel','spider','website','game','loreal'].includes(t)))return guide[1];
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
  if(url==='#certifications'){filterCerts(label==='View Alison certificates'?'Alison':label==='View Coursera certificates'?'Coursera':'All')}
  if(url==='#projects'&&$('#extra').hidden)$('.sectiontop .more').click();
  requestAnimationFrame(()=>$(url).scrollIntoView());
 };
 else {a.target='_blank';a.rel='noopener'}
 bot.append(a);log.append(mine,bot);input.value='';
 $('.prompts').hidden=true;$('.chatbody').scrollTop=$('.chatbody').scrollHeight;
}
$('form').onsubmit=e=>{e.preventDefault();ask(input.value)};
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
  const alpha=(.54+.35*Math.sin(t*.0012+phase))*(x>w*.53?.6:1);
  ctx.fillStyle=phase<3?'#e6e5ff':'#bd9afc';ctx.globalAlpha=alpha;
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  if(r>1.32){ctx.globalAlpha=alpha*.65;ctx.fillRect(x-4,y-.42,8,.84);ctx.fillRect(x-.42,y-4,.84,8)}
 }
}

function step(t){
 if(t-last>42){paint(t);last=t}
 frame=requestAnimationFrame(step);
}
function playback(){
 cancelAnimationFrame(frame);hero.classList.toggle('still',still||!visible);
 if(!still&&visible&&!document.hidden)frame=requestAnimationFrame(step);
 motion.innerHTML=icon(still?'play':'pause');motion.title=(still?'Play':'Pause')+' starfield';motion.setAttribute('aria-label',motion.title);
}
motion.onclick=()=>{still=!still;playback()};
new ResizeObserver(resize).observe(hero);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;playback()}).observe(hero);
document.addEventListener('visibilitychange',playback);
resize();playback();
