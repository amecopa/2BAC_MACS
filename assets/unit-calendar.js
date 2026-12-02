(function(){
  'use strict';
  const root=document.querySelector('[data-unit-calendar]');
  if(!root||!window.CalendarEngine||!window.COURSE_DATA)return;
  const unitId=root.dataset.unitCalendar;
  const theme=window.COURSE_DATA.course.themes.find(t=>t.id===unitId);
  if(!theme)return;
  const plan=window.CalendarEngine.plan(window.COURSE_DATA);
  const events=plan.events.filter(e=>e.themeId===unitId&&e.url);
  const byDate=new Map();
  for(const event of events){if(!byDate.has(event.date))byDate.set(event.date,[]);byDate.get(event.date).push(event);}
  const first=events[0]?.date||window.COURSE_DATA.calendar.startDate;
  const initial=window.CalendarEngine.parse(first);initial.setDate(1);
  let month=initial;
  const title=root.querySelector('[data-month-title]');
  const grid=root.querySelector('[data-month-grid]');
  const agenda=root.querySelector('[data-mobile-agenda]');
  const summary=root.querySelector('[data-calendar-summary]');
  const monthFormat=new Intl.DateTimeFormat('es-ES',{month:'long',year:'numeric'});
  const dayFormat=new Intl.DateTimeFormat('es-ES',{weekday:'long',day:'numeric',month:'long'});
  const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const key=(y,m,d)=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  function eventCard(event){return `<a class="unit-event" style="--unit-color:${escape(theme.color)}" href="../../${escape(event.url)}"><span>${escape(event.id)}</span><strong>${escape(event.title)}</strong></a>`;}
  function render(){
    const y=month.getFullYear(),m=month.getMonth(),firstWeekday=(new Date(y,m,1,12).getDay()+6)%7,lastDay=new Date(y,m+1,0,12).getDate();
    title.textContent=monthFormat.format(month);
    const monthEvents=events.filter(e=>e.date.startsWith(`${y}-${String(m+1).padStart(2,'0')}-`));
    summary.textContent=`${monthEvents.length} ${monthEvents.length===1?'sesión':'sesiones'} de ${theme.title} en ${monthFormat.format(month)}.`;
    let rows='',cells='';const total=Math.ceil((firstWeekday+lastDay)/7)*7;let mobile='';
    for(let i=0;i<total;i++){
      const day=i-firstWeekday+1;
      if(day<1||day>lastDay){cells+='<td class="empty" aria-hidden="true"></td>';if(i%7===6){rows+=`<tr>${cells}</tr>`;cells='';}continue;}
      const date=key(y,m,day),label=dayFormat.format(window.CalendarEngine.parse(date));
      const sessions=byDate.get(date)||[],closed=plan.closed[date];
      cells+=`<td><time class="unit-day" datetime="${date}">${day}</time>${closed?`<span class="unit-holiday">No lectivo · ${escape(closed.label)}</span>`:''}${sessions.map(eventCard).join('')}</td>`;
      if(sessions.length||closed)mobile+=`<article class="unit-mobile-day"><time class="unit-mobile-date" datetime="${date}">${escape(label)}</time><div>${sessions.length?sessions.map(eventCard).join(''):'<span class="unit-mobile-empty">Sin sesión</span>'}</div>${closed?`<span class="unit-holiday">No lectivo · ${escape(closed.label)}</span>`:''}</article>`;
      if(i%7===6){rows+=`<tr>${cells}</tr>`;cells='';}
    }
    grid.innerHTML=rows;agenda.innerHTML=mobile||'<p class="unit-mobile-empty">No hay sesiones ni días no lectivos este mes.</p>';
  }
  root.querySelector('[data-prev-month]').addEventListener('click',()=>{month.setMonth(month.getMonth()-1);render();});
  root.querySelector('[data-next-month]').addEventListener('click',()=>{month.setMonth(month.getMonth()+1);render();});
  root.querySelector('[data-first-month]').addEventListener('click',()=>{month=new Date(initial);render();});
  render();
})();
