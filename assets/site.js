(()=>{
const d=document;d.documentElement.classList.add('js');
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Elemente beim Scrollen einblenden */
const els=d.querySelectorAll('.rv');
if('IntersectionObserver' in window&&!rm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add('on'));
/* Zahlen hochzählen */
d.querySelectorAll('[data-count]').forEach(el=>{const end=+el.dataset.count,fmt=n=>n.toLocaleString('de-DE')+(el.dataset.suffix||'');
if(rm||!('IntersectionObserver' in window)){el.textContent=fmt(end);return}
el.textContent=fmt(0);const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();const t0=performance.now(),dur=1400;
const step=t=>{const p=Math.min(1,(t-t0)/dur),v=Math.round(end*(1-Math.pow(1-p,3)));el.textContent=fmt(v);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});io.observe(el)});
/* Kopfzeile: Linie beim Scrollen */
const top=d.querySelector('.top');if(top){const f=()=>top.classList.toggle('scrolled',scrollY>8);f();addEventListener('scroll',f,{passive:true})}
})();
