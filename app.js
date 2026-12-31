{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-3);
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const pd=s=>{const[y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const addDays=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return ymd(d)};
const monday=s=>{const d=pd(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return ymd(d)};
const diffDays=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const today=()=>ymd(new Date());
const GUN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
const GK=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const fmtD=s=>{const d=pd(s);return `${d.getDate()} ${AY[d.getMonth()]}`};
const n1=x=>(Math.round(x*100)/100).toLocaleString('tr-TR',{maximumFractionDigits:2});
const net=(d,y,c=4)=>(+d||0)-(+y||0)/c;
const hsh=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};

const TYT=[["Türkçe",40],["Tarih",5],["Coğrafya",5],["Felsefe",5],["Din Kültürü",5],["Matematik",30],["Geometri",10],["Fizik",7],["Kimya",7],["Biyoloji",6]];
const AYT={SAY:[["Matematik",30],["Geometri",10],["Fizik",14],["Kimya",13],["Biyoloji",13]],
EA:[["Matematik",30],["Geometri",10],["Edebiyat",24],["Tarih-1",10],["Coğrafya-1",6]],
"SÖZ":[["Edebiyat",24],["Tarih-1",10],["Coğrafya-1",6],["Tarih-2",11],["Coğrafya-2",11],["Felsefe Grubu",12],["Din Kültürü",6]],
"DİL":[["Yabancı Dil",80]]};
const ALAN={SAY:'Sayısal',EA:'Eşit ağırlık','SÖZ':'Sözel','DİL':'Dil'};
const sp=s=>s.split('|');
const KONU={
"TYT Türkçe":sp("Sözcükte Anlam|Cümlede Anlam|Paragrafta Anlam|Paragrafta Yapı|Ses Bilgisi|Yazım Kuralları|Noktalama İşaretleri|Sözcükte Yapı|İsimler|Sıfatlar|Zamirler|Zarflar|Edat-Bağlaç-Ünlem|Fiiller ve Ek Fiil|Fiilimsiler|Fiilde Çatı|Cümlenin Ögeleri|Cümle Türleri|Anlatım Bozukluğu"),
"TYT Matematik":sp("Temel Kavramlar|Sayı Basamakları|Bölme ve Bölünebilme|EBOB-EKOK|Rasyonel Sayılar|Basit Eşitsizlikler|Mutlak Değer|Üslü Sayılar|Köklü Sayılar|Çarpanlara Ayırma|Oran-Orantı|Denklem Çözme|Sayı Problemleri|Kesir Problemleri|Yaş Problemleri|Yüzde-Kâr-Zarar|Karışım Problemleri|Hareket Problemleri|İşçi-Havuz Problemleri|Grafik Problemleri|Kümeler|Mantık|Fonksiyonlar|Polinomlar|Permütasyon-Kombinasyon|Olasılık|Veri ve İstatistik"),
"TYT Geometri":sp("Doğruda ve Üçgende Açılar|Dik Üçgen|İkizkenar ve Eşkenar Üçgen|Üçgende Alan|Açıortay ve Kenarortay|Üçgende Benzerlik|Çokgenler|Dörtgenler|Yamuk|Paralelkenar|Eşkenar Dörtgen ve Deltoid|Dikdörtgen ve Kare|Çember ve Daire|Analitik Geometri|Katı Cisimler"),
"TYT Fizik":sp("Fizik Bilimine Giriş|Madde ve Özellikleri|Basınç|Kaldırma Kuvveti|Isı, Sıcaklık ve Genleşme|Hareket ve Kuvvet|Dinamik|İş, Güç ve Enerji|Elektrostatik|Elektrik ve Manyetizma|Dalgalar|Optik"),
"TYT Kimya":sp("Kimya Bilimi|Atom ve Periyodik Sistem|Kimyasal Türler Arası Etkileşimler|Maddenin Halleri|Doğa ve Kimya|Kimyanın Temel Kanunları|Mol Kavramı|Kimyasal Tepkimeler|Karışımlar|Asitler, Bazlar ve Tuzlar|Kimya Her Yerde"),
"TYT Biyoloji":sp("Canlıların Ortak Özellikleri|Canlıların Temel Bileşenleri|Hücre ve Organeller|Madde Geçişleri|Canlıların Sınıflandırılması|Hücre Bölünmeleri|Kalıtım|Ekosistem Ekolojisi|Güncel Çevre Sorunları"),
"TYT Tarih":sp("Tarih ve Zaman|İlk Çağ Uygarlıkları|İlk Türk Devletleri|İslam Tarihi|Türk-İslam Devletleri|Osmanlı Kuruluş|Osmanlı Yükselme|Osmanlı Kültür ve Medeniyet|Değişim Çağında Osmanlı|Yeni ve Yakın Çağda Avrupa|20. Yüzyıl Başında Osmanlı|Milli Mücadele|Atatürk İlke ve İnkılapları"),
"TYT Coğrafya":sp("Doğa ve İnsan|Dünya'nın Şekli ve Hareketleri|Harita Bilgisi|İklim Bilgisi|Yerin Şekillenmesi|Nüfus|Göç|Yerleşme|Ekonomik Faaliyetler|Bölgeler|Doğal Afetler"),
"TYT Felsefe":sp("Felsefeye Giriş|Bilgi Felsefesi|Varlık Felsefesi|Ahlak Felsefesi|Sanat Felsefesi|Din Felsefesi|Siyaset Felsefesi|Bilim Felsefesi"),
"TYT Din Kültürü":sp("Bilgi ve İnanç|İslam ve İbadet|Ahlak ve Değerler|Hz. Muhammed|Vahiy ve Akıl|İslam Düşüncesinde Yorumlar"),
"AYT Matematik":sp("Fonksiyonlar|Polinomlar|İkinci Dereceden Denklemler|Karmaşık Sayılar|Parabol|Eşitsizlikler|Logaritma|Diziler|Trigonometri|Limit ve Süreklilik|Türev|İntegral|Permütasyon-Kombinasyon-Binom|Olasılık"),
"AYT Geometri":sp("Üçgenler|Çokgenler ve Dörtgenler|Çember ve Daire|Doğrunun Analitiği|Dönüşüm Geometrisi|Çemberin Analitiği|Katı Cisimler"),
"AYT Fizik":sp("Vektörler|Bağıl Hareket|Newton Yasaları|Bir ve İki Boyutta Hareket|Enerji ve Hareket|İtme ve Momentum|Tork ve Denge|Kütle Merkezi|Basit Makineler|Elektrik Alan ve Potansiyel|Manyetizma ve İndüksiyon|Alternatif Akım ve Transformatör|Çembersel Hareket|Basit Harmonik Hareket|Dalga Mekaniği|Atom Fiziği|Modern Fizik|Modern Fiziğin Uygulamaları"),
"AYT Kimya":sp("Modern Atom Teorisi|Gazlar|Sıvı Çözeltiler|Tepkimelerde Enerji|Tepkime Hızı|Kimyasal Denge|Asit-Baz Dengesi|Çözünürlük Dengesi|Elektrokimya|Organik Kimyaya Giriş|Hidrokarbonlar|Fonksiyonel Gruplar|Enerji Kaynakları"),
"AYT Biyoloji":sp("Sinir Sistemi|Endokrin Sistem|Duyu Organları|Destek ve Hareket|Sindirim|Dolaşım ve Bağışıklık|Solunum|Boşaltım|Üreme ve Gelişme|Genden Proteine|Fotosentez ve Kemosentez|Hücresel Solunum|Bitki Biyolojisi|Komünite ve Popülasyon Ekolojisi"),
"AYT Edebiyat":sp("Anlam Bilgisi|Şiir Bilgisi|Edebi Sanatlar|Metin Türleri|İslamiyet Öncesi Türk Edebiyatı|Geçiş Dönemi|Halk Edebiyatı|Divan Edebiyatı|Tanzimat Edebiyatı|Servet-i Fünun|Fecr-i Ati|Milli Edebiyat|Cumhuriyet Dönemi Şiiri|Cumhuriyet Dönemi Roman ve Hikâye|Tiyatro|Edebi Akımlar|Dünya Edebiyatı"),
"AYT Tarih-1":sp("Tarih ve Zaman|İlk ve Orta Çağ|İlk Türk Devletleri|İslam Tarihi|Türk-İslam Devletleri|Türkiye Selçukluları|Osmanlı Siyaseti|Osmanlı Kültür ve Medeniyet|Değişim Çağı|Uluslararası İlişkiler|Milli Mücadele|Atatürkçülük ve İnkılaplar"),
"AYT Coğrafya-1":sp("Ekosistem|Nüfus Politikaları|Türkiye'de Nüfus ve Yerleşme|Ekonomik Faaliyetler|Türkiye Ekonomisi|Bölgeler ve Ülkeler|Çevre ve Toplum|Doğal Afetler"),
"AYT Tarih-2":sp("Osmanlı Duraklama ve Gerileme|20. Yüzyıl Başında Dünya|I. Dünya Savaşı|Milli Mücadele|Atatürk Dönemi|II. Dünya Savaşı|Soğuk Savaş|Yumuşama Dönemi|Küreselleşen Dünya"),
"AYT Coğrafya-2":sp("Doğal Sistemler|Beşeri Sistemler|Küresel Ortam|Bölgeler ve Ülkeler|Türkiye'nin Jeopolitiği|Çevre ve Toplum"),
"AYT Felsefe Grubu":sp("Felsefe Tarihi|Mantığa Giriş|Klasik Mantık|Sembolik Mantık|Psikolojiye Giriş|Psikolojinin Temel Süreçleri|Öğrenme, Bellek, Düşünme|Ruh Sağlığı|Sosyolojiye Giriş|Birey ve Toplum|Toplumsal Yapı|Toplumsal Değişme|Toplumsal Kurumlar"),
"AYT Din Kültürü":sp("Dünya ve Ahiret|Kur'an'a Göre Hz. Muhammed|Kur'an'da Bazı Kavramlar|İnançla İlgili Meseleler|Yahudilik ve Hristiyanlık|İslam ve Bilim|Anadolu'da İslam|Tasavvufi Yorumlar|Güncel Dini Meseleler|Hint ve Çin Dinleri"),
"LGS Türkçe":sp("Fiilimsiler|Cümlenin Ögeleri|Sözcükte Anlam|Cümlede Anlam|Paragrafta Anlam|Cümle Türleri|Fiilde Çatı|Yazım Kuralları|Noktalama İşaretleri|Metin Türleri|Söz Sanatları|Anlatım Bozukluğu|Sözel Mantık ve Görsel Okuma"),
"LGS Matematik":sp("Çarpanlar ve Katlar|Üslü İfadeler|Kareköklü İfadeler|Veri Analizi|Basit Olayların Olma Olasılığı|Cebirsel İfadeler ve Özdeşlikler|Doğrusal Denklemler|Eşitsizlikler|Üçgenler|Eşlik ve Benzerlik|Dönüşüm Geometrisi|Geometrik Cisimler"),
"LGS Fen Bilimleri":sp("Mevsimler ve İklim|DNA ve Genetik Kod|Basınç|Madde ve Endüstri|Basit Makineler|Enerji Dönüşümleri ve Çevre Bilimi|Elektrik Yükleri ve Elektrik Enerjisi"),
"LGS T.C. İnkılap Tarihi":sp("Bir Kahraman Doğuyor|Milli Uyanış|Ya İstiklal Ya Ölüm|Atatürkçülük ve Çağdaşlaşan Türkiye|Demokratikleşme Çabaları|Atatürk Dönemi Dış Politika|Atatürk'ün Ölümü ve Sonrası"),
"LGS Din Kültürü":sp("Kader İnancı|Zekât ve Sadaka|Din ve Hayat|Hz. Muhammed'in Örnekliği|Kur'an-ı Kerim ve Özellikleri"),
"LGS Yabancı Dil":sp("Friendship|Teen Life|In the Kitchen|On the Phone|The Internet|Adventures|Tourism|Chores|Science|Natural Forces"),
"AYT Yabancı Dil":sp("Kelime Bilgisi|Dil Bilgisi|Cloze Test|Cümle Tamamlama|Çeviri (İng-Tr)|Çeviri (Tr-İng)|Paragraf|Diyalog Tamamlama|Anlamca Yakın Cümle|Anlam Bütünlüğünü Bozan Cümle")};
const HATA=[['bilgi','Bilgi eksiği'],['dikkat','Dikkatsizlik'],['sure','Süre yetmedi'],['yorum','Soruyu yanlış yorumlama']];
const TEKRAR=[1,7,21,45];
const LGSD=[["Türkçe",20],["Matematik",20],["Fen Bilimleri",20],["T.C. İnkılap Tarihi",10],["Din Kültürü",10],["Yabancı Dil",10]];
const OKD=[["Türkçe",20],["Matematik",20],["Fen Bilimleri",20],["Sosyal Bilgiler",10],["İngilizce",10],["Din Kültürü",10]];
const SNV={YKS:'YKS koçluğu',LGS:'LGS koçluğu',OKUL:'Ders ve ödev koçluğu'};
const snv=p=>(p||cur()||{}).sinav||'YKS';
const turler=p=>{const s=snv(p);return s==='LGS'?['LGS']:s==='OKUL'?['DNM']:['TYT','AYT']};
const TURAD={TYT:'TYT',AYT:'AYT',LGS:'LGS',DNM:'Deneme'};
const cz=t=>(t==='TYT'||t==='AYT')?4:3;
const kpre=t=>t==='DNM'?'Okul':t;
const dersOf=(tur,alan)=>tur==='TYT'?TYT:tur==='LGS'?LGSD:tur==='DNM'?OKD:(AYT[alan]||AYT.SAY);
const dersKeys=alan=>{const s=snv();if(s==='LGS')return LGSD.map(x=>'LGS '+x[0]);if(s==='OKUL')return OKD.map(x=>'Okul '+x[0]);return[...TYT.map(x=>'TYT '+x[0]),...(AYT[alan]||AYT.SAY).map(x=>'AYT '+x[0])]};
const dersList=alan=>[...dersKeys(alan),'Diğer'];
const qCount=key=>{const[t,...r]=key.split(' ');const d=r.join(' ');const L=t==='TYT'?TYT:t==='LGS'?LGSD:t==='Okul'?OKD:Object.values(AYT).flat();const f=L.find(x=>x[0]===d);return f?f[1]:6};
const KT=['Konu Anlatım','Soru Bankası','Fasikül','Deneme Kitabı','Video Ders'];
const TUR={konu:'Konu çalışma',soru:'Soru çözümü',deneme:'Deneme',analiz:'Analiz',tekrar:'Tekrar',video:'Video ders',diger:'Diğer'};

const S={db:null,ready:false,offline:false,students:[],sid:null,books:[],exams:[],plans:{},goals:[],konu:{},meets:[],tab:'ozet',day:today(),unsubs:[],examTur:'TYT',ai:'',aiBusy:false,mail:'gunluk',to:'ogrenci',arm:'',addTask:false,pending:false,open:new Set(),mode:'koc',sel:new Set(),bulk:false,kf:'hepsi',lock:null};
try{S.mode=localStorage.getItem('yks_mode')||'koc';S.sid=localStorage.getItem('yks_sid')}catch(e){}
try{const h=location.hash.slice(1);if(/^[a-z]+$/.test(h))S.tab=h}catch(e){}

const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',2600)};
const Q={};
function put(path,obj){if(!S.db)return;const r=(Q[path]||Promise.resolve()).then(()=>S.db.doc(path).set(JSON.parse(JSON.stringify(obj)))).catch(e=>toast('Kaydedilemedi: '+(e?.message||e)));Q[path]=r;return r}
function del(path){if(!S.db)return;const r=(Q[path]||Promise.resolve()).then(()=>S.db.doc(path).delete()).catch(e=>toast('Silinemedi: '+(e?.message||e)));Q[path]=r;return r}
const cur=()=>S.students.find(s=>s.id===S.sid);
const base=()=>`ogrenciler/${S.sid}`;
const upsert=(arr,o)=>{const i=arr.findIndex(x=>x.id===o.id);if(i<0)arr.push(o);else arr[i]=o};
function saveStudent(p){upsert(S.students,p);put(`ogrenciler/${p.id}`,p)}
function saveBook(b){upsert(S.books,b);put(`${base()}/kitaplar/${b.id}`,b)}
function bookUpto(bk,upto){const td=today();const U=(bk.uniteler||[]).map((u,k)=>{const on=k<=upto;return on===!!u.ok?u:{...u,ok:on,tarih:on?td:''}});saveBook({...bk,uniteler:U});const kl=konuList(bk.ders);U.forEach((u,k)=>{if(k>upto)return;const km=kl.find(x=>x.toLocaleLowerCase('tr')===String(u.ad).toLocaleLowerCase('tr'));if(km&&(kget(bk.ders,km).durum||0)<2)kSet(bk.ders,km,2)})}
function saveExam(e){upsert(S.exams,e);put(`${base()}/denemeler/${e.id}`,e)}
function saveGoal(g){upsert(S.goals,g);put(`${base()}/hedefler/${g.id}`,g)}
function saveMeet(g){upsert(S.meets,g);put(`${base()}/gorusmeler/${g.id}`,g)}
function savePlan(date,gorevler){const o={...(S.plans[date]||{}),id:date,tarih:date,gorevler};S.plans[date]=o;put(`${base()}/plan/${date}`,o)}

/* ---------- konu takibi ---------- */
const kkey=(d,k)=>d+'|'+k;
const konuList=d=>[...(KONU[d]||[]),...((cur()?.ekKonular||{})[d]||[])];
const kget=(d,k)=>S.konu[kkey(d,k)]||{ders:d,konu:k,durum:0};
function ksave(o){o.id='k'+hsh(kkey(o.ders,o.konu));S.konu[kkey(o.ders,o.konu)]=o;put(`${base()}/konular/${o.id}`,o)}
function kSet(d,k,durum,date=today()){const o={...kget(d,k),durum};if(durum>=2){if(!o.bitis){o.bitis=date;o.t=0;o.sonraki=addDays(date,TEKRAR[0])}}else{o.bitis='';o.t=0;o.sonraki='';o.tekrarlar=[]}ksave(o)}
function kTekrar(d,k,date=today()){const o={...kget(d,k)};if((o.durum||0)<2){o.durum=2;o.bitis=date;o.t=0}o.t=(o.t||0)+1;o.tekrarlar=[...(o.tekrarlar||[]),date];if(o.t>=TEKRAR.length){o.durum=3;o.sonraki=''}else{o.durum=2;o.sonraki=addDays(date,TEKRAR[o.t])}ksave(o)}
const dueList=date=>Object.values(S.konu).filter(o=>o.durum>=2&&o.sonraki&&o.sonraki<=date).sort((a,b)=>a.sonraki.localeCompare(b.sonraki));
function konuStats(){const p=cur()||{};let tot=0,bit=0,cal=0,eks=0;for(const d of dersKeys(p.alan))for(const k of konuList(d)){tot++;const o=kget(d,k);const s=o.durum||0;if(s>=2)bit++;else if(s===1)cal++;if(o.eksik)eks++}return{tot,bit,cal,eks}}

/* ---------- veri bağlantısı (Supabase) ---------- */
function soft(){const a=document.activeElement;if(a&&$('#view').contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)){S.pending=true;return}render()}
addEventListener('focusout',()=>setTimeout(()=>{if(S.pending){const a=document.activeElement;if(!(a&&$('#view').contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))){S.pending=false;render()}}},50));
const mapDocs=s=>s.docs.map(d=>{const v={...d.data()};v.id=v.id||d.id;return v});
function sub(path,fn){const u=S.db.collection(path).onSnapshot(s=>fn(mapDocs(s)),e=>toast('Veri okunamadı: '+(e?.message||e)));if(typeof u==='function')S.unsubs.push(u)}
function pickStudent(id){
 S.sid=id;if(!S.lock)try{localStorage.setItem('yks_sid',id||'')}catch(e){}
 S.unsubs.forEach(u=>{try{u()}catch(e){}});S.unsubs=[];
 S.books=[];S.exams=[];S.plans={};S.goals=[];S.konu={};S.meets=[];S.oyun=null;S.wrot=0;S.yanlis=[];S.hb=[];S.ynew=null;S.karne=[];S.gun=[];S.gnew=[];S.rutin={};
 if(S.db&&id){
  sub(`${base()}/rutin`,a=>{S.rutin={};a.forEach(x=>S.rutin[x.id]=x);soft()});
  sub(`${base()}/gunluk`,a=>{S.gun=a.filter(x=>!x.silindi).sort((x,y)=>(y.tarih+y.saat).localeCompare(x.tarih+x.saat));soft()});
  sub(`${base()}/karne`,a=>{S.karne=a.sort((x,y)=>(y.tarih||'').localeCompare(x.tarih||''));soft()});
  sub(`${base()}/kitaplar`,a=>{S.books=a.sort((x,y)=>(x.sira||0)-(y.sira||0));soft()});
  sub(`${base()}/denemeler`,a=>{S.exams=a;soft()});
  sub(`${base()}/plan`,a=>{S.plans=Object.fromEntries(a.map(p=>[p.id,p]));soft()});
  sub(`${base()}/hedefler`,a=>{S.goals=a;soft()});
  sub(`${base()}/konular`,a=>{S.konu=Object.fromEntries(a.map(o=>[kkey(o.ders,o.konu),o]));soft()});
  sub(`${base()}/yanlis`,a=>{S.yanlis=a.filter(x=>!x.silindi);soft()});
  sub(`${base()}/hedefbolum`,a=>{S.hb=a;soft()});
  sub(`${base()}/oyun`,a=>{S.oyun=a.find(x=>x.id==='durum')||null;soft()});
  if(S.role==='koc')sub(`${base()}/gorusmeler`,a=>{S.meets=a;soft()});
 }
 render();
}

