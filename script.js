const toggle=document.getElementById("menu-toggle");
const nav=document.getElementById("main-nav");

function closeNavigation({returnFocus=false}={}) {
  if(!toggle||!nav)return;
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded","false");
  toggle.setAttribute("aria-label","Open navigation");
  if(returnFocus)toggle.focus();
}

if(toggle&&nav){
  toggle.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded",String(open));
    toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>closeNavigation()));
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&nav.classList.contains("open"))closeNavigation({returnFocus:true});
  });
  window.addEventListener("resize",()=>{
    if(window.innerWidth>760)closeNavigation();
  });
}

const year=document.getElementById("year");
if(year)year.textContent=new Date().getFullYear();

const revealTargets=document.querySelectorAll(".section-kicker,.intro-grid,.product-card,.farm-content,.buyers-grid,.contact-content");
revealTargets.forEach(el=>el.classList.add("reveal"));
if("IntersectionObserver"in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }),{threshold:.12});
  revealTargets.forEach(el=>observer.observe(el));
}else{
  revealTargets.forEach(el=>el.classList.add("is-visible"));
}
