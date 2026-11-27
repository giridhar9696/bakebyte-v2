(() => {
 "use strict";
 document.documentElement.classList.add("js");
 const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
 const toggle = document.querySelector(".menu-toggle"), nav = document.querySelector(".nav");
 toggle?.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open",open);
  toggle.textContent = open ? "Close" : "Menu";
 });
 document.addEventListener("keydown", e => { if (e.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") { toggle.click(); toggle.focus(); } });
 const loader = document.querySelector(".loader");
 let finished = false;
 const finish = () => {
  if (finished) return; finished = true; loader?.remove();
  const brand=document.querySelector(".brand"); if(brand)brand.style.opacity="";
  try { sessionStorage.setItem("bakebyte-loaded-v3","yes"); } catch {}
  if (!window.gsap || reduced) return;
  if(document.querySelector(".hero")){
   gsap.from(".hero-photo", {opacity:0,y:12,duration:.8});
   gsap.from(".hero-copy > *", {opacity:0,y:16,duration:.85,stagger:.08,delay:.12,clearProps:"all"});
  }
  if (window.ScrollTrigger) {
   gsap.registerPlugin(ScrollTrigger);
   gsap.utils.toArray("[data-reveal]").forEach(el => gsap.from(el,{opacity:0,y:24,duration:.9,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true},clearProps:"all"}));
   const process = document.querySelector(".process-page");
   if(process){
    gsap.fromTo(".process-progress",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:process,start:"top top",end:"bottom bottom",scrub:.7}});
    gsap.fromTo(".scroll-progress-track span",{scaleX:0},{scaleX:1,ease:"none",scrollTrigger:{trigger:process,start:"top top",end:"bottom bottom",scrub:.5}});
    const stroke=document.querySelector(".pastry-stroke");
    if(stroke){
     const length=stroke.getTotalLength();
     gsap.set(stroke,{strokeDasharray:length,strokeDashoffset:length});
     gsap.to(stroke,{strokeDashoffset:0,ease:"none",scrollTrigger:{trigger:process,start:"top 45%",end:"bottom 85%",scrub:.65}});
     const tip=document.querySelector(".pastry-tip");
     ScrollTrigger.create({trigger:process,start:"top 45%",end:"bottom 85%",scrub:true,onUpdate:self=>{
      const point=stroke.getPointAtLength(length*self.progress);
      tip?.setAttribute("transform","translate("+point.x+" "+point.y+")");
     }});
    }
    gsap.utils.toArray(".process-row").forEach((row,index)=>{
     const photo=row.querySelector(".process-photo"),copy=row.querySelector(".process-copy");
     const direction=index%2===0?-1:1;
     gsap.from(photo,{x:56*direction,opacity:0,duration:1,ease:"power3.out",clearProps:"all",scrollTrigger:{trigger:row,start:"top 82%",once:true}});
     gsap.from(copy,{x:-56*direction,opacity:0,duration:1,delay:.1,ease:"power3.out",clearProps:"all",scrollTrigger:{trigger:row,start:"top 82%",once:true}});
    });
   }
   ScrollTrigger.refresh();
  }
 };
 let seen = false; try { seen = Boolean(sessionStorage.getItem("bakebyte-loaded-v3")); } catch {}
 if (reduced || seen || !window.gsap) finish();
 else {
  loader.hidden = false;
  const fallback = setTimeout(finish,5500);
  document.querySelector(".loader-skip").addEventListener("click",finish);
  const logo=document.querySelector(".loader-logo");
  const target=document.querySelector(".brand img");
  const brand=document.querySelector(".brand");
  const flyToBrand=()=>{
   if(!logo||!target){finish();return;}
   const source=logo.getBoundingClientRect(), destination=target.getBoundingClientRect();
   // The header image contains the complete square logo; align the assembled logo to it.
   const scale=destination.width/source.width;
   const x=destination.left-source.left;
   const y=destination.top-source.top;
   gsap.timeline({onComplete:()=>{brand.style.opacity="";clearTimeout(fallback);finish();}})
    .set(brand,{opacity:0})
    .set(logo,{transformOrigin:"top left"})
    .to(".loader > p,.loader-skip",{opacity:0,duration:.2})
    .to(loader,{backgroundColor:"rgba(253,253,251,0)",duration:.8},0)
    .to(logo,{x,y,scale,duration:1.05,ease:"power3.inOut"},0)
    .to(brand,{opacity:1,duration:.25},.85);
  };
  gsap.timeline({defaults:{ease:"power3.out"},onComplete:flyToBrand})
   .from(".logo-roof",{opacity:0,y:-12,scale:.97,transformOrigin:"center center",duration:.85})
   .from(".logo-house",{opacity:0,y:8,duration:.8},"-=.5")
   .from(".loader-letter",{opacity:0,y:10,scale:.85,transformOrigin:"center bottom",duration:.45,stagger:.06},"-=.2")
   .to({}, {duration:.12});
 }
 if (!reduced && window.Lenis && window.gsap && !document.querySelector("#gallery-root")) {
  const lenis = new Lenis({lerp:.08,smoothWheel:true,wheelMultiplier:.9,anchors:true});
  lenis.on("scroll",()=>window.ScrollTrigger?.update());
  gsap.ticker.add(time=>lenis.raf(time*1000)); gsap.ticker.lagSmoothing(0);
  addEventListener("pagehide",e=>{if(!e.persisted)lenis.destroy();});
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change",e=>{if(e.matches){lenis.destroy();window.ScrollTrigger?.getAll().forEach(t=>t.kill(true));gsap.set("[data-reveal],.hero-copy > *,.hero-photo",{clearProps:"all"});finish();}});
 }
 addEventListener("pageshow",e=>{if(e.persisted)finish();});
})();