const CFG=window.YKS_CONFIG||{};
const RECOVERY=/type=recovery/.test(location.hash);
const sb=(window.supabase&&CFG.supabaseUrl&&/^https:\/\//.test(CFG.supabaseUrl)&&CFG.supabaseKey&&!/BURAYA/.test(CFG.supabaseKey))?window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}}):null;
const SITE=location.origin+location.pathname.replace(/index\.html$/,'');
const clean=o=>{const c={};for(const k in o)if(k[0]!=='_')c[k]=o[k];return c};
function makeDb(uid){
 return{
  doc(path){const a=path.split('/');return{
   async set(obj){const r=a.length===2?await sb.from('students').upsert({id:a[1],coach_id:uid,data:clean(obj)}):await sb.from('docs').upsert({student_id:a[1],kind:a[2],id:a[3],data:obj,updated_at:new Date().toISOString()});if(r.error)throw r.error},
   async delete(){const r=a.length===2?await sb.from('students').delete().eq('id',a[1]):await sb.from('docs').delete().match({student_id:a[1],kind:a[2],id:a[3]});if(r.error)throw r.error}}},
  collection(path){const a=path.split('/');return{onSnapshot(cb,err){
   let alive=true,t=0;
   const load=async()=>{const q=a.length===1?sb.from('students').select('id,data,user_id,email,coach_id').order('created_at'):sb.from('docs').select('id,data').eq('student_id',a[1]).eq('kind',a[2]);
    const{data,error}=await q;if(!alive)return;if(error){err&&err(error);return}
    cb({docs:data.map(r=>{const v=a.length===1?{...r.data,id:r.id,_bagli:!!r.user_id}:{...r.data,id:r.id};return{id:r.id,data:()=>v}})})};
   load();
   const ch=sb.channel('c'+Math.random().toString(36).slice(2)).on('postgres_changes',a.length===1?{event:'*',schema:'public',table:'students'}:{event:'*',schema:'public',table:'docs',filter:`student_id=eq.${a[1]}`},pl=>{const k=pl.new?.kind||pl.old?.kind;if(a.length===3&&k&&k!==a[2])return;clearTimeout(t);t=setTimeout(load,300)}).subscribe();
   const vis=()=>{if(document.visibilityState==='visible')load()};document.addEventListener('visibilitychange',vis);
   return()=>{alive=false;clearTimeout(t);sb.removeChannel(ch);document.removeEventListener('visibilitychange',vis)}}}}
 };
}

/* ---------- giriş ---------- */
S.auth='';S.authMsg='';
const OTP=(()=>{try{if(/[?&]o=1(&|$)/.test(location.search))localStorage.setItem('yks_o','1');return localStorage.getItem('yks_o')==='1'}catch(e){return /[?&]o=1(&|$)/.test(location.search)}})();
function showAuth(m,msg=''){if(m==='login'&&OTP)m='otp';S.auth=m;S.authMsg=msg;$('#app').hidden=true;$('#auth').hidden=false;renderAuth()}
function renderAuth(){
 const m=S.auth;const box=$('#authBox');
 const al=$('#auth .alink');if(al)al.hidden=m==='otp';
 const t={otp:'Öğrenci girişi',login:'Giriş yap',signup:'Hesap oluştur',forgot:'Şifremi unuttum',newpass:'Yeni şifre belirle',setup:'Kurulum tamamlanmadı'}[m];
 let h=`<h2>${t}</h2>`;
 if(m==='setup')h+=`<p>config.js dosyasına Supabase adresi ve anahtarı girilmemiş. Kurulum rehberindeki 3. adımı tamamlayın.</p>`;
 else{
  if(m==='login')h+=`<p class="muted">Koçunuzun size verdiği e-posta adresiyle girin.</p>`;
  if(m==='signup')h+=`<p class="muted">Öğrenciyseniz koçunuzun sisteme yazdığı e-postayla kayıt olun; hesabınız otomatik bağlanır.</p>`;
  if(m==='otp')h+=`<p class="muted">E-posta adresini yaz, giriş bağlantısı gönderelim. Şifre gerekmez. E-postadaki bağlantıya bu cihazda dokun.</p>`;
  h+=`<form id="authForm" class="grid" style="gap:12px;margin-top:14px">`;
  if(m!=='newpass')h+=`<label>E-posta<input id="auE" type="email" autocomplete="email" required value="${esc(S.lastEmail||'')}"></label>`;
  if(m!=='forgot'&&m!=='otp')h+=`<label>${m==='login'?'Şifre':'Şifre (en az 6 karakter)'}<input id="auP" type="password" autocomplete="${m==='login'?'current-password':'new-password'}" minlength="6" required></label>`;
  h+=`<button class="btn p" type="submit">${{otp:'Giriş bağlantısı gönder',login:'Giriş yap',signup:'Kayıt ol',forgot:'Sıfırlama bağlantısı gönder',newpass:'Şifreyi kaydet'}[m]}</button></form>`;
  if(S.authMsg)h+=`<p class="amsg">${esc(S.authMsg)}</p>`;
  h+=`<div class="row" style="margin-top:14px;justify-content:space-between">`+(m==='otp'?'':m==='login'?`<button class="btn x s" data-a="au" data-v="signup">Hesap oluştur</button><button class="btn x s" data-a="au" data-v="forgot">Şifremi unuttum</button>`:m==='newpass'?'':`<button class="btn x s" data-a="au" data-v="login">‹ Girişe dön</button>`)+`</div>`;
 }
 box.innerHTML=h;
}
const trErr=e=>{const m=String(e?.message||e);return /Invalid login/i.test(m)?'E-posta veya şifre hatalı.':/not confirmed/i.test(m)?'E-postanızı henüz onaylamadınız. Gelen kutunuzdaki bağlantıya dokunun.':/already registered|already been registered/i.test(m)?'Bu e-postayla zaten hesap var. Giriş yapın.':/at least 6/i.test(m)?'Şifre en az 6 karakter olmalı.':/rate limit/i.test(m)?'Çok fazla deneme yapıldı, biraz sonra tekrar deneyin.':m};
document.addEventListener('submit',async e=>{if(e.target.id!=='authForm')return;e.preventDefault();
 const E=$('#auE')?.value.trim(),P=$('#auP')?.value;S.lastEmail=E||S.lastEmail;const btn=e.target.querySelector('button');btn.disabled=true;
 try{
  if(S.auth==='otp'){const{error}=await sb.auth.signInWithOtp({email:E,options:{emailRedirectTo:SITE,shouldCreateUser:true}});if(error)throw error;showAuth('otp','Giriş bağlantısı '+E+' adresine gönderildi. E-postayı bu cihazda açıp bağlantıya dokun. Gelmediyse spam klasörüne bak.')}
  else if(S.auth==='login'){const{data,error}=await sb.auth.signInWithPassword({email:E,password:P});if(error)throw error;start(data.session)}
  else if(S.auth==='signup'){const{data,error}=await sb.auth.signUp({email:E,password:P,options:{emailRedirectTo:SITE}});if(error)throw error;if(data.session)start(data.session);else showAuth('login','Onay e-postası gönderildi. E-postadaki bağlantıya dokunduktan sonra giriş yapın.')}
  else if(S.auth==='forgot'){const{error}=await sb.auth.resetPasswordForEmail(E,{redirectTo:SITE});if(error)throw error;showAuth('login','Şifre sıfırlama bağlantısı e-postanıza gönderildi.')}
  else if(S.auth==='newpass'){const{data,error}=await sb.auth.updateUser({password:P});if(error)throw error;history.replaceState(null,'',SITE);const{data:{session}}=await sb.auth.getSession();toast('Şifreniz güncellendi');start(session)}
 }catch(err){S.authMsg=trErr(err);renderAuth()}finally{btn.disabled=false}
});

async function start(ses){
 if(!ses||S.uid===ses.user.id)return;S.uid=ses.user.id;S.email=ses.user.email;
 $('#auth').hidden=true;$('#app').hidden=false;
 const{data:pr}=await sb.from('profiles').select('role').eq('id',S.uid).maybeSingle();
 S.role=pr?.role||'ogrenci';
 if(S.role==='koc'){S.lock=false}else{S.lock=true;S.mode='ogrenci';S.tab='bugun';document.querySelectorAll('[data-a=logout],a[href="kocluk/"]').forEach(x=>x.remove());const f=document.querySelector('footer');if(f)f.innerHTML='Koçluk: <a href="https://www.instagram.com/acilinbenogretmennim/" target="_blank" rel="noopener">@acilinbenogretmennim</a>'}
 S.db=makeDb(S.uid);render();instBar();if(S.role==='koc'){loadBas();setInterval(()=>{if(document.visibilityState==='visible')loadBas()},120000)}
 const timer=setTimeout(()=>{if(!S.ready){S.ready=true;S.offline=true;render()}},10000);
 S.db.collection('ogrenciler').onSnapshot(s=>{
  clearTimeout(timer);const first=!S.ready;S.ready=true;S.offline=false;
  S.students=mapDocs(s);
  let w=S.sid;if(!S.students.find(x=>x.id===w))w=S.students[0]?.id||null;
  if(S.sid!==w||first){pickStudent(w);return}
  soft();
 },e=>{clearTimeout(timer);S.ready=true;S.offline=true;toast('Veritabanına ulaşılamadı: '+(e?.message||e));render()});
}
async function boot(){
 if(!sb){showAuth('setup');return}
 sb.auth.onAuthStateChange((ev,ses)=>{if(ev==='PASSWORD_RECOVERY'){showAuth('newpass');return}if(ev==='SIGNED_OUT')location.replace(SITE)});
 const{data:{session}}=await sb.auth.getSession();
 if(RECOVERY){showAuth('newpass');return}
 if(session)start(session);else{const er=/error_code=otp_expired|error=access_denied/.test(location.hash);if(er)history.replaceState(null,'',SITE);showAuth('login',er?'Bağlantının süresi dolmuş ya da daha önce kullanılmış. Yeni bağlantı iste.':'')}
}


/* ---------- hesaplar ---------- */
const examNet=e=>Object.values(e.sonuc||{}).reduce((a,r)=>a+net(r.d,r.y,cz(e.tur)),0);
const examsOf=t=>S.exams.filter(e=>e.tur===t).sort((a,b)=>(a.tarih||'').localeCompare(b.tarih||''));
function dersStats(t){const p=cur()||{};const L=examsOf(t);return dersOf(t,p.alan).map(([d,m])=>{const E=L.filter(e=>e.sonuc?.[d]);const v=E.map(e=>net(e.sonuc[d].d,e.sonuc[d].y,cz(t)));const mm=E.slice(-3).map(e=>+e.sonuc[d].m||m);const last3=v.slice(-3);const avg=last3.length?last3.reduce((a,b)=>a+b,0)/last3.length:null;const M3=mm.length?mm.reduce((a,b)=>a+b,0)/mm.length:m;const prev=v.slice(-6,-3);const pavg=prev.length?prev.reduce((a,b)=>a+b,0)/prev.length:null;return{d,key:kpre(t)+' '+d,m,avg,pct:avg==null?null:Math.max(0,avg/M3),trend:avg!=null&&pavg!=null?avg-pavg:null,n:v.length}})}
function allStats(){const o={};for(const t of turler())for(const s of dersStats(t))o[s.key]=s;return o}
function weekRange(s){const m=monday(s);return[...Array(7)].map((_,i)=>addDays(m,i))}
const tmin=t=>+t.gercek||+t.sure||0;
function dayStats(d){let tot=0,done=0,min=0,soru=0,yan=0,bos=0;for(const t of S.plans[d]?.gorevler||[]){tot++;if(t.yapildi){done++;min+=tmin(t)}soru+=+t.cozulen||0;yan+=+t.yanlis||0;bos+=+t.bos||0}return{tot,done,min,soru,yan,bos}}
function weekStats(s){const r={tot:0,done:0,min:0,soru:0,yan:0,bos:0};for(const d of weekRange(s)){const x=dayStats(d);for(const k in r)r[k]+=x[k]}return r}
function streak(){let n=0,d=today();if(!dayStats(d).done)d=addDays(d,-1);while(dayStats(d).done){n++;d=addDays(d,-1)}return n}
function bookProg(b){const u=b.uniteler||[];const ok=u.filter(x=>x.ok).length;return{ok,tot:u.length,pct:u.length?ok/u.length:0}}
function reservedSet(except){const r=new Set();for(const[d,p]of Object.entries(S.plans)){if(d===except)continue;for(const t of p.gorevler||[]){if(t.yapildi)continue;if(t.kitapId!=null)r.add(t.kitapId+':'+t.unite);if(t.konuKey)r.add('k:'+t.konuKey+(t.eks?':e':t.tur==='tekrar'?':t':''))}}return r}
const mkTask=o=>({id:uid(),ders:'',konu:'',kitap:'',kitapId:null,unite:null,konuKey:'',tur:'diger',sure:50,hedefSoru:0,cozulen:0,yanlis:0,bos:0,gercek:0,yapildi:false,...o});
function dayHours(p,date){const a=p.saatler;const wd=pd(date).getDay();if(Array.isArray(a)&&a[wd]!==''&&a[wd]!=null&&!isNaN(+a[wd]))return +a[wd];return +p.saat||6}
const weeksLeft=()=>{const p=cur();if(!p?.sinavTarihi)return null;const end=addDays(p.sinavTarihi,-42);return Math.max(0,diffDays(today(),end)/7)};

function genDay(date,reserved){
 const p=cur();const blok=Math.max(20,+p.blok||50);let mins=Math.round(dayHours(p,date)*60);
 const old=S.plans[date]?.gorevler||[];const out=old.filter(t=>t.yapildi||t.elle);
 mins-=out.reduce((a,t)=>a+(+t.sure||0),0);
 if(mins<=0)return out;
 const wd=pd(date).getDay();
 if(p.denemeGunu!==''&&p.denemeGunu!=null&&+p.denemeGunu===wd&&!out.some(t=>t.tur==='deneme')){
  const TT=turler(p);const tur=(TT.length>1&&p.alan!=='DİL'&&Math.floor(pd(date)/6048e5)%2)?TT[1]:TT[0];const dsu={TYT:165,AYT:180,LGS:155,DNM:90}[tur];
  out.push(mkTask({ders:'Deneme',konu:`${TURAD[tur]} genel deneme (süre tutarak)`,tur:'deneme',sure:dsu}));
  out.push(mkTask({ders:'Deneme',konu:'Deneme analizi: yanlışları hata türüne göre ayır, konuları not al',tur:'analiz',sure:45}));
  mins-=dsu+45;
 }
 let tk=0;for(const o of dueList(date)){if(tk>=4||mins<20)break;const key=kkey(o.ders,o.konu);if(reserved.has('k:'+key+':t')||out.some(t=>t.konuKey===key&&t.tur==='tekrar'))continue;reserved.add('k:'+key+':t');out.push(mkTask({ders:o.ders,konu:o.konu,konuKey:key,tur:'tekrar',sure:20,hedefSoru:10}));mins-=20;tk++}
 {const yd=(S.yanlis||[]).filter(y=>!y.ogrenildi&&y.sonraki&&y.sonraki<=date).length;if(yd&&mins>=20&&!out.some(t=>t.ders==='Yanlış defteri')){const su=Math.min(40,10+yd*4);out.push(mkTask({ders:'Yanlış defteri',konu:`${yd} soruyu tekrar çöz`,tur:'tekrar',sure:su}));mins-=su}}
 let ek=0;for(const o of Object.values(S.konu).filter(o=>o.eksik).sort((a,b)=>(a.ekson||'').localeCompare(b.ekson||''))){if(ek>=2||mins<30)break;const key=kkey(o.ders,o.konu);if(reserved.has('k:'+key+':e')||out.some(t=>t.konuKey===key&&t.eks))continue;reserved.add('k:'+key+':e');out.push(mkTask({ders:o.ders,konu:o.konu,konuKey:key,tur:'soru',eks:true,sure:30,hedefSoru:20}));mins-=30;ek++}
 const ST=allStats();const hn=p.hedefNet||{};const cnt={};let last='';
 const nb=Math.max(0,Math.floor(mins/blok));
 const avail=ders=>{let best=null;for(const b of S.books){if(b.ders!==ders)continue;const i=(b.uniteler||[]).findIndex((u,k)=>!u.ok&&!reserved.has(b.id+':'+k));if(i<0)continue;const pr=bookProg(b).pct;if(!best||pr<best.pr)best={b,i,pr}}
  if(best)return best;
  if(S.books.some(b=>b.ders===ders&&bookProg(b).pct<1))return null;
  const k=konuList(ders).find(k=>(kget(ders,k).durum||0)<2&&!reserved.has('k:'+kkey(ders,k)));return k?{konu:k}:null};
 const keys=[...new Set([...S.books.map(b=>b.ders),...dersKeys(p.alan)])].filter(d=>d!=='Diğer');
 for(let k=0;k<nb;k++){
  let pick=null,ps=-1;
  for(const d of keys){if((cnt[d]||0)>=2||(d===last&&keys.length>1))continue;const a=avail(d);if(!a)continue;
   const s=ST[d];let w=Math.sqrt(qCount(d))*(d.startsWith('AYT')?1.1:1)*(s?.pct!=null?1+(1-s.pct)*1.5:1.2);
   if(hn[d]&&s?.avg!=null)w*=1+Math.max(0,(hn[d]-s.avg)/s.m)*2;
   if(a.konu&&!S.books.length)w*=1;else if(a.konu)w*=.8;
   w/=1+(cnt[d]||0)*1.3;if(w>ps){ps=w;pick={d,...a}}}
  if(!pick)break;
  const{d}=pick;cnt[d]=(cnt[d]||0)+1;last=d;
  if(pick.b){const{b,i}=pick;reserved.add(b.id+':'+i);const tur=b.tur==='Konu Anlatım'?'konu':b.tur==='Video Ders'?'video':b.tur==='Deneme Kitabı'?'deneme':'soru';
   const km=konuList(d).find(k=>k.toLocaleLowerCase('tr')===String(b.uniteler[i].ad).toLocaleLowerCase('tr'));
   out.push(mkTask({ders:d,konu:b.uniteler[i].ad,kitap:b.ad,kitapId:b.id,unite:i,konuKey:km?kkey(d,km):'',tur,sure:blok,hedefSoru:tur==='soru'||tur==='deneme'?(+b.soru||0):0}))}
  else{const key=kkey(d,pick.konu);reserved.add('k:'+key);out.push(mkTask({ders:d,konu:pick.konu,konuKey:key,tur:'konu',sure:blok,hedefSoru:20}))}
 }
 return out;
}

function alerts(){
 const p=cur();const A=[];const td=today();const w=weekStats(td);const wd=(pd(td).getDay()+6)%7;
 let miss=0;for(let i=1;i<=3;i++){const s=dayStats(addDays(td,-i));if(s.tot&&!s.done)miss++}
 if(miss>=2)A.push(['r',`Son 3 günün ${miss}'sinde hiç görev tamamlanmadı.`,'Öğrenciyle kısa bir görüşme planlayın.']);
 if(wd>=3&&w.tot&&w.done/w.tot<.5)A.push(['r',`Haftalık görev tamamlama %${Math.round(w.done/w.tot*100)}.`,'Program fazla yüklü olabilir; günlük saati düşürmeyi düşünün.']);
 if(p.haftalikSoru&&wd>=2){const exp=p.haftalikSoru*(wd+1)/7;if(w.soru<exp*.7)A.push(['r',`Haftalık soru hedefinin gerisinde: ${w.soru} / ${p.haftalikSoru}.`,`Bu güne kadar yaklaşık ${Math.round(exp)} soru beklenirdi.`])}
 if(w.soru>=50&&w.yan/w.soru>.3)A.push(['r',`Bu hafta yanlış oranı %${Math.round(w.yan/w.soru*100)}.`,'Konu eksiği olabilir; soru bankasından önce konu tekrarı ekleyin.']);
 for(const t of turler(p)){const L=examsOf(t);if(L.length>=2&&examNet(L.at(-1))<examNet(L.at(-2))-3)A.push(['r',`Son ${TURAD[t]} denemesinde ${n1(examNet(L.at(-2))-examNet(L.at(-1)))} net düşüş.`,'Analiz sekmesinde hata türlerine bakın.'])}
 const last=[...S.exams].sort((a,b)=>(b.tarih||'').localeCompare(a.tarih||''))[0];
 if(!last||diffDays(last.tarih,td)>10)A.push(['m',last?`${diffDays(last.tarih,td)} gündür deneme girilmedi.`:'Henüz deneme girilmedi.','Haftada en az bir deneme ve 45 dakikalık analiz önerilir.']);
 const due=dueList(td).length;if(due>=6)A.push(['r',`${due} konunun tekrarı birikti.`,'Programı yeniden oluşturunca tekrarlar öne alınır.']);else if(due)A.push(['m',`Bugün ${due} konunun tekrar sırası geldi.`,'']);
 const wl=weeksLeft();if(wl!=null){const k=konuStats();const kal=k.tot-k.bit;if(kal>0&&wl>0){const q=Math.ceil(kal/wl);if(q>12)A.push(['r',`Konuları sınavdan 6 hafta önce bitirmek için haftada ${q} konu gerekiyor.`,`${kal} konu kaldı. Öncelikleri yeniden belirleyin.`]);else A.push(['m',`Konu kotası: haftada ${q} konu.`,`${kal} konu kaldı, sınava 6 hafta kala bitecek şekilde.`])}else if(kal>0)A.push(['r','Son 6 haftaya girildi.','Yeni konu yerine deneme, yanlış analizi ve kısa tekrar ağırlık kazanmalı.'])}
 const ekn=Object.values(S.konu).filter(o=>o.eksik).length;if(ekn)A.push(['m',`${ekn} konu eksik olarak işaretli.`,'Programa her gün eksik kapatma soruları ekleniyor.']);
 const nm=[...S.meets].map(m=>m.sonraki).filter(x=>x&&x>=td).sort()[0];if(nm)A.push(['m',`Sonraki görüşme: ${fmtD(nm)} ${GUN[pd(nm).getDay()]}.`,'']);
 const sk=streak();if(sk>=5)A.push(['o',`${sk} gündür kesintisiz çalışıyor.`,'Takdir etmeyi unutmayın.']);
 return A;
}

/* ---------- render ---------- */
const TABS=[['liste','Öğrenciler'],['basvuru','Başvurular'],['ozet','Özet'],['bugun','Program'],['konular','Konular'],['kitaplar','Kitaplar'],['denemeler','Denemeler'],['analiz','Analiz'],['tercih','Hedef bölümler'],['yanlis','Yanlış defteri'],['hedefler','Hedefler'],['odul','Ödüller'],['gorusme','Görüşmeler'],['mail','Mail'],['ogrenci','Ayarlar']];
const OGR=[['bugun','Bugün'],['yanlis','Yanlış defterim'],['tercih','Hedef bölümüm'],['odul','Ödüllerim'],['konular','Konularım'],['denemeler','Deneme gir'],['analiz','Gelişimim']];
function hdr(){
 const p=cur();const dft=p?.defter||'yanlis';const tabs=(S.mode==='koc'?TABS:OGR).filter(([k])=>k!=='tercih'||snv(p)==='YKS').flatMap(t=>t[0]!=='yanlis'?[t]:dft==='gunluk'?[['gunluk',S.mode==='koc'?'Günlük çözümler':'Günlük çözdüklerim']]:dft==='ikisi'?[t,['gunluk',S.mode==='koc'?'Günlük çözümler':'Günlük çözdüklerim']]:[t]);
 if(!tabs.find(([k])=>k===S.tab))S.tab=S.mode==='koc'?'ozet':tabs[0][0];
 const hs=$('#hStu');if(S.role==='koc'&&S.mode==='koc'&&S.students.length){hs.hidden=false;hs.innerHTML=S.students.map(s=>`<option value="${esc(s.id)}" ${s.id===S.sid?'selected':''}>${esc(s.ad)}</option>`).join('')+'<option value="__yeni">+ Yeni öğrenci</option>'}else hs.hidden=true;
 const nb=(S.bas||[]).filter(b=>b.durum==='yeni').length;$('#nav').innerHTML=tabs.map(([k,v])=>`<button data-a="tab" data-v="${k}" aria-current="${S.tab===k}">${v}${k==='basvuru'&&nb?` <span class="nb">${nb}</span>`:''}</button>`).join('');
 $('#hTitle').textContent=p?p.ad:'Açılın Ben Öğretmenim';
 $('#hWho').textContent=!S.ready?'Yükleniyor…':p?[p.sinif,snv(p)==='YKS'?ALAN[p.alan]:SNV[snv(p)],p.hedefBolum&&('Hedef: '+p.hedefBolum)].filter(Boolean).join(' · '):'Öğrenci takibi';
 $('#hMode').style.display=S.lock?'none':'';$('#hMode').textContent=S.mode==='koc'?'Öğrenci ekranını önizle':'Koç ekranına dön';
 let c='';if(p?.sinavTarihi){const g=diffDays(today(),p.sinavTarihi);if(g>=0)c=`<b>${g}</b><span>gün kaldı · ${esc(fmtD(p.sinavTarihi))}</span>`}
 $('#hCount').innerHTML=c;
}
function render(){
 const p=cur();hdr();const v=$('#view');
 if(!S.ready){v.innerHTML='<div class="empty">Veriler yükleniyor…</div>';return}
 const warn=S.offline?'<p class="note" style="margin:0 0 14px">Sunucuya bağlanılamadı; internet bağlantınızı kontrol edip sayfayı yenileyin.</p>':'';
 if(!p&&S.lock){v.innerHTML=warn+`<div class="empty">Koçun seni henüz sisteme eklemedi ya da e-postan eşleşmedi.<br>Giriş yaptığın e-posta: <b>${esc(S.email)}</b><br>Bu adresi koçuna ilet.</div>`;return}
 if(!p&&S.tab!=='liste'&&S.tab!=='basvuru'){v.innerHTML=warn+vFirst();return}
 v.innerHTML=warn+({basvuru:vBas,tercih:vTercih,yanlis:vYanlis,gunluk:vGunluk,odul:vOdul,liste:vListe,ozet:vOzet,bugun:vToday,konular:vKonu,kitaplar:vBooks,denemeler:vExams,analiz:vAnalysis,hedefler:vGoals,gorusme:vMeet,mail:vMail,ogrenci:vStudent}[S.tab]||vOzet)();
 if(S.tab==='analiz')drawChart();
 if(S.tab==='denemeler')liveNet();
 if(p){const dl=$('#konuDL');const want=S.tab==='denemeler'?dersKeys(p.alan).filter(d=>d.startsWith(S.examTur)).flatMap(d=>konuList(d)):[];dl.innerHTML=[...new Set(want)].map(k=>`<option value="${esc(k)}">`).join('')}
 tick();
}


function heatmap(){const td=today();const start=addDays(monday(td),-7*11);let h='';for(let i=0;i<84;i++){const d=addDays(start,i);const m=d>td?-1:dayStats(d).min;const op=m<0?0:m===0?0:Math.min(1,.25+m/360*.75);h+=`<span title="${esc(fmtD(d))}: ${m>0?Math.round(m/6)/10+' saat':'-'}" style="${m>0?`background:color-mix(in srgb,var(--ok) ${Math.round(op*100)}%,var(--ln))`:m<0?'opacity:.3':''}"></span>`}return h}
function soruCols(){const td=today();const D=[...Array(14)].map((_,i)=>addDays(td,i-13));const v=D.map(d=>dayStats(d));const mx=Math.max(20,...v.map(x=>x.soru));return D.map((d,i)=>{const s=v[i];const dg=Math.max(0,s.soru-s.yan-s.bos);return`<div title="${esc(fmtD(d))}: ${s.soru} soru, ${s.yan} yanlış"><span>${s.soru||''}</span><b style="height:${s.soru/mx*100}%;${s.soru?"":"background:var(--ln)!important;"}background:linear-gradient(to top,var(--ok) ${s.soru?dg/s.soru*100:0}%,var(--acc) 0)"></b><span>${pd(d).getDate()}</span></div>`}).join('')}

function vOzet(){
 const p=cur();const td=today();const ds=dayStats(td);const w=weekStats(td);const k=konuStats();const due=dueList(td).length;
 const A=alerts();const plan=S.plans[td]?.gorevler||[];
 const TT=turler(p);const T=examsOf(TT[0]).at(-1),Ay=TT[1]?examsOf(TT[1]).at(-1):null;
 return`${motCard()}<div class="grid g2" style="align-items:start">
<section class="pan"><div class="muted sm">${GUN[pd(td).getDay()]}, ${esc(fmtD(td))}</div><h2>${ds.tot?(ds.done===ds.tot?'Bugünün programı tamam':`Bugün ${ds.tot-ds.done} görev kaldı`):'Bugün için program yok'}</h2>
<div class="grid g3" style="margin-top:16px;grid-template-columns:repeat(3,minmax(0,1fr))"><div class="fig"><b>${ds.done}/${ds.tot}</b><span>bugün görev</span></div><div class="fig"><b>${streak()}</b><span>gün seri</span></div><div class="fig"><b>${due}</b><span>tekrar sırası</span></div></div>
<div class="bar g" style="margin:16px 0 6px"><i style="width:${ds.tot?Math.round(ds.done/ds.tot*100):0}%"></i></div>
${plan.slice(0,6).map(t=>`<div class="row sm" style="padding:6px 0;gap:8px"><span>${t.yapildi?'✓':'○'}</span>${t.saat?`<b>${esc(t.saat)}</b>`:''}<span class="tag ${t.yapildi?'o':''}">${esc(t.ders)}</span><span style="${t.yapildi?'text-decoration:line-through;opacity:.6':''}">${esc(t.konu)}</span></div>`).join('')}
<div class="row" style="margin-top:12px"><button class="btn k" data-a="tab" data-v="bugun">Programa git</button>${plan.length?'':'<button class="btn p" data-a="gen">Bugünü oluştur</button>'}</div></section>
<section class="grid" style="gap:16px">${(()=>{const N=Object.values(S.plans).filter(x=>x.not).sort((a,b)=>b.tarih.localeCompare(a.tarih)).slice(0,5);return N.length?`<div class="pan"><h3>Değişiklik notları</h3>${N.map(x=>`<div style="padding:8px 0;border-bottom:1px solid var(--ln)"><button class="btn s" data-a="day" data-v="${x.tarih}" style="margin-bottom:4px">${esc(fmtD(x.tarih))} ${GUN[pd(x.tarih).getDay()]}</button><div class="sm" style="white-space:pre-wrap">${esc(x.not)}</div></div>`).join('')}</div>`:''})()}<section class="pan"><h3>Koç uyarıları</h3>${A.length?A.map(([c,t,s])=>`<div class="alert"><i class="${c==='o'?'o':c==='m'?'m':''}"></i><div><b>${esc(t)}</b>${s?`<div class="muted sm">${esc(s)}</div>`:''}</div></div>`).join(''):'<p class="note">Şu an dikkat gerektiren bir durum yok.</p>'}</section></section>
</div>
<div class="grid g4 sec"><div class="pan fig"><b>${Math.round(w.min/6)/10}</b><span>saat bu hafta</span></div><div class="pan fig"><b>${w.soru}</b><span>soru bu hafta${w.soru?` · %${Math.round(Math.max(0,w.soru-w.yan-w.bos)/w.soru*100)} doğru`:''}</span></div><div class="pan fig"><b>%${k.tot?Math.round(k.bit/k.tot*100):0}</b><span>konu bitti (${k.bit}/${k.tot})</span></div><div class="pan fig"><b>${T?n1(examNet(T)):'–'}${Ay?` <span style="font-size:.6em">/ ${n1(examNet(Ay))}</span>`:''}</b><span>son ${TURAD[TT[0]]}${Ay?' / AYT':''} neti</span></div></div>
<div class="grid g2 sec" style="align-items:start">
<div class="pan"><h3>Son 14 gün soru</h3><div class="cols">${soruCols()}</div><div class="legend"><span style="--c:var(--ok)">doğru</span><span style="--c:var(--acc)">yanlış ve boş</span></div></div>
<div class="pan"><h3>Son 12 hafta çalışma</h3><p class="note">Her kare bir gün; koyulaştıkça çalışma süresi artar.</p><div class="heat">${heatmap()}</div></div></div>`;
}

function vToday(){
 const p=cur();const days=weekRange(S.day);const td=today();
 const plan=S.plans[S.day]?.gorevler||[];const ds=dayStats(S.day);
 let tm=(p.baslangic||'09:00').split(':').map(Number);let at=tm[0]*60+(tm[1]||0);
 const hm=m=>`${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
 const rows=plan.map((t,i)=>{const sm=/^\d{1,2}:\d{2}$/.test(t.saat||'')?t.saat.split(':').map(Number):null;const s=sm?sm[0]*60+sm[1]:at;at=s+(+t.sure||0)+10;const q=['soru','deneme','tekrar','konu'].includes(t.tur);
  return`<div class="task${t.yapildi?' done':''}"><button class="chk" data-a="tdone" data-i="${i}" aria-pressed="${!!t.yapildi}" aria-label="Tamamlandı">${t.yapildi?'✓':''}</button>
 <div><div class="tm"><b style="font-size:16px;color:var(--ink,inherit)">${hm(s)}–${hm(s+(+t.sure||0))}</b> · ${esc(t.sure)} dk${t.gercek?` · gerçek ${esc(t.gercek)} dk`:''}</div><div class="tt">${t.eks?'Eksik kapatma: ':t.tur==='tekrar'?'Tekrar: ':''}${esc(t.konu||t.ders)}</div>
 <div class="row sm" style="gap:6px;margin-top:4px"><span class="tag">${esc(t.ders)}</span><span class="tag n">${esc(TUR[t.tur]||t.tur)}</span>${t.kitap?`<span class="muted">${esc(t.kitap)}</span>`:''}${t.hedefSoru?`<span class="muted">· hedef ${esc(t.hedefSoru)} soru</span>`:''}</div>
 <div class="qrow">${q?`<label>Soru<input type="number" inputmode="numeric" min="0" id="q_${t.id}_c" data-f="tq" data-i="${i}" data-k="cozulen" value="${esc(t.cozulen||'')}"></label><label>Yanlış<input type="number" inputmode="numeric" min="0" id="q_${t.id}_y" data-f="tq" data-i="${i}" data-k="yanlis" value="${esc(t.yanlis||'')}"></label><label>Boş<input type="number" inputmode="numeric" min="0" id="q_${t.id}_b" data-f="tq" data-i="${i}" data-k="bos" value="${esc(t.bos||'')}"></label>`:''}
 ${t.yapildi?'':t.basla?`<button class="btn s p" data-a="tstop" data-i="${i}">■ Durdur <span class="tmr" style="color:#fff" data-s="${esc(t.basla)}"></span></button>`:`<button class="btn s" data-a="tstart" data-i="${i}">▶ Kronometre</button>`}</div></div>
 <button class="btn x s" data-a="tdel" data-i="${i}" aria-label="Görevi sil">${S.arm==='t'+i?'Sil?':'✕'}</button></div>`}).join('');
 const opts=dersList(p.alan).map(d=>`<option>${esc(d)}</option>`).join('');
 const w=weekStats(S.day);
 return`${motCard()}<div class="week">${days.map(d=>{const g=S.plans[d]?.gorevler||[];const k=g.filter(t=>t.yapildi).length;const dd=pd(d);return`<button data-a="day" data-v="${d}" aria-current="${d===S.day}" class="${d===td?'td':''}"><small>${GK[dd.getDay()]}</small><b>${dd.getDate()}</b><small>${g.length?k+'/'+g.length:'–'}${S.plans[d]?.not?' ✎':''}</small></button>`}).join('')}</div>
<div class="row" style="justify-content:space-between"><button class="btn s" data-a="wk" data-v="-7">‹ Önceki</button><button class="btn s" data-a="day" data-v="${td}">Bugün</button><button class="btn s" data-a="wk" data-v="7">Sonraki ›</button></div>
<div class="grid g2" style="align-items:start;margin-top:14px">
<section class="pan"><div class="row" style="justify-content:space-between;align-items:flex-end"><div><div class="muted sm">${GUN[pd(S.day).getDay()]} · hedef ${dayHours(p,S.day)} saat</div><h2>${esc(fmtD(S.day))} ${GUN[pd(S.day).getDay()]}</h2></div>
<div class="row" style="gap:16px"><div class="fig"><b>${ds.done}/${ds.tot}</b><span>görev</span></div><div class="fig"><b>${Math.round(ds.min/6)/10}</b><span>saat</span></div><div class="fig"><b>${ds.soru}</b><span>soru</span></div></div></div>
${plan.length?`<div class="bar g" style="margin:14px 0 4px"><i style="width:${Math.round(ds.done/ds.tot*100)}%"></i></div>${rows}`:`<div class="empty" style="margin-top:14px">Bu gün için program yok. “Programı oluştur” ile sıradaki konulardan, tekrarı gelenlerden ve kitaplardan program hazırlanır.</div>`}
<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--ln)"><h3 style="margin-bottom:4px">Değişiklik notu</h3><p class="note" style="margin-bottom:8px">Programdan farklı çalıştıysan buraya yaz: hangi dersin hangi konusunu, ne kadar. Örn. “Hareket problemleri yerine yüzde devam ettim, 30 soru.”</p>
<textarea id="dNot" rows="3" style="width:100%" placeholder="Konuyu ve ne yaptığını yaz">${esc(S.plans[S.day]?.not||'')}</textarea>
<div class="row" style="justify-content:space-between;margin-top:8px"><span class="muted sm">${S.plans[S.day]?.notT?'Son kayıt: '+esc(S.plans[S.day].notT):''}</span><button class="btn p s" data-a="dnot">Notu kaydet</button></div></div>
</section>
<section class="grid" style="gap:16px">
${S.mode==='koc'?`<div class="pan"><h3>Programı hazırla</h3><p class="note" style="margin-bottom:12px">Sırası: deneme günü, aralıklı tekrarlar, sonra kitaplardaki ve konu listesindeki sıradaki konular. Zayıf ve hedefin gerisindeki derslere daha çok blok verilir. Elle eklenen görevler korunur.</p>
<div class="row"><button class="btn p" data-a="gen">${plan.length?'Yapılmayanları yeniden oluştur':'Programı oluştur'}</button><button class="btn k" data-a="genWeek">Haftayı doldur</button></div>
<div class="row" style="margin-top:10px">${plan.some(t=>!t.yapildi)?'<button class="btn" data-a="carry">Yapılmayanları yarına taşı</button>':''}<button class="btn" data-a="addT">${S.addTask?'Formu kapat':'Elle görev ekle'}</button>${S.mode==='koc'?'<button class="btn" data-a="toMail">Programı mail at</button>':''}</div>
${S.addTask?`<div class="grid" style="gap:10px;margin-top:14px"><label>Ders<select id="atD">${opts}<option>Deneme</option><option>Tekrar</option></select></label><label>Konu / açıklama<input id="atK" placeholder="ör. Paragraf 3 test"></label>
<div class="grid g4" style="gap:10px"><label>Tür<select id="atT">${Object.entries(TUR).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label><label>Süre (dk)<input id="atS" type="number" inputmode="numeric" value="${esc(p.blok||50)}"></label><label>Hedef soru<input id="atQ" type="number" inputmode="numeric" placeholder="0"></label></div>
<button class="btn p" data-a="tadd">Görevi ekle</button></div>`:''}</div>`:`<div class="pan"><h3>Nasıl kullanılır?</h3><ol class="sm" style="margin:10px 0 0;padding-left:20px;line-height:1.8"><li>Çalışmaya başlarken <b>▶ Kronometre</b>'ye dokun.</li><li>Bitirince soldaki kutuya dokun.</li><li>Soru çözdüysen soru, yanlış ve boş sayını yaz.</li><li>Deneme çözünce <b>Deneme gir</b> sekmesinden sonuçlarını gir.</li></ol><p class="note">Girdiğin her şeyi koçun anında görür.</p></div>`}
<div class="pan"><h3>Bu hafta</h3><div class="grid g4" style="margin-top:12px"><div class="fig"><b>%${w.tot?Math.round(w.done/w.tot*100):0}</b><span>görev</span></div><div class="fig"><b>${Math.round(w.min/6)/10}</b><span>saat</span></div><div class="fig"><b>${w.soru}</b><span>soru${p.haftalikSoru?' / '+esc(p.haftalikSoru):''}</span></div></div>${p.haftalikSoru?`<div class="bar" style="margin-top:12px"><i style="width:${Math.min(100,Math.round(w.soru/p.haftalikSoru*100))}%"></i></div>`:''}</div>
</section></div>`;
}

function vKonu(){
 const p=cur();const td=today();const k=konuStats();const due=dueList(td);const wl=weeksLeft();const F=S.kf||'hepsi';
 const st=o=>o.durum>=3?'Kalıcı':o.durum===2?'Bitti':o.durum===1?'Devam':'Başlanmadı';
 const match=o=>F==='hepsi'||(F==='bitti'&&o.durum>=2)||(F==='devam'&&o.durum===1)||(F==='bas'&&!(o.durum>0))||(F==='eksik'&&o.eksik);
 const L=dersKeys(p.alan).map(d=>{const ks=konuList(d);const vis=ks.filter(x=>match(kget(d,x)));if(!vis.length&&F!=='hepsi')return'';
  const b=ks.filter(x=>(kget(d,x).durum||0)>=2).length;const c=ks.filter(x=>kget(d,x).durum===1).length;const ek=ks.filter(x=>kget(d,x).eksik).length;
  const allSel=vis.length&&vis.every(x=>S.sel.has(kkey(d,x)));
  return`<details class="ders" data-o="${esc(d)}" ${S.open.has(d)||F!=='hepsi'?'open':''}><summary><b>${esc(d)}</b><div class="bar g"><i style="width:${ks.length?Math.round(b/ks.length*100):0}%"></i></div><span class="sm muted">${b}/${ks.length}${c?` · ${c} devam`:''}${ek?` · <span class="dn">${ek} eksik</span>`:''}</span></summary>
  ${S.bulk?`<div class="row" style="margin-top:8px"><button class="btn s" data-a="kselAll" data-d="${esc(d)}">${allSel?'Bu dersteki seçimi kaldır':'Bu dersin hepsini seç'}</button></div>`:''}
  ${vis.map(x=>{const o=kget(d,x);const key=kkey(d,x);const isDue=o.durum>=2&&o.sonraki&&o.sonraki<=td;const sel=S.sel.has(key);
   return`<div class="krow${sel?' on':''}">${S.bulk?`<button class="chk" data-a="ksel" data-d="${esc(d)}" data-k="${esc(x)}" aria-pressed="${sel}" aria-label="Seç">${sel?'✓':''}</button>`:''}
   <div class="kn"><b>${esc(x)}</b><div class="sm muted">${st(o)}${o.durum>=2&&o.durum<3?` · ${o.t||0}. tekrar${o.sonraki?' · sıradaki '+esc(fmtD(o.sonraki)):''}`:''}${isDue?' · <span class="dn">tekrar zamanı</span>':''}${o.eksik?' · <span class="dn">eksik</span>':''}</div></div>
   ${S.bulk?'':`<div class="kc"><div class="seg">${[[0,'Yok'],[1,'Devam'],[2,'Bitti']].map(([v,l])=>`<button data-a="kset" data-d="${esc(d)}" data-k="${esc(x)}" data-v="${v}" aria-pressed="${v===2?o.durum>=2:(o.durum||0)===v}" class="s${v}">${l}</button>`).join('')}</div><button class="flag" data-a="keks" data-d="${esc(d)}" data-k="${esc(x)}" aria-pressed="${!!o.eksik}">Eksik</button></div>`}</div>`}).join('')}
  ${S.bulk||F!=='hepsi'||S.mode!=='koc'?'':`<div class="row" style="margin-top:10px;gap:6px"><input id="ek_${hsh(d)}" placeholder="Listeye konu ekle" style="flex:1;min-height:38px;padding:6px 10px"><button class="btn s" data-a="kadd" data-d="${esc(d)}" data-i="ek_${hsh(d)}">Ekle</button></div>`}</details>`}).join('');
 const FL=[['hepsi','Tümü',k.tot],['bitti','Tamamlanan',k.bit],['devam','Devam eden',k.cal],['eksik','Eksik',k.eks],['bas','Başlanmadı',k.tot-k.bit-k.cal]];
 return`<div class="grid g2" style="align-items:start"><div class="pan"><h2>Konu takibi</h2>
<div class="grid g3" style="margin-top:14px;grid-template-columns:repeat(3,minmax(0,1fr))"><div class="fig"><b>%${k.tot?Math.round(k.bit/k.tot*100):0}</b><span>${k.bit}/${k.tot} konu bitti</span></div><div class="fig"><b class="${k.eks?'dn':''}">${k.eks}</b><span>eksik konu</span></div><div class="fig"><b>${wl==null?'–':Math.max(0,Math.ceil((k.tot-k.bit)/Math.max(wl,1)))}</b><span>${wl==null?'sınav tarihi girilmedi':'haftalık konu kotası'}</span></div></div>
<p class="note">Her konuyu <b>Yok / Devam / Bitti</b> olarak işaretleyin; öğrencinin zorlandığı konulara <b>Eksik</b> bayrağı koyun. Eksik konulara programda her gün ek soru çözümü eklenir. Biten konu 1, 7, 21 ve 45 gün sonra tekrara düşer. “Toplu seçim” ile birçok konuyu birden işaretleyebilirsiniz.</p></div>
<div class="pan"><h3>Tekrar sırası gelenler${due.length?` (${due.length})`:''}</h3>${due.length?due.slice(0,15).map(o=>`<div class="row" style="justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--ln)"><div><b>${esc(o.konu)}</b><div class="muted sm">${esc(o.ders)} · ${o.t||0}. tekrar sonrası · ${o.sonraki<td?`<span class="dn">${diffDays(o.sonraki,td)} gün gecikti</span>`:'bugün'}</div></div><button class="btn s k" data-a="ktek" data-d="${esc(o.ders)}" data-k="${esc(o.konu)}">Tekrar yapıldı</button></div>`).join(''):'<p class="note">Bugün tekrarı gelen konu yok.</p>'}</div></div>
<div class="kbar sec"><div class="row" style="gap:6px">${FL.map(([v,l,n])=>`<button class="btn s ${F===v?'k':''}" data-a="kf" data-v="${v}">${l} <span style="opacity:.7">${n}</span></button>`).join('')}</div>
<button class="btn s ${S.bulk?'p':''}" data-a="kbulk">${S.bulk?'Toplu seçimi kapat':'Toplu seçim'}</button></div>
<div class="pan" style="margin-top:12px">${L||'<p class="note">Bu filtrede konu yok.</p>'}</div>
${S.bulk?`<div class="bulkbar"><b>${S.sel.size} konu seçildi</b><div class="row" style="gap:6px">${[['2','Bitti'],['1','Devam'],['0','Başlanmadı'],['e1','Eksik işaretle'],['e0','Eksikten çıkar']].map(([v,l])=>`<button class="btn s ${v==='2'?'p':''}" data-a="kapply" data-v="${v}" ${S.sel.size?'':'disabled'}>${l}</button>`).join('')}<button class="btn s x" data-a="kclear">Temizle</button></div></div>`:''}`;
}

function vBooks(){
 const p=cur();const groups={};for(const b of S.books)(groups[b.ders]=groups[b.ders]||[]).push(b);
 const plannedSet=reservedSet(null);
 const list=Object.keys(groups).sort().map(d=>`<div class="sec"><h3 style="margin-bottom:12px">${esc(d)}</h3><div class="grid g2">${groups[d].map(b=>{const g=bookProg(b);return`<div class="pan"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="tt">${esc(b.ad)}</div><div class="muted sm">${esc(b.tur)}${b.soru?` · test başı ${esc(b.soru)} soru`:''}${b.ornek?' · örnek kayıt':''}</div></div><div class="row" style="gap:6px;flex-wrap:nowrap">${S.mode==='koc'?`<button class="btn x s" data-a="bren" data-b="${b.id}">Adı değiştir</button>`:''}<button class="btn x s" data-a="bdel" data-b="${b.id}">${S.arm==='b'+b.id?'Silinsin mi?':'Sil'}</button></div></div>
 <div class="row" style="margin-top:10px;gap:10px"><div class="bar g" style="flex:1"><i style="width:${Math.round(g.pct*100)}%"></i></div><b>${g.ok}/${g.tot}</b></div>
 <div class="row" style="margin-top:10px;gap:8px"><select data-f="bupto" data-b="${b.id}" aria-label="Nerede kaldı" style="flex:1;min-height:38px"><option value="">Nerede kaldı? Seç, öncesi bitmiş sayılsın</option><option value="all">Kitabın tamamı bitti</option>${(b.uniteler||[]).map((u,i)=>`<option value="${i}">${esc(u.ad)} dahil, buraya kadar bitti</option>`).join('')}<option value="none">Hiçbiri bitmedi (sıfırla)</option></select></div>
 <div class="chips">${(b.uniteler||[]).map((u,i)=>`<button data-a="uok" data-b="${b.id}" data-i="${i}" class="${u.ok?'ok':plannedSet.has(b.id+':'+i)?'pl':''}" aria-pressed="${!!u.ok}">${u.ok?'✓ ':''}${esc(u.ad)}</button>`).join('')}</div></div>`}).join('')}</div></div>`).join('');
 return`<div class="grid g2" style="align-items:start">
<div class="pan"><h2>Kitaplar</h2><p class="note">Ünitelere dokununca yapıldı olarak işaretlenir. Kırmızı çerçeveliler programa alınmış ama henüz yapılmamış. Ünite adı konu listesindeki bir konuyla aynıysa, bitince o konu da biter.</p>
${S.books.length?'':`<div class="empty" style="margin-top:14px">Henüz kitap yok. Kitap girilmese de program konu listesinden oluşturulur.${snv(p)==='YKS'?'<div style="margin-top:12px"><button class="btn" data-a="bsample">Örnek kitaplarla dene</button></div>':''}</div>`}</div>
<div class="pan"><h3>Kitap ekle</h3><div class="grid" style="gap:10px;margin-top:12px">
<label>Kitap adı<input id="bkAd" placeholder="ör. Yayınevi TYT Matematik Soru Bankası"></label>
<div class="grid g4" style="gap:10px"><label>Ders<select id="bkD">${dersList(p.alan).map(d=>`<option>${esc(d)}</option>`).join('')}</select></label><label>Tür<select id="bkT">${KT.map(t=>`<option>${t}</option>`).join('')}</select></label><label>Durum<select id="bkS"><option value="">Devam ediyor</option><option value="all">Tamamı bitti</option></select></label></div>
<label>Üniteler / testler (her satıra bir tane)<textarea id="bkU" placeholder="Boş bırakıp aşağıdan konu listesini kullanabilirsiniz"></textarea></label>
<div class="row"><button class="btn s" data-a="bfill">Dersin konu listesini yapıştır</button></div>
<div class="grid g4" style="gap:10px"><label>…ya da test sayısı<input id="bkN" type="number" inputmode="numeric" placeholder="ör. 60"></label><label>Test başı soru<input id="bkQ" type="number" inputmode="numeric" placeholder="ör. 12"></label></div>
<button class="btn p" data-a="badd">Kitabı ekle</button></div></div></div>${list}`;
}

const exRows=e=>{const p=cur()||{};const gz=e.gizle||[];return dersOf(e.tur,p.alan).filter(([d])=>!gz.includes(d)).map(([d,m])=>{const r=e.sonuc?.[d]||{};const M=+r.m||m,D=+r.d||0,Y=+r.y||0;const B=r.b!=null?+r.b:Math.max(0,M-D-Y);return{d,m:M,D,Y,B,n:net(D,Y,cz(e.tur))}})};
const exMax=e=>exRows(e).reduce((a,r)=>a+r.m,0);
const rankTxt=s=>{const m=String(s||'').replace(/\./g,'').match(/(\d+)\s*\/\s*(\d+)/);return m?{r:+m[1],t:+m[2],p:Math.max(1,Math.round(+m[1]/+m[2]*100))}:null};
function exDetail(e){
 const L=examsOf(e.tur);const i=L.findIndex(x=>x.id===e.id);const prev=i>0?L[i-1]:null,next=i<L.length-1?L[i+1]:null;
 const R=exRows(e),tot=examNet(e),max=exMax(e),pct=max?tot/max:0;const dl=prev?tot-examNet(prev):null;
 const avg=L.reduce((a,x)=>a+examNet(x),0)/L.length;const best=Math.max(...L.map(examNet));
 const pR=prev?Object.fromEntries(exRows(prev).map(r=>[r.d,r])):{};
 const dAvg=d=>{const v=L.map(x=>exRows(x).find(r=>r.d===d)).filter(r=>r&&(r.D||r.Y));return v.length?v.reduce((a,r)=>a+r.n,0)/v.length:null};
 const sD=R.reduce((a,r)=>a+r.D,0),sY=R.reduce((a,r)=>a+r.Y,0),sB=R.reduce((a,r)=>a+r.B,0);
 const ar=x=>x==null?'':`<span class="${x>=0?'up':'dn'}" style="font-weight:700;color:var(--${x>=0?'ok':'acc'})">${x>=0?'▲':'▼'} ${n1(Math.abs(x))}</span>`;
 const big=R.filter(r=>r.m>=10);const strong=[...R].filter(r=>r.m>=5).sort((a,b)=>b.n/b.m-a.n/a.m)[0];const weakR=[...big].sort((a,b)=>a.n/a.m-b.n/b.m)[0];
 const mostB=[...R].sort((a,b)=>b.B-a.B)[0],mostY=[...R].sort((a,b)=>b.Y-a.Y)[0];
 const ins=[];
 if(strong)ins.push(['up','En güçlü ders',`${strong.d}: %${Math.round(strong.n/strong.m*100)} başarı`]);
 if(weakR&&weakR!==strong)ins.push(['dn','En çok gelişmesi gereken',`${weakR.d}: ${n1(weakR.n)} / ${weakR.m} net`]);
 if(mostB&&mostB.B)ins.push(['','En çok boş',`${mostB.d}: ${mostB.B} soru boş. Konu eksiği olabilir`]);
 if(sY)ins.push(['dn','Yanlışların götürdüğü',`${n1(sY/cz(e.tur))} net (${sY} yanlış${mostY&&mostY.Y?`, en çok ${mostY.d}: ${mostY.Y}`:''})`]);
 if(prev){const ch=R.map(r=>({d:r.d,x:r.n-(pR[r.d]?.n||0)})).filter(c=>pR[c.d]);const up=[...ch].sort((a,b)=>b.x-a.x)[0],dn=[...ch].sort((a,b)=>a.x-b.x)[0];if(up&&up.x>0)ins.push(['up','Önceki denemeye göre en çok artan',`${up.d}: +${n1(up.x)} net`]);if(dn&&dn.x<0)ins.push(['dn','Önceki denemeye göre en çok düşen',`${dn.d}: ${n1(dn.x)} net`])}
 const sr=rankTxt(e.sinif),kr=rankTxt(e.kurum);
 const hmax=Math.max(...L.map(examNet),1);
 const bars=L.map(x=>{const v=examNet(x);return`<button data-a="exSel" data-v="${x.id}" class="${x.id===e.id?'on':''}" aria-pressed="${x.id===e.id}" title="${esc(x.ad||'')}"><em><b>${n1(v)}</b><i style="height:${Math.max(4,Math.round(v/hmax*100))}%"></i></em><span>${esc(fmtD(x.tarih)).replace(' ','<br>')}</span></button>`}).join('');
 const hT=HATA.reduce((a,[k])=>a+(+e.hata?.[k]||0),0);const ks=String(e.konular||'').split(/[,\n;]+/).map(x=>x.trim()).filter(Boolean);
 return`<div class="pan exd">
<div class="row" style="justify-content:space-between;align-items:flex-start;gap:10px"><div><div class="muted sm">${esc(TURAD[e.tur]||e.tur)} · ${esc(fmtD(e.tarih))} ${esc((e.tarih||'').slice(0,4))}</div><h2 style="margin-top:4px">${esc(e.ad||'Deneme')}</h2></div>
<div class="row" style="gap:6px"><button class="btn s" data-a="exSel" data-v="${prev?.id||''}" ${prev?'':'disabled'} aria-label="Önceki deneme">‹</button><button class="btn s" data-a="exSel" data-v="${next?.id||''}" ${next?'':'disabled'} aria-label="Sonraki deneme">›</button></div></div>
<div class="grid g4" style="margin-top:16px">
<div class="fig"><b>${n1(tot)}<small class="muted" style="font-size:.45em"> /${max}</small></b><span>toplam net ${ar(dl)}${tot>=best&&L.length>1?' · <span style="color:var(--ok);font-weight:700">en yüksek</span>':''}</span></div>
<div class="fig"><b>%${n1(Math.round(pct*1000)/10)}</b><span>başarı · ortalama ${n1(avg)} net</span></div>
${e.puan?`<div class="fig"><b>${esc(e.puan)}</b><span>${esc(TURAD[e.tur]||e.tur)} puanı</span></div>`:''}
${sr?`<div class="fig"><b>${sr.r}<small class="muted" style="font-size:.45em"> /${sr.t}</small></b><span>sınıf sırası · ilk %${sr.p}</span></div>`:''}
${kr?`<div class="fig"><b>${kr.r.toLocaleString('tr-TR')}<small class="muted" style="font-size:.45em"> /${kr.t.toLocaleString('tr-TR')}</small></b><span>kurum sırası · ilk %${kr.p}</span></div>`:''}
<div class="fig"><b>${sD}<small class="muted" style="font-size:.45em"> D</small> ${sY}<small class="muted" style="font-size:.45em"> Y</small> ${sB}<small class="muted" style="font-size:.45em"> B</small></b><span>soru dağılımı</span></div></div>
<div class="scroll" style="margin-top:16px"><table class="exT"><thead><tr><th>Ders</th><th>D</th><th>Y</th><th>B</th><th>Net</th><th style="width:26%">Başarı</th><th>Öncekine göre</th><th>Ortalaması</th></tr></thead><tbody>
${R.map(r=>{const q=r.m?Math.max(0,r.n/r.m):0;const pv=pR[r.d];const da=dAvg(r.d);return`<tr><td><b>${esc(r.d)}</b> <span class="muted sm">/${r.m}</span></td><td>${r.D}</td><td>${r.Y||''}</td><td class="muted">${r.B}</td><td><b>${n1(r.n)}</b></td><td><div class="row" style="gap:8px;flex-wrap:nowrap"><div class="bar ${q>=.6?'g':''}" style="flex:1"><i style="width:${Math.round(q*100)}%"></i></div><span class="sm muted" style="width:3em;text-align:end">%${Math.round(q*100)}</span></div></td><td class="sm">${pv?ar(r.n-pv.n):'<span class="muted">–</span>'}</td><td class="sm muted">${da==null?'–':n1(da)}</td></tr>`}).join('')}
<tr class="tot"><td><b>Toplam</b></td><td>${sD}</td><td>${sY}</td><td class="muted">${sB}</td><td><b>${n1(tot)}</b></td><td><div class="row" style="gap:8px;flex-wrap:nowrap"><div class="bar" style="flex:1"><i style="width:${Math.round(pct*100)}%"></i></div><span class="sm muted" style="width:3em;text-align:end">%${Math.round(pct*100)}</span></div></td><td class="sm">${prev?ar(dl):''}</td><td class="sm muted">${n1(avg)}</td></tr></tbody></table></div>
${(e.gizle||[]).length?`<p class="note">Bu denemede ${esc(e.gizle.join(', '))} soruları Matematik satırına dahil.</p>`:''}
<div class="grid g2" style="margin-top:16px;align-items:start">
<div><h3 style="font-size:16px">Bu denemeden çıkanlar</h3>${ins.map(([c,t,s])=>`<div class="alert"><i class="${c==='up'?'o':c==='dn'?'':'m'}"></i><div><b>${esc(t)}</b><div class="muted sm">${esc(s)}</div></div></div>`).join('')}</div>
<div><h3 style="font-size:16px">${esc(TURAD[e.tur]||e.tur)} denemeleri</h3><p class="note">Bir sütuna dokunarak o denemeyi açın.</p><div class="exbars">${bars}</div></div></div>
${hT||ks.length||e.not?`<div class="grid g2" style="margin-top:16px;align-items:start">${hT?`<div><h3 style="font-size:16px">Hata sepeti</h3>${HATA.filter(([k])=>+e.hata?.[k]).map(([k,l])=>`<div style="margin-top:8px"><div class="row" style="justify-content:space-between"><span class="sm">${l}</span><b>${e.hata[k]}</b></div><div class="bar"><i style="width:${Math.round(e.hata[k]/hT*100)}%"></i></div></div>`).join('')}</div>`:''}<div>${ks.length?`<h3 style="font-size:16px">Yanlış / boş konular</h3><div class="chips">${ks.map(k=>`<span class="tag">${esc(k)}</span>`).join('')}</div>`:''}${e.not?`<h3 style="font-size:16px;margin-top:${ks.length?12:0}px">Not</h3><p class="sm" style="margin:6px 0 0">${esc(e.not)}</p>`:''}</div></div>`:''}
<div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn x s" data-a="exDel" data-v="${e.id}">${S.arm==='e'+e.id?'Silinsin mi?':'Denemeyi sil'}</button></div></div>`;
}
function vExams(){
 const p=cur();if(!turler(p).includes(S.examTur))S.examTur=turler(p)[0];const t=S.examTur;const L=dersOf(t,p.alan);
 const list=[...S.exams].sort((a,b)=>(b.tarih||'').localeCompare(a.tarih||''));
 const sel=list.find(x=>x.id===S.exSel)||list[0];
 const mi=L.findIndex(x=>x[0]==='Matematik'),gi=L.findIndex(x=>x[0]==='Geometri');
 const inp=(id,m)=>`<input id="${id}" data-f="ex" type="number" inputmode="numeric" min="0" max="${m}" style="min-height:38px;padding:4px 6px">`;
 const dTxt=e=>{const L2=examsOf(e.tur);const k=L2.findIndex(x=>x.id===e.id);return k>0?examNet(e)-examNet(L2[k-1]):null};
 return`${sel?exDetail(sel):''}<div class="grid g2 ${sel?'sec':''}" style="align-items:start">
<div class="pan"><div class="row" style="justify-content:space-between"><h2>Deneme gir</h2><div class="row" style="gap:6px">${turler(p).length>1?turler(p).map(x=>`<button class="btn s ${t===x?'k':''}" data-a="exT" data-v="${x}">${x}</button>`).join(''):''}</div></div>
<div class="grid g4" style="gap:10px;margin-top:14px"><label>Deneme adı<input id="exAd" placeholder="ör. Kurum ${t} 5"></label><label>Tarih<input id="exTar" type="date" value="${today()}"></label></div>
${mi>=0&&gi>=0?`<label style="display:flex;align-items:center;gap:10px;margin-top:12px;font-size:15px"><input type="checkbox" id="exBir" data-f="ex" style="width:22px;height:22px"> Matematik ve geometri karnede tek satır (${L[mi][1]+L[gi][1]} soru)</label>`:''}
<table style="margin-top:12px"><thead><tr><th>Ders</th><th>D</th><th>Y</th><th>B</th><th>Net</th></tr></thead><tbody>
${L.map(([d,m],i)=>`<tr id="exR${i}"><td><b>${esc(d)}</b> <span class="muted sm" id="exM${i}">/${m}</span></td><td>${inp('exD'+i,m)}</td><td>${inp('exY'+i,m)}</td><td id="exB${i}" class="muted">–</td><td id="exN${i}" style="font-weight:700">–</td></tr>`).join('')}
<tr><td><b>Toplam</b></td><td></td><td></td><td id="exBT" class="muted"></td><td id="exTot" style="font-weight:800;color:var(--acc)">–</td></tr></tbody></table>
<details style="margin-top:12px"><summary class="sm" style="cursor:pointer;font-weight:700">Puan ve sıralama (karnede varsa)</summary><div class="grid g4" style="gap:10px;margin-top:8px"><label>${t==='LGS'?'LGS':TURAD[t]||t} puanı<input id="exPu" inputmode="decimal" placeholder="ör. 299,58"></label><label>Sınıf sırası<input id="exSi" placeholder="ör. 84/119"></label><label>Kurum sırası<input id="exKu" placeholder="ör. 829/1298"></label></div></details>
<h3 style="margin-top:16px;font-size:16px">Hata sepeti</h3><p class="note">Yanlış ve boşların kaçı hangi sebepten? Tahmini de olsa girin.</p>
<div class="grid g4" style="gap:10px;margin-top:8px">${HATA.map(([k,l])=>`<label>${l}<input id="exH_${k}" type="number" inputmode="numeric" min="0"></label>`).join('')}</div>
<label style="margin-top:12px">Yanlış / boş yapılan konular<div class="row" style="gap:6px;flex-wrap:nowrap"><input id="exKi" list="konuDL" placeholder="Konu yazın veya seçin"><button class="btn s" data-a="exKadd">Ekle</button></div></label>
<textarea id="exK" placeholder="Paragraf, Problemler, Optik" style="margin-top:6px;min-height:60px"></textarea>
<button class="btn p" style="margin-top:12px" data-a="exSave">Denemeyi kaydet</button></div>
<div class="pan"><h3>Girilen denemeler</h3>${list.length?`<p class="note">Ayrıntısını görmek için bir denemeye dokunun.</p><div class="exl">${list.map(e=>{const d=dTxt(e);return`<button data-a="exSel" data-v="${e.id}" class="${sel&&sel.id===e.id?'on':''}" aria-pressed="${!!(sel&&sel.id===e.id)}"><span><b>${esc(e.ad||'Deneme')}</b><span class="muted sm">${esc(fmtD(e.tarih))} · ${esc(TURAD[e.tur]||e.tur)}${e.puan?` · ${esc(e.puan)} puan`:''}</span></span><span class="exn"><b>${n1(examNet(e))}</b>${d==null?'':`<span class="${d>=0?'up':'dn'} sm">${d>=0?'▲':'▼'}${n1(Math.abs(d))}</span>`}</span></button>`}).join('')}</div>`:'<div class="empty" style="margin-top:12px">Henüz deneme girilmedi.</div>'}</div></div>`;
}
function exBir(){const p=cur();const L=dersOf(S.examTur,p.alan);const mi=L.findIndex(x=>x[0]==='Matematik'),gi=L.findIndex(x=>x[0]==='Geometri');const on=!!$('#exBir')?.checked;if(mi<0||gi<0)return{on:false,L};const r=$('#exR'+gi);if(r)r.hidden=on;const M=on?L[mi][1]+L[gi][1]:L[mi][1];const mm=$('#exM'+mi);if(mm)mm.textContent='/'+M;for(const k of['exD','exY']){const x=$('#'+k+mi);if(x)x.max=M}return{on,L:L.map(([d,m],i)=>i===mi?[d,M]:[d,m]),gi}}
function liveNet(){const p=cur();if(!p)return;const{on,L,gi}=exBir();let tot=0,bt=0,any=false;L.forEach(([d,m],i)=>{if(on&&i===gi)return;const D=$('#exD'+i)?.value,Y=$('#exY'+i)?.value;const c=$('#exN'+i),b=$('#exB'+i);if(!c)return;if(D===''&&Y===''){c.textContent='–';b.textContent='–';return}any=true;const n=net(D,Y,cz(S.examTur));tot+=n;const bo=m-(+D||0)-(+Y||0);bt+=Math.max(0,bo);b.textContent=bo;c.textContent=n1(n);c.style.color=bo<0?'var(--acc)':''});const t=$('#exTot');if(t)t.textContent=any?n1(tot):'–';const B=$('#exBT');if(B)B.textContent=any?bt:''}
const kcol=v=>v>=70?'var(--ok)':v>=40?'#c98a12':'var(--acc)';
const kbar=v=>`<div class="kbar"><i style="width:${Math.max(2,v)}%;background:${kcol(v)}"></i></div>`;
const kpc=o=>o.ss?Math.round(o.d/o.ss*100):0;
function karneHtml(){
 const K=(S.karne||[])[0];if(!K)return'';
 const all=K.dersler.flatMap(d=>d.konular.map(k=>({...k,ders:d.ders})));
 const weak=all.filter(k=>k.ss>=3).sort((a,b)=>kpc(a)-kpc(b)||b.ss-a.ss).slice(0,10);
 const strong=all.filter(k=>k.ss>=4&&kpc(k)>=80).sort((a,b)=>kpc(b)-kpc(a)||b.ss-a.ss).slice(0,6);
 const row=(k,sub)=>`<div class="krow${sub?' ks':''}"><span>${esc(k.ad)}</span><span class="muted sm">${k.ss} soru · <b class="up">${k.d}D</b> <b class="dn">${k.y}Y</b> ${k.b}B</span>${kbar(kpc(k))}<b style="color:${kcol(kpc(k))}">%${kpc(k)}</b></div>`;
 return`<div class="pan sec"><h2>Konu başarı analizi</h2><p class="note">${esc(K.kaynak||'Kurum karnesi')} · ${esc(K.aciklama||'')} · ${fmtD(K.tarih)}. Yüzde, o konuda gelen soruların kaçının doğru yapıldığını gösterir.</p>
<div class="grid g2" style="margin-top:12px;align-items:start"><div><h3 class="dn" style="margin-bottom:6px">Önce bunlar</h3>${weak.map(k=>`<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid var(--ln)"><span><span class="tag n">${esc(k.ders)}</span> ${esc(k.ad)}</span><b style="color:${kcol(kpc(k))}">%${kpc(k)}</b></div>`).join('')}</div>
<div><h3 class="up" style="margin-bottom:6px">Güçlü olduğun konular</h3>${strong.map(k=>`<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid var(--ln)"><span><span class="tag o">${esc(k.ders)}</span> ${esc(k.ad)}</span><b class="up">%${kpc(k)}</b></div>`).join('')||'<p class="note">Henüz yok.</p>'}</div></div>
<div style="margin-top:16px">${K.dersler.map(d=>`<details class="kr"><summary><b>${esc(d.ders)}</b><span class="muted sm">${d.ss} soru · ${d.d}D ${d.y}Y ${d.b}B</span>${kbar(kpc(d))}<b style="color:${kcol(kpc(d))}">%${kpc(d)}</b></summary>
${d.konular.map(k=>k.alt&&k.alt.length>1?`<details class="kk"><summary>${row(k)}</summary>${k.alt.map(a=>row(a,1)).join('')}</details>`:row(k)).join('')}</details>`).join('')}</div>
<p class="note" style="margin-top:10px">Derse dokununca konular, konuya dokununca alt başlıklar açılır.</p></div>`}
function vAnalysis(){
 const p=cur();const TT=turler(p);const T=examsOf(TT[0]),A=TT[1]?examsOf(TT[1]):[];
 const fig=(L,lab,h)=>{if(!L.length)return`<div class="fig"><b>–</b><span>${lab}</span></div>`;const a=examNet(L.at(-1)),b=L.length>1?examNet(L.at(-2)):null;const d=b==null?'':`<span class="${a>=b?'up':'dn'}" style="font-weight:700"> ${a>=b?'▲':'▼'} ${n1(Math.abs(a-b))}</span>`;return`<div class="fig"><b>${n1(a)}</b><span>${lab}${d}${h?` · hedef ${esc(h)}`:''}</span></div>`};
 const hn=p.hedefNet||{};
 const tbl=t=>{const st=dersStats(t);if(!st.some(s=>s.n))return'';return`<div class="pan"><h3>${TURAD[t]} ders bazında</h3><p class="note">Son 3 denemenin ortalaması; ok, önceki 3 denemeye göre değişim.</p><table style="margin-top:8px"><thead><tr><th>Ders</th><th>Ort. net</th><th style="width:38%">Başarı</th></tr></thead><tbody>${st.map(s=>`<tr><td><b>${esc(s.d)}</b>${hn[s.key]?`<div class="muted sm">hedef ${esc(hn[s.key])}</div>`:''}</td><td>${s.avg==null?'–':n1(s.avg)+' <span class="muted sm">/'+s.m+'</span>'}${s.trend!=null?` <span class="${s.trend>=0?'up':'dn'} sm">${s.trend>=0?'▲':'▼'}${n1(Math.abs(s.trend))}</span>`:''}</td><td>${s.pct==null?'':`<div class="row" style="gap:8px;flex-wrap:nowrap"><div class="bar" style="flex:1"><i style="width:${Math.round(s.pct*100)}%;background:${s.pct<.4?'var(--acc)':s.pct<.7?'var(--mut)':'var(--ok)'}"></i></div><span class="sm">%${Math.round(s.pct*100)}</span></div>`}</td></tr>`).join('')}</tbody></table></div>`};
 const weak=TT.flatMap(t=>dersStats(t).filter(s=>s.pct!=null)).sort((a,b)=>a.pct-b.pct).slice(0,4);
 const recent=S.exams.slice().sort((a,b)=>(b.tarih||'').localeCompare(a.tarih||''));
 const freq={};for(const e of recent.slice(0,10))for(const k of String(e.konular||'').split(/[,\n;]+/).map(x=>x.trim()).filter(Boolean)){const key=k.toLocaleLowerCase('tr');freq[key]=freq[key]||{k,n:0};freq[key].n++}
 const top=Object.values(freq).sort((a,b)=>b.n-a.n).slice(0,12);
 const H={};let hT=0;for(const e of recent.slice(0,5))for(const[k]of HATA){H[k]=(H[k]||0)+(+e.hata?.[k]||0);hT+=+e.hata?.[k]||0}
 if(!S.exams.length)return`<div class="pan"><h2>Deneme analizi</h2><div class="empty" style="margin-top:14px">Analiz için önce Denemeler sekmesinden deneme sonuçlarını girin.</div></div>${karneHtml()}`;
 const title=T.length>1?(examNet(T.at(-1))>=examNet(T.at(-2))?`${TURAD[TT[0]]} neti yükseliyor`:`Son ${TURAD[TT[0]]} denemesinde düşüş var`):'Deneme analizi';
 const hTop=hT?HATA.slice().sort((a,b)=>(H[b[0]]||0)-(H[a[0]]||0))[0]:null;
 const advice={bilgi:'Hataların çoğu bilgi eksiğinden: ilgili konulara konu tekrarı ve kolay-orta soru ekleyin.',dikkat:'Hataların çoğu dikkatsizlikten: soru kökünü işaretleme ve son 5 dakikada kontrol alışkanlığı çalışın.',sure:'Süre yetmiyor: süre tutarak branş denemeleri ve turlama tekniği çalışın.',yorum:'Soruyu yanlış yorumluyor: paragraf ve yeni nesil soru okuma pratiği ekleyin.'};
 return`<div class="pan"><h2>${title}</h2>
<div class="grid g4" style="margin-top:16px">${fig(T,`son ${TURAD[TT[0]]} neti`,p.hedefTYT)}${TT[1]&&p.alan!=='DİL'?fig(A,'son AYT neti',p.hedefAYT):''}<div class="fig"><b>${S.exams.length}</b><span>deneme girildi</span></div><div class="fig"><b>${T.length?n1(T.slice(-3).reduce((a,e)=>a+examNet(e),0)/Math.min(3,T.length)):'–'}</b><span>${TURAD[TT[0]]} son 3 ortalama</span></div></div>
<svg id="chart" width="100%" height="240" style="display:block;margin-top:18px" role="img" aria-label="Net gelişim grafiği"></svg></div>
<div class="grid g2 sec" style="align-items:start">${TT.map(tbl).join('')}</div>
${karneHtml()}
<div class="grid g3 sec" style="align-items:start">
<div class="pan"><h3>Hata sepeti</h3><p class="note">Son 5 denemedeki yanlış ve boşların sebebi.</p>${hT?HATA.map(([k,l])=>`<div style="margin-top:10px"><div class="row" style="justify-content:space-between"><span>${l}</span><b>${H[k]||0}</b></div><div class="bar"><i style="width:${Math.round((H[k]||0)/hT*100)}%"></i></div></div>`).join('')+`<p class="sm" style="margin:12px 0 0"><b>${esc(advice[hTop[0]])}</b></p>`:'<p class="note">Deneme girerken hata sepetini doldurursanız burada görünür.</p>'}</div>
<div class="pan"><h3>Öncelikli dersler</h3><p class="note">Program oluşturulurken bu derslere daha çok blok verilir.</p>${weak.map((s,i)=>`<div class="row" style="justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--ln)"><b>${i+1}. ${esc(s.key)}</b><span class="dn" style="font-weight:700">%${Math.round(s.pct*100)}</span></div>`).join('')}</div>
<div class="pan"><h3>En sık yanlış yapılan konular</h3>${top.length?`<div class="chips">${top.map(x=>`<span class="tag ${x.n>1?'':'n'}" style="font-size:14px;padding:5px 11px">${esc(x.k)} ×${x.n}</span>`).join('')}</div><button class="btn s k" style="margin-top:12px" data-a="toTekrar">Eksik konulara ekle</button><p class="note">Konu listesinde eşleşenler “eksik” işaretlenir; programa her gün eksik kapatma soruları eklenir.</p>`:'<p class="note">Deneme girerken yanlış konuları yazarsanız burada toplanır.</p>'}</div></div>
`;
}
function drawChart(){
 const svg=$('#chart');if(!svg)return;const W=svg.clientWidth||600,H=240,pl=34,pr=60,pt=14,pb=28;
 const TT=turler();const T=examsOf(TT[0]),A=TT[1]?examsOf(TT[1]):[];const all=[...new Set([...T,...A].map(e=>e.tarih))].sort();
 if(!all.length){svg.innerHTML='';return}
 const p=cur();const vals=[...T,...A].map(examNet).concat([+p.hedefTYT||0,+p.hedefAYT||0]);const max=Math.max(10,...vals)*1.1;const min=Math.min(0,...vals);
 const x=d=>pl+(all.length<2?(W-pl-pr)/2:all.indexOf(d)/(all.length-1)*(W-pl-pr));const y=v=>pt+(1-(v-min)/(max-min))*(H-pt-pb);
 let g='';const st=max>60?20:10;for(let v=0;v<=max;v+=st)g+=`<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--ln)"/><text x="${pl-6}" y="${y(v)+4}" font-size="12" text-anchor="end" fill="var(--mut)">${v}</text>`;
 const tgt=(h,col,lab)=>h?`<line x1="${pl}" x2="${W-pr}" y1="${y(+h)}" y2="${y(+h)}" stroke="${col}" stroke-dasharray="5 5" opacity=".6"/><text x="${W-pr+6}" y="${y(+h)+4}" font-size="11" fill="${col}">${lab} hedef</text>`:'';
 const ser=(L,col,lab)=>{if(!L.length)return'';const pts=L.map(e=>[x(e.tarih),y(examNet(e))]);const l=pts.at(-1);return`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${col}"/>`).join('')}<text x="${Math.min(l[0]+8,W-pr+4)}" y="${l[1]-8}" font-size="13" font-weight="700" fill="${col}">${lab} ${n1(examNet(L.at(-1)))}</text>`};
 const lbl=all.length>1?[all[0],all.at(-1)]:all;
 svg.innerHTML=g+(T.length?tgt(p.hedefTYT,'var(--acc)',TURAD[TT[0]]):'')+(A.length?tgt(p.hedefAYT,'var(--ink)','AYT'):'')+ser(T,'var(--acc)',TURAD[TT[0]])+ser(A,'var(--ink)','AYT')+lbl.map(d=>`<text x="${x(d)}" y="${H-8}" font-size="12" text-anchor="middle" fill="var(--mut)">${esc(fmtD(d))}</text>`).join('');
 const ai=$('#ai');if(ai)ai.textContent=S.ai;
 if(!drawChart.ro){drawChart.ro=new ResizeObserver(()=>{const s=$('#chart');if(s&&s.clientWidth!==drawChart.w){drawChart.w=s.clientWidth;drawChart()}})}
 drawChart.ro.disconnect();drawChart.ro.observe(svg);drawChart.w=W;
}

function vGoals(){
 const p=cur();const TT=turler(p);const T=examsOf(TT[0]),A=TT[1]?examsOf(TT[1]):[];const w=weekStats(today());
 const tu=S.books.reduce((a,b)=>a+(b.uniteler||[]).length,0),ok=S.books.reduce((a,b)=>a+bookProg(b).ok,0);const k=konuStats();
 const pr=(lab,v,h,fmt=x=>x)=>`<div style="margin-top:14px"><div class="row" style="justify-content:space-between"><b>${lab}</b><span class="sm">${v==null?'veri yok':fmt(v)}${h?' / '+esc(h):''}</span></div><div class="bar" style="margin-top:6px"><i style="width:${h&&v!=null?Math.min(100,Math.round(v/h*100)):0}%"></i></div></div>`;
 const fld=(k,l,t='text',ph='')=>`<label>${l}<input id="pf_${k}" data-f="p" data-k="${k}" type="${t}" ${t==='number'?'inputmode="decimal"':''} value="${esc(p[k]??'')}" placeholder="${ph}"></label>`;
 const gl=[...S.goals].sort((a,b)=>(a.tamam?1:0)-(b.tamam?1:0)||(a.bitis||'').localeCompare(b.bitis||''));
 const hn=p.hedefNet||{};const st=allStats();
 const gap=dersKeys(p.alan).map(d=>{const s=st[d];const h=hn[d];const g=h!=null&&h!==''&&s?.avg!=null?h-s.avg:null;return{d,s,h,g}});
 const ord=[...gap].filter(x=>x.g!=null&&x.g>0).sort((a,b)=>b.g-a.g);
 return`<div class="grid g2" style="align-items:start"><div class="pan"><h2>Hedefler</h2>
