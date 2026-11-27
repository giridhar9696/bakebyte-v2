import React,{useRef,useState} from "react";
import {Button} from "@/components/ui/button";
import {Balloons,type BalloonsHandle} from "@/components/ui/balloons";
import {PickupCalendar} from "@/components/ui/pickup-calendar";
type Values={eventDate:string;servings:string;flavor:string;design:string;budget:string};
declare global { interface Window { BakeInquiry:{message:(v:Values)=>string;validate:(v:Values,now:number)=>Partial<Record<keyof Values,string>>} } }
const initial:Values={eventDate:"",servings:"",flavor:"",design:"",budget:""};
const titles=["When’s the celebration?","Make it your kind of cake.","A final look before we chat."];
export function CakeInquiry(){
 const [step,setStep]=useState(0),[values,setValues]=useState<Values>(initial),[errors,setErrors]=useState<Partial<Record<keyof Values,string>>>({}),[ready,setReady]=useState(false),[animationError,setAnimationError]=useState("");
 const balloonsRef=useRef<BalloonsHandle>(null),heading=useRef<HTMLHeadingElement>(null);
 const keys:(keyof Values)[][]=[["eventDate","servings"],["flavor","design","budget"],[]];
 function update(key:keyof Values,value:string){setValues(v=>({...v,[key]:value}));setReady(false);setErrors(e=>({...e,[key]:undefined}));}
 function go(next:number){setStep(next);requestAnimationFrame(()=>heading.current?.focus());}
 function submit(e:React.FormEvent){
  e.preventDefault();
  const all=window.BakeInquiry.validate(values,Date.now());
  const current=step===2?Object.keys(all) as (keyof Values)[]:keys[step].filter(k=>all[k]);
  if(current.length){setErrors(all);const target=current[0];const targetStep=keys[0].includes(target)?0:1;setStep(targetStep);requestAnimationFrame(()=>document.getElementById(target)?.focus());return;}
  setErrors({});
  if(step<2){go(step+1);return;}
  setReady(true);
  requestAnimationFrame(()=>heading.current?.focus());
  try{balloonsRef.current?.launchAnimation();}catch{setAnimationError("Your message is ready. Continue to WhatsApp below.");}
 }
 function field(key:keyof Values,label:string,type="text",placeholder=""){
  return <div className={"field "+(key==="design"?"wide":"")} key={key}>
   <label htmlFor={key}>{label} <span className="required-label">(required)</span></label>
   {key==="design"?<textarea id={key} name={key} value={values[key]} onChange={e=>update(key,e.target.value)} required maxLength={2000} placeholder={placeholder} aria-invalid={!!errors[key]} aria-describedby={key+"-error"}/>:<input id={key} name={key} type={type} value={values[key]} onChange={e=>update(key,e.target.value)} required min={type==="number"?1:undefined} step={type==="number"?1:undefined} maxLength={type==="text"?120:undefined} placeholder={placeholder} aria-invalid={!!errors[key]} aria-describedby={key+"-error"}/>}
   <span className="field-error" id={key+"-error"}>{errors[key]||""}</span>
  </div>;
 }
 const wa="https://wa.me/918008823037?text="+encodeURIComponent(window.BakeInquiry.message(values));
 return <div className="cake-studio container">
  <aside className="studio-intro"><h1>Let’s make your cake personal.</h1><p>A little about your celebration. A cake designed around it.</p>
   <div className="studio-policies"><p>Homemade, fully customized</p><p>Preorder at least 24 hours ahead</p><p>Pickup only</p></div>
   <a className="studio-phone" href="tel:+918008823037">8008823037</a>
   <p className="studio-small">Prefer to talk? Call the owner to discuss your ideas.</p>
  </aside>
  <section className="studio-workspace" aria-label="Custom cake inquiry">
   <ol className="inquiry-steps" aria-label="Inquiry progress">{["Occasion","Your cake","Review"].map((s,i)=><li key={s} aria-current={i===step?"step":undefined}><span>{i+1}</span>{s}</li>)}</ol>
   <div className="studio-step" key={step}><h2 ref={heading} tabIndex={-1}>{ready?"Your cake brief is ready.":titles[step]}</h2>
   {!ready?<form onSubmit={submit} noValidate>
    {step===0&&<><PickupCalendar value={values.eventDate} onChange={value=>update("eventDate",value)} error={errors.eventDate}/>{field("servings","Servings","number","e.g. 12")}<p className="inquiry-help">How many people will share your cake?</p></>}
    {step===1&&<>{field("flavor","Preferred flavor","text","e.g. Chocolate, or please advise")}{field("budget","Approximate budget (₹)","number","e.g. 2000")}{field("design","Design idea or reference link","text","Theme, colors, occasion, or a link to a cake you love")}<p className="inquiry-help wide">Final pricing depends on customization and quantity. The owner will discuss the options with you.</p></>}
    {step===2&&<><dl className="brief-review wide">{[["Pickup date & time",new Date(values.eventDate).toLocaleString("en-IN")],["Servings",values.servings],["Flavor",values.flavor],["Design",values.design],["Budget","₹"+values.budget]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><p className="inquiry-help wide">Ready to discuss it? Prepare your inquiry, then review and send it in WhatsApp. This does not book an order.</p></>}
    <div className="studio-actions wide">{step>0&&<Button type="button" variant="outline" onClick={()=>go(step-1)}>Back</Button>}<Button type="submit">{step===2?"Prepare my WhatsApp inquiry":"Continue"}</Button></div>
   </form>:<div className="inquiry-ready" role="status"><p>Your details are ready for the owner. Open WhatsApp to review and send your message.</p><a className="btn" href={wa} target="_blank" rel="noopener noreferrer">Open WhatsApp</a><button className="text-link" type="button" onClick={()=>{setReady(false);go(1);}}>Edit cake details</button>{animationError&&<p>{animationError}</p>}</div>}
   </div><p className="studio-privacy">Your details stay in this page until you open WhatsApp. <a href="privacy.html">Privacy policy</a></p>
  </section><Balloons ref={balloonsRef}/>
 </div>;
}

