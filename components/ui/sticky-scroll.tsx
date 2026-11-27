"use client";
import React,{forwardRef} from "react";
import {ReactLenis} from "lenis/react";
import {cakes,type Cake} from "@/src/gallery-data";
function CakeTile({cake}:{cake:Cake}) {
 return <a className="reel sticky-tile" href={"https://www.instagram.com/bake.byte_ongole/"+cake.href} target="_blank" rel="noopener noreferrer" aria-label={cake.title+" on Instagram"}>
  <img src={"/assets/images/gallery/"+cake.image+"-enhanced.webp"} alt={cake.title} width="640" height="800" loading="lazy"/>
  <span>{cake.reel?"Watch Reel":"View Instagram post"}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg></span>
 </a>;
}
export const StickyScroll=forwardRef<HTMLDivElement>((_,ref)=>{
 const [reduced,setReduced]=React.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
 React.useEffect(()=>{const media=matchMedia("(prefers-reduced-motion: reduce)");const change=()=>setReduced(media.matches);media.addEventListener("change",change);return()=>media.removeEventListener("change",change);},[]);
 const gallery=<div className="sticky-gallery container" ref={ref}>
  <div className="gallery-column">{[cakes[0],cakes[2],cakes[5]].map(c=><CakeTile key={c.image} cake={c}/>)}</div>
  <div className="gallery-column gallery-pinned">{[cakes[3],cakes[4]].map(c=><CakeTile key={c.image} cake={c}/>)}</div>
  <div className="gallery-column">{[cakes[1],cakes[6]].map(c=><CakeTile key={c.image} cake={c}/>)}</div>
 </div>;
 return reduced?gallery:<ReactLenis root options={{lerp:.08,smoothWheel:true}}>{gallery}</ReactLenis>;
});
StickyScroll.displayName="StickyScroll";
export default StickyScroll;