${pr(`${TURAD[TT[0]]} net`,T.length?Math.round(examNet(T.at(-1))*100)/100:null,p.hedefTYT,n1)}${!TT[1]||p.alan==='DİL'?'':pr('AYT net',A.length?Math.round(examNet(A.at(-1))*100)/100:null,p.hedefAYT,n1)}
${pr('Bu hafta çözülen soru',w.soru,p.haftalikSoru)}${pr('Bu hafta tamamlanan görev',w.done,w.tot||null)}${pr('Biten konu',k.bit,k.tot||null)}${tu?pr('Kitaplarda biten ünite',ok,tu):''}
<div class="grid g4" style="gap:10px;margin-top:20px">${fld('hedefTYT',`${TURAD[TT[0]]} net hedefi`,'number',snv(p)==='YKS'?'ör. 95':'ör. 80')}${TT[1]?fld('hedefAYT','AYT net hedefi','number','ör. 60'):''}${fld('haftalikSoru','Haftalık soru hedefi','number','ör. 1500')}${fld('sinavTarihi','Sınav tarihi','date')}</div>
${fld('hedefBolum',snv(p)==='LGS'?'Hedef lise':snv(p)==='OKUL'?'Hedef (ör. karne ortalaması)':'Hedef bölüm / üniversite','text','ör. Hacettepe Tıp')}<p class="note">Sınav tarihini resmi takvim açıklanınca girin; geri sayım ve konu kotası buna göre hesaplanır.</p></div>
<div class="pan"><h3>Boşluk analizi</h3><p class="note">Ders bazında hedef neti girin. Program, hedefin en gerisindeki derslere daha çok blok verir.</p>
<table style="margin-top:8px"><thead><tr><th>Ders</th><th>Şu an</th><th>Hedef</th><th>Fark</th></tr></thead><tbody>${gap.map(x=>`<tr><td><b>${esc(x.d)}</b> <span class="muted sm">/${qCount(x.d)}</span></td><td>${x.s?.avg!=null?n1(x.s.avg):'–'}</td><td><input type="number" inputmode="decimal" id="hn_${hsh(x.d)}" data-f="hn" data-k="${esc(x.d)}" value="${esc(x.h??'')}" style="min-height:36px;padding:4px 8px;max-width:80px"></td><td class="${x.g>0?'dn':'up'}" style="font-weight:700">${x.g==null?'':(x.g>0?'-':'+')+n1(Math.abs(x.g))}</td></tr>`).join('')}</tbody></table>
${ord.length?`<p class="sm" style="margin:12px 0 0">En büyük açık: <b>${ord.slice(0,3).map(x=>esc(x.d)).join(', ')}</b></p>`:''}</div></div>
<div class="pan sec"><h3>Kişisel hedefler</h3><div class="grid g4" style="gap:10px;margin-top:12px"><label style="grid-column:1/-1">Hedef<input id="glM" placeholder="ör. Bu hafta 3 paragraf denemesi"></label><label>Süre<select id="glT"><option>Haftalık</option><option>Aylık</option><option>Genel</option></select></label><label>Bitiş<input id="glB" type="date"></label></div><button class="btn p" style="margin-top:10px" data-a="gadd">Hedef ekle</button>
<div style="margin-top:14px">${gl.length?gl.map(g=>`<div class="task${g.tamam?' done':''}"><button class="chk" data-a="gdone" data-v="${g.id}" aria-pressed="${!!g.tamam}" aria-label="Hedef tamamlandı">${g.tamam?'✓':''}</button><div><div class="tt">${esc(g.metin)}</div><div class="muted sm">${esc(g.tur)}${g.bitis?' · '+esc(fmtD(g.bitis)):''}${!g.tamam&&g.bitis&&g.bitis<today()?' · <span class="dn">süresi geçti</span>':''}</div></div><button class="btn x s" data-a="gdel" data-v="${g.id}">${S.arm==='g'+g.id?'Sil?':'✕'}</button></div>`).join(''):'<p class="note">Henüz kişisel hedef yok.</p>'}</div></div>`;
}

function vMeet(){
 const L=[...S.meets].filter(m=>m.id!=='kocnotu').sort((a,b)=>(b.tarih||'').localeCompare(a.tarih||''));const w=weekStats(today());
 return`<div class="grid g2" style="align-items:start"><div class="pan"><h2>Görüşmeler</h2><p class="note">Haftalık koç görüşmelerini, alınan kararları ve öğrenciye verilen ödevleri kaydedin.</p>
