{
const V=window.VERI,$=(s,e=document)=>e.querySelector(s),app=$('#app');
const LV=['2-4. sınıf','5-6. sınıf','7-8. sınıf','Lise'];
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('oyun_'+k))??d}catch(e){return d}},set=(k,v)=>{try{localStorage.setItem('oyun_'+k,JSON.stringify(v))}catch(e){}};
let lv=get('lv',2),snd=get('snd',true),stop=[],best=get('best',{});
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const satir=(k,l=lv)=>V[k][l].split('\n').map(s=>s.split('|'));
const buyuk=s=>s.toLocaleUpperCase('tr');
// oyun değişince çalışan sayaç ve olayları kapatır
const wait=(f,ms)=>{const t=setTimeout(f,ms);stop.push(()=>clearTimeout(t));return t},every=(f,ms)=>{const t=setInterval(f,ms);stop.push(()=>clearInterval(t));return t};
const key=f=>{document.addEventListener('keydown',f);stop.push(()=>document.removeEventListener('keydown',f))};
const temizle=()=>{stop.forEach(f=>f());stop=[]};
let ac;const ses=t=>{if(!snd)return;try{ac??=new AudioContext();const n={ok:[660,880],no:[220,180],son:[523,659,784],tik:[500]}[t];n.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+i*.11;o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.16,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.2);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+.22)})}catch(e){}};
const soyle=t=>{$('#live').textContent=t};
const say=s=>s.trim().split(/\s+/).filter(Boolean).length;

/* ---------- soru üreticiler ---------- */
const URET={
 yazim:(l=lv)=>satir('yazim',l).map(([d,y,a])=>({q:'Hangisi doğru yazılmış?',o:[d,y],d,a})),
 noktalama:(l=lv)=>satir('noktalama',l).map(([c,d,y,a])=>({q:'Kutuya hangi işaret gelmeli?',c,o:[d,...y],d,a,k:1})),
 anlam:(l=lv)=>{const L=V.anlam[l].split('\n').map(s=>s.split(':')),R=[];
  for(const [s,e,z] of L)for(const [cevap,tuzak,tur] of [[e,z,'eş'],[z,e,'zıt']]){if(!cevap)continue;
   const o=mix(L.filter(x=>x[0]!==s).flatMap(x=>[x[1],x[2]]).filter(x=>x&&x!==cevap&&x!==tuzak&&x!==s));
   const y=[...new Set(tuzak?[tuzak,...o]:o)].slice(0,3);
   R.push({s,q:`<em>${s}</em> sözcüğünün ${tur} anlamlısı hangisi?`,o:[cevap,...y],d:cevap,a:`${s}: ${tur} anlamlısı ${cevap}`})}
  const g=new Set;return mix(R).filter(r=>!g.has(r.s)&&g.add(r.s))},
 paragraf:(l=lv)=>V.paragraf[l].map(p=>{const yok=/(lamaz|memiştir)\?$/.test(p.s);return{q:p.s,m:p.m,kanit:yok?'':p.k,o:p.o,d:p.o[0],a:yok?'Diğer üç seçeneğin dayanağı metinde var, bunun yok.':'Kanıt metinde sarıyla işaretlendi.'}})
};
const cumle=(q,b)=>esc(q.c).replace('_',`<span class="gap ${b?'ok':''}">${b?esc(q.d):'?'}</span>`);
const metinHTML=(m,k)=>{if(!k)return esc(m);const i=m.toLocaleLowerCase('tr').indexOf(k.toLocaleLowerCase('tr'));return i<0?esc(m):esc(m.slice(0,i))+'<mark>'+esc(m.slice(i,i+k.length))+'</mark>'+esc(m.slice(i+k.length))};
const soruHTML=(q,b)=>`${q.m?`<p class="par">${metinHTML(q.m,b&&q.kanit)}</p>`:''}<h2 class="q">${q.c?cumle(q,b):q.q}</h2>${q.c?`<p class="how">${q.q}</p>`:''}`;
const ISARET={'.':'nokta',',':'virgül','?':'soru işareti','!':'ünlem',':':'iki nokta',';':'noktalı virgül',"'":'kesme işareti'};
const opHTML=(q,o)=>`<div class="ops ${q.k?'k':''}">${o.map(x=>`<button class="op" type="button" ${q.k?`aria-label="${ISARET[x]}"`:''}>${esc(x)}</button>`).join('')}</div>`;
const rakam=pick=>key(e=>{const n=+e.key;if(n&&!e.target.matches('input,textarea,select')){const b=app.querySelectorAll('.op')[n-1];b&&!b.disabled&&pick(b)}});

