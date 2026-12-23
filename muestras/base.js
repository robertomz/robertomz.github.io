// Las muestras abren el WhatsApp de Roberto: los negocios son inventados.
function abrirWhatsApp(texto){window.open('https://wa.me/50495126827?text='+encodeURIComponent('(Prueba de la página de muestra)\n'+texto),'_blank','noopener')}
const L=n=>'L\u00a0'+Math.round(n).toLocaleString('en-US');
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const MOV=!matchMedia('(prefers-reduced-motion:reduce)').matches&&!!window.gsap&&!!window.ScrollTrigger;

// Número que sube o baja hasta su valor nuevo.
function contar(el,a){
  if(!MOV){el.textContent=L(a);return}
  const o=el._o||(el._o={v:0});
  gsap.to(o,{v:a,duration:.6,ease:'power3.out',overwrite:true,onUpdate:()=>el.textContent=L(o.v)});
}

let lenis=null;
const irA=y=>lenis?lenis.scrollTo(y,{duration:1.1}):scrollTo({top:y,behavior:MOV?'smooth':'auto'});
// Sección fija por escenas: el cambio corre completo al cruzar cada punto, nunca queda a medias.
function escenas(el,n,cambia,largo=.85){
  let a=0;
  const st=ScrollTrigger.create({trigger:el,start:'top top',end:()=>'+='+innerHeight*largo*n,pin:true,invalidateOnRefresh:true,onUpdate:s=>{const i=Math.min(n-1,Math.floor(s.progress*n));if(i!=a){const de=a;a=i;cambia(i,de)}}});
  return i=>irA(st.start+(st.end-st.start)*(i+.5)/n);
}
// Texto que sale hacia arriba y entra desde abajo dentro de su línea
function cambiaTexto(e,t){
  if(!MOV){e.textContent=t;return}
  gsap.killTweensOf(e);
  gsap.timeline().to(e,{yPercent:-120,duration:.28,ease:'power3.in'}).call(()=>{e.textContent=t}).fromTo(e,{yPercent:120},{yPercent:0,duration:.6,ease:'expo.out',immediateRender:false});
}
// Profundidad con el ratón: data-m indica cuántos píxeles se mueve
function raton(z){
  if(!MOV||!matchMedia('(hover:hover)').matches)return;
  const q=$$('[data-m]',z).map(e=>({k:+e.dataset.m,x:gsap.quickTo(e,'x',{duration:.9,ease:'power3'}),y:gsap.quickTo(e,'y',{duration:.9,ease:'power3'})}));
  z.addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;q.forEach(o=>{o.x(x*o.k);o.y(y*o.k)})});
}
// Tarjetas que se inclinan hacia el cursor
function inclina(s){
  if(!MOV||!matchMedia('(hover:hover)').matches)return;
  $$(s).forEach(e=>{gsap.set(e,{transformPerspective:900});const x=gsap.quickTo(e,'rotationY',{duration:.5}),y=gsap.quickTo(e,'rotationX',{duration:.5});e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();x(((v.clientX-r.left)/r.width-.5)*14);y(-((v.clientY-r.top)/r.height-.5)*14)});e.addEventListener('pointerleave',()=>{x(0);y(0)})});
}

// Animaciones comunes. Sin librería o con movimiento reducido, todo queda visible.
function animar(){
  if(!MOV)return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ignoreMobileResize:true});
  // Desplazamiento suave con la rueda del ratón
  if(window.Lenis){lenis=new Lenis({lerp:.12});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  const al=e=>e.closest('header')?null:{trigger:e,start:'top 88%'};
  // Títulos: cada palabra sube desde su línea
  $$('[data-t]').forEach(h=>{
    const t=h.textContent.trim();
    h.innerHTML='';
    t.split(/\s+/).forEach((p,i)=>{if(i)h.append(' ');const m=document.createElement('span'),s=document.createElement('span');m.className='pal';s.textContent=p;m.append(s);h.append(m)});
    gsap.from(h.querySelectorAll('.pal>span'),{yPercent:125,rotate:5,duration:1,ease:'expo.out',stagger:.07,delay:h.closest('header')?.15:0,scrollTrigger:al(h)});
  });
  $$('[data-f]').forEach(e=>gsap.from(e.children.length?e.children:e,{autoAlpha:0,y:24,duration:.7,ease:'power3.out',stagger:.09,delay:e.closest('header')?.5:0,scrollTrigger:al(e)}));
  // Fotos: se destapan y se asientan
  $$('[data-img]').forEach(e=>{
    const s={trigger:e.parentElement,start:'top 90%'};
    gsap.from(e,{clipPath:'inset(100% 0% 0% 0%)',duration:1.1,ease:'expo.out',scrollTrigger:s});
    gsap.from($('img',e),{scale:1.35,duration:1.4,ease:'expo.out',clearProps:'transform',scrollTrigger:s});
  });
  // Fondos con profundidad
  $$('[data-px]').forEach(e=>gsap.fromTo(e,{yPercent:-7,scale:1.16},{yPercent:7,scale:1.16,ease:'none',scrollTrigger:{trigger:e.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));
  addEventListener('load',()=>ScrollTrigger.refresh());
  document.fonts&&document.fonts.ready.then(()=>ScrollTrigger.refresh());
}

// Enlaces internos con desplazamiento suave (compatible con las secciones fijas).
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a||a.hash.length<2)return;
  const d=$(a.hash);if(!d)return;e.preventDefault();
  irA(d.getBoundingClientRect().top+scrollY-70);
  history.replaceState(null,'',a.hash);
  d.setAttribute('tabindex','-1');d.focus({preventScroll:true});
});