<div class="grid" style="gap:10px;margin-top:12px"><div class="grid g4" style="gap:10px"><label>Tarih<input id="mtT" type="date" value="${today()}"></label><label>Sonraki görüşme<input id="mtS" type="date" value="${addDays(today(),7)}"></label><label>Ruh hali / motivasyon<select id="mtM"><option value="">–</option><option>Çok iyi</option><option>İyi</option><option>Orta</option><option>Düşük</option></select></label></div>
<label>Konuşulanlar<textarea id="mtK" placeholder="Bu hafta neler iyi gitti, zorlandığı yerler…"></textarea></label>
<label>Kararlar ve ödevler<textarea id="mtA" placeholder="Her satıra bir karar/ödev"></textarea></label>
<button class="btn s" data-a="mtFill">Bu haftanın özetini ekle</button>
<button class="btn p" data-a="mtSave">Görüşmeyi kaydet</button></div></div>
<div class="pan"><h3>Geçmiş görüşmeler</h3>${L.length?L.map(m=>`<div style="padding:12px 0;border-bottom:1px solid var(--ln)"><div class="row" style="justify-content:space-between"><b>${esc(fmtD(m.tarih))} ${GUN[pd(m.tarih).getDay()]}</b><span class="row" style="gap:6px">${m.ruh?`<span class="tag n">${esc(m.ruh)}</span>`:''}<button class="btn x s" data-a="mtDel" data-v="${m.id}">${S.arm==='m'+m.id?'Silinsin mi?':'Sil'}</button></span></div>
${m.konusulan?`<div style="white-space:pre-wrap;margin-top:6px">${esc(m.konusulan)}</div>`:''}${m.kararlar?`<div class="sm" style="margin-top:8px"><b>Kararlar:</b><div style="white-space:pre-wrap">${esc(m.kararlar)}</div></div>`:''}${m.sonraki?`<div class="muted sm" style="margin-top:6px">Sonraki görüşme: ${esc(fmtD(m.sonraki))}</div>`:''}</div>`).join(''):'<p class="note">Henüz görüşme kaydı yok.</p>'}</div></div>`;
}

/* ---------- mail ---------- */
function mailText(){
 const p=cur();const L=[];let sub='';
 if(S.mail==='gunluk'){const g=S.plans[S.day]?.gorevler||[];sub=`${p.ad} – ${fmtD(S.day)} ${GUN[pd(S.day).getDay()]} çalışma programı`;
  L.push(`Merhaba ${p.ad},`,'',`${fmtD(S.day)} ${GUN[pd(S.day).getDay()]} için çalışma programın:`,'');
  if(!g.length)L.push('(Bu gün için program henüz oluşturulmadı.)');
  g.forEach((t,i)=>L.push(`${i+1}. ${t.saat?t.saat+' · ':''}[${t.yapildi?'x':' '}] ${t.ders} – ${t.eks?'Eksik kapatma: ':t.tur==='tekrar'?'Tekrar: ':''}${t.konu}${t.kitap?' ('+t.kitap+')':''} · ${t.sure} dk${t.hedefSoru?' · hedef '+t.hedefSoru+' soru':''}`));
  const due=dueList(S.day);if(due.length)L.push('',`Tekrar sırası gelen konular: ${due.slice(0,8).map(o=>o.konu).join(', ')}`);
  L.push('','Bitirdiğin her görev için çözdüğün soru, yanlış ve boş sayısını yazıp bu maile cevap ver.','Kolay gelsin!')}
 else if(S.mail==='haftalik'){const w=weekStats(S.day);const r=weekRange(S.day);const k=konuStats();sub=`${p.ad} – haftalık koçluk raporu (${fmtD(r[0])} – ${fmtD(r[6])})`;
  L.push(`${p.ad} haftalık koçluk raporu`,`${fmtD(r[0])} – ${fmtD(r[6])}`,'','ÇALIŞMA',`- Görev tamamlama: ${w.done}/${w.tot} (%${w.tot?Math.round(w.done/w.tot*100):0})`,`- Çalışma süresi: ${Math.round(w.min/6)/10} saat`,`- Çözülen soru: ${w.soru}${p.haftalikSoru?' / hedef '+p.haftalikSoru:''}${w.soru?` · doğruluk %${Math.round(Math.max(0,w.soru-w.yan-w.bos)/w.soru*100)}`:''}`,`- Kesintisiz çalışma serisi: ${streak()} gün`);
  L.push('','KONULAR',`- Biten konu: ${k.bit}/${k.tot} (%${k.tot?Math.round(k.bit/k.tot*100):0})`,`- Tekrar sırası gelen: ${dueList(today()).length}`);
  const EK=Object.values(S.konu).filter(o=>o.eksik);if(EK.length)L.push(`- Eksik konular: ${EK.map(o=>o.konu).join(', ')}`);
  const ex=S.exams.filter(e=>e.tarih>=r[0]&&e.tarih<=r[6]);if(ex.length){L.push('','DENEMELER');ex.forEach(e=>L.push(`- ${fmtD(e.tarih)} ${e.tur} ${e.ad||''}: ${n1(examNet(e))} net`))}
  const A=alerts().filter(a=>a[0]!=='m');if(A.length){L.push('','DİKKAT EDİLECEKLER');A.forEach(a=>L.push(`- ${a[1]}`))}
  const gl=S.goals.filter(g=>!g.tamam);if(gl.length){L.push('','AÇIK HEDEFLER');gl.forEach(g=>L.push(`- ${g.metin}${g.bitis?' ('+fmtD(g.bitis)+')':''}`))}}
 else if(S.mail==='deneme'){const e=[...S.exams].sort((a,b)=>(b.tarih||'').localeCompare(a.tarih||''))[0];
  if(!e){sub='Deneme sonucu';L.push('Henüz deneme girilmedi.')}else{sub=`${p.ad} – ${e.tur} deneme sonucu (${fmtD(e.tarih)})`;L.push(`${e.ad||e.tur+' denemesi'} – ${fmtD(e.tarih)}`,'');
   for(const[d,m]of dersOf(e.tur,p.alan)){const r=e.sonuc?.[d];if(r)L.push(`${d}: ${r.d||0} D / ${r.y||0} Y / ${Math.max(0,m-(r.d||0)-(r.y||0))} B → ${n1(net(r.d,r.y,cz(e.tur)))} net`)}
   L.push('',`Toplam: ${n1(examNet(e))} net`);const prev=examsOf(e.tur).filter(x=>x.id!==e.id&&x.tarih<=e.tarih).at(-1);if(prev)L.push(`Önceki denemeye göre: ${examNet(e)-examNet(prev)>=0?'+':''}${n1(examNet(e)-examNet(prev))} net`);
   const h=HATA.filter(([k])=>+e.hata?.[k]).map(([k,l])=>`${l} ${e.hata[k]}`);if(h.length)L.push(`Hata dağılımı: ${h.join(', ')}`);
   if(e.konular)L.push('',`Tekrar edilecek konular: ${e.konular}`)}}
 else{const m=[...S.meets].filter(x=>x.id!=='kocnotu').sort((a,b)=>(b.tarih||'').localeCompare(a.tarih||''))[0];
  if(!m){sub='Görüşme özeti';L.push('Henüz görüşme kaydı yok.')}else{sub=`${p.ad} – ${fmtD(m.tarih)} koçluk görüşmesi özeti`;L.push(`${fmtD(m.tarih)} görüşme özeti`,'');if(m.konusulan)L.push(m.konusulan,'');if(m.kararlar){L.push('Kararlar ve ödevler:');m.kararlar.split('\n').filter(Boolean).forEach(x=>L.push('- '+x.trim()))}if(m.sonraki)L.push('',`Sonraki görüşme: ${fmtD(m.sonraki)} ${GUN[pd(m.sonraki).getDay()]}`)}}
 L.push('','—','Koçun: @acilinbenogretmennim');
 return{sub,body:L.join('\n')};
}
function vMail(){
 const p=cur();const to=S.to==='veli'?p.veliEmail:S.to==='ikisi'?[p.email,p.veliEmail].filter(Boolean).join(','):p.email;
 const{sub,body}=mailText();const href=`mailto:${encodeURIComponent(to||'').replace(/%2C/g,',').replace(/%40/g,'@')}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
 return`<div class="grid g2" style="align-items:start"><div class="pan"><h2>Mail ile gönder</h2><p class="note">Program, veli raporu, deneme sonucu veya görüşme özeti hazır metin olarak oluşur; mail uygulamanızda açılır ya da kopyalayıp yapıştırırsınız.</p>
<div class="row" style="margin-top:14px;gap:6px">${[['gunluk','Günlük program'],['haftalik','Haftalık rapor'],['deneme','Son deneme'],['gorusme','Görüşme özeti']].map(([k,v])=>`<button class="btn s ${S.mail===k?'k':''}" data-a="mailT" data-v="${k}">${v}</button>`).join('')}</div>
<div class="row" style="margin-top:10px;gap:6px">${[['ogrenci','Öğrenciye'],['veli','Veliye'],['ikisi','İkisine']].map(([k,v])=>`<button class="btn s ${S.to===k?'k':''}" data-a="mailTo" data-v="${k}">${v}</button>`).join('')}</div>
${['gunluk','haftalik'].includes(S.mail)?`<div class="row sm" style="margin-top:12px;gap:6px">Tarih: <button class="btn s" data-a="mday" data-v="-1">‹</button><b>${esc(fmtD(S.day))}</b><button class="btn s" data-a="mday" data-v="1">›</button></div>`:''}
<p class="sm" style="margin:10px 0 0">Alıcı: <b>${esc(to||'— Öğrenci sekmesinden e-posta girin')}</b></p>
<div class="row" style="margin-top:14px"><a class="btn p" style="display:inline-grid;place-items:center;text-decoration:none" href="${esc(href)}">Mail uygulamasında aç</a><button class="btn" data-a="copy">Metni kopyala</button></div></div>
<div class="pan"><div class="muted sm">Konu</div><div class="tt">${esc(sub)}</div><textarea id="mailBody" readonly style="margin-top:10px;min-height:340px;font-size:15px">${esc(body)}</textarea></div></div>`;
}

