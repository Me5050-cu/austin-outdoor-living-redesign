{
const U='https://austinoutdoorliving.com/wp-content/uploads/';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const img=(p,a,lazy=true)=>'<img src="'+U+p+'" alt="'+esc(a)+'"'+(lazy?' loading="lazy"':'')+' data-hide-broken>';

/* hero slideshow, or media/hero.mp4 when it exists */
const HERO=[['2024/11/AOLS1.webp','Stone fireplace and seating area at dusk'],['2024/11/patio_cover-3.webp','Tile-roof pavilion in a landscaped yard'],['2024/11/AOLS7.webp','Lit cedar pergola beside a stone fireplace'],['2024/11/AOLS6.webp','Covered patio with dining set'],['2024/11/AOLS3.webp','Cedar patio cover with dining area']];
const hero=document.getElementById('hero'),slides=document.getElementById('slides'),dots=document.getElementById('dots');
slides.insertAdjacentHTML('beforeend',HERO.map((h,i)=>img(h[0],h[1],i>0)).join(''));
dots.innerHTML=HERO.map((h,i)=>'<button aria-label="Show photo '+(i+1)+'"></button>').join('');
const sImgs=[...slides.querySelectorAll('img')],sDots=[...dots.children];let cur=0,timer;
const show=i=>{cur=(i+HERO.length)%HERO.length;sImgs.forEach((m,k)=>m.classList.toggle('on',k===cur));sDots.forEach((d,k)=>d.classList.toggle('on',k===cur))};
const auto=()=>{clearInterval(timer);if(!RM)timer=setInterval(()=>show(cur+1),6500)};
sDots.forEach((d,k)=>d.addEventListener('click',()=>{show(k);auto()}));
show(0);auto();
const vid=document.getElementById('heroVid');
/* with a clip in media/hero.mp4 the hero pins and the clip plays as you scroll */
const heroWrap=document.getElementById('heroWrap');let scrub=false;
vid.addEventListener('loadeddata',()=>{hero.classList.add('has-video');clearInterval(timer);dots.style.display='none';if(!RM&&vid.duration){scrub=true;vid.pause();heroWrap.classList.add('scrub');onScroll()}});
if(RM){vid.removeAttribute('autoplay');vid.pause()}

/* services, pinned story */
const SV=[
['2024/11/AOLS6.webp','Patio covers','Real shade that ties into your roofline, so it looks like it was always part of the house. Fans, lights and stone columns if you want them.','patio-covers/'],
['2024/11/AOLS3.webp','Pergolas','Cedar pergolas that take the edge off the afternoon sun and give the yard a center. We size and stain them to match your home.','pergolas/'],
['2025/01/austin-outdoor-operable-pergola.webp','Operable pergolas','Motorized louvers you open for sun and close when a storm rolls through. The most flexible roof you can put over a patio.','motorized-pergola/'],
['2023/04/kit3.jpg','Outdoor kitchens','Grill, fridge, storage and counter space where the party actually happens. Built from stone and brick that can handle a Texas summer.','outdoor-kitchens/'],
['2024/11/AOLS1.webp','Fireplaces &amp; fire pits','The thing everybody ends up gathered around. Stone fireplaces built to suit the rest of the space.','outdoor-fireplaces/'],
['2025/01/austin-outdoor-screened-porches.webp','Screened porches','Sit outside in June without feeding the mosquitoes. Screened porches that keep the breeze and lose the bugs.','screen-porches/'],
['2025/01/austin-outdoor-sunroom.webp','Sunrooms','A bright room that works every month of the year, for entertaining or a quiet morning coffee with the view.','sunroom/']];
const stage=document.getElementById('stage'),count=document.getElementById('count');
stage.insertAdjacentHTML('beforeend',SV.map((s,i)=>'<div class="ph'+(i===0?' on':'')+'">'+img(s[0],s[1].replace('&amp;','and'),i>0)+'</div>').join(''));
document.getElementById('svcList').innerHTML=SV.map((s,i)=>'<article class="svc'+(i===0?' on':'')+'" data-i="'+i+'"><div class="ph mob">'+img(s[0],s[1].replace('&amp;','and'))+'</div><h3>'+s[1]+'</h3><p>'+s[2]+'</p><a href="https://austinoutdoorliving.com/'+s[3]+'">See more '+s[1].toLowerCase()+' &rarr;</a></article>').join('');
document.getElementById('fsvc').innerHTML=SV.map(s=>'<li><a href="#build">'+s[1]+'</a></li>').join('');
const stagePh=[...stage.querySelectorAll('.ph')],svcs=[...document.querySelectorAll('.svc')];
const svcObs=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;const i=+e.target.dataset.i;svcs.forEach((s,k)=>s.classList.toggle('on',k===i));stagePh.forEach((p,k)=>p.classList.toggle('on',k<=i));count.textContent=(i+1)+' / '+SV.length})},{rootMargin:'-45% 0px -45% 0px'});
svcs.forEach(s=>svcObs.observe(s));

/* sideways gallery */
const GAL=[['2024/11/AOLS8.webp','Pavilion over a lily pond','w'],['2024/11/AOLS7.webp','Pergola with string lights and fireplace','w'],['2024/11/austinoutdoorliving2.jpg','Pergola over a stone fireplace','t'],['2024/11/AOLS2.webp','Patio and fireplace by the pool','w'],['2024/11/austinoutdoorliving4.jpg','Two-level deck with lighting','t'],['2025/01/austin-outdoor-sunroom.webp','Sunroom overlooking the hills','t'],['2023/04/kit3.jpg','Outdoor kitchen under a cedar cover','w'],['2024/11/patio_cover-16-980x673.webp','Patio cover on a stone retaining wall','w'],['2024/11/austinoutdoorliving3.jpg','Pergola-covered seating area','t']];
const rail=document.getElementById('rail');
rail.innerHTML=GAL.map(g=>'<figure class="ph '+g[2]+'">'+img(g[0],g[1])+'<figcaption>'+esc(g[1])+'</figcaption></figure>').join('');
const hz=document.querySelector('.hz');
const sizeHz=()=>{const extra=Math.max(0,rail.scrollWidth-innerWidth);hz.style.height=(innerHeight+extra)+'px';hz.dataset.extra=extra};

