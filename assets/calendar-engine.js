/* Fechas civiles locales: no convertir YYYY-MM-DD mediante UTC. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.CalendarEngine=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const pad=n=>String(n).padStart(2,'0');
const key=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
function parse(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error('Fecha no válida: '+s);const [y,m,d]=s.split('-').map(Number);const result=new Date(y,m-1,d,12);if(key(result)!==s)throw Error('Fecha no válida: '+s);return result;}
function next(s){const d=parse(s);d.setDate(d.getDate()+1);return key(d);}
function exclusions(base,delta){const map={};if(base){for(const entry of base.days){const x=typeof entry==='string'?{date:entry,label:'Día no lectivo'}:entry;parse(x.date);map[x.date]={label:x.label||'Día no lectivo',type:x.type||'holiday'};}for(const period of base.periods){parse(period.start);parse(period.end);if(period.end<period.start)throw Error('Periodo no lectivo invertido');for(let d=period.start;d<=period.end;d=next(d))map[d]={label:period.label||'Periodo no lectivo',type:'break'};}}
// Las excepciones modifican la base; nunca la sustituyen. Removed también abre un día de un periodo.
for(const entry of delta.removed||[]){const d=typeof entry==='string'?entry:entry.date;parse(d);delete map[d];}
for(const entry of delta.added||[]){const x=typeof entry==='string'?{date:entry}:entry;parse(x.date);map[x.date]={label:x.label||'No lectivo · excepción del centro',type:x.type||'holiday'};}return map;}
function plan(data){const {course,calendar:cal,base,overrides}=data;const closed=exclusions(base,overrides);const ready=!!(base&&base.complete===true&&base.academicYear===course.academicYear&&cal.startDate&&cal.endDate&&Number.isInteger(cal.sessionsPerDay)&&cal.sessionsPerDay>0);const events=[],pending=[],conflicts=[],used={};const sessions=course.themes.flatMap(t=>t.sessions.map(s=>({...s,themeId:t.id,themeTitle:t.title,color:t.color,themeIndex:t.index})));const valid=d=>d>=cal.startDate&&d<=cal.endDate&&cal.classWeekdays.includes(parse(d).getDay())&&!closed[d];
for(const s of sessions)if(s.date){parse(s.date);used[s.date]=(used[s.date]||0)+1;}
function available(from){if(!ready)return null;let d=from<cal.startDate?cal.startDate:from;while(d<=cal.endDate){if(valid(d)&&(used[d]||0)<cal.sessionsPerDay)return d;d=next(d);}return null;}
let cursor=cal.startDate,previous=null;
for(let i=0;i<sessions.length;i++){const s=sessions[i];if(s.date){const reasons=[];if(!cal.classWeekdays.includes(parse(s.date).getDay()))reasons.push('Día sin clase');if(closed[s.date])reasons.push(closed[s.date].label);if(s.date<cal.startDate||s.date>cal.endDate)reasons.push('Fuera del periodo docente');if(used[s.date]>cal.sessionsPerDay)reasons.push('Supera las sesiones previstas para ese día');if(previous&&s.date<previous)reasons.push('Fecha anterior a una sesión precedente');const event={...s,source:'explicit',conflicts:reasons};events.push(event);if(reasons.length)conflicts.push({...event,proposal:available(s.date>=cal.startDate?next(s.date):cal.startDate)});if(s.date>cursor)cursor=s.date;previous=s.date;continue;}
if(!ready){pending.push({...s,reason:'Falta el calendario escolar base de 2026–2027.'});continue;}
const d=available(cursor);const anchor=sessions.slice(i+1).find(e=>e.date)?.date;
if(!d||(anchor&&d>anchor)){pending.push({...s,reason:d?'No cabe antes de la siguiente fecha asignada; revisar el orden.':'No quedan fechas lectivas en el periodo docente.'});continue;}
used[d]=(used[d]||0)+1;cursor=d;previous=d;events.push({...s,date:d,source:'automatic',conflicts:[]});}
// Retrasos expresados en días lectivos. Las fechas explícitas nunca se desplazan.
for(const entry of cal.adjustments||[]){
 let adjustment=entry;
 if(entry.type==='duplicate'){
  if(!ready)continue;
  const original=events.find(e=>e.id===entry.sessionId);
  if(!original)throw Error('La sesión que se quiere duplicar ya no tiene una fecha programada. Deshaz el ajuste o revisa la planificación.');
  if(!entry.id||events.some(e=>e.id===entry.id)||sessions.some(e=>e.id===entry.id))throw Error('Identificador de copia no válido o repetido.');
  let date=next(original.date);while(date<=cal.endDate&&!valid(date))date=next(date);
  if(date>cal.endDate)throw Error('No queda una jornada lectiva para la copia dentro del periodo docente.');
  const fixed=events.filter(e=>e.source==='explicit'&&e.date===date);
  if(fixed.length>=cal.sessionsPerDay)throw Error('La siguiente jornada lectiva ('+date+') está ocupada por una fecha fijada manualmente. Revisa esa fecha antes de duplicar; no se ha modificado ninguna sesión.');
  const copy={...original,id:entry.id,baseId:original.baseId||original.id,duplicate:true,date,source:'automatic',conflicts:[],delayed:false};delete copy.originalDate;
  // Insertar en el orden lógico y reservar la siguiente jornada para la copia.
  const preceding=events.filter(e=>e.date<=original.date).at(-1)||original;
  const position=sessions.findIndex(e=>e.id===preceding.id);sessions.splice(position+1,0,copy);
  events.splice(events.indexOf(preceding)+1,0,copy);
  adjustment={from:date,days:1,exclude:copy.id};
 }
 parse(adjustment.from);if(!Number.isInteger(adjustment.days)||adjustment.days<1||adjustment.days>60)throw Error('El retraso debe ser de 1 a 60 días lectivos');if(!ready)continue;
 const moving=events.filter(e=>e.source==='automatic'&&e.date>=adjustment.from&&e.id!==adjustment.exclude),fixed=events.filter(e=>!moving.includes(e)),occupied={};for(const e of fixed)occupied[e.date]=(occupied[e.date]||0)+1;
 for(const e of moving){const before=e.date;let target=before;for(let n=0;n<adjustment.days;n++){do{target=next(target)}while(target<=cal.endDate&&!valid(target));if(target>cal.endDate)break;}
 while(target<=cal.endDate&&(!valid(target)||(occupied[target]||0)>=cal.sessionsPerDay))target=next(target);
 if(target>cal.endDate){events.splice(events.indexOf(e),1);pending.push({...e,date:null,reason:'El retraso supera el fin del periodo docente.'});continue;}
 e.originalDate=e.originalDate||before;e.date=target;e.delayed=true;occupied[target]=(occupied[target]||0)+1;
 }
}
// Revisar también el orden tras los retrasos, sin cambiar las fechas manuales.
let lastDate=null;for(const s of sessions){const e=events.find(v=>v.id===s.id);if(!e)continue;if(lastDate&&e.date<lastDate&&!e.conflicts.includes('El retraso entra en conflicto con una fecha fijada')){e.conflicts.push('El retraso entra en conflicto con una fecha fijada');conflicts.push({...e,proposal:ready?available(next(lastDate)):null});}lastDate=e.date;}
// Garantía independiente del algoritmo: toda fecha automática es lectiva.
for(const s of events.filter(e=>e.source==='automatic'))if(!valid(s.date))throw Error('Asignación automática no lectiva: '+s.id);
return{events,pending,conflicts,closed,ready,period:{start:cal.startDate,end:cal.endDate},classWeekdays:cal.classWeekdays};}
return{key,parse,next,exclusions,plan};});
