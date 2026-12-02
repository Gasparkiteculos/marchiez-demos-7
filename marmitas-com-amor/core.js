/* MARCHIEZ demo core v2 — configurado por window.MZ antes de carregar */
(()=>{
const C=window.MZ||{};const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;C.RM=RM;C.$=$;C.$$=$$;
/* preloader */
const pre=$('#pre'),preb=$('#preb');let pv=0;const pt=setInterval(()=>{pv=Math.min(.9,pv+.12);if(preb)preb.style.transform=`scaleX(${pv})`},120);
let done=false;function ready(){if(done)return;done=true;clearInterval(pt);if(preb)preb.style.transform='scaleX(1)';setTimeout(()=>{pre&&pre.classList.add('done');document.body.classList.add('ready');C.onReady&&C.onReady()},350)}
addEventListener('load',()=>setTimeout(ready,600));setTimeout(ready,3500);
/* lenis */
let lenis=null;if(window.Lenis&&!RM){lenis=new Lenis({lerp:.085,smoothWheel:true});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
C.go=t=>lenis?lenis.scrollTo(t,{offset:-70,duration:1.5}):t.scrollIntoView({behavior:'smooth'});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;const t=document.querySelector(id);if(!t)return;e.preventDefault();document.body.classList.remove('mopen');if(a.dataset.occ&&C.setOcc)C.setOcc(a.dataset.occ);C.go(t)}));
const bg=$('#burger');bg&&bg.addEventListener('click',()=>{const o=document.body.classList.toggle('mopen');bg.setAttribute('aria-expanded',o)});
/* header + parallax */
const hd=$('#hd'),demo=$('#demo'),mbar=$('#mbar'),px=$$('[data-px]');let ly=0;
function onScroll(){const y=scrollY;if(hd){hd.style.top=Math.max(0,(demo?demo.offsetHeight:0)-y)+'px';hd.classList.toggle('sc',y>40);hd.classList.toggle('hide',y>ly&&y>700&&!document.body.classList.contains('mopen'))}ly=y;mbar&&mbar.classList.toggle('on',y>innerHeight*.6);
if(!RM)px.forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const p=(r.top+r.height/2-innerHeight/2)/innerHeight;el.style.transform=`translateY(${p*(+el.dataset.px)}%)`});C.onScroll&&C.onScroll(y)}
addEventListener('scroll',onScroll,{passive:true});
/* split + reveal + counters */
$$('.split').forEach(h=>{const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}const o=document.createElement('span');o.className='wd';const i=document.createElement('span');i.textContent=w;o.append(i);f.append(o)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};walk(h);h.querySelectorAll('.wd>span').forEach((s,i)=>s.style.transitionDelay=(i*.055)+'s')});
function count(el){const to=+el.dataset.c,d=+(el.dataset.d||0),t0=performance.now(),fmt=v=>d?v.toFixed(d).replace('.',','):String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');const f=t=>{const p=Math.min(1,(t-t0)/1800),e=1-Math.pow(1-p,4);el.textContent=fmt(to*e);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.c)count(e.target);e.target.querySelectorAll('[data-c]').forEach(count);io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv,.split,[data-c]').forEach(el=>io.observe(el));
/* drag strips */
$$('.drag').forEach(sp=>{let dn=false,sx=0,sl=0,vx=0,lx=0;sp.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn=true;sx=e.clientX;sl=sp.scrollLeft;lx=e.clientX;sp.classList.add('dr')});addEventListener('pointermove',e=>{if(!dn)return;vx=e.clientX-lx;lx=e.clientX;sp.scrollLeft=sl-(e.clientX-sx)});addEventListener('pointerup',()=>{if(!dn)return;dn=false;sp.classList.remove('dr');let v=vx;const m=()=>{if(Math.abs(v)<.5)return;sp.scrollLeft-=v;v*=.93;requestAnimationFrame(m)};m()})});
/* horas: C.hours[0..6]=[abreMin,fechaMin]|null (0=domingo) */
const DAYS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];C.DAYS=DAYS;
const lu=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Luanda'}));C.lu=lu;
const hm=t=>String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0');C.hm=hm;
function status(){if(!C.hours)return;const d=lu(),w=d.getDay(),m=d.getHours()*60+d.getMinutes(),r=C.hours[w];let on=false,txt;
const A=Array.isArray,pr=C.hours[(w+6)%7];if(r==='tbc'&&!(A(pr)&&pr[1]>1440&&m<pr[1]-1440))txt='Horário de hoje a confirmar';else if(A(pr)&&pr[1]>1440&&m<pr[1]-1440){on=true;txt='Aberto agora · fecha às '+hm(pr[1])}else if(r&&m>=r[0]&&m<r[1]){on=true;txt='Aberto agora · fecha às '+hm(r[1])}else if(r&&m<r[0])txt='Abre hoje às '+hm(r[0]);else{let n=1;while(n<7&&!A(C.hours[(w+n)%7]))n++;const nx=C.hours[(w+n)%7];txt='Fechado · abre '+(n===1?'amanhã':DAYS[(w+n)%7].toLowerCase())+' às '+hm(nx[0])}
$$('.live').forEach(l=>{l.classList.toggle('on',on);const s=l.querySelector('span');if(s)s.textContent=txt});
const hl=$('#hours');if(hl)hl.innerHTML=[1,2,3,4,5,6,0].map(i=>`<li class="${i===w?'today':''}"><span>${DAYS[i]}</span><span>${C.hours[i]==='tbc'?'<span class="tbc">a confirmar</span>':C.hours[i]?hm(C.hours[i][0])+' – '+hm(C.hours[i][1]):'Encerrado'}</span></li>`).join('')}
status();C.status=status;setInterval(status,60000);
/* reservas / pedidos: C.occ={nome:{from,to,days:[..],noSlots:bool,note}} */
const rd=$('#rd'),slots=$('#slots'),tk=$('#tk');
if(rd&&tk){let ppl=C.ppl||2,hour='',occ=Object.keys(C.occ||{})[0]||'Reserva';const pn=$('#pn');pn&&(pn.textContent=ppl);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fmtD=v=>{if(!v)return'—';const [y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('pt-PT',{weekday:'short',day:'numeric',month:'long'})};
let st=lu();for(let i=0;i<7&&C.hours&&!C.hours[st.getDay()];i++)st.setDate(st.getDate()+1);rd.min=iso(lu());rd.value=iso(st);
function build(){const o=(C.occ||{})[occ]||{};const v=rd.value;hour='';const note=$('#snote');if(note)note.textContent='';
if(o.noSlots){slots.innerHTML='';hour=o.label||'A combinar';note&&(note.textContent=o.note||'');tick();return}
if(!v){slots.innerHTML='';tick();return}const [y,m,d]=v.split('-').map(Number),w=new Date(y,m-1,d).getDay(),r=C.hours?C.hours[w]:[720,1320];
if(r==='tbc'){slots.innerHTML='';hour='A confirmar';note&&(note.textContent=DAYS[w]+': horário a confirmar com a casa.');tick();return}
if(!r||(o.days&&!o.days.includes(w))){slots.innerHTML='';note&&(note.textContent=o.dayNote||(!r?DAYS[w]+': encerrado. Escolha outro dia.':'Este pedido não está disponível neste dia.'));tick();return}
let from=Math.max(r[0],o.from||0),to=Math.min(r[1]-(o.end||60),o.to||9999);const isT=v===iso(lu()),now=lu(),nm=now.getHours()*60+now.getMinutes(),out=[];
for(let t=from;t<=to;t+=30){const dis=isT&&t<nm+30;out.push(`<button type="button" ${dis?'disabled':''}>${hm(t)}</button>`)}
slots.innerHTML=out.join('');if(note&&!slots.querySelector('button:not([disabled])'))note.textContent='Sem horários livres neste dia. Escolha outro.';tick()}
function tick(){const n=($('#rn')||{}).value?.trim()||'';const set=(id,v)=>{const e=$(id);e&&(e.textContent=v)};set('#t-n',n||'—');set('#t-o',occ);set('#t-d',(C.occ[occ]||{}).noDate?'—':fmtD(rd.value));set('#t-h',hour||'—');set('#t-p',ppl+(ppl===1?' pessoa':' pessoas'));
const extra=C.extra?C.extra(occ):[];C.onTick&&C.onTick(occ);
const ok=!!(n&&hour&&(rd.value||(C.occ[occ]||{}).noDate)&&(!C.okExtra||C.okExtra(occ)));tk.classList.toggle('ok',ok);
const msg=[`Olá, ${C.name}! ${C.greet||'Gostaria de fazer um pedido.'}`,`Nome: ${n||'—'}`,`Pedido: ${occ}`,...((C.occ[occ]||{}).noDate?[]:[`Dia: ${fmtD(rd.value)}`]),`Hora: ${hour||'—'}`,...(C.noPpl?[]:[`Pessoas: ${ppl}`]),...extra].join('\n');
const wa=$('#wa');wa&&(wa.href=`https://wa.me/${C.wa}?text=${encodeURIComponent(msg)}`)}
C.tick=tick;
slots.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;hour=b.textContent;$$('#slots button').forEach(x=>x.classList.toggle('on',x===b));tick()});
const pm=$('#pm'),pp=$('#pp');pm&&(pm.onclick=()=>{ppl=Math.max(1,ppl-1);pn.textContent=ppl;tick()});pp&&(pp.onclick=()=>{ppl=Math.min(C.maxPpl||80,ppl+1);pn.textContent=ppl;tick()});
C.setPpl=v=>{ppl=v;pn&&(pn.textContent=v);tick()};
C.setOcc=v=>{if(!(v in (C.occ||{})))return;occ=v;$$('#occ button').forEach(x=>x.classList.toggle('on',x.textContent===v));const o=C.occ[v];if(o.nextDay!=null){const d=lu();d.setDate(d.getDate()+((7+o.nextDay-d.getDay())%7));rd.value=iso(d)}build()};
const oc=$('#occ');if(oc){oc.innerHTML=Object.keys(C.occ).map(k=>`<button type="button">${k}</button>`).join('');oc.addEventListener('click',e=>{const b=e.target.closest('button');if(b)C.setOcc(b.textContent)})}
rd.addEventListener('change',build);const rn=$('#rn');rn&&rn.addEventListener('input',tick);C.setOcc(C.startOcc?C.startOcc():occ)}
/* cursor */
const cr=$('#cur');if(cr){let cx=-50,cy=-50,mx=-50,my=-50;addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});document.addEventListener('mouseover',e=>cr.classList.toggle('big',!!e.target.closest('a,button,summary,input,label,[data-hov]')));(function loop(){cx+=(mx-cx)*.2;cy+=(my-cy)*.2;cr.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})()}
onScroll();C.init&&C.init();
})();