function vFirst(){return`<div class="pan" style="max-width:560px"><h2>${S.students.length?'Yeni öğrenci ekle':'İlk öğrencini ekle'}</h2><p class="muted">Adını ve alanını seçin; konu listesi hazır gelir, program otomatik oluşur. Öğrencinin e-postasını Ayarlar'dan girince kendi hesabıyla giriş yapabilir.</p>
<div class="grid" style="gap:12px"><label>Öğrenci adı<input id="nsAd" placeholder="Ad Soyad"></label>
<label>Hizmet<select id="nsSinav">${Object.entries(SNV).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
<label>Alan (YKS için)<select id="nsAlan">${Object.entries(ALAN).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
<label>Öğrenci e-postası (isteğe bağlı)<input id="nsMail" type="email" placeholder="ogrenci@ornek.com"></label>
<button class="btn p" data-a="newStudent">Öğrenciyi ekle</button>
<label class="btn" style="display:inline-grid;place-items:center;color:var(--ink);cursor:pointer">ya da yedek dosyasından yükle<input type="file" accept="application/json,.json" data-f="imp" id="impFile0" hidden></label></div></div>`}

function vListe(){
 const td=today();
 return`<h2>Öğrencilerim</h2><p class="note" style="margin-bottom:16px">${S.students.length} öğrenci. Birine dokunarak açın.</p>
<div class="grid g3">${S.students.map(s=>`<button class="pan scard${s.id===S.sid?' on':''}" data-a="openStu" data-v="${s.id}"><div class="row" style="justify-content:space-between;align-items:flex-start"><b style="font-size:19px">${esc(s.ad)}</b>${s.id===S.sid?'<span class="tag">açık</span>':''}</div>
<div class="muted sm">${esc([s.sinif,(s.sinav||'YKS')==='YKS'?ALAN[s.alan]:SNV[s.sinav]].filter(Boolean).join(' · '))}</div>
<div class="sm" style="margin-top:10px">${s._bagli?'<span class="tag o">Hesabı bağlı</span>':s.email?'<span class="tag n">Kayıt bekleniyor</span>':'<span class="tag n">E-posta girilmedi</span>'}${s.sinavTarihi&&diffDays(td,s.sinavTarihi)>=0?` <span class="muted">· ${diffDays(td,s.sinavTarihi)} gün</span>`:''}</div></button>`).join('')}</div>
<div class="sec">${vFirst()}</div>`;
}

function vStudent(){
 const p=cur();if(!p)return vFirst();
 const fld=(k,l,t='text',ph='')=>`<label>${l}<input id="sf_${k}" data-f="p" data-k="${k}" type="${t}" ${t==='number'?'inputmode="decimal"':''} value="${esc(p?.[k]??'')}" placeholder="${ph}"></label>`;
 const sa=p.saatler||[];
 const wa=`https://wa.me/?text=${encodeURIComponent(`Merhaba ${p.ad}, YKS koçluk sitemiz hazır: ${SITE}\n"Hesap oluştur"a dokun ve ${p.email||'sana söylediğim e-posta'} ile kayıt ol. Programın, konuların ve denemelerin orada.\n— @acilinbenogretmennim`)}`;
 return`<div class="grid g2" style="align-items:start">
<div class="pan"><h2>Öğrenci girişi</h2>
${p._bagli?`<p class="okmsg">✓ ${esc(p.ad)} kendi hesabıyla bağlı (${esc(p.email)}). Girdiği her şeyi anında görürsünüz.</p>`:p.email?`<p class="note"><b>Kayıt bekleniyor.</b> ${esc(p.ad)}, siteye <b>${esc(p.email)}</b> ile kayıt olunca hesabı otomatik bağlanır.</p>`:`<p class="note">Önce aşağıdaki “Öğrenci e-postası” alanını doldurun.</p>`}
<ol class="sm" style="margin:12px 0 0;padding-left:20px;line-height:1.8"><li>Öğrencinin e-postasını aşağıya yazın.</li><li>Site adresini öğrenciye gönderin.</li><li>Öğrenci “Hesap oluştur” ile aynı e-postayla kayıt olur; sadece kendi ekranını görür.</li></ol>
<div class="row" style="margin-top:12px;gap:6px;flex-wrap:nowrap"><input id="stLink" readonly value="${esc(SITE)}"><button class="btn k" data-a="copyLink" data-v="${esc(SITE)}">Kopyala</button></div>
<a class="btn" style="display:inline-grid;place-items:center;text-decoration:none;margin-top:10px" href="${esc(wa)}" target="_blank" rel="noopener">WhatsApp ile gönder</a></div>
<div class="pan"><h3>Öğrenci bilgileri</h3><div class="grid" style="gap:10px;margin-top:12px">${fld('ad','Ad soyad')}
<label>Hizmet<select data-f="p" data-k="sinav" id="sf_sinav">${Object.entries(SNV).map(([k,v])=>`<option value="${k}" ${snv(p)===k?'selected':''}>${v}</option>`).join('')}</select></label>
<div class="grid g4" style="gap:10px"><label ${snv(p)!=='YKS'?'hidden':''}>Alan<select data-f="p" data-k="alan" id="sf_alan">${Object.entries(ALAN).map(([k,v])=>`<option value="${k}" ${p.alan===k?'selected':''}>${v}</option>`).join('')}</select></label>${fld('sinif','Sınıf','text','12. sınıf / Mezun')}</div>
<label>Defter<select data-f="p" data-k="defter" id="sf_defter"><option value="yanlis" ${(p.defter||'yanlis')==='yanlis'?'selected':''}>Yanlış defteri</option><option value="gunluk" ${p.defter==='gunluk'?'selected':''}>Günlük çözümler (fotoğraflı)</option><option value="ikisi" ${p.defter==='ikisi'?'selected':''}>İkisi de</option></select></label>
${fld('email','Öğrenci e-postası (giriş için)','email')}${fld('veliEmail','Veli e-postası','email')}
<div class="grid g4" style="gap:10px">${fld('saat','Günlük çalışma (saat)','number','6')}${fld('baslangic','Başlangıç saati','time')}
<label>Deneme günü<select data-f="p" data-k="denemeGunu" id="sf_dg"><option value="">Yok</option>${GUN.map((g,i)=>`<option value="${i}" ${String(p.denemeGunu)===String(i)?'selected':''}>${g}</option>`).join('')}</select></label></div>
<details style="margin-top:4px"><summary class="sm" style="cursor:pointer;font-weight:600">Gelişmiş ayarlar</summary><div class="grid" style="gap:10px;margin-top:10px">${fld('blok','Blok süresi (dk)','number','50')}
<div><div class="sm muted" style="font-weight:500;margin-bottom:4px">Güne göre çalışma saati (boş = varsayılan, 0 = izin)</div>
<div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px">${[1,2,3,4,5,6,0].map(i=>`<label style="text-align:center">${GK[i]}<input id="sa_${i}" data-f="sa" data-k="${i}" type="number" inputmode="decimal" value="${esc(sa[i]??'')}" placeholder="${esc(p.saat||6)}" style="padding:6px 2px;text-align:center"></label>`).join('')}</div></div></div></details>
<label>Koç notları (öğrenci görmez)<textarea id="sf_not" data-f="kn" placeholder="Güçlü yanlar, dikkat edilecekler…">${esc((S.meets.find(m=>m.id==='kocnotu')||{}).not||p.notlar||'')}</textarea></label></div></div>
<div class="pan"><h3>Yedek</h3><p class="note">Bu öğrencinin tüm verisini dosya olarak indirin ya da bir yedekten geri yükleyin.</p>
<div class="row" style="margin-top:12px"><button class="btn" data-a="exportJ">Yedeği indir</button><label class="btn" style="display:inline-grid;place-items:center;color:var(--ink);cursor:pointer">Yedekten yükle<input type="file" accept="application/json,.json" data-f="imp" id="impFile" hidden></label></div>
<button class="btn x" style="margin-top:14px" data-a="sdel">${S.arm==='s'?'Öğrenci ve tüm verisi silinsin mi? Tekrar dokun':'Öğrenciyi sil'}</button></div></div>`;
}

