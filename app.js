const $=x=>document.getElementById(x),quotes=["القليل الدائم يصنع أثرًا كبيرًا.","ابدئي بما تقدرين عليه واستعيني بالله.","لا تطلبي الكمال؛ واظبي على الخطوة التالية.","كل خطوة صادقة لها أثر.","عودي كلما فترتِ، فالسعي استمرار."];
const groups=[
{title:"العبادات",w:55,parts:[["أذكار اليوم",["أذكار الاستيقاظ","أذكار الصباح","أذكار المساء","أذكار النوم"]],["الصلوات",["صلاة الفجر","سنة الفجر","الذكر بعد الفجر","صلاة الظهر","سنة الظهر القبلية","سنة الظهر البعدية","الذكر بعد الظهر","صلاة العصر","الذكر بعد العصر","صلاة المغرب","سنة المغرب","الذكر بعد المغرب","صلاة العشاء","سنة العشاء","الذكر بعد العشاء"]],["النوافل",[{n:"صلاة الضحى",u:"ركعة",t:4},{n:"قيام الليل",u:"ركعة",t:2},{n:"الوتر",u:"ركعة",t:1}]],["القرآن والدعاء",[{n:"قراءة القرآن",u:"جزء",t:1,s:.1},{n:"حفظ القرآن",u:"صفحة",t:1,s:.1},{n:"تفسير آيات",u:"آية",t:1},{n:"ورد الدعاء",u:"مرة",t:1}]],["الخير",["الصدقة"]]]},
{title:"العلم والقراءة",w:15,parts:[["القراءة والتعلم",[{n:"قراءة كتاب",u:"صفحة",t:10},{n:"أطروحة أو تدوين فائدة",u:"دقيقة",t:20},{n:"بودكاست",u:"ساعة",t:1,s:.25},{n:"درس ديني",u:"درس",t:1}]]]},
{title:"الأسرة والمنزل",w:15,parts:[["المنزل",["تنظيف المنزل","غسل الملابس"]],["الأولاد",["وقت خاص مع الأولاد","مذاكرة الأولاد","تحفيظ الأولاد"]]]},
{title:"مهام العمل",w:5,parts:[["العمل",["إنجاز مهام العمل"]]]},
{title:"الصحة والعناية",w:10,parts:[["العناية",["غسل الأسنان","العناية بالبشرة","العناية بالشعر","الطعام الصحي"]],["الحركة والوقت",[{n:"المشي أو الرياضة",u:"دقيقة",t:30},{n:"وقت الهاتف",u:"ساعة",t:2,rev:true,s:.25}]]]}
];
let store=JSON.parse(localStorage.getItem("saey")||"{}"),d;
const fresh=()=>({c:{},n:{},meals:[],expenses:[],reflection:""});
const key=()=> $("day").value;
function build(){ $("sections").innerHTML=groups.map((g,i)=>`<section class="card" data-g="${i}"><h2>${g.title} — ${g.w}%</h2>${g.parts.map(([sub,items])=>`<div class="items"><div class="sub">${sub}</div>${items.map(x=>typeof x==="string"?`<div class="item"><input type="checkbox" data-c="${x}"><label>${x}</label></div>`:`<div class="item"><label>${x.n}</label><input type="number" min="0" step="${x.s||1}" placeholder="0" data-n="${x.n}"><span class="unit">${x.u}</span></div>`).join("")}</div>`).join("")}</section>`).join("");
document.querySelectorAll("[data-c]").forEach(e=>e.onchange=()=>{d.c[e.dataset.c]=e.checked;progress();save(true)});
document.querySelectorAll("[data-n]").forEach(e=>e.oninput=()=>{d.n[e.dataset.n]=+e.value||0;progress();save(true)})}
function load(){d=store[key()]||fresh();document.querySelectorAll("[data-c]").forEach(e=>e.checked=!!d.c[e.dataset.c]);document.querySelectorAll("[data-n]").forEach(e=>e.value=d.n[e.dataset.n]||0);$("reflection").value=d.reflection||"";entries("meals");entries("expenses");progress()}
function progress(){let total=0;groups.forEach(g=>{let a=[];g.parts.forEach(([s,items])=>items.forEach(x=>{if(typeof x==="string")a.push(d.c[x]?1:0);else{let v=Math.min(1,(+d.n[x.n]||0)/x.t);a.push(x.rev?1-v:v)}}));total+=g.w*(a.reduce((x,y)=>x+y,0)/a.length)});let n=Math.round(total);$("percent").textContent=n+"%";$("bar").style.width=n+"%";$("cal").textContent=d.meals.reduce((s,x)=>s+(+x.amount||0),0);$("sum").textContent=d.expenses.reduce((s,x)=>s+(+x.amount||0),0)}
function save(silent=false){d.reflection=$("reflection").value;store[key()]=d;localStorage.setItem("saey",JSON.stringify(store));if(!silent)alert("تم حفظ يومك 🌷")}
function add(t){d[t].push({name:"",amount:0});entries(t);save(true)}
function entries(t){$(t).innerHTML=d[t].map((x,i)=>`<div class="entry"><input placeholder="${t==="meals"?"اسم الوجبة":"بيان المصروف"}" value="${x.name||""}" data-t="${t}" data-i="${i}" data-f="name"><input type="number" min="0" placeholder="${t==="meals"?"السعرات":"المبلغ"}" value="${x.amount||""}" data-t="${t}" data-i="${i}" data-f="amount"><button onclick="del('${t}',${i})">×</button></div>`).join("");$(t).querySelectorAll("input").forEach(e=>e.oninput=()=>{d[e.dataset.t][+e.dataset.i][e.dataset.f]=e.dataset.f==="amount"?+e.value:e.value;progress();save(true)})}
function del(t,i){d[t].splice(i,1);entries(t);progress();save(true)}
function backup(){save(true);let a=document.createElement("a"),u=URL.createObjectURL(new Blob([JSON.stringify(store)],{type:"application/json"}));a.href=u;a.download="saey-backup.json";a.click();URL.revokeObjectURL(u)}
function restore(e){let r=new FileReader();r.onload=()=>{try{store=JSON.parse(r.result);localStorage.setItem("saey",JSON.stringify(store));load();alert("تمت الاستعادة")}catch{alert("ملف غير صالح")}};r.readAsText(e.target.files[0])}
$("day").value=new Date().toLocaleDateString("en-CA");$("day").onchange=load;$("quote").textContent=quotes[Math.floor(Date.now()/86400000)%quotes.length];build();load();$("reflection").oninput=()=>save(true);if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));
// إضافات الإصدار المطوّر: مهام مرنة، إحصاءات أسبوعية وشهرية
let customTasks=JSON.parse(localStorage.getItem("saey-custom-tasks")||"[]");
if(!d.customChecks)d.customChecks={};
function addCustomTask(){
 const el=$("newTask"),name=(el.value||"").trim();
 if(!name)return;
 if(customTasks.includes(name)){alert("هذه المهمة موجودة بالفعل");return}
 customTasks.push(name);localStorage.setItem("saey-custom-tasks",JSON.stringify(customTasks));
 el.value="";renderCustom();
}
function removeCustomTask(i){
 customTasks.splice(i,1);localStorage.setItem("saey-custom-tasks",JSON.stringify(customTasks));renderCustom();
}
function renderCustom(){
 if(!d.customChecks)d.customChecks={};
 $("customTasks").innerHTML=customTasks.length?customTasks.map((n,i)=>`<div class="item"><input type="checkbox" data-custom="${i}" ${d.customChecks[n]?"checked":""}><label>${safeText(n)}</label><button class="btn alt" style="padding:3px 9px;margin:0" onclick="removeCustomTask(${i})">حذف</button></div>`).join(""):'<div class="note">لم تضيفي مهام بعد.</div>';
 $("customTasks").querySelectorAll("[data-custom]").forEach(e=>e.onchange=()=>{d.customChecks[customTasks[+e.dataset.custom]]=e.checked;save(true)});
}
function safeText(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function dayScore(day){
 let total=0;
 groups.forEach(g=>{let a=[];g.parts.forEach(([s,items])=>items.forEach(x=>{if(typeof x==="string")a.push(day.c&&day.c[x]?1:0);else{let v=Math.min(1,(+(day.n&&day.n[x.n])||0)/x.t);a.push(x.rev?1-v:v)}}));if(a.length)total+=g.w*a.reduce((x,y)=>x+y,0)/a.length});
 return Math.round(total);
}
function renderStats(){
 const now=new Date(key()+"T12:00:00"),days=[];
 for(let i=6;i>=0;i--){let dt=new Date(now);dt.setDate(dt.getDate()-i);let k=dt.toLocaleDateString("en-CA");days.push({k,score:store[k]?dayScore(store[k]):0})}
 $("weekStats").innerHTML='<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin:10px 0">'+days.map(x=>`<div style="text-align:center;font-size:11px"><div style="height:76px;background:#eee9dd;border-radius:8px;display:flex;align-items:end;overflow:hidden"><div style="height:${x.score}%;background:#6d9a70;width:100%;border-radius:7px 7px 0 0"></div></div><b>${x.score}%</b><div>${x.k.slice(5)}</div></div>`).join("")+'</div>';
 const prefix=key().slice(0,7),month=Object.keys(store).filter(k=>k.startsWith(prefix)),scores=month.map(k=>dayScore(store[k])),avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):0,high=scores.length?Math.max(...scores):0;
 $("monthStats").innerHTML=`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0"><div style="background:#f1eee5;padding:10px;border-radius:10px;text-align:center"><b style="font-size:22px;color:#264b3c">${month.length}</b><div style="font-size:11px">أيام مسجلة</div></div><div style="background:#f1eee5;padding:10px;border-radius:10px;text-align:center"><b style="font-size:22px;color:#264b3c">${avg}%</b><div style="font-size:11px">متوسط الإنجاز</div></div><div style="background:#f1eee5;padding:10px;border-radius:10px;text-align:center"><b style="font-size:22px;color:#264b3c">${high}%</b><div style="font-size:11px">أعلى إنجاز</div></div></div>`;
}
const oldLoad=load;
load=function(){oldLoad();renderCustom();renderStats()};$("day").onchange=load;
const oldSave=save;
save=function(silent=false){oldSave(silent);renderStats()};

