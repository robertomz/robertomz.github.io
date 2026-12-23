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

// Animaciones comunes. Sin librería o con movimiento reducido, todo queda visible.
function animar(){
  if(!MOV)return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ignoreMobileResize:true});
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
  scrollTo({top:d.getBoundingClientRect().top+scrollY-70,behavior:MOV?'smooth':'auto'});
  history.replaceState(null,'',a.hash);
  d.setAttribute('tabindex','-1');d.focus({preventScroll:true});
});