/* ---------- eğlence: tema, motivasyon, puan, rozet, çark ---------- */
const PALS=[['pastel','Logo','#a9bcd0'],['tugla','Tuğla','#c8371e'],['okyanus','Okyanus','#1f6fd1'],['orman','Orman','#23845a'],['lavanta','Lavanta','#6d4ce0'],['seker','Şeker','#d6336c'],['gunes','Güneş','#e07000']];
function setPal(k){document.documentElement.dataset.pal=k;try{localStorage.setItem('yks_pal',k)}catch(e){}const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(document.querySelector('header')||document.body).backgroundColor||'#161412';palRow()}
function palRow(){const r=$('#palRow');if(!r)return;const cur=document.documentElement.dataset.pal||'pastel';r.innerHTML=PALS.map(([k,l,c])=>`<button class="pdot" data-a="pal" data-v="${k}" aria-pressed="${cur===k}" aria-label="${l}" title="${l}" style="background:${c}"></button>`).join('')}

const SOZ=["Bugün çözdüğün her soru, sınav günü sana geri dönecek.","Hedefin uzak görünebilir; ama her gün bir adım yaklaşıyorsun.","Zor konu yoktur, henüz yeterince tekrar edilmemiş konu vardır.","Yorulduğunda dinlen, ama vazgeçme.","Bir deneme sadece bir fotoğraftır; filmin sonunu sen yazarsın.","Küçük ama düzenli adımlar, büyük ama düzensiz sıçramalardan güçlüdür.","Yanlışların sana nereye çalışman gerektiğini gösteren haritadır.","Bugün kendinle yarış; dünkü halinden biraz daha iyi ol.","Odaklandığın 50 dakika, dağıldığın 3 saatten değerlidir.","Başarı, istemediğin günlerde de masaya oturabilmektir.","Her tamamlanan görev, kendine verdiğin bir sözün tutulmasıdır.","Net artışı bir gecede olmaz; ama her gece biraz olur.","Planına güven, sürecine sabret.","Bugünün tekrarı, yarının kolaylığıdır.","Telefonu bırak, kalemi al: geleceğin seni izliyor.","Kendini başkalarıyla değil, geçen haftaki sen ile kıyasla.","Bir paragraf daha, bir soru daha, bir adım daha.","Zorlandığın yer, büyüdüğün yerdir.","Disiplin, motivasyon bittiğinde devreye giren güçtür.","Hayalindeki bölüm, bugün çözdüğün testlerin toplamı.","Hata yapmaktan korkma; aynı hatayı tekrar etmemeye odaklan.","Molayı hak etmek, molayı keyifli kılar.","Sınav bir maraton: tempoyu koru, nefesini ayarla.","Bugün elinden gelenin en iyisini yap; gerisi sonuçların işi.","Çalışmanın en güzel kısmı, bildiğin konuların çoğalmasıdır.","Kendine inan; koçun da sana inanıyor.","Bir konuyu bitirmek, bir kapıyı açmaktır.","Sabah ilk görevi bitir; gün kendiliğinden toparlanır.","Erteleme, yarına iki kat iş bırakmaktır.","Emek hiçbir zaman kaybolmaz; sadece biraz gecikir.","Bugün yorgunsan küçük başla, ama başla.","Sessiz çalışan, sonucu konuşturur.","Her yeni gün, programına sadık kalmak için yeni bir şans.","Zihnini besle: su iç, uyu, hareket et.","Deneme netlerin değil, çalışma alışkanlıkların seni tanımlar.","İmkânsız gibi görünen her şey, bitene kadar öyle görünür.","Hedef koy, plan yap, uygula, tekrar et.","Bugün çalıştığın konu, yarın sana zaman kazandıracak.","Sınava kadar her gün bir tuğla koy; duvar kendiliğinden yükselir.","Gülümse; bugün de buradasın ve devam ediyorsun."];
const sozFor=d=>{const t=pd(d);const n=Math.floor((t-new Date(t.getFullYear(),0,0))/864e5);return SOZ[(n+t.getFullYear())%SOZ.length]};

const CARK0=['15 dk ekstra mola','+20 bonus puan','Sevdiğin bir atıştırmalık','Bir bölüm dizi','+50 bonus puan','20 dk serbest telefon','Bir daha çevir!','Koçundan övgü mesajı'];
const carkList=()=>{const c=(cur()?.cark||'').split('\n').map(x=>x.trim()).filter(Boolean);return c.length>=2?c.slice(0,12):CARK0};
const oyun=()=>S.oyun||{cevirmeler:[]};
function carkHak(){const o=oyun();const td=today();const L=(o.cevirmeler||[]).filter(x=>x.t===td);const ds=dayStats(td);
 let hak=1+(ds.tot&&ds.done===ds.tot?1:0)+L.filter(x=>/bir daha çevir/i.test(x.s)).length;return Math.max(0,hak-L.length)}

function maxStreak(){const ds=Object.keys(S.plans).filter(d=>dayStats(d).done).sort();let m=0,c=0,prev='';for(const d of ds){c=prev&&addDays(prev,1)===d?c+1:1;m=Math.max(m,c);prev=d}return m}
function xpInfo(){let xp=0,gorev=0,soru=0,tam=0;
 for(const p of Object.values(S.plans)){const g=p.gorevler||[];const dn=g.filter(t=>t.yapildi).length;gorev+=dn;if(g.length&&dn===g.length)tam++;for(const t of g)soru+=+t.cozulen||0}
 const kon=Object.values(S.konu);const bit=kon.filter(o=>o.durum>=2).length,kal=kon.filter(o=>o.durum>=3).length,tek=kon.reduce((a,o)=>a+(o.t||0),0);
 const bonus=(oyun().cevirmeler||[]).reduce((a,x)=>a+(+((x.s||'').match(/\+(\d+)\s*bonus/i)?.[1]||0)),0);
 const Y=S.yanlis||[];const yOg=Y.filter(y=>y.ogrenildi).length;
 xp=Y.length*3+Y.reduce((a,y)=>a+(y.asama||0)*5,0)+gorev*10+Math.floor(soru/2)+bit*15+tek*5+S.exams.length*25+tam*20+streak()*5+bonus;
 const LV=[0,100,250,500,900,1400,2000,2800,3800,5000,6500,8500];const AD=['Çaylak','Meraklı','Azimli','Çalışkan','Kararlı','Savaşçı','Stratejist','Usta','Şampiyon','Efsane','Efsane+','Yıldız'];
 let l=0;while(l<LV.length-1&&xp>=LV[l+1])l++;const nx=LV[l+1]??LV[l]+2000;
 return{xp,l:l+1,ad:AD[l],pct:Math.min(1,(xp-LV[l])/(nx-LV[l])),kalan:nx-xp,gorev,soru,bit,kal,tam}}
function rozetler(){const x=xpInfo();const ms=maxStreak();const TT=turler();const T=examsOf(TT[0]),A=TT[1]?examsOf(TT[1]):[];const up=[T,A].some(L=>L.length>1&&examNet(L.at(-1))-examNet(L.at(-2))>=5);
 const p=cur()||{};const w=weekStats(today());
 return[['İlk adım','İlk görevini tamamla',x.gorev>=1],['Kusursuz gün','Bir günün tüm görevlerini bitir',x.tam>=1],['3 gün seri','3 gün üst üste çalış',ms>=3],['Haftalık seri','7 gün üst üste çalış',ms>=7],['Demir irade','14 gün üst üste çalış',ms>=14],['Aylık seri','30 gün üst üste çalış',ms>=30],
 ['100 soru','Toplam 100 soru çöz',x.soru>=100],['500 soru','Toplam 500 soru çöz',x.soru>=500],['Bin soru','Toplam 1000 soru çöz',x.soru>=1000],['Soru makinesi','Toplam 5000 soru çöz',x.soru>=5000],
 ['10 konu','10 konuyu bitir',x.bit>=10],['25 konu','25 konuyu bitir',x.bit>=25],['50 konu','50 konuyu bitir',x.bit>=50],['Hafıza ustası','Bir konuyu 4 tekrarla kalıcı yap',x.kal>=1],
 ['İlk deneme','İlk denemeni gir',S.exams.length>=1],['Deneme kurdu','10 deneme gir',S.exams.length>=10],['Yükselişte','Bir denemede 5+ net artır',up],['Hedef avcısı','Haftalık soru hedefine ulaş',!!(p.haftalikSoru&&w.soru>=p.haftalikSoru)],['Hata avcısı','Yanlış defterine 20 soru ekle',(S.yanlis||[]).length>=20],['Hatadan ders','10 yanlışı “öğrenildi” yap',(S.yanlis||[]).filter(y=>y.ogrenildi).length>=10],['Şanslı','Çarkı ilk kez çevir',(oyun().cevirmeler||[]).length>=1]]}

function motCard(){const p=cur();const x=xpInfo();const hak=carkHak();
 return`<div class="mot"><div class="pan mq"><div class="ml">Günün sözü</div><p>“${esc(sozFor(today()))}”</p>
 ${S.mode==='koc'&&S.role==='koc'?`<label style="margin-top:10px">Öğrenciye bugünkü mesajın<input id="kmIn" data-f="p" data-k="kocMesaj" value="${esc(p.kocMesaj||'')}" placeholder="ör. Bugün paragrafa odaklan, başarabilirsin!"></label>`:p.kocMesaj?`<div class="km"><b>Koçundan:</b> ${esc(p.kocMesaj)}</div>`:''}</div>
 <button class="pan lvl" data-a="tab" data-v="odul"><div class="row" style="justify-content:space-between;gap:8px"><span class="lb">Seviye ${x.l}</span><span class="tag">${esc(x.ad)}</span></div>
 <div class="bar" style="margin:10px 0 6px"><i style="width:${Math.round(x.pct*100)}%"></i></div><div class="sm muted">${x.xp} puan · sonraki seviyeye ${x.kalan}</div>
 <div class="sm" style="margin-top:8px;font-weight:700;color:var(--acc)">${hak?`Çarkta ${hak} hakkın var →`:'Rozetlerini gör →'}</div></button></div>`}

function wheelSvg(){const L=carkList();const n=L.length;const R=150;const a=2*Math.PI/n;const cols=['var(--acc)','var(--hd)','var(--ok)','var(--mut)'];
 let s='';L.forEach((t,i)=>{const a0=i*a-Math.PI/2,a1=a0+a;const x0=R+R*Math.cos(a0),y0=R+R*Math.sin(a0),x1=R+R*Math.cos(a1),y1=R+R*Math.sin(a1);
  const mid=(i+.5)*a*180/Math.PI;const tx=t.length>17?t.slice(0,16)+'…':t;const col=i===n-1&&n%2?cols[2]:cols[i%2];
  s+=`<path d="M${R},${R} L${x0},${y0} A${R},${R} 0 0,1 ${x1},${y1} Z" fill="${col}" stroke="#fff" stroke-width="2"/><text transform="rotate(${mid-90} ${R} ${R})" x="${R+R*.9}" y="${R}" text-anchor="end" dominant-baseline="middle" fill="#fff" font-size="${n>8?11:12.5}" font-weight="700">${esc(tx)}</text>`});
 return`<svg viewBox="0 0 300 300" class="wsvg" id="wheel" style="transform:rotate(${S.wrot||0}deg)">${s}<circle cx="150" cy="150" r="20" fill="#fff"/><circle cx="150" cy="150" r="9" fill="var(--hd)"/></svg>`}

function vOdul(){const p=cur();const x=xpInfo();const R=rozetler();const hak=carkHak();const ogr=S.role!=='koc';const H=[...(oyun().cevirmeler||[])].reverse().slice(0,12);
 return`<div class="grid g2" style="align-items:start">
<div class="pan"><div class="muted sm">${ogr?'Senin seviyen':esc(p.ad)+' · seviye'}</div><h2>Seviye ${x.l} · ${esc(x.ad)}</h2>
<div class="bar" style="margin:14px 0 6px;height:14px"><i style="width:${Math.round(x.pct*100)}%"></i></div><div class="sm muted">${x.xp} puan · sonraki seviyeye ${x.kalan} puan</div>
<div class="grid g3" style="margin-top:16px;grid-template-columns:repeat(3,minmax(0,1fr))"><div class="fig"><b>${streak()}</b><span>gün seri</span></div><div class="fig"><b>${x.gorev}</b><span>görev</span></div><div class="fig"><b>${R.filter(r=>r[2]).length}/${R.length}</b><span>rozet</span></div></div>
<p class="note">Puanlar: yanlış defterine kayıt 3, yanlış tekrarı 5, görev 10, iki soruya 1, biten konu 15, tekrar 5, deneme 25, kusursuz gün 20, serideki her gün 5.</p></div>
<div class="pan wpan"><h3>Motivasyon çarkı</h3><p class="note">Her gün 1 hak. Günün tüm görevlerini bitirince 1 bonus hak daha!</p>
<div class="wbox"><div class="wptr"></div>${wheelSvg()}</div>
<button class="btn p" style="width:100%;margin-top:12px" data-a="spin" ${!ogr||!hak||S.spinning?'disabled':''}>${!ogr?'Çarkı öğrenci çevirir':S.spinning?'Dönüyor…':hak?`Çarkı çevir (${hak} hak)`:'Bugünkü hakların bitti'}</button>
${H.length?`<div style="margin-top:14px">${H.map(h=>`<div class="row sm" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--ln)"><span>${esc(h.s)}</span><span class="muted">${esc(fmtD(h.t))}</span></div>`).join('')}</div>`:''}</div></div>
<div class="pan sec"><h3>Rozetler</h3><div class="rgrid">${R.map(([a,d,ok])=>`<div class="rz${ok?' ok':''}"><div class="rb">${ok?'★':'☆'}</div><b>${esc(a)}</b><span>${esc(d)}</span></div>`).join('')}</div></div>
${S.role==='koc'&&S.mode==='koc'?`<div class="pan sec"><h3>Çark ödüllerini düzenle</h3><p class="note">Her satıra bir ödül (2-12 arası). “+20 bonus puan” gibi yazılanlar puana eklenir; “Bir daha çevir!” ekstra hak verir.</p><textarea id="ckIn" data-f="p" data-k="cark" style="margin-top:10px;min-height:180px">${esc(carkList().join('\n'))}</textarea></div>`:''}`}

function spin(){if(S.spinning||!carkHak())return;const L=carkList();const n=L.length;const i=Math.floor(Math.random()*n);const seg=360/n;
 const base=Math.ceil((S.wrot||0)/360)*360;const target=base+360*6+(360-(i*seg+seg/2));S.wrot=target;S.spinning=true;
 const w=$('#wheel');const btn=document.querySelector('[data-a=spin]');if(btn){btn.disabled=true;btn.textContent='Dönüyor…'}
 const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(w){w.style.transition=red?'none':'transform 4.2s cubic-bezier(.17,.67,.2,1)';requestAnimationFrame(()=>{w.style.transform=`rotate(${target}deg)`})}
 setTimeout(()=>{S.spinning=false;const o={...oyun(),id:'durum'};o.cevirmeler=[...(o.cevirmeler||[]),{t:today(),s:L[i]}].slice(-80);S.oyun=o;put(`${base_()}/oyun/durum`,o);confetti(140);showModal('Çarkın sonucu',L[i]);render()},red?100:4400)}
const base_=()=>`ogrenciler/${S.sid}`;
function showModal(t,m){let el=$('#modal');if(!el){el=document.createElement('div');el.id='modal';document.body.append(el)}el.innerHTML=`<div class="mbg" data-a="mclose"></div><div class="mbox pan" role="dialog" aria-modal="true"><div class="muted sm">${esc(t)}</div><div class="mres">${esc(m)}</div><button class="btn p" data-a="mclose" style="width:100%">Harika!</button></div>`;el.hidden=false}
function confetti(n=120){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='cfx';document.body.append(c);const W=c.width=innerWidth,H=c.height=innerHeight;const g=c.getContext('2d');
 const st=getComputedStyle(document.documentElement);const cols=[st.getPropertyValue('--acc'),'#ffd23f','#3ec47e','#4ea8ff','#ff6fa2','#ffffff'].map(s=>s.trim()||'#c8371e');
 const P=[...Array(n)].map(()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+4,c:cols[Math.floor(Math.random()*cols.length)],a:Math.random()*6,va:(Math.random()-.5)*.4}));
 let f=0;(function fr(){g.clearRect(0,0,W,H);for(const p of P){p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);g.restore()}if(++f<150)requestAnimationFrame(fr);else c.remove()})()}
const CHEER=['Harika! +10 puan','Süpersin! +10 puan','Bir görev daha bitti! +10 puan','Devam! +10 puan','Çok iyi gidiyorsun! +10 puan'];

/* ---------- hedef bölümler ---------- */
const avgNet=t=>{const L=examsOf(t).slice(-3);return L.length?L.reduce((a,e)=>a+examNet(e),0)/L.length:null};
function netPlan(t,gap){const st=dersStats(t).filter(s=>s.avg!=null);if(!st.length||!(gap>0))return[];const room=st.map(s=>({...s,r:Math.max(0,s.m-s.avg)}));const sum=room.reduce((a,s)=>a+s.r*(1.2-s.pct),0)||1;
 return room.map(s=>({d:s.d,avg:s.avg,m:s.m,ek:Math.min(s.r,gap*s.r*(1.2-s.pct)/sum)})).filter(x=>x.ek>=.5).sort((a,b)=>b.ek-a.ek).slice(0,4)}
function vTercih(){const p=cur();const T=avgNet('TYT'),A=avgNet('AYT');const L=[...(S.hb||[])].sort((a,b)=>(a.sira||0)-(b.sira||0)||(a.olusturma||'').localeCompare(b.olusturma||''));
 const row=(lab,v,need)=>{if(!need)return'';const pct=v==null?0:Math.min(1,v/need);const g=v==null?null:need-v;return`<div style="margin-top:10px"><div class="row sm" style="justify-content:space-between"><b>${lab}</b><span>${v==null?'deneme yok':n1(v)} / ${n1(need)} net${g!=null?` · <b class="${g>0?'dn':'up'}">${g>0?n1(g)+' net eksik':'hedefte ✓'}</b>`:''}</span></div><div class="bar${g!=null&&g<=0?' g':''}" style="margin-top:5px"><i style="width:${Math.round(pct*100)}%"></i></div></div>`};
 const card=h=>{const gT=T!=null&&h.tytNet?h.tytNet-T:null,gA=A!=null&&h.aytNet?h.aytNet-A:null;const gaps=[gT,gA].filter(x=>x!=null);
  const st=!gaps.length?['n','Veri bekleniyor']:gaps.every(x=>x<=0)?['o','Hedefte']:gaps.every(x=>x<=8)?['','Çok yakın']:['n','Çalışmaya devam'];
  const plan=[...(gT>0?netPlan('TYT',gT).map(x=>({...x,t:'TYT'})):[]),...(gA>0?netPlan('AYT',gA).map(x=>({...x,t:'AYT'})):[])].slice(0,5);
  return`<div class="pan"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px"><div><div class="tt">${esc(h.bolum)}</div><div class="muted sm">${esc(h.uni)}</div></div><span class="tag ${st[0]}">${st[1]}</span></div>
  <div class="sm muted" style="margin-top:6px">${esc([h.puanTuru,h.taban&&('taban '+h.taban),h.basari&&('başarı sırası '+Number(h.basari).toLocaleString('tr-TR')),h.yil&&(h.yil+' verisi')].filter(Boolean).join(' · '))}</div>
  ${row('TYT',T,+h.tytNet)}${row('AYT',A,+h.aytNet)}
  ${plan.length?`<div class="np"><div class="sm" style="font-weight:700;margin-bottom:4px">Bu açığı kapatmak için öneri</div>${plan.map(x=>`<div class="row sm" style="justify-content:space-between"><span>${x.t} ${esc(x.d)} <span class="muted">(şu an ${n1(x.avg)}/${x.m})</span></span><b class="dn">+${n1(Math.round(x.ek*2)/2)} net</b></div>`).join('')}</div>`:''}
  <div class="row" style="margin-top:10px;justify-content:space-between">${h.link&&/^https:\/\//.test(h.link)?`<a class="sm" href="${esc(h.link)}" target="_blank" rel="noopener" style="color:var(--acc);font-weight:600">YÖK Atlas sayfası</a>`:'<span></span>'}<button class="btn x s" data-a="hbDel" data-v="${h.id}">${S.arm==='hb'+h.id?'Silinsin mi?':'Sil'}</button></div></div>`};
 return`<div class="grid g2" style="align-items:start"><div class="pan"><h2>${S.role==='koc'?'Hedef bölümler':'Hedef bölümlerim'}</h2>
<div class="grid g3" style="margin-top:14px;grid-template-columns:repeat(2,minmax(0,1fr))"><div class="fig"><b>${T==null?'–':n1(T)}</b><span>TYT net (son 3 ort.)</span></div><div class="fig"><b>${A==null?'–':n1(A)}</b><span>AYT net (son 3 ort.)</span></div></div>
<p class="note">Kıyaslama, YÖK Atlas'ta geçen yıl o bölüme yerleşen öğrencilerin <b>net ortalamalarına</b> göre yapılır. Bu yıl soruların zorluğu ve kontenjanlar değişebileceği için yol gösterici bir tahmindir.</p></div>
<div class="pan"><h3>Bölüm ekle</h3><div class="grid" style="gap:10px;margin-top:10px">
<div class="grid g4" style="gap:10px"><label>Üniversite<input id="hbU" placeholder="ör. Hacettepe Üniversitesi"></label><label>Bölüm<input id="hbB" placeholder="ör. Tıp"></label></div>
<div class="grid g4" style="gap:10px"><label>Puan türü<select id="hbP"><option>SAY</option><option>EA</option><option>SÖZ</option><option>DİL</option><option>TYT</option></select></label><label>Veri yılı<input id="hbY" type="number" inputmode="numeric" value="${new Date().getFullYear()}"></label></div>
<div class="grid g4" style="gap:10px"><label>Yerleşenlerin TYT net ort.<input id="hbT" type="number" inputmode="decimal" placeholder="ör. 105,5"></label><label>Yerleşenlerin AYT net ort.<input id="hbA" type="number" inputmode="decimal" placeholder="ör. 72"></label></div>
<details><summary class="sm" style="cursor:pointer;font-weight:600">İsteğe bağlı: taban puan, sıra, bağlantı</summary><div class="grid" style="gap:10px;margin-top:10px"><div class="grid g4" style="gap:10px"><label>Taban puan<input id="hbTp" type="number" inputmode="decimal"></label><label>Başarı sırası<input id="hbS" type="number" inputmode="numeric"></label></div><label>YÖK Atlas bağlantısı<input id="hbL" type="url" placeholder="https://yokatlas.yok.gov.tr/…"></label></div></details>
<button class="btn p" data-a="hbAdd">Bölümü ekle</button>
<p class="note">Nereden bulunur: <a href="https://yokatlas.yok.gov.tr" target="_blank" rel="noopener" style="color:var(--acc)">yokatlas.yok.gov.tr</a> → bölümü arayın → yerleşenlerin net ortalamaları tablosundaki TYT ve AYT toplam netleri.</p></div></div></div>
${L.length?`<div class="grid g2 sec">${L.map(card).join('')}</div>`:'<div class="empty sec">Henüz hedef bölüm eklenmedi.</div>'}`}

