import * as React from "react";
import { cn } from "@/lib/utils";

export interface BalloonsHandle { launchAnimation: () => void }
export interface BalloonsProps {
 type?: "default" | "text"; text?: string; fontSize?: number; color?: string;
 className?: string; onLaunch?: () => void;
}
// The supplied component exposed an imperative handle rather than an HTMLDivElement.
export const Balloons = React.forwardRef<BalloonsHandle,BalloonsProps>(
 ({type="default",text,fontSize=120,color="#3e2112",className,onLaunch},ref)=>{
  const launchAnimation=React.useCallback(()=>{
   if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    void import("balloons-js").then(({balloons,textBalloons})=>{
     if(type==="text"&&text) return textBalloons([{text,fontSize,color}]);
     return balloons();
    }).catch(error=>console.warn("Balloon animation unavailable",error));
   }
   onLaunch?.();
  },[type,text,fontSize,color,onLaunch]);
  React.useImperativeHandle(ref,()=>({launchAnimation}),[launchAnimation]);
  return <div className={cn("balloons-container",className)} aria-hidden="true"/>;
 });
Balloons.displayName="Balloons";