/* ---------- ortak ekran ---------- */
const kabuk=(id,ic)=>{const o=OYUN[id];app.innerHTML=`<div class="w g"><div class="gh"><div><a class="back" href="#">← Bütün oyunlar</a><h1 tabindex="-1">${o.ad}</h1></div>${o.duz?'':`<div class="seg" role="group" aria-label="Sınıf seviyesi">${LV.map((x,i)=>`<button type="button" data-lv="${i+1}" aria-pressed="${lv==i+1}">${x}</button>`).join('')}</div>`}</div><div class="pan" id="p">${ic}</div></div>`;return $('#p')};
const rekor=(id,p)=>{const k=id+lv,o=best[k]||0;if(p>o){best[k]=p;set('best',best)}return p>o&&o>0};
const son=(id,d,n,yan,ek='')=>{ses('son');const r=rekor(id,Math.round(d/n*100)),o=d/n;
 $('#p').innerHTML=`<p class="big">${d} / ${n}</p><h2>${o==1?'Hepsi doğru!':o>=.7?'Çok iyi gidiyorsun.':o>=.4?'Yolun yarısını geçtin.':'Bu konuya bir kez daha bakalım.'}${r?' Yeni rekorun!':''}</h2>${ek}
 ${yan.length?`<div><b>Tekrar bakacakların</b><ul class="wr">${yan.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>`:''}
 <div class="row"><button class="btn p" id="again" type="button">Yeniden oyna</button><button class="btn" id="shr" type="button">Bağlantıyı paylaş</button><a class="btn" href="#">Başka oyun seç</a></div>`;
 $('#again').onclick=()=>ac_(id);$('#shr').onclick=e=>paylas(id,e.target);soyle(`Bitti. ${n} sorudan ${d} doğru.`)};
const paylas=async(id,b)=>{const url=location.href.split('#')[0]+`#${id}-${lv}`;try{if(navigator.share)await navigator.share({title:OYUN[id].ad+' · Türkçe oyun alanı',url});else{await navigator.clipboard.writeText(url);b.textContent='Bağlantı kopyalandı'}}catch(e){}};

const test=(id,liste,n=10)=>{const Q=mix(liste).slice(0,n);let i=0,d=0;const yan=[];const p=kabuk(id,'');
 const ciz=()=>{const q=Q[i],o=mix(q.o);let bitti=false;
  p.innerHTML=`<div class="st"><span>Soru ${i+1} / ${Q.length}</span><span>${d} doğru</span></div><div class="bar"><i style="width:${i/Q.length*100}%"></i></div><div id="s">${soruHTML(q)}</div>${opHTML(q,o)}<div id="f"></div>`;
  sec=b=>{if(bitti)return;bitti=true;const B=[...p.querySelectorAll('.op')],x=o[B.indexOf(b)],ok=x===q.d;ok?d++:yan.push([q.c?q.c.replace('_',' '+q.d+' ').replace(/ ([.,?!:;'])/g,'$1').replace(/' /,"'"):q.m?q.q+' '+q.d:q.d,q.a]);
   B.forEach((e,j)=>{e.disabled=true;if(o[j]===q.d)e.classList.add('ok');else if(e===b)e.classList.add('no')});
   if(q.c||q.kanit)$('#s').innerHTML=soruHTML(q,1);ses(ok?'ok':'no');
   $('#f').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${ok?'Doğru':'Doğrusu: '+esc(q.k?q.d+' ('+ISARET[q.d]+')':q.d)}</b>${esc(q.a)}</div><p style="margin-top:14px"><button class="btn p" id="nx" type="button">${i+1<Q.length?'Sıradaki soru':'Sonucu gör'}</button></p>`;
   soyle((ok?'Doğru. ':'Yanlış. Doğrusu '+(ISARET[q.d]||q.d)+'. ')+q.a);$('#nx').onclick=()=>{++i<Q.length?ciz():son(id,d,Q.length,yan)};$('#nx').focus({preventScroll:true});$('#nx').scrollIntoView({block:'nearest'})};
  p.querySelectorAll('.op').forEach(b=>b.onclick=()=>sec(b))};
 let sec;rakam(b=>sec(b));ciz()};

/* ---------- oyunlar ---------- */
const avci=id=>{const Q=mix(satir('avci')).slice(0,8);let i=0,d=0;const yan=[],p=kabuk(id,'');
 const ACIK={isim:'Varlıkların ve kavramların adı',fiil:'İş, oluş ya da durum bildirir',sıfat:'İsmi niteler ya da belirtir',zamir:'İsmin yerini tutar',zarf:'Fiili nasıl, ne zaman, ne kadar yönünden belirtir',fiilimsi:'Fiilden türer ama çekimli fiil değildir',bağlaç:'Sözcükleri ya da cümleleri bağlar',edat:'Tek başına anlamı yoktur, öncesindeki sözcükle ilgi kurar'};
 const ciz=()=>{const [t,c]=Q[i],W=c.replace(/\[([^\]]+)\]/g,'\u0001$1').split(' ').map(w=>({h:w.includes('\u0001'),w:w.replace('\u0001','')})),n=W.filter(w=>w.h).length;
  p.innerHTML=`<div class="st"><span>Cümle ${i+1} / ${Q.length}</span><span>${d} doğru</span></div><div class="bar"><i style="width:${i/Q.length*100}%"></i></div><h2 class="q">Bu cümlede <em>${n} ${t}</em> var. Bul ve dokun.</h2><p class="how">${ACIK[t]}.</p><div class="ws">${W.map(w=>`<button class="wd" type="button" aria-pressed="false">${esc(w.w)}</button>`).join('')}</div><div id="f"><button class="btn p" id="ok" type="button" disabled>Kontrol et</button></div>`;
  const B=[...p.querySelectorAll('.wd')];B.forEach(b=>b.onclick=()=>{b.dataset.s=b.dataset.s==='1'?'':'1';b.setAttribute('aria-pressed',b.dataset.s==='1');$('#ok').disabled=!B.some(x=>x.dataset.s==='1')});
  $('#ok').onclick=()=>{let ok=true;B.forEach((b,j)=>{const s=b.dataset.s==='1';b.disabled=true;if(s!==W[j].h)ok=false;if(s&&W[j].h)b.classList.add('ok');else if(s)b.classList.add('no');else if(W[j].h)b.classList.add('ms')});
   const cv=W.filter(w=>w.h).map(w=>w.w.replace(/[.,?]/g,'')).join(', ');ok?d++:yan.push([c.replace(/[\[\]]/g,''),`${t}: ${cv}`]);ses(ok?'ok':'no');soyle((ok?'Doğru. ':'Yanlış. ')+cv);
   $('#f').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${ok?'Hepsini buldun':'Doğrusu: '+esc(cv)}</b></div><p style="margin-top:14px"><button class="btn p" id="nx" type="button">${i+1<Q.length?'Sıradaki cümle':'Sonucu gör'}</button></p>`;$('#nx').onclick=()=>++i<Q.length?ciz():son(id,d,Q.length,yan);$('#nx').focus()}};ciz()};

const atasozu=id=>{const Q=mix(satir('atasozu')).slice(0,6);let i=0,d=0;const yan=[],p=kabuk(id,'');
 const ciz=()=>{const [c,an]=Q[i],D=c.replace(/[.,]/g,'').toLocaleLowerCase('tr').split(' ');let K;do K=mix(D.map((w,j)=>({w,j})));while(K.map(k=>k.w).join()===D.join());const S=[];let hata=0;
  p.innerHTML=`<div class="st"><span>Atasözü ${i+1} / ${Q.length}</span><span>${d} doğru</span></div><div class="bar"><i style="width:${i/Q.length*100}%"></i></div><h2 class="q">Sözcükleri sıraya koy, atasözünü kur.</h2><p class="how"><b>Anlamı:</b> ${esc(an)}</p><div class="ws line" id="ln" aria-label="Kurduğun cümle"></div><div class="ws" id="hv">${K.map((k,j)=>`<button class="wd" data-j="${j}" type="button">${esc(k.w)}</button>`).join('')}</div><div id="f"></div>`;
  const yaz=()=>{$('#ln').innerHTML=S.map((j,n)=>`<button class="wd" data-n="${n}" type="button">${esc(K[j].w)}</button>`).join('');p.querySelectorAll('#hv .wd').forEach(b=>b.classList.toggle('used',S.includes(+b.dataset.j)));$('#ln').querySelectorAll('.wd').forEach(b=>b.onclick=()=>{S.splice(+b.dataset.n,1);$('#f').innerHTML='';yaz()});
   if(S.length===D.length)kontrol()};
  const bit=ok=>{if(ok)d++;else yan.push([esc(c),esc(an)]);p.querySelectorAll('.wd').forEach(b=>b.disabled=true);$('#hv').hidden=true;$('#ln').querySelectorAll('.wd').forEach(b=>b.classList.add(ok?'ok':'no'));$('#f').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${esc(c)}</b>${esc(an)}</div><p style="margin-top:14px"><button class="btn p" id="nx" type="button">${i+1<Q.length?'Sıradaki atasözü':'Sonucu gör'}</button></p>`;$('#nx').onclick=()=>++i<Q.length?ciz():son(id,d,Q.length,yan);$('#nx').focus()};
  const kontrol=()=>{if(S.map(j=>K[j].w).join()===D.join()){ses('ok');return bit(1)}ses('no');if(++hata>=3)return bit(0);$('#ln').querySelectorAll('.wd').forEach((b,n)=>{if(K[S[n]].w!==D[n])b.classList.add('no')});$('#f').innerHTML=`<div class="fb"><b>Sıra tutmadı</b>Pembe sözcüklere dokunup geri al. ${3-hata} hakkın kaldı.</div>`;soyle('Sıra tutmadı')};
  p.querySelectorAll('#hv .wd').forEach(b=>b.onclick=()=>{S.push(+b.dataset.j);ses('tik');yaz()});};ciz()};

const kelime=id=>{const Q=mix(satir('kelime')).slice(0,6);let i=0,d=0;const yan=[],p=kabuk(id,'');let bas;
 key(e=>{if(!e.ctrlKey&&!e.metaKey&&e.key.length===1)bas&&bas(buyuk(e.key))});
 const ciz=()=>{const [w,ip]=Q[i],H=[...buyuk(w)],A=new Set;let can=6,bitti=false;
  const yaz=()=>{$('#lt').innerHTML=H.map(h=>`<i class="${bitti&&!A.has(h)?'x':''}">${A.has(h)||bitti?h:''}</i>`).join('');$('#lt').setAttribute('aria-label',H.map(h=>A.has(h)?h:'boş').join(' '));$('#lf').innerHTML=Array.from({length:6},(_,n)=>`<i class="${n<can?'':'of'}"></i>`).join('');$('#lf').setAttribute('aria-label',can+' hak kaldı')};
  p.innerHTML=`<div class="st"><span>Sözcük ${i+1} / ${Q.length}</span><span>${d} doğru</span></div><h2 class="q">${esc(ip)}</h2><div class="lt" id="lt" role="img"></div><div class="lf" id="lf" role="img"></div><div class="kb" id="kb">${[...'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'].map(h=>`<button type="button" data-h="${h}">${h}</button>`).join('')}</div><div id="f"></div>`;
  bas=h=>{const b=$(`#kb [data-h="${CSS.escape(h)}"]`);if(bitti||!b||b.disabled)return;b.disabled=true;if(H.includes(h)){A.add(h);ses('tik')}else{can--;ses('no')}
   const ok=H.every(x=>A.has(x));if(ok||!can){bitti=true;ok?d++:yan.push([esc(w),esc(ip)]);ses(ok?'ok':'no');$('#kb').hidden=true;$('#f').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${ok?'Bildin':'Aranan sözcük: '+esc(w)}</b></div><p style="margin-top:14px"><button class="btn p" id="nx" type="button">${i+1<Q.length?'Sıradaki sözcük':'Sonucu gör'}</button></p>`;$('#nx').onclick=()=>++i<Q.length?ciz():(bas=null,son(id,d,Q.length,yan));$('#nx').focus()}yaz()};
  $('#kb').onclick=e=>e.target.dataset.h&&bas(e.target.dataset.h);yaz()};ciz()};

/* ---------- hızlı okuma ---------- */
const metinSec=(id,not,git)=>{const T=V.okuma[lv],p=kabuk(id,`<p class="par">${not}</p><h2>Metnini seç</h2><div class="ops">${T.map(t=>`<button class="op" type="button">${esc(t.b)} · ${say(t.m.join(' '))} sözcük</button>`).join('')}</div><div id="gc"></div>`);p.querySelectorAll('.op').forEach((b,i)=>b.onclick=()=>git(T[i],p));return p};
const sorular=(t,p,bitir)=>{let i=0,d=0;const yan=[];const ciz=()=>{const [q,...o]=t.q[i],O=mix(o);p.innerHTML=`<div class="st"><span>Anlama sorusu ${i+1} / ${t.q.length}</span></div><h2 class="q">${esc(q)}</h2>${opHTML({},O)}<div id="f"></div>`;
  p.querySelectorAll('.op').forEach((b,j)=>b.onclick=()=>{const ok=O[j]===o[0];ok?d++:yan.push([esc(q),esc(o[0])]);ses(ok?'ok':'no');p.querySelectorAll('.op').forEach((x,n)=>{x.disabled=true;if(O[n]===o[0])x.classList.add('ok');else if(x===b)x.classList.add('no')});wait(()=>++i<t.q.length?ciz():bitir(d,yan),1100)})};ciz()};
const okuma=id=>{const G=get('okuma',[]).filter(x=>x.l===lv).slice(-6);const p=metinSec(id,'Başla düğmesine basınca metin açılır ve süre başlar. İçinden, anlayarak oku. Bitince düğmeye bas; ardından 4 soru gelecek.',(t,p)=>{
  p.innerHTML=`<h2>${esc(t.b)}</h2><p class="how">Hazır olunca başla. Süre metin açılınca işler.</p><button class="btn p" id="b" type="button">Başla</button>`;$('#b').focus();
  $('#b').onclick=()=>{const t0=performance.now();p.innerHTML=`<h2>${esc(t.b)}</h2><div class="par">${t.m.map(m=>`<p style="margin-bottom:.8em">${esc(m)}</p>`).join('')}</div><button class="btn p" id="b" type="button">Okudum, bitti</button>`;p.scrollIntoView({block:'start'});
   $('#b').onclick=()=>{const sn=(performance.now()-t0)/1000,hiz=Math.round(say(t.m.join(' '))/sn*60);
    sorular(t,p,(d,yan)=>{const an=Math.round(d/t.q.length*100),et=Math.round(hiz*an/100),cok=hiz>700;if(!cok)set('okuma',[...get('okuma',[]),{l:lv,h:hiz,a:an}].slice(-60));ses('son');
     p.innerHTML=`<h2>${esc(t.b)}</h2><div class="nums"><div><b>${hiz}</b><span>sözcük / dakika</span></div><div><b>%${an}</b><span>anlama</span></div><div><b>${et}</b><span>anlayarak okuma hızı</span></div></div>
     <p class="par">${cok?'Bu hızda metnin tamamını okumuş olman zor. Bir kez daha, atlamadan dene. Bu sonuç kaydedilmedi.':an<75?'Önce anlamayı yükselt: Aynı metni biraz daha yavaş oku. Hız kendiliğinden gelir.':'Anlaman yerinde. Bir sonraki metinde biraz hızlanmayı deneyebilirsin.'}</p>
     ${yan.length?`<ul class="wr">${yan.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>`:''}<div class="row"><button class="btn p" id="again" type="button">Başka metin oku</button><a class="btn" href="#">Başka egzersiz seç</a></div>`;$('#again').onclick=()=>ac_(id)})}}});
 if(G.length)$('#gc').innerHTML=`<b>Son okumaların</b><ul class="wr">${G.map(g=>`<li>${g.h} sözcük / dakika, anlama %${g.a}</li>`).join('')}</ul>`};

const akis=id=>{let hiz=get('hiz',[0,100,140,180,200][lv]),grup=get('grup',2),mod=get('mod','isaret');
 metinSec(id,'Sözcük grupları senin seçtiğin hızda ilerler. Gözün her grupta bir kez dursun. Amaç sözcük sözcük değil, öbek öbek okumak.',(t,p)=>{let P=t.m.map(m=>m.split(' ')),W=P.flat();
  p.innerHTML=`<h2>${esc(t.b)}</h2><div class="nums"><label class="fld"><span id="hz"></span><input type="range" id="h" min="60" max="500" step="10" value="${hiz}"></label><label class="fld">Kaç sözcük birden?<select class="in" id="gr">${[1,2,3,4].map(n=>`<option ${n==grup?'selected':''}>${n}</option>`).join('')}</select></label><label class="fld">Görünüm<select class="in" id="md"><option value="isaret">Metinde işaretle</option><option value="tek" ${mod==='tek'?'selected':''}>Ekranın ortasında göster</option></select></label></div><div class="row"><button class="btn p" id="b" type="button">Başlat</button><button class="btn" id="sr" type="button">Sorulara geç</button></div><div id="al"></div>`;
  let n=0,tm,cal=false;const hy=()=>$('#hz').textContent=`Hız: ${hiz} sözcük / dakika`;hy();
  const kur=()=>{n=0;$('#al').innerHTML=mod==='tek'?`<div class="stage" id="sg">${esc(t.b)}</div>`:`<div class="par fl">${P.map(q=>'<p style="margin-bottom:.8em">'+q.map(w=>`<span>${esc(w)}</span>`).join(' ')+'</p>').join('')}</div>`};kur();
  const dur=()=>{cal=false;clearTimeout(tm);$('#b')&&($('#b').textContent='Sürdür')};stop.push(()=>clearTimeout(tm));
  // öbek paragraf sonunu aşmaz
  const sinir=()=>{let s=0;for(const q of P){s+=q.length;if(n<s)return s}return s};
  const adim=()=>{if(!cal)return;if(n>=W.length){dur();n=0;$('#b').textContent='Yeniden başlat';$('#sr').classList.add('p');return}const e=Math.min(n+grup,sinir()),k=W.slice(n,e);
   if(mod==='tek')$('#sg').textContent=k.join(' ');else{const S=app.querySelectorAll('.fl span');S.forEach((x,j)=>x.classList.toggle('on',j>=n&&j<e));const r=S[n].getBoundingClientRect();(r.bottom>innerHeight-90||r.top<0)&&S[n].scrollIntoView({block:'center'})}
   n=e;tm=setTimeout(adim,60000/hiz*k.length*(/[.!?]"?$/.test(k.at(-1))?1.35:1))};
  $('#b').onclick=()=>{if(cal)return dur();cal=true;$('#b').textContent='Duraklat';adim()};
  $('#h').oninput=e=>{hiz=+e.target.value;set('hiz',hiz);hy()};$('#gr').onchange=e=>{grup=+e.target.value;set('grup',grup)};$('#md').onchange=e=>{mod=e.target.value;set('mod',mod);dur();$('#b').textContent='Başlat';kur()};
  $('#sr').onclick=()=>{dur();sorular(t,p,(d,yan)=>son(id,d,t.q.length,yan,`<p class="par">${d/t.q.length<.75?'Hızı biraz düşürüp aynı metni yeniden dene.':'Bu hızda anlıyorsun. Hızı 10-20 sözcük artırabilirsin.'}</p>`))}})};

const flas=id=>{const K=mix(V.flas[lv].split(';').map(s=>s.split(',')));let i=0,d=0,ms=700,en=9999;const yan=[],N=10,p=kabuk(id,`<p class="par">Sözcük bir an görünüp kaybolacak. Ne gördüğünü seç. Bildikçe süre kısalır, yanılınca uzar.</p><button class="btn p" id="b" type="button">Başla</button>`);let secF;rakam(b=>secF&&secF(b));
 const tur=()=>{secF=null;const k=K[i%K.length],w=k[Math.random()*4|0];p.innerHTML=`<div class="st"><span>${i+1} / ${N}</span><span>${(ms/1000).toLocaleString('tr',{maximumFractionDigits:2})} sn</span></div><div class="stage" id="sg" aria-hidden="true"><span style="opacity:.35">+</span></div><div id="f" style="min-height:150px"></div>`;
  wait(()=>{$('#sg').textContent=w;wait(()=>{$('#sg').textContent='';const o=mix(k);$('#f').innerHTML=opHTML({},o);const B=[...p.querySelectorAll('.op')];secF=b=>{secF=null;const ok=o[B.indexOf(b)]===w;B.forEach((x,j)=>{x.disabled=true;if(o[j]===w)x.classList.add('ok');else if(x===b)x.classList.add('no')});ses(ok?'ok':'no');if(ok){d++;en=Math.min(en,ms);ms=Math.max(100,Math.round(ms*.78))}else{yan.push([w,'Senin seçtiğin: '+o[B.indexOf(b)]]);ms=Math.min(1200,Math.round(ms*1.3))}
   wait(()=>++i<N?tur():son(id,d,N,yan,en<9999?`<p class="par">En kısa yakaladığın süre: <b>${(en/1000).toLocaleString('tr')} saniye</b></p>`:''),900)};B.forEach(b=>b.onclick=()=>secF&&secF(b))},ms)},900)};$('#b').onclick=tur};

const schulte=id=>{let n=get('sn',4);const p=kabuk(id,'');const kur=()=>{const L=mix(Array.from({length:n*n},(_,i)=>i+1));let s=1,t0=0,hata=0;const r=get('sch',{})[n];
 p.innerHTML=`<p class="par">Gözünü ortaya sabitle, sayıları 1'den ${n*n}'${{3:'a',4:'ya',5:'e',6:'ya'}[n]} kadar sırayla bul ve dokun. Başını oynatma.</p><div class="row"><label class="row"><b>Tablo</b><select class="in" id="nn" style="width:auto">${[3,4,5,6].map(x=>`<option value="${x}" ${x==n?'selected':''}>${x} × ${x}</option>`).join('')}</select></label><b id="hd">Aranan: 1</b><b id="su">0,0 sn</b></div><div class="sch" style="grid-template-columns:repeat(${n},1fr)">${L.map(x=>`<button type="button">${x}</button>`).join('')}</div><div id="f">${r?`Bu tabloda en iyi süren: ${r.toLocaleString('tr')} sn`:''}</div>`;
 $('#nn').onchange=e=>{n=+e.target.value;set('sn',n);temizle();kur()};
 p.querySelectorAll('.sch button').forEach((b,i)=>b.onclick=()=>{if(s>n*n)return;if(L[i]!==s){if(L[i]>s){hata++;ses('no');b.classList.add('no');wait(()=>b.classList.remove('no'),300)}return}
  if(!t0){t0=performance.now();every(()=>{if(s<=n*n)$('#su').textContent=((performance.now()-t0)/1000).toLocaleString('tr',{minimumFractionDigits:1,maximumFractionDigits:1})+' sn'},100)}
  b.classList.add('ok');s++;ses('tik');if(s<=n*n)$('#hd').textContent='Aranan: '+s;else{const sn=Math.round((performance.now()-t0)/100)/10,S=get('sch',{}),y=!S[n]||sn<S[n];if(y){S[n]=sn;set('sch',S)}temizle();ses('son');$('#hd').textContent='Bitti';$('#su').textContent=sn.toLocaleString('tr')+' sn';$('#f').innerHTML=`<div class="fb ok"><b>${sn.toLocaleString('tr')} saniye${y&&r?', yeni rekorun!':''}</b>${hata?hata+' kez yanlış sayıya dokundun.':'Hiç yanlış dokunmadın.'}</div><p style="margin-top:14px"><button class="btn p" id="again" type="button">Yeni tablo</button></p>`;$('#again').onclick=kur;$('#again').focus();soyle('Bitti, '+sn+' saniye')}})};kur()};

const goz=id=>{const Y=[['Sağa sola',a=>[Math.sin(a),0]],['Yukarı aşağı',a=>[0,Math.sin(a)]],['Çapraz',a=>[Math.sin(a),Math.sin(a)]],['Ters çapraz',a=>[Math.sin(a),-Math.sin(a)]],['Daire',a=>[Math.cos(a),Math.sin(a)]],['Sonsuzluk',a=>[Math.sin(a),Math.sin(2*a)]]];
 const p=kabuk(id,`<p class="par">Okumaya başlamadan önce kısa bir ısınma. Başını oynatmadan noktayı yalnızca gözlerinle izle. 6 hareket, toplam 1 dakika. Gözün yorulursa bırak.</p><canvas id="cv" role="img" aria-label="Hareket eden nokta"></canvas><div class="row"><button class="btn p" id="b" type="button">Başlat</button><b id="hr"></b></div><label class="fld">Hız<input type="range" id="h" min="1" max="4" step=".5" value="2"></label>`);
 const c=$('#cv'),x=c.getContext('2d');let r,t=0,a=0,o=0,cal=false;const cz=()=>{const k=devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;if(c.width!==Math.round(w*k)){c.width=Math.round(w*k);c.height=Math.round(h*k)}x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);const [u,v]=Y[Math.min(5,t/10|0)][1](a);x.fillStyle='#b84a6d';x.beginPath();x.arc(w/2+u*(w/2-30),h/2+v*(h/2-30),18,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(w/2+u*(w/2-30),h/2+v*(h/2-30),5,0,7);x.fill()};
 const don=z=>{if(!cal)return;const f=Math.min(.05,(z-o)/1000||0);o=z;const e=t/10|0;t+=f;if((t/10|0)!==e)a=0;a+=f*(+$('#h').value);if(t>=60){cal=false;t=0;a=0;ses('son');$('#hr').textContent='Bitti. Birkaç kez göz kırp ve uzağa bak.';$('#b').textContent='Yeniden başlat';return cz()}$('#hr').textContent=`${Y[t/10|0][0]} · ${Math.ceil(60-t)} sn`;cz();r=requestAnimationFrame(don)};
 $('#b').onclick=()=>{cal=!cal;$('#b').textContent=cal?'Duraklat':'Sürdür';if(cal){o=performance.now();r=requestAnimationFrame(don)}};stop.push(()=>{cal=false;cancelAnimationFrame(r)});cz()};

/* ---------- sınıfta ---------- */
const yaris=id=>{const p=kabuk(id,`<p class="par">Akıllı tahta için hazırlandı. Sırası gelen takım soruyu yanıtlar. Doğru 10 puan. Yanlışta soru sıradaki takıma geçer; o bilirse 5 puan alır.</p>
 <div class="nums"><label class="fld">Takım sayısı<select class="in" id="tn"><option>2</option><option>3</option><option>4</option></select></label><label class="fld">Takım başına soru<select class="in" id="sn"><option>4</option><option selected>5</option><option>6</option><option>8</option></select></label><label class="fld">Süre<select class="in" id="sr"><option value="0">Süresiz</option><option value="20">20 saniye</option><option value="30" selected>30 saniye</option><option value="45">45 saniye</option></select></label></div>
 <div class="nums" id="ta"></div><div><b>Konular</b><div class="row">${[['yazim','Yazım'],['noktalama','Noktalama'],['anlam','Eş ve zıt anlam']].map(([k,a])=>`<label class="chk"><input type="checkbox" value="${k}" checked>${a}</label>`).join('')}</div></div><button class="btn p" id="b" type="button">Yarışmayı başlat</button><p id="uy" role="alert"></p>`);
 const AD=['Kırmızı takım','Mavi takım','Yeşil takım','Sarı takım'];const ta=()=>{const e=[...p.querySelectorAll('#ta input')].map(x=>x.value);$('#ta').innerHTML=AD.slice(0,+$('#tn').value).map((a,i)=>`<label class="fld">${i+1}. takım<input class="in" maxlength="24" value="${esc(e[i]||a)}"></label>`).join('')};ta();$('#tn').onchange=ta;
 $('#b').onclick=()=>{const T=[...p.querySelectorAll('#ta input')].map((x,i)=>({ad:x.value.trim()||AD[i],p:0})),K=[...p.querySelectorAll('.chk input:checked')].map(x=>x.value);if(!K.length)return $('#uy').textContent='En az bir konu seç.';
  const sure=+$('#sr').value,iste=T.length*+$('#sn').value,H=K.map(k=>mix(URET[k]())),Q=[];while(Q.length<iste&&H.some(h=>h.length))for(const h of H)if(h.length&&Q.length<iste)Q.push(h.pop());Q.length-=Q.length%T.length;let i=0;let sec;rakam(b=>sec&&sec(b));
  const tablo=s=>`<div class="teams">${T.map((t,j)=>`<div class="team ${j===s?'on':''}">${esc(t.ad)}<b>${t.p}</b></div>`).join('')}</div>`;
  const ciz=()=>{const q=Q[i],o=mix(q.o);let s=i%T.length,hak=0,kal=sure,bitti=false,iv;
   p.innerHTML=`<div id="tb">${tablo(s)}</div><div class="st"><span>Soru ${i+1} / ${Q.length}</span><span id="sy">${sure?sure+' sn':''}</span></div><p class="q" id="kim"></p><div id="s">${soruHTML(q)}</div>${opHTML(q,o)}<div id="f"></div>`;
   const kim=()=>{$('#tb').innerHTML=tablo(s);$('#kim').innerHTML=`Sıra: <em>${esc(T[s].ad)}</em>${hak?' (5 puanlık)':''}`;soyle('Sıra '+T[s].ad)};kim();
   const B=[...p.querySelectorAll('.op')];const bitir=ok=>{bitti=true;clearInterval(iv);if(ok)T[s].p+=hak?5:10;B.forEach((b,j)=>{b.disabled=true;if(o[j]===q.d)b.classList.add('ok')});if(q.c)$('#s').innerHTML=soruHTML(q,1);$('#tb').innerHTML=tablo(ok?s:-1);$('#f').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${ok?esc(T[s].ad)+' bildi, '+(hak?5:10)+' puan':'Doğrusu: '+esc(q.k?q.d+' ('+ISARET[q.d]+')':q.d)}</b>${esc(q.a)}</div><p style="margin-top:14px"><button class="btn p" id="nx" type="button">${i+1<Q.length?'Sıradaki soru':'Sonucu gör'}</button></p>`;$('#nx').onclick=()=>++i<Q.length?ciz():bitis();$('#nx').focus()};
   const yanlis=()=>{ses('no');if(hak||q.o.length<3)return bitir(false);hak=1;s=(s+1)%T.length;kim();say_()};
   const say_=()=>{clearInterval(iv);if(!sure)return;kal=sure;$('#sy').textContent=kal+' sn';iv=every(()=>{if(--kal<=5&&kal>0)ses('tik');$('#sy').textContent=kal+' sn';if(kal<=0&&!bitti)yanlis()},1000)};say_();
   sec=b=>{if(bitti||b.disabled)return;if(o[B.indexOf(b)]===q.d){ses('ok');bitir(true)}else{b.disabled=true;b.classList.add('no');yanlis()}};B.forEach(b=>b.onclick=()=>sec(b))};
  const bitis=()=>{sec=null;ses('son');const m=Math.max(...T.map(t=>t.p)),k=T.filter(t=>t.p===m);p.innerHTML=`<h2 class="q">${k.length>1?'Berabere: '+k.map(t=>esc(t.ad)).join(' ve '):'Kazanan: <em>'+esc(k[0].ad)+'</em>'}</h2>${tablo(T.indexOf(k[0]))}<div class="row"><button class="btn p" id="again" type="button">Yeni yarışma</button><a class="btn" href="#">Bütün oyunlar</a></div>`;$('#again').onclick=()=>ac_(id)};ciz()}};

const hikaye=id=>{const H=V.hikaye,A={kahraman:'Kahraman',yer:'Yer',zaman:'Zaman',nesne:'Nesne',sorun:'Sorun',gorev:'Görev'},r=k=>H[k][Math.random()*H[k].length|0],D={};
 const p=kabuk(id,`<p class="par">Altı parçayı kullanarak bir hikâye yaz. Beğenmediğin parçayı değiştirebilirsin.</p><div class="dice">${Object.keys(A).map(k=>`<div class="die"><span>${A[k]}</span><b id="d-${k}"></b><button class="btn np" type="button" data-k="${k}">Değiştir</button></div>`).join('')}</div><div class="row np"><button class="btn p" id="hep" type="button">Hepsini değiştir</button><select class="in" id="dk" aria-label="Yazma süresi" style="width:auto"><option value="5">5 dakika</option><option value="10" selected>10 dakika</option><option value="15">15 dakika</option></select><button class="btn" id="sb" type="button">Süreyi başlat</button><b id="sy" class="st"></b></div>
 <label class="fld np">Hikâyen<textarea class="in" id="tx" placeholder="Buraya yazabilir ya da defterini kullanabilirsin."></textarea></label><div class="prt" id="pr"></div><div class="row np"><span id="wc">0 sözcük</span><button class="btn" id="yz" type="button">Yazdır</button></div>`);
 const koy=k=>{let y;do y=r(k);while(y===D[k]);D[k]=y;$('#d-'+k).textContent=y};const hep=()=>Object.keys(A).forEach(koy);hep();$('#hep').onclick=hep;p.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>koy(b.dataset.k));
 $('#tx').value=get('hikaye','');const say2=()=>{$('#wc').textContent=say($('#tx').value)+' sözcük'};say2();$('#tx').oninput=()=>{say2();set('hikaye',$('#tx').value)};
 let iv;$('#sb').onclick=()=>{clearInterval(iv);let s=+$('#dk').value*60;const y=()=>$('#sy').textContent=`${s/60|0}.${String(s%60).padStart(2,'0')}`;y();$('#sb').textContent='Baştan başlat';iv=every(()=>{s--;y();if(s<=0){clearInterval(iv);ses('son');$('#sy').textContent='Süre doldu'}},1000)};
 $('#yz').onclick=()=>{$('#pr').textContent=$('#tx').value;print()}};

const avTablo=L=>{const N=12,HF=[...'ABCÇDEFGHIİKLMNOÖPRSŞTUÜVYZ'];for(let d=0;d<200;d++){const G=Array.from({length:N},()=>Array(N).fill('')),F=new Set;let ok=true;for(const w of [...L].sort((a,b)=>b.length-a.length)){const h=[...buyuk(w)];let k=false;for(let z=0;z<200&&!k;z++){const [dx,dy]=[[1,0],[0,1],[1,1]][Math.random()*3|0],x=Math.random()*(N-dx*(h.length-1))|0,y=Math.random()*(N-dy*(h.length-1))|0;if(h.every((c,i)=>{const g=G[y+dy*i]?.[x+dx*i];return g===''||g===c})){h.forEach((c,i)=>{G[y+dy*i][x+dx*i]=c;F.add((y+dy*i)+'-'+(x+dx*i))});k=true}}if(!k){ok=false;break}}if(ok)return{G:G.map(r=>r.map(c=>c||HF[Math.random()*HF.length|0])),F}}};
const kagit=id=>{const B=[['av','Sözcük avı'],['yazim','Yazım'],['noktalama','Noktalama'],['anlam','Eş ve zıt anlam'],['ata','Atasözü tamamlama']];
 const p=kabuk(id,`<div class="np"><p class="par">Sınıf seviyesini yukarıdan seç. Her basışta yeni sorularla farklı bir kâğıt çıkar. Cevap anahtarı ayrı sayfada basılır.</p><label class="fld" style="margin-top:16px">Başlık<input class="in" id="bs" maxlength="70" value="Türkçe Etkinlik Kâğıdı"></label><div class="row" style="margin-top:12px">${B.map(([k,a])=>`<label class="chk"><input type="checkbox" value="${k}" checked>${a}</label>`).join('')}</div><div class="row" style="margin-top:14px"><button class="btn p" id="yz" type="button">Yazdır ya da PDF kaydet</button><button class="btn" id="yn" type="button">Soruları değiştir</button></div></div><div class="sheet" id="sh"></div>`);
 let X;const uret=()=>{const w=mix(satir('kelime').map(x=>x[0]).filter(x=>x.length<=11&&!x.includes(' '))).slice(0,8);X={w,av:avTablo(w),yazim:mix(URET.yazim()).slice(0,8).map(q=>({...q,o:mix(q.o)})),noktalama:mix(URET.noktalama()).slice(0,6),anlam:mix(URET.anlam()).slice(0,8),ata:mix(satir('atasozu')).slice(0,5).map(([c])=>{const W=c.split(' '),n=Math.ceil(W.length/2);return[W.slice(0,n).join(' '),W.slice(n).join(' ')]})}};
 const yaz=()=>{const S=[...p.querySelectorAll('.chk input:checked')].map(x=>x.value);let h='',a='',n=0;const ek=(t,g,c)=>{n++;h+=`<h3>${n}. ${t}</h3>${g}`;a+=`<h3>${n}. ${t.split(':')[0].split('.')[0]}</h3>${c}`};const tb=f=>`<table>${X.av.G.map((r,y)=>'<tr>'+r.map((c,x)=>`<td class="${f&&X.av.F.has(y+'-'+x)?'f':''}">${c}</td>`).join('')+'</tr>').join('')}</table>`;
  if(S.includes('av'))ek('Sözcükleri tabloda bul. (Soldan sağa, yukarıdan aşağıya ve çapraz)',`<div class="ka">${tb()}<ul>${X.w.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></div>`,`<div class="ka">${tb(1)}</div>`);
  if(S.includes('yazim'))ek('Doğru yazılanın altını çiz.',`<ol class="c2">${X.yazim.map(q=>`<li>${q.o.map(esc).join(' &nbsp;/&nbsp; ')}</li>`).join('')}</ol>`,`<ol class="c2">${X.yazim.map(q=>`<li>${esc(q.d)}</li>`).join('')}</ol>`);
  if(S.includes('noktalama'))ek('Ayraç içindeki boşluğa uygun noktalama işaretini koy.',`<ol>${X.noktalama.map(q=>`<li>${esc(q.c).replace('_','(&nbsp;&nbsp;&nbsp;)')}</li>`).join('')}</ol>`,`<ol class="c2">${X.noktalama.map(q=>`<li>${esc(q.d)} (${ISARET[q.d]})</li>`).join('')}</ol>`);
  if(S.includes('anlam'))ek('İstenen anlamdaki sözcüğü yaz.',`<ol class="c2">${X.anlam.map(q=>`<li>${esc(q.s)} (${q.a.includes(' eş ')?'eş':'zıt'} anlamlısı): ..................</li>`).join('')}</ol>`,`<ol class="c2">${X.anlam.map(q=>`<li>${esc(q.d)}</li>`).join('')}</ol>`);
  if(S.includes('ata'))ek('Atasözlerini tamamla.',`<ol>${X.ata.map(q=>`<li>${esc(q[0])} ........................................</li>`).join('')}</ol>`,`<ol>${X.ata.map(q=>`<li>${esc(q.join(' '))}</li>`).join('')}</ol>`);
  $('#sh').innerHTML=n?`<h2>${esc($('#bs').value)}</h2><div class="id"><span>Adı soyadı:</span><span>Sınıfı / No:</span><span>Tarih:</span></div>${h}<div class="key"><h2>Cevap anahtarı</h2>${a}</div>`:'<p>En az bir bölüm seç.</p>'};
 uret();yaz();p.querySelectorAll('.np input').forEach(x=>x.oninput=yaz);$('#yn').onclick=()=>{uret();yaz()};$('#yz').onclick=()=>print()};

/* ---------- liste ---------- */
const OYUN={
 yazim:{ad:'Yazım dedektifi',a:'İki yazımdan doğru olanı bul, kuralını öğren.',r:'#e8cfa6',v:'herkes<br><s>herkez</s>',f:i=>test(i,URET.yazim())},
 noktalama:{ad:'Noktayı koy',a:'Cümledeki boşluğa gelecek işareti seç.',r:'#f8e3ea',v:'Geliyor musun<mark>?</mark>',f:i=>test(i,URET.noktalama())},
 anlam:{ad:'Eş mi, zıt mı?',a:'Sözcüğün eş ya da zıt anlamlısını yakala.',r:'#cfe3ef',v:'cesur<br><small>yürekli · korkak</small>',f:i=>test(i,URET.anlam())},
 avci:{ad:'Sözcük avcısı',a:'Cümledeki isim, sıfat, zarf ve ötekileri bul.',r:'#dff0e2',v:'<span><mark>Küçük</mark> kedi uyudu.</span>',f:avci},
 atasozu:{ad:'Atasözü kur',a:'Karışık sözcükleri sıraya koy.',r:'#f6e7d3',v:'<span><u>göl</u><u>damlaya</u><u>olur</u></span>',f:atasozu},
 kelime:{ad:'Hangi sözcük?',a:'İpucunu oku, harfleri tahmin et.',r:'#e0dcec',v:'P U S _ L _',f:kelime},
 paragraf:{ad:'Kanıtı bul',a:'Kısa paragrafı oku. Doğru yanıtın kanıtını metinde gör.',r:'#e8cfa6',v:'<small>“Dil, <mark>kullanıldıkça gelişir.</mark>”</small>',f:i=>test(i,URET.paragraf())},
 okuma:{ad:'Okuma hızını ölç',a:'Metni oku, 4 soruyu yanıtla. Hızını ve anlamanı birlikte gör.',r:'#cfe3ef',v:'142<br><small>sözcük / dakika</small>',f:okuma},
 akis:{ad:'Öbek öbek oku',a:'Sözcük grupları seçtiğin hızda ilerler, gözün takip eder.',r:'#f6e7d3',v:'<small>Bir arı <mark>güzel bir çiçek</mark> tarlası</small>',f:akis},
 flas:{ad:'Göz açıp kapayınca',a:'Bir an görünen sözcüğü benzerlerinden ayır.',r:'#f8e3ea',v:'<span>kuzu <span style="opacity:.3">kutu kuru</span></span>',f:flas},
 schulte:{ad:'Sayı tablosu',a:'Sayıları sırayla bul, görme alanını çalıştır.',r:'#dff0e2',v:'<div class="mg"><i>7</i><i>2</i><i>5</i><i>1</i><i>4</i><i>8</i><i>3</i><i>6</i></div>',f:schulte,duz:1},
 goz:{ad:'Göz ısınması',a:'Okumadan önce noktayı gözlerinle izle. 1 dakika.',r:'#e0dcec',v:'<svg width="150" height="70" viewBox="0 0 150 70" aria-hidden="true"><path d="M75 35C95 5 140 5 140 35S95 65 75 35 10 5 10 35 55 65 75 35Z" fill="none" stroke="#5d7894" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/><circle cx="128" cy="15" r="10" fill="#b84a6d"/></svg>',f:goz,duz:1},
 yaris:{ad:'Takım yarışması',a:'2-4 takım, sırayla soru. Akıllı tahta için.',r:'#ffd0de',v:'<span><u>Kırmızı 30</u><u>Mavi 25</u></span>',f:yaris},
 hikaye:{ad:'Hikâye çarkı',a:'Kahraman, yer, nesne ve sorun gelsin; sen yaz.',r:'#e8cfa6',v:'<small>Uykusu gelmeyen bir baykuş…</small>',f:hikaye,duz:1},
 kagit:{ad:'Etkinlik kâğıdı',a:'Soruları seç, cevap anahtarıyla birlikte yazdır.',r:'#cfe3ef',v:'<span><u>A4</u><u>+ cevaplar</u></span>',f:kagit}
};
const kart=id=>{const o=OYUN[id],b=best[id+lv];return `<a class="card" href="#${id}"><div class="pv" style="background:${o.r}" aria-hidden="true"><div>${o.v}</div></div><div><h3>${o.ad}</h3><p>${o.a}</p>${b?`<p class="best">En iyi sonucun: %${b}</p>`:''}</div></a>`};
const ana=()=>{document.title='Türkçe oyunları ve hızlı okuma · Açılın Ben Öğretmenim';
 const bol=(h,a,L)=>`<section class="sec"><div class="w"><h2>${h}</h2><p>${a}</p><div class="cards">${L.map(kart).join('')}</div></div></section>`;
 app.innerHTML=`<div class="hero"><div class="w"><div class="t"><h1 tabindex="-1">Türkçe oyun alanı</h1><p>Yazım, noktalama, paragraf oyunları ve hızlı okuma egzersizleri. Evde tek başına, sınıfta hep birlikte.</p><fieldset class="lv"><legend>Sınıfını seç</legend><div class="seg">${LV.map((x,i)=>`<button type="button" data-lv="${i+1}" aria-pressed="${lv==i+1}">${x}</button>`).join('')}</div></fieldset></div><img src="img/det.webp" alt="" width="330" height="412"></div></div>`
 +bol('Oyunlar','Yanlış yaptığında doğrusunu ve kuralını hemen görürsün.',['yazim','noktalama','anlam','avci','atasozu','kelime','paragraf'])
 +bol('Hızlı okuma','Hız, anladığın sürece işe yarar. Bu yüzden ölçümde anlama soruları da var.',['okuma','akis','flas','schulte','goz'])
 +bol('Sınıfta birlikte','Öğretmenler için: tahtaya yansıt ya da yazdırıp dağıt.',['yaris','hikaye','kagit'])};
const ac_=id=>{temizle();const o=OYUN[id];document.title=o.ad+' · Türkçe oyun alanı';o.f(id)};
let simdi='';
const yol=()=>{temizle();const m=location.hash.slice(1).match(/^([a-z]+)(?:-([1-4]))?$/);if(m&&m[2]){lv=+m[2];set('lv',lv)}simdi=m&&OYUN[m[1]]?m[1]:'';simdi?ac_(simdi):ana();scrollTo(0,0)};
addEventListener('hashchange',()=>{yol();$('h1')?.focus({preventScroll:true})});
document.addEventListener('click',e=>{const b=e.target.closest('[data-lv]');if(!b)return;lv=+b.dataset.lv;set('lv',lv);if(simdi){history.replaceState(null,'','#'+simdi);ac_(simdi)}else{const y=scrollY;ana();scrollTo(0,y)}$(`[data-lv="${lv}"]`)?.focus({preventScroll:true})});
const sb=()=>{$('#snd').textContent=snd?'Ses açık':'Ses kapalı';$('#snd').setAttribute('aria-pressed',snd)};sb();$('#snd').onclick=()=>{snd=!snd;set('snd',snd);sb()};
if(!document.documentElement.requestFullscreen)$('#full').hidden=true;$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.addEventListener('fullscreenchange',()=>{$('#full').textContent=document.fullscreenElement?'Küçült':'Tam ekran'});
yol();
}