/* before & after videos from the live site */
const VID=[['r_LSxBeiUXU','Porch &amp; patio remodel'],['SdygTe5ws-I','Porch &amp; patio remodel, part two'],['fYOAmOMUEWI','Patio, pergola &amp; outdoor kitchen'],['RDrGL3Qylok','Concrete patio planters makeover'],['iMNnNdDXn9k','Patio cover &amp; outdoor fireplace'],['3kwz66hF3ZE','Pergola with privacy curtains'],['QfpXTfmYG_8','Pergola &amp; stone fence'],['YpOqZy3hP3s','Complete deck remodel'],['fouWeNahizc','Courtyard patio'],['E9IMTceyXPY','New patio, pergola, fire pit &amp; deck']];
const vg=document.getElementById('vgrid');
vg.innerHTML=VID.map(v=>'<button class="v rv" data-id="'+v[0]+'"><div class="ph"><img src="https://i.ytimg.com/vi/'+v[0]+'/hqdefault.jpg" alt="" loading="lazy" data-hide-broken><span class="play"></span></div><span class="t">'+v[1]+'</span></button>').join('');
const dlg=document.getElementById('dlg'),fr=document.getElementById('fr'),yt=document.getElementById('ytLink');
vg.addEventListener('click',e=>{const b=e.target.closest('.v');if(!b)return;const id=b.dataset.id;fr.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="Before and after video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';yt.href='https://www.youtube.com/watch?v='+id;if(dlg.showModal)dlg.showModal();else location.href=yt.href});
const closeD=()=>{dlg.close();fr.innerHTML=''};
document.getElementById('dlgX').addEventListener('click',closeD);
dlg.addEventListener('click',e=>{if(e.target===dlg)closeD()});
dlg.addEventListener('close',()=>{fr.innerHTML=''});

/* towns */
const T=['Cedar Park','Austin','Round Rock','Georgetown','Pflugerville','Leander','Liberty Hill','Lago Vista','Lakeway','Marble Falls','Burnet'];
document.getElementById('towns').innerHTML=T.map((t,i)=>'<li'+(i?'':' class="hq"')+'>'+t+(i?'':', home base')+'</li>').join('');

/* statement: words light up as you read */
const big=document.getElementById('big');
big.innerHTML=big.textContent.split(' ').map(w=>'<span>'+esc(w)+'</span>').join(' ');
const words=[...big.children];

/* reveals */
const rvObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvObs.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
document.querySelectorAll('.rv,.wipe').forEach(el=>rvObs.observe(el));

/* scroll-linked motion */
const topBar=document.getElementById('top'),bar=document.getElementById('bar'),steps=document.getElementById('steps'),endBg=document.getElementById('endBg');
let ticking=false;
const onScroll=()=>{
  ticking=false;const y=scrollY,H=innerHeight;
  topBar.classList.toggle('solid',y>H*.6||links.classList.contains('open'));
  if(RM){words.forEach(w=>w.classList.add('lit'));return}
  if(scrub){const wr=heroWrap.getBoundingClientRect();const k=Math.min(1,Math.max(0,-wr.top/Math.max(1,wr.height-H)));const tt=k*(vid.duration-.05);if(Math.abs(vid.currentTime-tt)>.03)vid.currentTime=tt}
  else if(y<H*1.2)slides.style.transform='translateY('+(y*.35)+'px) scale('+(1+y/H*.08)+')';
  const r=big.getBoundingClientRect(),p=Math.min(1,Math.max(0,(H*.85-r.top)/(r.height+H*.35)));
  const n=Math.round(p*words.length);words.forEach((w,i)=>w.classList.toggle('lit',i<n));
  const hr=hz.getBoundingClientRect(),ex=+hz.dataset.extra||0;
  const t=Math.min(1,Math.max(0,-hr.top/Math.max(1,hr.height-H)));rail.style.transform='translateX('+(-t*ex)+'px)';
  const sr=steps.getBoundingClientRect(),sp=Math.min(1,Math.max(0,(H*.6-sr.top)/sr.height));bar.style.height=(sp*(sr.height-16))+'px';
  const er=endBg.parentElement.getBoundingClientRect();if(er.top<H&&er.bottom>0)endBg.style.transform='translateY('+((er.top-H/2)*-.12)+'px)';
};
const menu=document.getElementById('menu'),links=document.getElementById('links');
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
const hzRO=new ResizeObserver(()=>{sizeHz();onScroll()});hzRO.observe(document.body);
addEventListener('load',()=>{sizeHz();onScroll()});
sizeHz();onScroll();

/* menu */
menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',o);onScroll()});
links.addEventListener('click',e=>{if(e.target.tagName==='A'){links.classList.remove('open');menu.setAttribute('aria-expanded','false');onScroll()}});

/* form */
const form=document.getElementById('form');
form.addEventListener('submit',e=>{e.preventDefault();let bad=null;for(const i of form.querySelectorAll('[required]')){const v=i.value.trim();const ok=v&&(i.type!=='email'||/.+@.+\..+/.test(v));i.style.borderColor=ok?'':'#b3261e';if(!ok&&!bad)bad=i}if(bad){bad.focus();return}form.classList.add('sent')});
document.getElementById('yr').textContent=new Date().getFullYear();
}