/* ---------- yanlış defteri ---------- */
const YAR=[3,7,14,30];
function imgShrink(file,max,q){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',q))};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('Fotoğraf açılamadı'))};im.src=u})}
async function yImg(file){try{toast('Fotoğraf hazırlanıyor…');const[img,thumb]=await Promise.all([imgShrink(file,1100,.66),imgShrink(file,240,.6)]);S.ynew={img,thumb};const pv=$('#yPrev');if(pv){pv.src=thumb;pv.hidden=false}toast('Fotoğraf eklendi')}catch(e){toast(e.message)}}
function vYanlis(){const p=cur();const td=today();const Y=S.yanlis||[];const due=Y.filter(y=>!y.ogrenildi&&y.sonraki&&y.sonraki<=td);const F=S.yf||'bugun';const D=S.yd||'';
 let L=F==='bugun'?due:F==='ogrenildi'?Y.filter(y=>y.ogrenildi):Y.filter(y=>!y.ogrenildi);if(D)L=L.filter(y=>y.ders===D);L=[...L].sort((a,b)=>(a.sonraki||'').localeCompare(b.sonraki||''));
 const by={};Y.forEach(y=>by[y.ders]=(by[y.ders]||0)+1);const top=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,3);
 const ds=dersList(p.alan).filter(d=>d!=='Diğer');
 return`<div class="grid g2" style="align-items:start"><div class="pan"><h2>${S.role==='koc'?'Yanlış defteri':'Yanlış defterim'}</h2>
<div class="grid g3" style="margin-top:14px;grid-template-columns:repeat(3,minmax(0,1fr))"><div class="fig"><b class="${due.length?'dn':''}">${due.length}</b><span>bugün tekrar</span></div><div class="fig"><b>${Y.filter(y=>!y.ogrenildi).length}</b><span>bekleyen</span></div><div class="fig"><b>${Y.filter(y=>y.ogrenildi).length}</b><span>öğrenildi</span></div></div>
${top.length?`<p class="sm" style="margin:12px 0 0">En çok yanlış: ${top.map(([d,n])=>`<b>${esc(d)}</b> (${n})`).join(', ')}</p>`:''}
<p class="note">Çözemediğin soruyu kaydet. 3, 7, 14 ve 30 gün sonra tekrar karşına çıkar; dört kez doğru çözünce “öğrenildi” olur. Tekrarı gelen sorular programa da eklenir.</p></div>
<div class="pan"><h3>Yeni yanlış ekle</h3><div class="grid" style="gap:10px;margin-top:10px">
<label class="btn" style="display:inline-grid;place-items:center;color:var(--ink);cursor:pointer;justify-self:start">Sorunun fotoğrafını çek / seç<input type="file" accept="image/*" data-f="yimg" id="yFile" hidden></label>
<img id="yPrev" alt="Seçilen fotoğraf" ${S.ynew?`src="${S.ynew.thumb}"`:'hidden'} style="max-width:160px;border-radius:10px;border:1px solid var(--ln)">
<div class="grid g4" style="gap:10px"><label>Ders<select id="yD" data-f="yders">${ds.map(d=>`<option ${d===S.yders?'selected':''}>${esc(d)}</option>`).join('')}</select></label><label>Hata türü<select id="yH">${HATA.map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select></label></div>
<label>Konu<input id="yK" list="yKL" placeholder="ör. Problemler"><datalist id="yKL">${konuList(S.yders||ds[0]).map(k=>`<option value="${esc(k)}">`).join('')}</datalist></label>
<label>Not (doğru cevap, nerede takıldın?)<textarea id="yN" style="min-height:70px" placeholder="ör. Cevap C. Oranı ters kurmuşum."></textarea></label>
<button class="btn p" data-a="yAdd">Deftere ekle</button></div></div></div>
<div class="row sec" style="gap:6px;justify-content:space-between"><div class="row" style="gap:6px">${[['bugun',`Bugün (${due.length})`],['hepsi','Bekleyenler'],['ogrenildi','Öğrenilenler']].map(([k,l])=>`<button class="btn s ${F===k?'k':''}" data-a="yf" data-v="${k}">${l}</button>`).join('')}</div>
<select data-f="ydf" id="yDF" style="width:auto;min-height:36px;padding:4px 10px"><option value="">Tüm dersler</option>${[...new Set(Y.map(y=>y.ders))].map(d=>`<option ${d===D?'selected':''}>${esc(d)}</option>`).join('')}</select></div>
${L.length?`<div class="grid g3" style="margin-top:12px">${L.map(y=>`<div class="pan ycard">${y.thumb?`<button class="yth" data-a="yfoto" data-v="${y.id}" aria-label="Fotoğrafı büyüt"><img src="${y.thumb}" alt="Soru fotoğrafı"></button>`:''}
<div class="row" style="gap:6px;margin-top:${y.thumb?'10px':'0'}"><span class="tag">${esc(y.ders)}</span>${y.konu?`<span class="tag n">${esc(y.konu)}</span>`:''}</div>
${y.not?`<p class="sm" style="margin:8px 0 0;white-space:pre-wrap">${esc(y.not)}</p>`:''}
<div class="sm muted" style="margin-top:8px">${esc((HATA.find(h=>h[0]===y.hata)||[])[1]||'')} · ${y.ogrenildi?'öğrenildi ✓':`${y.asama||0}/4 tekrar · ${y.sonraki<=td?'<b class="dn">bugün</b>':esc(fmtD(y.sonraki))}`}</div>
${y.ogrenildi||y.sonraki>td?'':`<div class="row" style="margin-top:10px;gap:6px"><button class="btn s p" data-a="yOk" data-v="${y.id}">Çözdüm</button><button class="btn s" data-a="yNo" data-v="${y.id}">Yine yapamadım</button></div>`}
<button class="btn x s" style="margin-top:6px" data-a="yDel" data-v="${y.id}">${S.arm==='y'+y.id?'Silinsin mi?':'Sil'}</button></div>`).join('')}</div>`:`<div class="empty" style="margin-top:12px">${F==='bugun'?'Bugün tekrar edilecek soru yok.':'Bu listede soru yok.'}</div>`}`}
async function gImg(files){const L=[...files].slice(0,Math.max(0,8-(S.gnew||[]).length));if(!L.length){toast('En fazla 8 fotoğraf');return}toast('Fotoğraflar hazırlanıyor…');try{for(const f of L){const[img,thumb]=await Promise.all([imgShrink(f,1400,.62),imgShrink(f,260,.6)]);S.gnew=[...(S.gnew||[]),{img,thumb}]}const pv=$('#gPrev');if(pv)pv.innerHTML=gPrevHtml();toast(`${S.gnew.length} fotoğraf hazır`)}catch(e){toast(e.message)}}
const gPrevHtml=()=>(S.gnew||[]).map((g,i)=>`<div style="position:relative"><img src="${g.thumb}" alt="Seçilen fotoğraf ${i+1}" style="width:78px;height:78px;object-fit:cover;border-radius:10px;border:1px solid var(--ln)"><button class="btn x s" data-a="gRm" data-v="${i}" aria-label="Fotoğrafı çıkar" style="position:absolute;top:-8px;right:-8px;min-height:26px;padding:0 8px">✕</button></div>`).join('');
const RUTIN_ONERI=['Paragraf: 10–15 dakika soru çözümü','2 deyim / atasözü öğren, anlamını yaz','Dil bilgisi mini test: 5–10 soru (fiilimsiler, cümlenin ögeleri, fiilde çatı sırayla)','Grafik, tablo ya da görsel yorum: 3–5 soru, verileri not alarak','Yanlış yaptığın bir soruyu evde birine anlat'];
function rutinHtml(p,koc){const R=p.rutin||[];const td=today();const days=[...Array(7)].map((_,i)=>addDays(td,i-6));const ok=d=>S.rutin[d]?.ok||[];
 const head=`<div class="row" style="justify-content:space-between;gap:8px"><h3 style="margin:0">Günlük rutin</h3>${koc?`<button class="btn s" data-a="rEdit">${S.rEd?'Kapat':'Düzenle'}</button>`:''}</div>`;
 if(koc&&S.rEd)return`<div class="pan sec">${head}<p class="note">Her satır bir madde. Öğrenci her gün yaptıklarını işaretler.</p><textarea id="rTx" style="min-height:130px;margin-top:8px">${esc(R.join('\n'))}</textarea><div class="row" style="gap:6px;margin-top:8px"><button class="btn p s" data-a="rSave">Kaydet</button><button class="btn s" data-a="rOner">Öğretmen önerisini doldur</button></div></div>`;
 if(!R.length)return koc?`<div class="pan sec">${head}<p class="note">Henüz rutin yok. “Düzenle” ile her gün yapılacakları yazın; öğrenci işaretledikçe burada görürsünüz.</p></div>`:'';
 return`<div class="pan sec">${head}<div style="margin-top:10px">${R.map((m,i)=>{const on=ok(td).includes(i);return`<div class="task${on?' done':''}"><button class="chk" data-a="rTick" data-v="${i}" aria-pressed="${on}" aria-label="${esc(m)} yapıldı">${on?'✓':''}</button><div style="flex:1"><div class="tt">${esc(m)}</div><div class="row" style="gap:3px;margin-top:6px" aria-label="Son 7 gün">${days.map(d=>`<span title="${esc(fmtD(d))}" style="width:14px;height:14px;border-radius:4px;background:${ok(d).includes(i)?'var(--acc)':'var(--ln)'}"></span>`).join('')}<span class="sm muted" style="margin-left:6px">${days.filter(d=>ok(d).includes(i)).length}/7</span></div></div></div>`}).join('')}</div></div>`}
