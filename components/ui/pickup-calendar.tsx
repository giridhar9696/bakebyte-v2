import React,{useId,useState} from "react";
interface Props {value:string;onChange:(value:string)=>void;error?:string}
const iso=(date:Date)=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
export function PickupCalendar({value,onChange,error}:Props){
 const earliest=new Date(Date.now()+24*60*60*1000);
 const selected=value?new Date(value):null;
 const [month,setMonth]=useState(()=>new Date((selected||earliest).getFullYear(),(selected||earliest).getMonth(),1));
 const labelId=useId();
 const daysInMonth=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();
 const start=(month.getDay()+6)%7;
 const cells=Array.from({length:Math.ceil((start+daysInMonth)/7)*7},(_,i)=>i-start+1);
 const picked=value.split("T")[0];
 const time=value.split("T")[1]||"";
 function setDay(date:Date){
  let nextTime=time||"16:00";
  if(new Date(iso(date)+"T"+nextTime)<earliest){
   const rounded=new Date(Math.ceil(earliest.getTime()/(30*60000))*30*60000);
   nextTime=String(rounded.getHours()).padStart(2,"0")+":"+String(rounded.getMinutes()).padStart(2,"0");
  }
  onChange(iso(date)+"T"+nextTime);
 }
 function moveMonth(delta:number){setMonth(m=>new Date(m.getFullYear(),m.getMonth()+delta,1));}
 function keyMove(e:React.KeyboardEvent<HTMLButtonElement>,date:Date){
  const offsets:Record<string,number>={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7};
  if(!(e.key in offsets))return;
  e.preventDefault();
  const next=new Date(date);next.setDate(next.getDate()+offsets[e.key]);
  if(iso(next)<iso(earliest))return;
  setMonth(new Date(next.getFullYear(),next.getMonth(),1));
  requestAnimationFrame(()=>document.querySelector<HTMLButtonElement>('[data-calendar-day="'+iso(next)+'"]')?.focus());
 }
 return <div className="pickup-field wide">
  <div className="pickup-label"><label id={labelId} htmlFor="eventDate">Choose your pickup date <span className="required-label">(required)</span></label><span>At least 24 hours ahead</span></div>
  <div className="pickup-layout">
   <div className="pickup-calendar" role="group" aria-labelledby={labelId}>
    <div className="calendar-heading"><button type="button" aria-label="Previous month" onClick={()=>moveMonth(-1)} disabled={month.getFullYear()===earliest.getFullYear()&&month.getMonth()<=earliest.getMonth()}>‹</button><strong aria-live="polite">{month.toLocaleDateString("en-IN",{month:"long",year:"numeric"})}</strong><button type="button" aria-label="Next month" onClick={()=>moveMonth(1)}>›</button></div>
    <div className="calendar-weekdays" aria-hidden="true">{["M","T","W","T","F","S","S"].map((d,i)=><span key={i}>{d}</span>)}</div>
    <div className="calendar-days">{cells.map((day,i)=>{
     if(day<1||day>daysInMonth)return <span key={i}/>;
     const date=new Date(month.getFullYear(),month.getMonth(),day);
     const disabled=iso(date)<iso(earliest);
     return <button type="button" id={(picked===iso(date)||(!picked&&iso(date)===iso(earliest)))?"eventDate":undefined} key={i} data-calendar-day={iso(date)} aria-label={date.toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long",year:"numeric"})} aria-pressed={picked===iso(date)} aria-invalid={!!error} aria-describedby="eventDate-error" disabled={disabled} onClick={()=>setDay(date)} onKeyDown={e=>keyMove(e,date)}>{day}</button>;
    })}</div>
   </div>
   <div className="pickup-summary"><span className="calendar-summary-label">Your pickup</span><p className="selected-date">{selected?selected.toLocaleDateString("en-IN",{day:"numeric",month:"long"}):"Pick a day for your celebration."}</p><label htmlFor="pickup-time">Preferred pickup time</label><input id="pickup-time" type="time" value={time} disabled={!picked} onChange={e=>onChange(picked+"T"+e.target.value)} aria-describedby="eventDate-error"/><p>The owner will confirm the time and availability.</p></div>
  </div>
  <span className="field-error" id="eventDate-error">{error||""}</span>
 </div>;
}

