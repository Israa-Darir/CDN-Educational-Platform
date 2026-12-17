const $=s=>document.querySelector(s),app=$('#app');
let S={done:{},last:{},hist:[],box:{}};
try{Object.assign(S,JSON.parse(localStorage.cdn||'{}'))}catch(e){}
const save=()=>{try{localStorage.cdn=JSON.stringify(S)}catch(e){}};
const done=i=>{S.done[i]=1;save();alert('تم الحفظ')};
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const ids=Object.keys(D.names),all=D.q.map((_,i)=>i);
const bar=(t,v)=>`<div class="row"><span>${t}</span><progress max="100" value="${v}"></progress><b>${v}%</b></div>`;
const mastery=l=>{const a=all.filter(i=>D.q[i][0]==l);return Math.round(100*a.filter(i=>S.last[i]).length/a.length)};
let T,timer;
function start(list,secs){
 list=mix(list);if(!list.length){alert('لا توجد أخطاء للمراجعة');return}
 const pos=mix(list.map((_,i)=>i%4));
 T={n:0,ans:[],list:list.map((i,k)=>{const [l,h,t,c,...w]=D.q[i],o=mix(w);o.splice(pos[k]%(o.length+1),0,c);return{i,l,t,c,o}}),left:secs};
 clearInterval(timer);
 if(secs)timer=setInterval(()=>{T.left--;const e=$('#t');if(e)e.textContent=clock();if(T.left<=0)finish()},1000);
 show();
}
const clock=()=>`${T.left/60|0}:${String(T.left%60).padStart(2,'0')}`;
function show(){
 const x=T.list[T.n],N=T.list.length;
 app.innerHTML=`<section>${T.left?`<b id="t">${clock()}</b>`:''}<progress max="${N}" value="${T.ans.filter(Boolean).length}"></progress><p>سؤال ${T.n+1} من ${N}</p><h2>${x.t}</h2>${x.o.map((o,k)=>`<button class="opt ${T.ans[T.n]==o?'on':''}" onclick="pick(${k})">${'ABCD'[k]}. ${o}</button>`).join('')}<div>${T.list.map((_,k)=>`<button class="dot ${T.ans[k]?'on':''}" onclick="go(${k})">${k+1}</button>`).join('')}</div><button onclick="go(${Math.max(T.n-1,0)})">السابق</button> <button onclick="go(${Math.min(T.n+1,N-1)})">التالي</button> <button onclick="submitQ()">تسليم</button></section>`;
}
const pick=k=>{T.ans[T.n]=T.list[T.n].o[k];show()},go=k=>{T.n=k;show()};
function submitQ(){const m=T.list.length-T.ans.filter(Boolean).length;if(!m||confirm(`بقي ${m} دون إجابة، تسليم؟`))finish()}
function finish(){
 clearInterval(timer);let ok=0;const weak=new Set();
 const rev=T.list.map((x,k)=>{const r=T.ans[k]==x.c;S.last[x.i]=r?1:0;r?ok++:weak.add(x.l);return `<section class="${r?'key':'err'}"><b>${x.t}</b><p>إجابتك: ${T.ans[k]||'لم تجب'}<br>الصحيح: ${x.c}</p><a href="?p=lesson&id=${x.l}">الشرح في درس: ${D.names[x.l]}</a></section>`}).join('');
 const s=Math.round(100*ok/T.list.length);S.hist.push({s,ok,no:T.list.length-ok});save();
 app.innerHTML=`<h2>نتيجتك ${s}% (${ok}/${T.list.length})</h2><p>${s>=85?'متقن':s>=60?'جيد، راجع أخطاءك':'تحتاج إلى إعادة دراسة'}</p>${weak.size?'<p>أعد دراسة: '+[...weak].map(l=>D.names[l]).join('، ')+'</p>':''}${rev}`;scrollTo(0,0);
}
const by=l=>all.filter(i=>D.q[i][0]==l);
if(D.page=='quiz'){
 const u=new URLSearchParams(location.search);
 app.innerHTML=ids.map(l=>`<button onclick="start(by(${l}))">درس: ${D.names[l]}</button>`).join('')+`<hr><button onclick="start([...by(1),...by(2)])">فصل 1: المفاهيم والآلية</button><button onclick="start([...by(3),...by(4)])">فصل 2: التطبيق</button><button onclick="start(all.filter(i=>D.q[i][1]))">اختبار الإتقان</button><button onclick="start(all.filter(i=>S.last[i]===0))">مراجعة الأخطاء</button><button class="btn" onclick="start(all,1500)">الامتحان النهائي (25 دقيقة)</button>`;
 if(u.get('mode')=='lesson')start(by(u.get('id')));
}
if(D.page=='cards'){
 const days=[0,1,3,7,14];
 window.next=()=>{
  const due=D.cards.map((_,i)=>i).filter(i=>!S.box[i]||S.box[i].due<=Date.now());
  const known=Object.values(S.box).filter(b=>b.n>0).length;
  const head=`<p>المستحقة الآن: ${due.length} | تتذكرها: ${known} من ${D.cards.length}</p>`;
  if(!due.length){app.innerHTML=head+'<section>أنهيت مراجعة اليوم. عد لاحقاً.</section>';return}
  const i=mix(due)[0],c=D.cards[i];
  app.innerHTML=head+`<section class="flash"><h2>${c[1]}</h2><p id="a" hidden>${c[2]}</p><button onclick="a.hidden=false">اقلب</button> <button onclick="rate(${i},1)">تذكرتها</button> <button onclick="rate(${i},0)">نسيتها</button></section>`;
 };
 window.rate=(i,r)=>{const n=r?Math.min((S.box[i]?.n||0)+1,4):0;S.box[i]={n,due:Date.now()+days[n]*864e5};save();next()};
 next();
}
if(D.page=='home'){
 const h=S.hist,sum=k=>h.reduce((a,x)=>a+x[k],0),m=ids.map(mastery),avg=Math.round(m.reduce((a,b)=>a+b)/m.length),comp=Math.round(100*Object.keys(S.done).length/ids.length);
 const names=f=>ids.filter(f).map(l=>D.names[l]).join('، ')||'لا يوجد';
 app.innerHTML=`<section>${bar('إكمال المحاضرة',comp)}${bar('الاستعداد للامتحان',Math.round(avg*.8+comp*.2))}</section><section><h2>إتقان الدروس</h2>${ids.map((l,k)=>bar(D.names[l],m[k])).join('')}</section><section><p>الاختبارات: ${h.length} | الأعلى: ${h.length?Math.max(...h.map(x=>x.s))+'%':'-'} | الأخيرة: ${h.length?h.at(-1).s+'%':'-'}</p><p>صحيحة: ${sum('ok')} | خاطئة: ${sum('no')}</p><p>نقاط الضعف: ${names(l=>by(l).some(i=>S.last[i]===0))}</p><p>دروس لم تكتمل: ${names(l=>!S.done[l])}</p></section><a class="btn" href="?p=lessons">ابدأ الدراسة</a>`;
}