function vGunluk(){const p=cur();const td=today();const G=S.gun||[];const koc=S.role==='koc';
 const ds=dersList(p.alan).filter(d=>d!=='Diğer');const defD=S.gders||ds.find(d=>/Türkçe/.test(d))||ds[0];
 const sumOf=L=>L.reduce((a,g)=>a+(+g.soru||0),0);
 const days=[...Array(7)].map((_,i)=>addDays(td,i-6));const per=days.map(d=>({d,n:sumOf(G.filter(g=>g.tarih===d))}));const mx=Math.max(1,...per.map(x=>x.n));
 const wk=sumOf(G.filter(g=>g.tarih>=days[0]));const gunSay=new Set(G.filter(g=>g.tarih>=days[0]).map(g=>g.tarih)).size;
 const F=S.gf||'';const L=F?G.filter(g=>g.ders===F):G;const byDay={};L.forEach(g=>(byDay[g.tarih]=byDay[g.tarih]||[]).push(g));
 return`<div class="grid g2" style="align-items:start"><div class="pan"><h2>${koc?'Günlük çözümler':'Günlük çözdüklerim'}</h2>
<div class="grid g3" style="margin-top:14px;grid-template-columns:repeat(3,minmax(0,1fr))"><div class="fig"><b>${sumOf(G.filter(g=>g.tarih===td))}</b><span>bugün soru</span></div><div class="fig"><b>${wk}</b><span>son 7 gün</span></div><div class="fig"><b>${gunSay}/7</b><span>çalışılan gün</span></div></div>
<div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;align-items:end;height:110px;margin-top:16px" role="img" aria-label="Son 7 günde çözülen soru">${per.map(x=>`<div style="display:grid;gap:4px;justify-items:center;align-self:end"><span class="sm" style="font-weight:700">${x.n||''}</span><div style="width:100%;max-width:34px;height:${Math.max(4,Math.round(x.n/mx*70))}px;border-radius:6px;background:${x.n?'var(--acc)':'var(--ln)'}"></div><span class="sm muted">${GK[pd(x.d).getDay()]}</span></div>`).join('')}</div>
<p class="note">${koc?'Öğrencinin her gün çözdüğü soruları ve sayfaların fotoğraflarını burada görürsünüz. Fotoğraflar telefon galerisinde birikmez.':'Her gün çözdüğün soruların sayfalarını fotoğrafla ve kaydet. Öğretmenin buradan görür; galerinde birikmesine gerek yok.'}</p></div>
<div class="pan"><h3>Bugünü kaydet</h3><div class="grid" style="gap:10px;margin-top:10px">
<label class="btn" style="display:inline-grid;place-items:center;color:var(--ink);cursor:pointer;justify-self:start">Sayfaların fotoğrafını çek / seç<input type="file" accept="image/*" multiple data-f="gimg" id="gFile" hidden></label>
<div id="gPrev" class="row" style="gap:10px">${gPrevHtml()}</div>
<div class="grid g4" style="gap:10px"><label>Tarih<input type="date" id="gT" value="${td}" max="${td}"></label><label>Ders<select id="gD" data-f="gders">${ds.map(d=>`<option ${d===defD?'selected':''}>${esc(d)}</option>`).join('')}</select></label></div>
<label>Konu / kaynak<input id="gK" list="gKL" placeholder="ör. Paragraf, Limit Türkçe test 4"><datalist id="gKL">${konuList(defD).map(k=>`<option value="${esc(k)}">`).join('')}</datalist></label>
<div class="grid g4" style="gap:10px"><label>Soru sayısı<input type="number" inputmode="numeric" min="0" id="gS"></label><label>Doğru<input type="number" inputmode="numeric" min="0" id="gDo"></label><label>Yanlış<input type="number" inputmode="numeric" min="0" id="gY"></label><label>Boş<input type="number" inputmode="numeric" min="0" id="gB"></label></div>
<label>Not (takıldığın yer, soru)<textarea id="gN" style="min-height:60px" placeholder="ör. 12. soruda ana fikri bulamadım."></textarea></label>
<button class="btn p" data-a="gAdd">Kaydet</button></div></div></div>
${rutinHtml(p,koc)}
<div class="row sec" style="gap:6px;justify-content:space-between"><h3 style="margin:0">Geçmiş</h3><select data-f="gdf" id="gDF" style="width:auto;min-height:36px;padding:4px 10px"><option value="">Tüm dersler</option>${[...new Set(G.map(g=>g.ders))].map(d=>`<option ${d===F?'selected':''}>${esc(d)}</option>`).join('')}</select></div>
${Object.keys(byDay).length?Object.entries(byDay).map(([d,arr])=>`<div class="pan" style="margin-top:12px"><div class="row" style="justify-content:space-between"><b>${esc(fmtD(d))} ${GUN[pd(d).getDay()]}</b><span class="muted sm">${sumOf(arr)} soru</span></div>
${arr.map(g=>`<div style="padding:10px 0;border-top:1px solid var(--ln);margin-top:10px"><div class="row" style="gap:6px"><span class="tag">${esc(g.ders)}</span>${g.konu?`<span class="tag n">${esc(g.konu)}</span>`:''}<span class="sm muted">${g.soru?`${g.soru} soru`:''}${g.dogru!==''&&g.dogru!=null?` · ${g.dogru}D`:''}${g.yanlis?` ${g.yanlis}Y`:''}${g.bos?` ${g.bos}B`:''}</span></div>
${g.not?`<p class="sm" style="margin:6px 0 0;white-space:pre-wrap">${esc(g.not)}</p>`:''}
${(g.thumbs||[]).length?`<div class="row" style="gap:8px;margin-top:8px">${g.thumbs.map((t,i)=>`<button class="yth" style="width:78px;height:78px;padding:0" data-a="gfoto" data-v="${g.id}" data-i="${i}" aria-label="Fotoğraf ${i+1}"><img src="${t}" alt="Çözüm sayfası ${i+1}" style="width:78px;height:78px;object-fit:cover;border-radius:10px"></button>`).join('')}</div>`:''}
${g.kocNot?`<p class="okmsg sm" style="margin-top:8px">Öğretmen: ${esc(g.kocNot)}</p>`:''}
<div class="row" style="gap:6px;margin-top:8px">${koc?`<button class="btn s" data-a="gKn" data-v="${g.id}">${g.kocNot?'Notu düzenle':'Not yaz'}</button>`:''}${koc||g.tarih===td?`<button class="btn x s" data-a="gDel" data-v="${g.id}">${S.arm==='g_'+g.id?'Silinsin mi?':'Sil'}</button>`:''}</div></div>`).join('')}</div>`).join(''):`<div class="empty" style="margin-top:12px">Henüz kayıt yok.</div>`}`}
async function gFoto(id,i){toast('Fotoğraf açılıyor…');try{const{data,error}=await sb.from('docs').select('data').match({student_id:S.sid,kind:'gfoto',id:`${id}-${i}`}).maybeSingle();if(error)throw error;const src=data?.data?.img||(S.gun||[]).find(g=>g.id===id)?.thumbs?.[i];if(!src||!/^data:image\//.test(src)){toast('Fotoğraf bulunamadı');return}
 let el=$('#modal');if(!el){el=document.createElement('div');el.id='modal';document.body.append(el)}el.innerHTML=`<div class="mbg" data-a="mclose"></div><div class="mbox pan" style="width:min(900px,100%)"><img src="${src}" alt="Çözüm sayfası" style="width:100%;border-radius:10px"><button class="btn" data-a="mclose">Kapat</button></div>`;el.hidden=false}catch(e){toast('Fotoğraf açılamadı')}}
async function yFoto(id){toast('Fotoğraf açılıyor…');try{const{data,error}=await sb.from('docs').select('data').match({student_id:S.sid,kind:'yfoto',id}).maybeSingle();if(error)throw error;const src=data?.data?.img||(S.yanlis||[]).find(y=>y.id===id)?.thumb;if(!src||!/^data:image\//.test(src)){toast('Fotoğraf bulunamadı');return}
 let el=$('#modal');if(!el){el=document.createElement('div');el.id='modal';document.body.append(el)}el.innerHTML=`<div class="mbg" data-a="mclose"></div><div class="mbox pan" style="width:min(720px,100%)"><img src="${src}" alt="Soru fotoğrafı" style="width:100%;border-radius:10px"><button class="btn" data-a="mclose">Kapat</button></div>`;el.hidden=false}catch(e){toast('Fotoğraf açılamadı')}}

/* ---------- başvurular ---------- */
async function loadBas(){if(!sb||S.role!=='koc')return;const{data,error}=await sb.from('basvurular').select('*').order('created_at',{ascending:false});if(error){S.basErr=/does not exist|schema cache/i.test(error.message)?'kurulum':error.message;S.bas=[]}else{S.basErr='';S.bas=data}if(S.tab==='basvuru'||S.tab==='liste')soft();else hdr()}
const BDUR=[['yeni','Yeni'],['arandi','Arandı'],['gorusuldu','Görüşüldü'],['kayit','Kayıt oldu'],['olmadi','Olmadı']];
function vBas(){const L=S.bas||[];const site=SITE+'kocluk/';
 const wa=t=>{const d=String(t||'').replace(/\D/g,'').replace(/^0/,'');return d.length>=10?`https://wa.me/${d.length===10?'90'+d:d}`:''};
 return`<div class="grid g2" style="align-items:start"><div class="pan"><h2>Başvurular</h2><p class="note">Tanıtım sayfanızdan gelen başvurular burada toplanır. Bu adresi Instagram profilinize koyabilirsiniz.</p>
<div class="row" style="margin-top:12px;gap:6px;flex-wrap:nowrap"><input id="tnLink" readonly value="${esc(site)}"><button class="btn k" data-a="copyLink" data-v="${esc(site)}">Kopyala</button></div>
<div class="row" style="margin-top:10px"><a class="btn" style="display:inline-grid;place-items:center;text-decoration:none" href="${esc(site)}" target="_blank" rel="noopener">Tanıtım sayfasını aç</a><button class="btn" data-a="basYen">Yenile</button></div></div>
<div class="pan"><div class="grid g3" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="fig"><b class="${L.some(b=>b.durum==='yeni')?'dn':''}">${L.filter(b=>b.durum==='yeni').length}</b><span>yeni</span></div><div class="fig"><b>${L.length}</b><span>toplam</span></div><div class="fig"><b>${L.filter(b=>b.durum==='kayit').length}</b><span>kayıt oldu</span></div></div></div></div>
${S.basErr==='kurulum'?'<div class="empty sec">Başvuru tablosu henüz kurulmamış. Supabase SQL Editor\'de başvuru kodunu çalıştırın.</div>':S.basErr?`<div class="empty sec">${esc(S.basErr)}</div>`:''}
${L.length?`<div class="grid g3 sec">${L.map(b=>{const w=wa(b.telefon);return`<div class="pan"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px"><div><div class="tt">${esc(b.ad)}</div><div class="muted sm">${esc([b.sinif,b.alan,b.paket&&b.paket!=='Henüz bilmiyorum'?b.paket+' paketi':''].filter(Boolean).join(' · '))}</div></div>${b.durum==='yeni'?'<span class="tag">Yeni</span>':''}</div>
<div class="sm" style="margin-top:8px">${b.telefon?`<div>Tel: ${esc(b.telefon)}</div>`:''}${b.email?`<div>E-posta: ${esc(b.email)}</div>`:''}<div class="muted">${esc(new Date(b.created_at).toLocaleString('tr-TR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}))}</div></div>
${b.mesaj?`<p class="sm" style="margin:8px 0 0;white-space:pre-wrap;background:var(--bg);padding:8px 10px;border-radius:8px">${esc(b.mesaj)}</p>`:''}
<div class="row" style="margin-top:10px;gap:6px">${w?`<a class="btn s p" style="display:inline-grid;place-items:center;text-decoration:none" href="${esc(w)}" target="_blank" rel="noopener">WhatsApp</a>`:''}${b.email?`<a class="btn s" style="display:inline-grid;place-items:center;text-decoration:none" href="mailto:${esc(b.email)}">E-posta</a>`:''}
<select data-f="bdur" data-v="${esc(b.id)}" id="bd_${esc(b.id)}" style="width:auto;min-height:36px;padding:4px 8px">${BDUR.map(([k,l])=>`<option value="${k}" ${b.durum===k?'selected':''}>${l}</option>`).join('')}</select></div>
<div class="row" style="margin-top:6px;justify-content:space-between">${b.durum==='kayit'?`<button class="btn s" data-a="basOgr" data-v="${esc(b.id)}">Öğrenci olarak ekle</button>`:'<span></span>'}<button class="btn x s" data-a="basDel" data-v="${esc(b.id)}">${S.arm==='bs'+b.id?'Silinsin mi?':'Sil'}</button></div></div>`}).join('')}</div>`:S.basErr?'':'<div class="empty sec">Henüz başvuru yok. Tanıtım sayfasının bağlantısını paylaşınca başvurular burada görünür.</div>'}`}

/* ---------- olaylar ---------- */
const val=id=>($('#'+id)?.value||'').trim();
function sampleBooks(){const p=cur();const S1=[
 ['TYT Türkçe','Soru Bankası','TYT Türkçe Soru Bankası (örnek)',KONU['TYT Türkçe'].slice(0,10),15],
 ['TYT Matematik','Soru Bankası','TYT Matematik Soru Bankası (örnek)',KONU['TYT Matematik'].slice(0,14),16],
 ['TYT Fizik','Konu Anlatım','TYT Fizik Konu Anlatım (örnek)',KONU['TYT Fizik'].slice(0,8),0]];
 const A={SAY:['AYT Matematik','Soru Bankası','AYT Matematik Soru Bankası (örnek)',KONU['AYT Matematik'],16],EA:['AYT Matematik','Soru Bankası','AYT Matematik Soru Bankası (örnek)',KONU['AYT Matematik'],16],'SÖZ':['AYT Edebiyat','Konu Anlatım','AYT Edebiyat Konu Anlatım (örnek)',KONU['AYT Edebiyat'],0]}[p.alan];
 if(A)S1.push(A);S1.forEach(([d,t,ad,u,q],i)=>saveBook({id:uid(),ad,ders:d,tur:t,soru:q,ornek:true,sira:Date.now()+i,uniteler:u.map(a=>({ad:a,ok:false}))}));toast('Örnek kitaplar eklendi')}
function setTask(date,i,fn){const g=(S.plans[date]?.gorevler||[]).map(t=>({...t}));if(!g[i])return null;fn(g[i],g);savePlan(date,g);return g[i]}
function stopTimer(t){if(!t.basla)return;const m=Math.max(1,Math.round((Date.now()-t.basla)/6e4));t.gercek=(+t.gercek||0)+m;t.basla=0}
function markDone(t,on,date){
 if(t.kitapId){const bk=S.books.find(x=>x.id===t.kitapId);if(bk&&bk.uniteler?.[t.unite])saveBook({...bk,uniteler:bk.uniteler.map((u,i)=>i===t.unite?{...u,ok:on,tarih:on?date:''}:u)})}
 if(on&&t.konuKey){const[d,...r]=t.konuKey.split('|');const k=r.join('|');if(t.eks){ksave({...kget(d,k),ekson:date});return}if(t.tur==='tekrar')kTekrar(d,k,date);else if((kget(d,k).durum||0)<2)kSet(d,k,2,date)}
}

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v,p=cur();
 const arm=k=>{if(S.arm===k){S.arm='';return true}S.arm=k;render();return false};
 if(!/del$|Del$|kcyc/.test(a))S.arm='';
 switch(a){
 case'tab':S.tab=v;if(!S.lock)try{history.replaceState(null,'','#'+v)}catch(x){}render();scrollTo(0,0);break;
 case'mode':if(S.lock)return;S.mode=S.mode==='koc'?'ogrenci':'koc';try{localStorage.setItem('yks_mode',S.mode)}catch(x){}render();break;
 case'day':S.day=v;if(S.tab!=='bugun')S.tab='bugun';render();break;
 case'wk':S.day=addDays(S.day,+v);render();break;
 case'mday':S.day=addDays(S.day,+v);render();break;
 case'newStudent':{if(S.role!=='koc')return;const ad=val('nsAd');if(!ad){toast('Öğrenci adını yazın');return}const s={id:uid(),ad,sinav:$('#nsSinav').value,alan:$('#nsAlan').value,email:val('nsMail').toLowerCase(),saat:6,blok:50,baslangic:'09:00',denemeGunu:0,olusturma:new Date().toISOString()};saveStudent(s);pickStudent(s.id);S.tab='ozet';render();scrollTo(0,0);toast('Öğrenci eklendi');break}
 case'au':S.authMsg='';S.auth=v;renderAuth();break;
 case'pal':setPal(v);break;
 case'palT':{const r=$('#palRow');r.hidden=!r.hidden;palRow();break}
 case'spin':spin();break;
 case'mclose':{const m=$('#modal');if(m)m.hidden=true;break}
 case'hbAdd':{const b_=val('hbB'),u_=val('hbU');if(!b_||!u_){toast('Üniversite ve bölüm adını yazın');return}const h={id:uid(),uni:u_,bolum:b_,puanTuru:$('#hbP').value,yil:val('hbY'),tytNet:+String(val('hbT')).replace(',','.')||0,aytNet:+String(val('hbA')).replace(',','.')||0,taban:val('hbTp'),basari:val('hbS'),link:val('hbL'),olusturma:new Date().toISOString()};S.hb=[...(S.hb||[]),h];put(`${base()}/hedefbolum/${h.id}`,h);render();toast('Bölüm eklendi');break}
 case'hbDel':if(arm('hb'+v)){S.hb=(S.hb||[]).filter(x=>x.id!==v);del(`${base()}/hedefbolum/${v}`);render()}break;
 case'yf':S.yf=v;render();break;
 case'rEdit':S.rEd=!S.rEd;render();break;
 case'rOner':{const t=$('#rTx');if(t)t.value=RUTIN_ONERI.join('\n');break}
 case'rSave':{const L=($('#rTx')?.value||'').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,10);saveStudent({...p,rutin:L});S.rEd=false;render();toast('Rutin kaydedildi');break}
 case'rTick':{const td=today();const o=S.rutin[td]||{id:td,ok:[]};const i=+v;const n={...o,ok:o.ok.includes(i)?o.ok.filter(x=>x!==i):[...o.ok,i]};S.rutin[td]=n;put(`${base()}/rutin/${td}`,n);render();break}
 case'gAdd':{const nn=id=>{const x=$('#'+id)?.value;return x===''||x==null?'':+x};const G=S.gnew||[];const g={id:uid(),tarih:$('#gT').value||today(),saat:new Date().toTimeString().slice(0,5),ders:$('#gD').value,konu:val('gK'),soru:nn('gS'),dogru:nn('gDo'),yanlis:nn('gY'),bos:nn('gB'),not:val('gN'),thumbs:G.map(x=>x.thumb)};if(g.soru===''&&g.dogru!==''){g.soru=(+g.dogru||0)+(+g.yanlis||0)+(+g.bos||0)}if(!G.length&&!g.soru&&!g.not){toast('Fotoğraf ya da soru sayısı ekleyin');return}
  toast('Kaydediliyor…');for(let i=0;i<G.length;i++)put(`${base()}/gfoto/${g.id}-${i}`,{id:`${g.id}-${i}`,img:G[i].img});put(`${base()}/gunluk/${g.id}`,g);S.gun=[g,...(S.gun||[])];S.gnew=[];S.gders=g.ders;render();toast(g.soru?`Kaydedildi: ${g.soru} soru`:'Kaydedildi');break}
 case'gRm':S.gnew=(S.gnew||[]).filter((_,i)=>i!==+v);{const pv=$('#gPrev');if(pv)pv.innerHTML=gPrevHtml()}break;
 case'gfoto':gFoto(v,+b.dataset.i);break;
 case'gKn':{const g=(S.gun||[]).find(x=>x.id===v);if(!g)return;const t=prompt('Öğrenciye not',g.kocNot||'');if(t==null)return;const n={...g,kocNot:t.trim()};upsert(S.gun,n);put(`${base()}/gunluk/${v}`,n);render();break}
 case'gDel':if(arm('g_'+v)){const g=(S.gun||[]).find(x=>x.id===v);S.gun=(S.gun||[]).filter(x=>x.id!==v);if(S.role==='koc'){del(`${base()}/gunluk/${v}`);(g?.thumbs||[]).forEach((_,i)=>del(`${base()}/gfoto/${v}-${i}`))}else if(g)put(`${base()}/gunluk/${v}`,{...g,silindi:true});render()}break;
 case'yAdd':{const d=$('#yD').value;const y={id:uid(),ders:d,konu:val('yK'),hata:$('#yH').value,not:val('yN'),tarih:today(),asama:0,sonraki:addDays(today(),YAR[0]),ogrenildi:false,thumb:S.ynew?.thumb||''};if(!y.thumb&&!y.not&&!y.konu){toast('Fotoğraf, konu ya da not ekleyin');return}
  if(S.ynew?.img)put(`${base()}/yfoto/${y.id}`,{id:y.id,img:S.ynew.img});S.yanlis=[...(S.yanlis||[]),y];put(`${base()}/yanlis/${y.id}`,y);S.ynew=null;S.yders=d;render();confetti(30);toast('Deftere eklendi · +3 puan');break}
 case'yOk':{const y=(S.yanlis||[]).find(x=>x.id===v);if(!y)return;const a=(y.asama||0)+1;const n={...y,asama:a,son:today(),ogrenildi:a>=YAR.length,sonraki:a>=YAR.length?'':addDays(today(),YAR[a])};upsert(S.yanlis,n);put(`${base()}/yanlis/${v}`,n);render();if(n.ogrenildi){confetti(120);showModal('Yanlış defteri','Bu soruyu artık öğrendin!')}else{confetti(30);toast('Harika! +5 puan')}break}
 case'yNo':{const y=(S.yanlis||[]).find(x=>x.id===v);if(!y)return;const n={...y,asama:0,son:today(),sonraki:addDays(today(),2)};upsert(S.yanlis,n);put(`${base()}/yanlis/${v}`,n);render();toast('2 gün sonra tekrar karşına çıkacak');break}
 case'yDel':if(arm('y'+v)){const y=(S.yanlis||[]).find(x=>x.id===v);S.yanlis=(S.yanlis||[]).filter(x=>x.id!==v);if(S.role==='koc'){del(`${base()}/yanlis/${v}`);del(`${base()}/yfoto/${v}`)}else put(`${base()}/yanlis/${v}`,{...y,silindi:true,thumb:''});render()}break;
 case'yfoto':yFoto(v);break;
 case'basYen':loadBas();toast('Yenilendi');break;
 case'basDel':if(arm('bs'+v)){S.bas=(S.bas||[]).filter(x=>x.id!==v);sb.from('basvurular').delete().eq('id',v).then(({error})=>{if(error)toast('Silinemedi')});render()}break;
 case'basOgr':{const b_=(S.bas||[]).find(x=>x.id===v);if(!b_)return;const al={'Sayısal':'SAY','Eşit ağırlık':'EA','Sözel':'SÖZ','Dil':'DİL'}[b_.alan]||'SAY';const sv=/LGS/i.test(b_.paket||'')?'LGS':/ödev/i.test(b_.paket||'')?'OKUL':'YKS';const s={id:uid(),ad:b_.ad,sinav:sv,alan:al,sinif:b_.sinif||'',email:(b_.email||'').toLowerCase(),saat:6,blok:50,baslangic:'09:00',denemeGunu:0,olusturma:new Date().toISOString()};saveStudent(s);pickStudent(s.id);S.tab='ogrenci';render();scrollTo(0,0);toast(`${b_.ad} öğrenci olarak eklendi`);break}
 case'openStu':pickStudent(v);S.tab='ozet';render();scrollTo(0,0);break;
 case'logout':if(sb)sb.auth.signOut().then(()=>location.replace(SITE));break;
 case'instGo':if(S.inst){S.inst.prompt();S.inst=null}instBar();break;
 case'instX':try{localStorage.setItem('yks_inst','x')}catch(x){}instBar();break;
 case'exportJ':{const o={surum:1,ogrenci:clean(p),kayitlar:{kitaplar:S.books,denemeler:S.exams,plan:Object.values(S.plans),hedefler:S.goals,konular:Object.values(S.konu),gorusmeler:S.meets,yanlis:S.yanlis||[],gunluk:S.gun||[],rutin:Object.values(S.rutin||{}),hedefbolum:S.hb||[],oyun:S.oyun?[S.oyun]:[]}};const u=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:'application/json'}));const l=document.createElement('a');l.href=u;l.download=`${p.ad.replace(/[^\p{L}\p{N} ]/gu,'').trim().replace(/ +/g,'-')||'ogrenci'}-yedek-${today()}.json`;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);break}
 case'sdel':if(S.role!=='koc')return;if(arm('s')){const id=S.sid;S.students=S.students.filter(x=>x.id!==id);del(`ogrenciler/${id}`);pickStudent(S.students[0]?.id||null)}break;
 case'gen':{savePlan(S.tab==='ozet'?today():S.day,genDay(S.tab==='ozet'?today():S.day,reservedSet(S.tab==='ozet'?today():S.day)));render();toast('Program oluşturuldu');break}
 case'genWeek':{const r=reservedSet(null);let n=0;for(const d of weekRange(S.day)){if(d<today())continue;if((S.plans[d]?.gorevler||[]).some(t=>!t.elle))continue;savePlan(d,genDay(d,r));n++}render();toast(n?`${n} günün programı oluşturuldu`:'Bu haftanın boş günü yok');break}
 case'carry':{const g=S.plans[S.day]?.gorevler||[];const und=g.filter(t=>!t.yapildi).map(t=>({...t,basla:0,elle:true}));if(!und.length)return;const nx=addDays(S.day,1);savePlan(S.day,g.filter(t=>t.yapildi));savePlan(nx,[...und,...(S.plans[nx]?.gorevler||[])]);S.day=nx;render();toast(`${und.length} görev yarına taşındı`);break}
 case'addT':S.addTask=!S.addTask;render();break;
 case'tadd':{const g=[...(S.plans[S.day]?.gorevler||[])];g.push(mkTask({ders:$('#atD').value,konu:val('atK')||$('#atD').value,tur:$('#atT').value,sure:+val('atS')||50,hedefSoru:+val('atQ')||0,elle:true}));savePlan(S.day,g);S.addTask=false;render();break}
 case'tdone':{const was=dayStats(S.day);let on=false;setTask(S.day,+b.dataset.i,t=>{t.yapildi=!t.yapildi;on=t.yapildi;stopTimer(t);markDone(t,t.yapildi,S.day)});const now=dayStats(S.day);render();if(on){if(now.tot&&now.done===now.tot&&was.done<was.tot){confetti(180);showModal('Bugünün programı tamam!',S.day===today()?'Çarkta 1 bonus hakkın açıldı.':'Tebrikler, bu günü bitirdin.')}else{confetti(40);toast(CHEER[Math.floor(Math.random()*CHEER.length)])}}break}
 case'tstart':{const g=(S.plans[S.day]?.gorevler||[]).map(t=>({...t}));g.forEach(t=>stopTimer(t));g[+b.dataset.i].basla=Date.now();savePlan(S.day,g);render();break}
 case'tstop':{setTask(S.day,+b.dataset.i,t=>stopTimer(t));render();break}
 case'tdel':{const i=+b.dataset.i;if(arm('t'+i)){savePlan(S.day,(S.plans[S.day]?.gorevler||[]).filter((_,k)=>k!==i));render()}break}
 case'toMail':S.tab='mail';S.mail='gunluk';render();scrollTo(0,0);break;
 case'kcyc':{const d=b.dataset.d,k=b.dataset.k;const o=kget(d,k);const s=o.durum||0;if(s>=2){if(S.arm!=='k'+d+k){S.arm='k'+d+k;toast('Sıfırlamak için tekrar dokunun');return}S.arm='';kSet(d,k,0)}else kSet(d,k,s+1);render();break}
 case'kset':{const d=b.dataset.d,k=b.dataset.k,n=+v;const o=kget(d,k);if(n===2&&(o.durum||0)>=2)return;kSet(d,k,n);render();break}
 case'keks':{const d=b.dataset.d,k=b.dataset.k;const o=kget(d,k);ksave({...o,eksik:!o.eksik});render();break}
 case'kf':S.kf=v;render();break;
 case'kbulk':S.bulk=!S.bulk;if(!S.bulk)S.sel.clear();render();break;
 case'ksel':{const key=kkey(b.dataset.d,b.dataset.k);S.sel.has(key)?S.sel.delete(key):S.sel.add(key);render();break}
 case'kselAll':{const d=b.dataset.d;const F=S.kf;const vis=konuList(d).filter(x=>{const o=kget(d,x);return F==='hepsi'||(F==='bitti'&&o.durum>=2)||(F==='devam'&&o.durum===1)||(F==='bas'&&!(o.durum>0))||(F==='eksik'&&o.eksik)}).map(x=>kkey(d,x));const all=vis.every(x=>S.sel.has(x));vis.forEach(x=>all?S.sel.delete(x):S.sel.add(x));render();break}
 case'kclear':S.sel.clear();render();break;
 case'kapply':{let n=0;for(const key of S.sel){const[d,...r]=key.split('|');const k=r.join('|');const o=kget(d,k);if(v==='e1')ksave({...o,eksik:true});else if(v==='e0')ksave({...o,eksik:false});else{const x=+v;if(x===2&&(o.durum||0)>=2)continue;kSet(d,k,x)}n++}S.sel.clear();render();toast(`${n} konu güncellendi`);break}
 case'copyLink':{const u=b.dataset.v;navigator.clipboard.writeText(u).then(()=>toast('Bağlantı kopyalandı'),()=>{const i=$('#stLink');i.focus();i.select();toast('Bağlantıyı seçtim, kopyalayabilirsiniz')});break}
 case'ktek':kTekrar(b.dataset.d,b.dataset.k);render();toast('Tekrar kaydedildi');break;
 case'kadd':{const x=val(b.dataset.i);if(!x)return;const d=b.dataset.d;const ek={...(p.ekKonular||{})};ek[d]=[...(ek[d]||[]),x];S.open.add(d);saveStudent({...p,ekKonular:ek});render();break}
 case'badd':{const ad=val('bkAd');if(!ad){toast('Kitap adını yazın');return}let u=val('bkU').split('\n').map(x=>x.trim()).filter(Boolean);const n=+val('bkN');if(!u.length&&n>0)u=[...Array(Math.min(n,300))].map((_,i)=>`Test ${i+1}`);if(!u.length){toast('Ünite listesi ya da test sayısı girin');return}
  const bkS=$('#bkS')?.value;const nb={id:uid(),ad,ders:$('#bkD').value,tur:$('#bkT').value,soru:+val('bkQ')||0,sira:Date.now(),uniteler:u.map(x=>({ad:x,ok:false}))};saveBook(nb);if(bkS==='all')bookUpto(nb,nb.uniteler.length-1);render();toast(bkS==='all'?'Kitap tamamlanmış olarak eklendi':'Kitap eklendi');break}
 case'bfill':{const d=$('#bkD').value;const L=konuList(d);if(!L.length){toast('Bu ders için liste yok');return}$('#bkU').value=L.join('\n');break}
 case'bsample':sampleBooks();render();break;
 case'uok':{const bk=S.books.find(x=>x.id===b.dataset.b);if(!bk)return;const i=+b.dataset.i;const on=!bk.uniteler[i].ok;saveBook({...bk,uniteler:bk.uniteler.map((u,k)=>k===i?{...u,ok:on,tarih:on?today():''}:u)});
  for(const[d,pl]of Object.entries(S.plans)){const g=pl.gorevler||[];if(g.some(t=>t.kitapId===bk.id&&t.unite===i&&!!t.yapildi!==on))savePlan(d,g.map(t=>t.kitapId===bk.id&&t.unite===i?{...t,yapildi:on}:t))}
  if(on){const km=konuList(bk.ders).find(k=>k.toLocaleLowerCase('tr')===String(bk.uniteler[i].ad).toLocaleLowerCase('tr'));if(km&&(kget(bk.ders,km).durum||0)<2)kSet(bk.ders,km,2)}render();break}
 case'bren':{const bk=S.books.find(x=>x.id===b.dataset.b);if(!bk)break;const n=prompt('Kitabın yeni adı',bk.ad);if(n&&n.trim()&&n.trim()!==bk.ad){const eski=bk.ad;bk.ad=n.trim();saveBook(bk);for(const[d,p]of Object.entries(S.plans)){let ch=false;const g=(p.gorevler||[]).map(t=>t.kitapId===bk.id&&!t.yapildi?(ch=true,{...t,kitap:bk.ad}):t);if(ch)savePlan(d,g)}render();toast(`${eski} → ${bk.ad}`)}break}
 case'bdel':{const id=b.dataset.b;if(arm('b'+id)){S.books=S.books.filter(x=>x.id!==id);del(`${base()}/kitaplar/${id}`);render()}break}
 case'exT':S.examTur=v;render();break;
 case'exKadd':{const x=val('exKi');if(!x)return;const t=$('#exK');t.value=(t.value.trim()?t.value.trim().replace(/,\s*$/,'')+', ':'')+x;$('#exKi').value='';break}
 case'exSave':{const{on,L,gi}=exBir();const sonuc={};let bad='';L.forEach(([d,m],i)=>{if(on&&i===gi)return;const D=+val('exD'+i)||0,Y=+val('exY'+i)||0;if(D+Y>m)bad=d;if(D||Y){sonuc[d]={d:D,y:Y};if(on&&d==='Matematik')sonuc[d].m=m}});
  if(bad){toast(`${bad}: doğru + yanlış soru sayısını aşıyor`);return}if(!Object.keys(sonuc).length){toast('En az bir ders girin');return}
  const hata={};HATA.forEach(([k])=>{const x=+val('exH_'+k);if(x)hata[k]=x});
  const e={id:uid(),tur:S.examTur,ad:val('exAd'),tarih:val('exTar')||today(),sonuc,hata,konular:val('exK')};if(on)e.gizle=['Geometri'];const pu=val('exPu'),si=val('exSi'),ku=val('exKu');if(pu)e.puan=pu;if(si)e.sinif=si;if(ku)e.kurum=ku;
  saveExam(e);S.exSel=e.id;render();scrollTo(0,0);toast('Deneme kaydedildi');break}
 case'dnot':{const v=($('#dNot')?.value||'').trim();const o={...(S.plans[S.day]||{id:S.day,tarih:S.day,gorevler:[]}),not:v,notT:new Date().toLocaleString('tr-TR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})};S.plans[S.day]=o;put(`${base()}/plan/${S.day}`,o);toast(v?'Not kaydedildi':'Not silindi');render();break}
case'exSel':if(v){S.exSel=v;render();const d=$('.exd');if(d)d.scrollIntoView({behavior:'smooth',block:'start'})}break;
 case'exDel':if(arm('e'+v)){S.exams=S.exams.filter(x=>x.id!==v);del(`${base()}/denemeler/${v}`);render()}break;
 case'toTekrar':{const want=new Set();for(const e of S.exams.slice().sort((a,b)=>(b.tarih||'').localeCompare(a.tarih||'')).slice(0,10))String(e.konular||'').split(/[,\n;]+/).map(x=>x.trim().toLocaleLowerCase('tr')).filter(Boolean).forEach(x=>want.add(x));
  let n=0;for(const d of dersKeys(p.alan))for(const k of konuList(d))if(want.has(k.toLocaleLowerCase('tr'))){const o={...kget(d,k),eksik:true};if((o.durum||0)>=2){o.durum=2;o.sonraki=today()}ksave(o);n++}
  render();toast(n?`${n} konu eksik olarak işaretlendi`:'Konu listesinde eşleşen konu bulunamadı');break}
 case'gadd':{const m=val('glM');if(!m){toast('Hedefi yazın');return}saveGoal({id:uid(),metin:m,tur:$('#glT').value,bitis:val('glB'),tamam:false});render();break}
 case'gdone':{const g=S.goals.find(x=>x.id===v);if(g){saveGoal({...g,tamam:!g.tamam});render()}break}
 case'gdel':if(arm('g'+v)){S.goals=S.goals.filter(x=>x.id!==v);del(`${base()}/hedefler/${v}`);render()}break;
 case'mtFill':{const w=weekStats(today());const k=konuStats();const t=$('#mtK');t.value=(t.value?t.value+'\n':'')+`Bu hafta: ${w.done}/${w.tot} görev, ${Math.round(w.min/6)/10} saat, ${w.soru} soru. Biten konu ${k.bit}/${k.tot}. Seri ${streak()} gün.`;break}
 case'mtSave':{const k=val('mtK'),ka=val('mtA');if(!k&&!ka){toast('Görüşme notu yazın');return}saveMeet({id:uid(),tarih:val('mtT')||today(),sonraki:val('mtS'),ruh:$('#mtM').value,konusulan:k,kararlar:ka});render();toast('Görüşme kaydedildi');break}
 case'mtDel':if(arm('m'+v)){S.meets=S.meets.filter(x=>x.id!==v);del(`${base()}/gorusmeler/${v}`);render()}break;
 case'mailT':S.mail=v;render();break;
 case'mailTo':S.to=v;render();break;
 case'copy':{const t=mailText();navigator.clipboard.writeText(`Konu: ${t.sub}\n\n${t.body}`).then(()=>toast('Kopyalandı'),()=>{const ta=$('#mailBody');ta.focus();ta.select();toast('Metni seçtim, kopyalayabilirsiniz')});break}
 }
});
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches?.('details[data-o]')){if(d.open)S.open.add(d.dataset.o);else S.open.delete(d.dataset.o)}},true);
document.addEventListener('input',e=>{if(e.target.dataset?.f==='ex')liveNet()});
document.addEventListener('change',e=>{const el=e.target,f=el.dataset?.f;if(!f)return;const p=cur();if(!p)return;
 if(f==='p'){let v=el.value;if(el.type==='number')v=v===''?'':+v;saveStudent({...p,[el.dataset.k]:v});if(['alan','cark','sinav','defter'].includes(el.dataset.k))render();else hdr()}
 if(f==='bupto'){const bk=S.books.find(x=>x.id===el.dataset.b);if(!bk||el.value==='')return;const n=bk.uniteler.length;const up=el.value==='all'?n-1:el.value==='none'?-1:+el.value;bookUpto(bk,up);toast(up<0?'İşaretler kaldırıldı':up>=n-1?'Kitap tamamlandı':`${up+1}/${n} ünite bitti olarak işaretlendi`);render();return}
 if(f==='sa'){const a=Array.isArray(p.saatler)?[...p.saatler]:Array(7).fill('');while(a.length<7)a.push('');a[+el.dataset.k]=el.value===''?'':+el.value;saveStudent({...p,saatler:a})}
 if(f==='hn'){const h={...(p.hedefNet||{})};if(el.value==='')delete h[el.dataset.k];else h[el.dataset.k]=+el.value;saveStudent({...p,hedefNet:h})}
 if(f==='kn'&&S.role==='koc'){const o={id:'kocnotu',not:el.value,tarih:today()};upsert(S.meets,o);put(`${base()}/gorusmeler/kocnotu`,o);if(p.notlar!=null){const q={...p};delete q.notlar;saveStudent(q)}toast('Not kaydedildi')}
 if(f==='tq')setTask(S.day,+el.dataset.i,t=>{t[el.dataset.k]=+el.value||0});
});
function tick(){for(const s of document.querySelectorAll('.tmr')){const sec=Math.max(0,Math.floor((Date.now()-+s.dataset.s)/1000));s.textContent=`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`}}
setInterval(tick,1000);


document.addEventListener('change',e=>{const el=e.target,f=el.dataset?.f;
 if(f==='stu'){if(el.value==='__yeni'){S.tab='liste';render();scrollTo(0,0)}else{pickStudent(el.value)}}
 if(f==='bdur'){const id=el.dataset.v;const b_=(S.bas||[]).find(x=>x.id===id);if(b_)b_.durum=el.value;sb.from('basvurular').update({durum:el.value}).eq('id',id).then(({error})=>{if(error)toast('Kaydedilemedi');else hdr()});render()}
 if(f==='yimg'&&el.files?.[0]){yImg(el.files[0]);el.value=''}
 if(f==='gimg'&&el.files?.length){gImg(el.files);el.value=''}
 if(f==='gders'){S.gders=el.value;const dl=$('#gKL');if(dl)dl.innerHTML=konuList(el.value).map(k=>`<option value="${esc(k)}">`).join('')}
 if(f==='gdf'){S.gf=el.value;render()}
 if(f==='yders'){S.yders=el.value;const dl=$('#yKL');if(dl)dl.innerHTML=konuList(el.value).map(k=>`<option value="${esc(k)}">`).join('')}
 if(f==='ydf'){S.yd=el.value;render()}
 if(f==='imp'&&el.files?.[0]){el.files[0].text().then(t=>importBackup(JSON.parse(t))).catch(()=>toast('Dosya okunamadı'));el.value=''}
});
async function importBackup(j){if(S.role!=='koc')return;const st=j?.ogrenci;if(!st?.id||!st.ad){toast('Geçersiz yedek dosyası');return}
 const ekle=!!j.ekle;if(ekle&&!S.students.find(x=>x.id===st.id)){toast(`${st.ad} bulunamadı; önce öğrencinin kendi yedeğini yükleyin`);return}
 if(!ekle&&S.students.find(x=>x.id===st.id)&&S.arm!=='imp'+st.id){S.arm='imp'+st.id;toast('Bu öğrenci zaten var; üzerine yazmak için dosyayı tekrar seçin');return}
 S.arm='';toast('Yükleniyor…');try{if(!ekle)await S.db.doc('ogrenciler/'+st.id).set(st);let n=0;for(const[k,arr]of Object.entries(j.kayitlar||{}))for(const d of arr||[]){if(!d?.id)continue;await S.db.doc(`ogrenciler/${st.id}/${k}/${d.id}`).set(d);n++}
 toast(ekle?`${st.ad}: ${n} kayıt eklendi`:`${st.ad} yüklendi (${n} kayıt)`);S.sid=st.id;try{localStorage.setItem('yks_sid',st.id)}catch(x){}S.tab='ozet';pickStudent(st.id)}catch(err){toast('Yüklenemedi: '+(err?.message||err))}}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();S.inst=e;instBar()});
function instBar(){const el=$('#inst');if(!el)return;const st=matchMedia('(display-mode: standalone)').matches||navigator.standalone;let dis=false;try{dis=localStorage.getItem('yks_inst')==='x'}catch(e){}const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 if(st||dis||!(S.inst||ios)){el.hidden=true;return}el.hidden=false;
 el.innerHTML=`<div class="wrap row" style="justify-content:space-between;gap:8px;flex-wrap:nowrap"><span class="sm"><b>Telefonuna uygulama olarak ekle.</b> ${S.inst?'':'Safari’de Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun.'}</span><span class="row" style="gap:6px;flex-wrap:nowrap">${S.inst?'<button class="btn s p" data-a="instGo">Ekle</button>':''}<button class="btn s x" data-a="instX" aria-label="Kapat">✕</button></span></div>`}

palRow();
boot();
if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{}));let rl=false;const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(rl||!had)return;rl=true;location.reload()})}
}