renderCustom();renderStats();

// الإصدار الثالث: تقويم وسجل قرآن وأهداف وصحة وإعدادات قابلة للتخصيص
let extra=JSON.parse(localStorage.getItem('saey-extra')||'{}');
if(Array.isArray(extra.weights)&&extra.weights.length===groups.length&&extra.weights.reduce((a,b)=>a+(+b||0),0)===100)groups.forEach((g,i)=>g.w=+extra.weights[i]);
const extraSave=()=>localStorage.setItem('saey-extra',JSON.stringify(extra));
const pad2=n=>String(n).padStart(2,'0');
let calendarMonth=new Date(key()+'T12:00:00');
function changeMonth(delta){calendarMonth.setMonth(calendarMonth.getMonth()+delta);renderCalendar()}
function renderCalendar(){const y=calendarMonth.getFullYear(),m=calendarMonth.getMonth();$('calendarTitle').textContent=calendarMonth.toLocaleDateString('ar-EG',{month:'long',year:'numeric'});let first=new Date(y,m,1),offset=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate(),html=['ن','ث','ر','خ','ج','س','ح'].map(x=>`<div style="text-align:center;font-size:11px;color:#788078">${x}</div>`).join('');for(let i=0;i<offset;i++)html+='<div></div>';for(let n=1;n<=days;n++){let k=`${y}-${pad2(m+1)}-${pad2(n)}`,sc=store[k]?dayScore(store[k]):null;html+=`<button class="daycell ${k===key()?'active':''}" onclick="selectCalendarDay('${k}')">${n}<small>${sc===null?'·':sc+'%'}</small></button>`}$('calendar').innerHTML=html}
function selectCalendarDay(k){$('day').value=k;load()}
function addQuranLog(){let place=$('quranPlace').value.trim(),amount=+$('quranAmount').value;if(!place||amount<=0){alert('اكتبي الموضع والكمية أولًا');return}let a=extra.quran||{};a[key()]=a[key()]||[];a[key()].push({place,type:$('quranType').value,amount,unit:$('quranUnit').value});extra.quran=a;extraSave();$('quranPlace').value='';$('quranAmount').value='';renderQuran()}
function renderQuran(){let a=(extra.quran&&extra.quran[key()])||[];$('quranLog').innerHTML=a.length?a.map((x,i)=>`<div class="statrow"><span>${safeText(x.type)} — ${safeText(x.place)}</span><b>${x.amount} ${safeText(x.unit)} <button class="btn alt" style="margin:0;padding:2px 7px" onclick="deleteQuran(${i})">×</button></b></div>`).join(''):'<div class="note">لا توجد إدخالات لهذا اليوم.</div>'}
function deleteQuran(i){extra.quran[key()].splice(i,1);extraSave();renderQuran()}
function addGoal(){let name=$('goalName').value.trim(),target=+$('goalTarget').value;if(!name||target<=0)return;extra.goals=extra.goals||[];extra.goals.push({name,target,done:0,period:$('goalPeriod').value||'أسبوعي'});extraSave();$('goalName').value='';$('goalTarget').value='';renderGoals()}
function updateGoal(i,v){extra.goals[i].done=Math.max(0,+v||0);extraSave();renderGoals()}
function removeGoal(i){extra.goals.splice(i,1);extraSave();renderGoals()}
function renderGoals(){$('goals').innerHTML=(extra.goals||[]).length?extra.goals.map((g,i)=>`<div class="goalrow"><span>${safeText(g.name)} <small>(${safeText(g.period||'أسبوعي')})</small></span><input type="number" min="0" value="${g.done}" onchange="updateGoal(${i},this.value)" title="المنجز"><input value="${g.target}" disabled title="المستهدف"><button class="btn alt" style="margin:0;padding:2px" onclick="removeGoal(${i})">×</button></div><div class="bar"><span style="width:${Math.min(100,100*g.done/g.target)}%"></span></div>`).join(''):'<div class="note">لم تضيفي أهدافًا بعد.</div>'}
function saveHealth(){extra.health=extra.health||{};extra.health[key()]={weight:+$('weight').value||null,water:+$('water').value||0};extraSave();renderHealth();alert('تم حفظ بيانات الصحة')}
function renderHealth(){let h=(extra.health||{})[key()]||{};$('weight').value=h.weight||'';$('water').value=h.water||'';let entries=Object.entries(extra.health||{}).filter(([k,v])=>v.weight||v.water).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,7);$('healthHistory').textContent=entries.map(([k,v])=>`${k}: ${v.weight? v.weight+' كجم':''}${v.weight&&v.water?' — ':''}${v.water?v.water+' كوب ماء':''}`).join(' | ')||'سيظهر هنا سجل الوزن والماء.'}
function renderCategoryStats(){let html=groups.map(g=>{let keys=Object.keys(store).filter(k=>k.slice(0,7)===key().slice(0,7)),vals=keys.map(k=>{let day=store[k],a=[];g.parts.forEach(([s,items])=>items.forEach(x=>{if(typeof x==='string')a.push(day.c&&day.c[x]?1:0);else{let v=Math.min(1,(+(day.n&&day.n[x.n])||0)/x.t);a.push(x.rev?1-v:v)}}));return a.length?100*a.reduce((x,y)=>x+y,0)/a.length:0}),avg=vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length):0;return `<div class="statrow"><span>${g.title}</span><b>${avg}%</b></div>`}).join('');$('categoryStats').innerHTML=html||'لا توجد بيانات بعد.'}
function renderWeightSettings(){$('weightSettings').innerHTML=groups.map((g,i)=>`<div class="settingrow"><span>${g.title}</span><input type="number" min="0" max="100" id="w${i}" value="${(extra.weights||groups.map(x=>x.w))[i]}"></div>`).join('')}
function saveWeights(){let vals=groups.map((g,i)=>Math.max(0,+$('w'+i).value||0)),sum=vals.reduce((a,b)=>a+b,0);if(sum!==100){alert('مجموع الأوزان يجب أن يساوي 100%. المجموع الحالي: '+sum+'%');return}extra.weights=vals;extraSave();groups.forEach((g,i)=>g.w=vals[i]);document.querySelector('.weights').innerHTML=groups.map(g=>`<div><b>${g.w}%</b>${g.title}</div>`).join('');progress();renderCategoryStats();alert('تم حفظ الأوزان')}
let reminderTimer=null;
async function enableReminder(){if(!('Notification'in window)){alert('هذا المتصفح لا يدعم الإشعارات');return}let perm=Notification.permission;if(perm!=='granted')perm=await Notification.requestPermission();if(perm!=='granted'){$('reminderStatus').textContent='لم يتم منح إذن الإشعارات.';return}extra.reminder=$('reminderTime').value||'20:00';extraSave();$('reminderStatus').textContent='تم تفعيل التذكير عند فتح التطبيق في الموعد المحدد.';scheduleReminder()}
function scheduleReminder(){if(reminderTimer)clearInterval(reminderTimer);if(!extra.reminder||!('Notification'in window)||Notification.permission!=='granted')return;let fired='';reminderTimer=setInterval(()=>{let now=new Date(),t=pad2(now.getHours())+':'+pad2(now.getMinutes()),stamp=key();if(t===extra.reminder&&fired!==stamp){fired=stamp;new Notification('سَعي 🌿',{body:'لحظة مراجعة لطيفة ليومك؛ خطوة صغيرة تكفي.'})}},20000)}
const prevLoad3=load;load=function(){prevLoad3();calendarMonth=new Date(key()+'T12:00:00');renderCalendar();renderQuran();renderGoals();renderHealth();renderCategoryStats()};
const prevProgress3=progress;progress=function(){prevProgress3();if($('categoryStats'))renderCategoryStats()};
renderWeightSettings();$('reminderTime').value=extra.reminder||'20:00';if(extra.reminder)$('reminderStatus').textContent='موعد التذكير المحفوظ: '+extra.reminder;scheduleReminder();load();
