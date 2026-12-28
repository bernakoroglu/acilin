// Oyunların soru ve metin deposu. Yeni soru eklemek için aynı biçimde bir satır daha yazın.
// Sıra: 1 = 2-4. sınıf, 2 = 5-6. sınıf, 3 = 7-8. sınıf, 4 = lise
window.VERI={
// doğru|yanlış|açıklama
yazim:{
1:`herkes|herkez|Sonu s ile biter.
yalnız|yanlız|"Yalın" sözcüğünden gelir: yalın, yalnız.
yanlış|yalnış|"Yanılmak" sözcüğünden gelir: yanıl, yanlış.
kılavuz|klavuz|İki sessiz harfin arasında ı var.
kirpik|kiprik|Önce r, sonra p gelir.
kibrit|kirbit|Önce b, sonra r gelir.
toprak|torpak|Önce p, sonra r gelir.
köprü|körpü|Önce p, sonra r gelir.
çünkü|çünki|Sonu ü ile biter.
şoför|şöför|İlk ünlü o'dur.
gazete|gaste|Üç hecedir: ga-ze-te.
fotoğraf|fotağraf|İki o yan yana hecelerde: fo-toğ-raf.
tren|tiren|Yazarken araya i girmez.
spor|sipor|Yazarken araya i girmez.
bisiklet|bisiklat|Son hecesi "let".
Ankara'ya gittik.|Ankaraya gittik.|Özel adlara gelen ekler kesme işaretiyle ayrılır.
Kedim Boncuk uyudu.|Kedim boncuk uyudu.|Hayvanlara verilen özel adlar büyük harfle başlar.
Geldin mi?|Geldinmi?|"mi" soru eki ayrı yazılır.`,
2:`hiçbir|hiç bir|"Hiçbir" bitişik yazılır.
birçok|bir çok|"Birçok" bitişik yazılır.
birkaç|bir kaç|"Birkaç" bitişik yazılır.
her şey|herşey|"Şey" sözcüğü her zaman ayrı yazılır.
bir şey|birşey|"Şey" sözcüğü her zaman ayrı yazılır.
her gün|hergün|"Her gün" ayrı yazılır.
makine|makina|Sonu "ne" ile biter.
sürpriz|süpriz|İlk hecede r var: sür-priz.
egzoz|egzos|Sonu z ile biter.
orijinal|orjinal|Araya i girer: o-ri-ji-nal.
laboratuvar|labaratuvar|La-bo-ra-tu-var diye hecelenir.
pantolon|pantalon|Orta hecesi "to".
antrenman|antreman|Ortadaki hece "ren": ant-ren-man.
meyve|meyva|Sonu e ile biter.
tıraş|traş|Araya ı girer.
Sen de gel.|Sende gel.|"Dahi" anlamındaki de ayrı yazılır.
Evdeki kitabı getir.|Evde ki kitabı getir.|Sıfat yapan -ki bitişik yazılır.
29 Ekim'de tören var.|29 ekimde tören var.|Belirli bir tarih bildiren ay adı büyük harfle başlar.`,
3:`müsaade|müsade|İki a var: mü-sa-a-de.
inisiyatif|insiyatif|İ-ni-si-ya-tif diye hecelenir.
art arda|ard arda|İlki t ile yazılır: art.
ön yargı|önyargı|Ayrı yazılır.
fark etmek|farketmek|Ses düşmesi ya da türemesi yoksa "etmek" ayrı yazılır.
terk etmek|terketmek|Ses düşmesi ya da türemesi yoksa "etmek" ayrı yazılır.
hissetmek|his etmek|Ses türemesi olduğu için bitişik yazılır.
affetmek|af etmek|Ses türemesi olduğu için bitişik yazılır.
sabretmek|sabır etmek|Ses düşmesi olduğu için bitişik yazılır.
yok etmek|yoketmek|Ayrı yazılır.
sağ ol|sağol|Ayrı yazılır.
pek çok|pekçok|"Pek çok" ayrı, "birçok" bitişik yazılır.
dershane|dersane|"Ders" ve "hane": h düşmez.
hastane|hastahane|Bu sözcükte "ha" hecesi düşmüştür.
mademki|madem ki|Kalıplaşmış ki bitişik yazılır.
oysaki|oysa ki|Kalıplaşmış ki bitişik yazılır.
Duydum ki gelmişsin.|Duydumki gelmişsin.|Bağlaç olan ki ayrı yazılır.
espri|espiri|Araya i girmez.
akşamüstü|akşam üstü|Zaman bildiren bu sözcük bitişik yazılır.`,
4:`entelektüel|entellektüel|Tek l ile yazılır.
doküman|döküman|"Dökmek" ile ilgisi yoktur; ilk ünlü o'dur.
sezaryen|sezeryan|Se-zar-yen diye hecelenir.
aferin|aferim|Sonu n ile biter.
acente|acenta|Sonu e ile biter.
metot|metod|Sonu t ile biter; ünlü alınca yumuşar: metodu.
poğaça|poaça|Araya ğ girer.
stajyer|stajer|Araya y girer.
konservatuvar|konservatuar|Son hece "var".
repertuvar|repertuar|Son hece "var".
ağabey|ağbi|Konuşmada kısalır ama yazıda tam yazılır.
meteoroloji|metoroloji|Me-te-o-ro-lo-ji diye hecelenir.
sağanak|sağnak|Sa-ğa-nak diye hecelenir.
Tabii ki gelirim.|Tabi ki gelirim.|"Elbette" anlamında iki i ile yazılır.
TDK'den aldım.|TDK'dan aldım.|Harf harf okunur: te-de-ke. Ek son okunuşa uyar.
1923'te kuruldu.|1923'de kuruldu.|"Üç" sert ünsüzle biter, ek de sertleşir.
Türkçenin kuralları|Türkçe'nin kuralları|Yapım eki almış özel adlardan sonra kesme kullanılmaz.
Ankaralı bir yazar|Ankara'lı bir yazar|Özel adlara gelen yapım ekleri kesmeyle ayrılmaz.
hâlbuki|halbu ki|Kalıplaşmış ki bitişik yazılır.`},
// cümle (_ işaretin yeri)|doğru işaret|yanlış seçenekler|açıklama
noktalama:{
1:`Okul kaçta açılıyor_|?|.,:|Soru cümlesinin sonuna soru işareti konur.
Bugün hava çok güzel_|.|?,:|Tamamlanan cümlenin sonuna nokta konur.
Eyvah, çantamı unuttum_|!|?,:|Şaşkınlık ve üzüntü bildiren cümleye ünlem konur.
Pazardan elma_ armut ve muz aldık.|,|.?:|Art arda sıralanan sözcükler virgülle ayrılır.
Ankara_ya trenle gittik.|'|,.:|Özel ada gelen ek kesme işaretiyle ayrılır.
Senin adın ne_|?|.,:|Soru cümlesinin sonuna soru işareti konur.
Kedim sütünü içti_|.|?,:|Tamamlanan cümlenin sonuna nokta konur.
Yaşasın, kazandık_|!|?,:|Sevinç bildiren cümleye ünlem konur.
Kırmızı_ mavi ve sarı balonlar uçtu.|,|.?:|Sıralanan sözcükler virgülle ayrılır.
Ayşe_nin kalemi kayboldu.|'|,.:|Özel ada gelen ek kesme işaretiyle ayrılır.
Sen de bizimle gelir misin_|?|.,:|"mi" soru anlamı katar.
İmdat, yardım edin_|!|?,:|Yardım isteyen sesleniş ünlemle biter.`,
2:`Çantamda şunlar vardı_ kalem, defter, silgi.|:|.?!|Ardından örnek sıralanacaksa iki nokta konur.
29 Ekim 1923_te cumhuriyet ilan edildi.|'|,.:|Sayılara gelen ek kesme işaretiyle ayrılır.
Evet_ ben de geleceğim.|,|:?'|Kabul bildiren sözcükten sonra virgül konur.
Dr_ Selin Hanım bugün izinli.|.|,:'|Bazı kısaltmaların sonuna nokta konur.
Sınıfımız 3_ kata taşındı.|.|,:'|Sıra bildiren sayıdan sonra nokta konur: üçüncü.
Ahmet_ ödevini bitirdin mi?|,|:.?|Seslenme sözcüğünden sonra virgül konur.
Bu kitabı sen mi aldın_|?|.,:|Soru cümlesinin sonuna soru işareti konur.
Ne güzel bir manzara_|!|,:;|Hayranlık bildiren cümleye ünlem konur.
Manavdan domates, biber_ marketten süt, peynir aldım.|;|.:?|Virgülle ayrılmış grupları noktalı virgül ayırır.
Toplantı saat 14_30'da başlayacak.|.|,;'|Saat ile dakika arasına nokta konur.
Atatürk_ün Nutuk adlı eserini okuduk.|'|,.:|Özel ada gelen ek kesme işaretiyle ayrılır.
Tahtada şu yazıyordu_ "Yarın gezi var."|:|;?!|Alıntıdan önce iki nokta konur.`,
3:`Ali, Can ve Ege topa_ Ece, Su ve Naz ipe koştu.|;|:.?|Virgülle ayrılmış grupları noktalı virgül ayırır.
Nerede kaldığımı kimse sormadı_|.|?:;|İçinde soru sözcüğü var ama cümle soru sormuyor.
Gelip gelmeyeceğini bilmiyorum_|.|?:;|Cümle bir yargı bildiriyor, soru sormuyor.
Genç_ doktora dikkatle baktı. (Bakan kişi genç.)|,|:;.|Virgül olmazsa "genç doktor" anlaşılır.
Yaşlı_ adamın yüzüne baktı. (Bakan kişi yaşlı.)|,|:;.|Virgül olmazsa "yaşlı adam" anlaşılır.
İki seçeneğin var_ çalışmak ya da vazgeçmek.|:|?.!|Ardından açıklama gelecekse iki nokta konur.
TBMM_nin açılışı 23 Nisan 1920'dir.|'|.,:|Kısaltmaya gelen ek kesme işaretiyle ayrılır.
Şunu unutma_ Emek boşa gitmez.|:|?;'|Ardından açıklama gelecekse iki nokta konur.
Yağmur dinmiş_ güneş çıkmış, kuşlar ötmeye başlamıştı.|,|:?!|Sıralı cümleler virgülle ayrılır.
Akıl yaşta değil_ baştadır.|,|:.?|Sıralı yargılar virgülle ayrılır.
Kim demiş bunu_|?|,:;|Devrik de olsa soru cümlesidir.
Size kaç kez söyledim, koşmayın_|!|,:?|Uyarı bildiren cümleye ünlem konur. "Kaç kez" burada soru sormuyor.`,
4:`Şiirde ahenk üç yolla sağlanır_ ölçü, uyak, redif.|:|.?!|Ardından örnek sıralanacaksa iki nokta konur.
At ölür, meydan kalır_ yiğit ölür, şan kalır.|;|:?'|İçinde virgül olan sıralı cümleleri noktalı virgül ayırır.
Öğrencinin neden geç kaldığını kimse sormadı_|.|?:;|"Neden" burada cümleyi soru yapmıyor.
Roman kahramanı_ yalnız, kırgın, suskun bir adamdır.|;|:.?|Sonrasında virgüllü sıralama varsa özneden sonra noktalı virgül konabilir.
MEB_in duyurusu yayımlandı.|'|.,:|Kısaltmaya gelen ek kesme işaretiyle ayrılır.
Sanat, sanat için midir_ toplum için midir?|,|?:.|Sıralı sorularda soru işareti yalnızca sona konur.
Demek ki okumak_ yalnızca sözcükleri görmek değil, anlamaktır.|,|:?!|Özneyi belirginleştirmek için virgül kullanılır.
Konular 2_ dönem programında yer alıyor.|.|,:'|Sıra bildiren sayıdan sonra nokta konur: ikinci.
Eyvah, sınav bugünmüş_|!|,:;|Şaşkınlık bildiren cümleye ünlem konur.
O_ kitabın yazarını tanıyor. (O: bir kişi)|,|:;.|Virgül olmazsa "o kitap" anlaşılır.
Yahya Kemal_in şiirlerinde İstanbul öne çıkar.|'|.,:|Özel ada gelen ek kesme işaretiyle ayrılır.
Romanın ögeleri şunlardır_ kişi, yer, zaman, olay.|:|.?;|Ardından örnek sıralanacaksa iki nokta konur.`},
// sözcük:eş anlamlısı:zıt anlamlısı (yoksa boş bırakın)
anlam:{
1:`siyah:kara:beyaz
yaşlı:ihtiyar:genç
hızlı:çabuk:yavaş
zengin:varlıklı:fakir
cevap:yanıt:soru
kırmızı:al:
okul:mektep:
öğrenci:talebe:
doktor:hekim:
misafir:konuk:
zor:güç:kolay
savaş:harp:barış
uzak:ırak:yakın
sıcak::soğuk
uzun::kısa
dolu::boş
temiz:pak:kirli
yıl:sene:
gece::gündüz`,
2:`cesur:yürekli:korkak
sade:yalın:süslü
anı:hatıra:
öykü:hikâye:
cimri:pinti:cömert
ödül:mükâfat:ceza
özgür:hür:tutsak
neşeli:şen:üzgün
yapay:suni:doğal
ilginç:enteresan:
önemli:mühim:önemsiz
barış:sulh:savaş
amaç:gaye:
üretim:imalat:tüketim
alçak::yüksek
ülke:memleket:
sağlık:sıhhat:hastalık
çalışkan::tembel`,
3:`olumlu:müspet:olumsuz
somut::soyut
nesnel:objektif:öznel
eleştiri:tenkit:övgü
kanıt:delil:
olanak:imkân:
deneyim:tecrübe:
uygar:medeni:ilkel
tutumlu:idareli:savurgan
alçak gönüllü:mütevazı:kibirli
iyimser:optimist:kötümser
bağımsız:müstakil:bağımlı
geçici:muvakkat:kalıcı
kalabalık::tenha
özgün:orijinal:taklit
sorumluluk:mesuliyet:
ivedi:acil:`,
4:`betimleme:tasvir:
içtenlik:samimiyet:yapmacıklık
çağdaş:muasır:çağ dışı
yadsımak:inkâr etmek:kabullenmek
izlek:tema:
yergi:hiciv:övgü
ağıt:mersiye:
yetkin:mükemmel:yetersiz
dingin:sakin:hareketli
düş:hayal:gerçek
kuşku:şüphe:
yeğlemek:tercih etmek:
bilinç:şuur:
tekdüze:monoton:
yüzeysel:sathi:derin
ayrıcalık:imtiyaz:
evrensel:cihanşümul:yerel
yapıt:eser:`},
// aranan|cümle ([ ] içindekiler doğru sözcükler)
avci:{
1:`isim|[Ayşe] [okula] yürüdü.
isim|[Kedi] [sütünü] içti.
isim|[Bahçede] [çiçekler] açtı.
isim|[Dedem] [masal] anlattı.
isim|[Çocuklar] [parkta] koştu.
fiil|Kuş dala [kondu].
fiil|Annem bana kitap [aldı].
fiil|Yağmur sabaha kadar [yağdı].
fiil|Köpek topu [yakaladı], sonra bana [getirdi].
fiil|Biz pazar günü pikniğe [gittik].
fiil|Kardeşim [güldü], ben [şaşırdım].`,
2:`sıfat|[Küçük] kedi [beyaz] halıda uyudu.
sıfat|[Yaşlı] adam [iki] ekmek aldı.
sıfat|[Bu] sokakta [eski] evler var.
sıfat|[Sıcak] çorba içimizi ısıttı.
sıfat|[Üç] arkadaş [uzun] yolu yürüdü.
sıfat|[Hangi] kitabı [mavi] çantaya koydun?
zamir|[Ben] geldim, [o] gelmedi.
zamir|[Bunu] [sana] aldım.
zamir|[Kim] kapıyı çaldı?
zamir|[Biz] yarın [sizi] arayacağız.
zamir|[Herkes] erkenden uyudu.`,
3:`zarf|Çocuk [hızlı] koştu, [erken] geldi.
zarf|Bu film bizi [dün] [çok] güldürdü.
zarf|Öğretmen konuyu [yavaşça] anlattı.
zarf|Kapıyı [sessizce] kapattı.
zarf|Kardeşim [daima] [güzel] konuşur.
fiilimsi|[Koşarak] eve geldi, [dinlenmeden] işe başladı.
fiilimsi|Kitap [okumayı] çok severim.
fiilimsi|[Gülen] yüzler [görmek] istiyorum.
fiilimsi|Yağmur [yağınca] içeri girdik.
fiilimsi|[Çalışan] öğrenci sınavı kazandı.
fiilimsi|Sokakta [oynayan] çocuklar beni [görünce] sustu.`,
4:`bağlaç|Aradım [ama] ulaşamadım.
bağlaç|Kalem [ve] defter aldı, [fakat] silgiyi unuttu.
bağlaç|[Ne] aradı [ne] sordu.
bağlaç|Geç kaldım [çünkü] otobüsü kaçırdım.
bağlaç|Kardeşim [de] geldi.
edat|Senin [için] geldim.
edat|Aslan [gibi] güçlüydü.
edat|Akşama [kadar] bekledik, ona [göre] plan yaptık.
edat|Sabahtan [beri] yağıyor.
fiilimsi|[Yapılacak] işleri [bitirince] dinlendi.
fiilimsi|[Gülmek], [düşünmeye] engel değildir.
zarf|Bize [nadiren] uğrardı, [hemen] giderdi.`},
// atasözü|anlamı
atasozu:{
1:`Damlaya damlaya göl olur.|Küçük şeyler birikince büyük bir şeye dönüşür.
Sakla samanı, gelir zamanı.|Bugün işe yaramayan bir şey ileride gerekebilir.
Bir elin nesi var, iki elin sesi var.|Birlikte çalışınca daha iyi sonuç alınır.
Ağaç yaşken eğilir.|İnsan küçük yaşta daha kolay eğitilir.
Güneş girmeyen eve doktor girer.|Güneş ışığı sağlık için gereklidir.
Tatlı dil yılanı deliğinden çıkarır.|Güzel sözle en zor kişi bile yumuşar.
Üzüm üzüme baka baka kararır.|İnsan, yanındaki kişilere benzemeye başlar.
Ne ekersen onu biçersin.|Nasıl davranırsan öyle karşılık görürsün.
Dost kara günde belli olur.|Gerçek dost, zor zamanda yanında olandır.`,
2:`Ayağını yorganına göre uzat.|Harcamanı gelirine göre yap.
Rüzgâr eken fırtına biçer.|Kötülük yapan, daha büyüğüyle karşılaşır.
Bugünün işini yarına bırakma.|İşini zamanında yap, biriktirme.
İşleyen demir ışıldar.|Çalışan insan gelişir, canlı kalır.
Bin bilsen de bir bilene danış.|Ne kadar bilgili olursan ol, başkasının görüşünü al.
Meyve veren ağaç taşlanır.|Başarılı insanlar çok eleştirilir.
Akıl yaşta değil, baştadır.|Akıllı olmak yaşla ölçülmez.
Sütten ağzı yanan yoğurdu üfleyerek yer.|Kötü bir deneyim yaşayan aşırı dikkatli olur.
Acele işe şeytan karışır.|Aceleyle yapılan işte hata çıkar.`,
3:`Dereyi görmeden paçaları sıvama.|Sonuç kesinleşmeden hazırlığa girişme.
Gülü seven dikenine katlanır.|Seven, sevdiğinin zorluklarını da kabul eder.
Komşu komşunun külüne muhtaçtır.|İnsanlar en küçük konuda bile birbirine gerek duyar.
Mum dibine ışık vermez.|Kişi, yardımını bazen en yakınlarına ulaştıramaz.
Minareyi çalan kılıfını hazırlar.|Büyük suç işleyen, gizleme yolunu da önceden düşünür.
Taşıma su ile değirmen dönmez.|Dışarıdan gelen geçici destekle sürekli bir iş yürümez.
Denize düşen yılana sarılır.|Çaresiz kalan, istemediği yardıma bile başvurur.
Lafla peynir gemisi yürümez.|Yalnızca konuşarak iş bitmez.
Perşembenin gelişi çarşambadan bellidir.|Bir işin sonucu, başlangıcından anlaşılır.`,
4:`Görünen köy kılavuz istemez.|Apaçık olan şey için açıklama gerekmez.
İğneyi kendine, çuvaldızı başkasına batır.|Başkasına yapacağın şeyin küçüğünü önce kendinde dene.
Dağ dağa kavuşmaz, insan insana kavuşur.|İnsanlar ayrılsa da bir gün yeniden karşılaşabilir.
Bir çiçekle yaz gelmez.|Tek bir olumlu belirti sonuç için yeterli değildir.
Bakarsan bağ, bakmazsan dağ olur.|İlgilenilen şey gelişir, ilgilenilmeyen bozulur.
Kaz gelen yerden tavuk esirgenmez.|Büyük kazanç beklenen yerde küçük harcamadan kaçınılmaz.
Söz gümüşse sükût altındır.|Yerinde susmak, konuşmaktan değerli olabilir.
Mart kapıdan baktırır, kazma kürek yaktırır.|Mart ayında güneşe aldanmamak gerekir; soğuk sürebilir.
Keskin sirke küpüne zarar verir.|Öfkeli insan en çok kendine zarar verir.`},
// sözcük|ipucu
kelime:{
1:`gökkuşağı|Yağmurdan sonra gökte görünen renkli kuşak
kütüphane|Kitapların durduğu, sessizce okunan yer
kelebek|Önce tırtıldır, sonra kanatlanır
uçurtma|Rüzgârda ipiyle uçan oyuncak
karınca|Kendinden ağır yükler taşıyan küçük böcek
pusula|Yönümüzü bulmaya yarar
kaplumbağa|Evini sırtında taşır
yıldız|Gece gökyüzünde parlar
tekerleme|Dilimizi dolaştıran eğlenceli söz
sözlük|Sözcüklerin anlamına buradan bakarız
bahçıvan|Bahçeyle ilgilenen kişi
bilmece|"O nedir ki?" diye sorulur`,
2:`serüven|"Macera"nın eş anlamlısı
kahraman|Hikâyede olayları yaşayan kişi
atasözü|Kim söylediği bilinmeyen, öğüt veren kalıp söz
benzetme|"Aslan gibi güçlü" sözündeki sanat
alfabe|Bir dilin harflerinin sıralı bütünü
günlük|Yaşananların gün gün yazıldığı defter
mektup|Zarfa konup gönderilen yazı
abartma|"Bir deri bir kemik kalmış" sözündeki sanat
paragraf|Satır başıyla başlayan yazı bölümü
tiyatro|Sahnede oynanan sanat
masal|"Bir varmış bir yokmuş" diye başlar
fabl|Kahramanları çoğu zaman hayvan olan, ders veren tür`,
3:`yüklem|Cümlenin yargı bildiren ögesi
özne|Cümlede işi yapan ya da olan
nesne|Öznenin yaptığı işten etkilenen öge
deyim|Çoğu zaman gerçek anlamından uzaklaşmış kalıp söz
makale|Bir görüşü kanıtlarla savunan yazı türü
deneme|Yazarın kendisiyle konuşur gibi yazdığı tür
biyografi|Bir kişinin hayatını başkasının anlattığı yazı
empati|Kendini başkasının yerine koyma
fiilimsi|Fiilden türer, isim, sıfat ya da zarf gibi kullanılır
kişileştirme|İnsan dışındaki varlığa insan özelliği verme
öznel|Kişiden kişiye değişen yargı
koşul|"Çalışırsan başarırsın" cümlesindeki anlam`,
4:`redif|Dize sonlarında aynı görevdeki ek ya da sözcük tekrarı
aruz|Hecelerin uzunluk ve kısalığına dayanan ölçü
gazel|Divan şiirinde aşkı işleyen, beyitlerle yazılan biçim
kaside|Divan şiirinde çoğu zaman övgü için yazılan biçim
mesnevi|Her beyti kendi içinde uyaklı uzun şiir biçimi
mazmun|Divan şiirindeki kalıplaşmış benzetme ve söz
destan|Bir ulusun kahramanlık olaylarını anlatan uzun anlatı
tirat|Tiyatroda bir kişinin uzun ve kesintisiz konuşması
koşma|Halk şiirinde on bir heceli, çok kullanılan biçim
epik|Kahramanlık ve savaş konulu şiir türü
semai|Halk şiirinde sekiz heceli bir biçim
tezat|Karşıt kavramları bir arada kullanma sanatı`},
// m: metin, s: soru, o: seçenekler (ilki doğru), k: metindeki kanıt cümlesi
paragraf:{
1:[
{m:"Karıncalar bütün yaz çalışır. Buldukları yiyecekleri yuvalarına taşırlar. Kış gelince dışarı çıkmaları zorlaşır. O zaman yazın topladıkları yiyecekleri yerler.",s:"Karıncalar yazın neden yiyecek toplar?",o:["Kışın yemek için","Satmak için","Kuşlara vermek için","Oyun oynamak için"],k:"O zaman yazın topladıkları yiyecekleri yerler."},
{m:"Elif'in bir saksısı var. Saksıya nane ekti. Her sabah toprağına baktı, kuruyunca suladı. On gün sonra iki küçük yaprak çıktı. Elif çok sevindi.",s:"Elif neden sevindi?",o:["Nanesi yaprak verdiği için","Yeni bir saksı aldığı için","Yağmur yağdığı için","Okula gittiği için"],k:"On gün sonra iki küçük yaprak çıktı."},
{m:"Baykuşlar gündüz uyur, gece avlanır. Çok iyi duyarlar. Karanlıkta küçük bir sesi bile fark ederler. Kanatları sessizdir, bu yüzden avları onları duymaz.",s:"Baykuşu avları neden duymaz?",o:["Kanatları sessiz olduğu için","Gündüz uyuduğu için","Çok küçük olduğu için","Uzakta yaşadığı için"],k:"Kanatları sessizdir, bu yüzden avları onları duymaz."},
{m:"Mert kütüphaneden bir kitap aldı. Evde kitabın bir sayfasının yırtık olduğunu gördü. Ertesi gün bunu görevliye söyledi. Görevli ona teşekkür etti ve sayfayı birlikte yapıştırdılar.",s:"Bu metne göre Mert nasıl bir çocuktur?",o:["Dürüst","Tembel","Kıskanç","Aceleci"],k:"Ertesi gün bunu görevliye söyledi."},
{m:"Dişlerimizi günde iki kez fırçalamalıyız. Fırçalamazsak yemek artıkları dişlerimizin arasında kalır. Bu artıklar zamanla dişlerimizi çürütür. Sağlıklı dişler için fırçamızı unutmayalım.",s:"Metnin konusu nedir?",o:["Diş temizliği","Yemek pişirmek","Doktorluk mesleği","Uyku saati"],k:"Dişlerimizi günde iki kez fırçalamalıyız."}],
2:[
{m:"Bir dili öğrenmek yalnızca sözcük ezberlemek değildir. Sözcükleri bilen ama konuşmaktan çekinen kişi, denize hiç girmeden yüzme kitabı okuyan birine benzer. Dil, kullanıldıkça gelişir. Hata yapmaktan korkmayan, daha çabuk ilerler.",s:"Bu paragrafta asıl anlatılmak istenen nedir?",o:["Dil, kullanılarak öğrenilir.","Yüzmek zor bir spordur.","Sözcük ezberlemek gereksizdir.","Kitap okumak dili geliştirmez."],k:"Dil, kullanıldıkça gelişir."},
{m:"Dedem bozulan hiçbir eşyayı hemen atmaz. Önce açar, bakar, neresinin bozulduğunu anlamaya çalışır. Geçen hafta eski radyoyu onardı. \"Eşya da insan gibidir,\" dedi, \"ilgilenirsen sana yıllarca hizmet eder.\"",s:"Metindeki dede için hangisi söylenebilir?",o:["Sabırlı ve tutumludur.","Yeni eşya almayı sever.","Çabuk sinirlenir.","Radyo dinlemekten hoşlanmaz."],k:"Önce açar, bakar, neresinin bozulduğunu anlamaya çalışır."},
{m:"Ahtapotların üç kalbi vardır. Kollarında çok sayıda sinir hücresi bulunur; bu sayede her kol çevresini ayrı ayrı yoklayabilir. Tehlike anında renk değiştirir, bazen de mürekkep püskürtüp kaçarlar.",s:"Bu paragrafta ahtapotların hangi özelliğine değinilmemiştir?",o:["Nasıl beslendiklerine","Kalp sayılarına","Kendilerini nasıl koruduklarına","Kollarının özelliğine"],k:"Tehlike anında renk değiştirir, bazen de mürekkep püskürtüp kaçarlar."},
{m:"Sabah erkenden yola çıktık. Köy yolu çamur içindeydi, araba iki kez kaydı. Öğleye doğru sis dağıldı ve göl bütün güzelliğiyle göründü. O an hepimiz yorgunluğumuzu unuttuk.",s:"Yolcular yorgunluğunu neden unuttu?",o:["Gölü gördükleri için","Yolda uyudukları için","Araba kaymadığı için","Köye vardıkları için"],k:"Öğleye doğru sis dağıldı ve göl bütün güzelliğiyle göründü."},
{m:"Sınıfımızda her cuma bir öğrenci sevdiği kitabı tanıtıyor. İlk hafta kimse gönüllü olmadı. Şimdi ise sıraya girmek için yarışıyoruz. Üstelik kütüphaneden alınan kitap sayısı iki katına çıktı.",s:"Bu etkinliğin sonucu hangisidir?",o:["Öğrenciler daha çok kitap alıyor.","Cuma dersleri kaldırıldı.","Kütüphane kapandı.","Kimse kitap tanıtmak istemiyor."],k:"Üstelik kütüphaneden alınan kitap sayısı iki katına çıktı."}],
3:[
{m:"Eleştiri çoğu zaman kusur bulmak sanılır. Oysa iyi bir eleştirmen, yapıtın güçlü yanlarını da gösterir. Okura \"bunu sev\" ya da \"bundan uzak dur\" demez; ona yapıta nereden bakabileceğini anlatır.",s:"Bu paragrafta asıl anlatılmak istenen nedir?",o:["Eleştiri, okura yapıtı anlama yolu gösterir.","Eleştirmenler yalnızca kusur arar.","Okur, eleştirmenin beğendiğini okumalıdır.","Eleştiri yazmak yetenek ister."],k:"ona yapıta nereden bakabileceğini anlatır."},
{m:"Kent yaşamında sessizlik giderek azalıyor. Korna, inşaat, reklam sesleri birbirine karışıyor. Uzun süre gürültüde kalan kişi yorulduğunu çoğu zaman fark etmiyor. Bu yüzden parklar yalnızca yeşil alan değil, aynı zamanda dinlenen kulaklar demek.",s:"Bu paragraftan hangisi çıkarılamaz?",o:["Parkların sayısı her yıl artmaktadır.","Kentlerde farklı gürültü kaynakları vardır.","Gürültü insanı fark ettirmeden yorabilir.","Parklar sessizlik ihtiyacını da karşılar."],k:"Bu yüzden parklar yalnızca yeşil alan değil, aynı zamanda dinlenen kulaklar demek."},
{m:"Yazar, romanında olayları bir çocuğun gözünden anlatıyor. Büyüklerin sıradan saydığı ayrıntılar bu sayede yeniden önem kazanıyor. Kırık bir düğme, unutulmuş bir selam, yarım kalmış bir cümle... Okur, bildiğini sandığı dünyaya yeniden bakıyor.",s:"Çocuk anlatıcının romana katkısı nedir?",o:["Sıradan ayrıntıları önemli kılması","Olayları hızlandırması","Romanı kısaltması","Büyükleri haklı göstermesi"],k:"Büyüklerin sıradan saydığı ayrıntılar bu sayede yeniden önem kazanıyor."},
{m:"Haritalar dünyayı olduğu gibi göstermez. Yuvarlak bir yüzeyi düz bir kâğıda aktarırken bazı bölgeler olduğundan büyük, bazıları küçük görünür. Haritayı çizen kişi, neyi doğru göstereceğini seçmek zorundadır. Kısacası her harita bir tercihtir.",s:"Paragrafın ana düşüncesi hangi cümlede verilmiştir?",o:["Son cümlede","Birinci cümlede","İkinci cümlede","Üçüncü cümlede"],k:"Kısacası her harita bir tercihtir."},
{m:"Eskiden bir mektubun yanıtı haftalar sürerdi. İnsanlar yazdıklarını tartar, sözcüklerini seçerdi. Bugün mesajımız saniyeler içinde ulaşıyor. Ancak hız kazandıkça ne söylediğimiz üzerinde daha az duruyoruz.",s:"Yazarın yakındığı durum hangisidir?",o:["Düşünmeden, çabucak yazılması","Mektupların geç ulaşması","Mesajların pahalı olması","İnsanların yazmayı bırakması"],k:"Ancak hız kazandıkça ne söylediğimiz üzerinde daha az duruyoruz."}],
4:[
{m:"Çeviri, bir metni bir dilden ötekine taşımaktan ibaret görülür. Oysa çevirmen yalnızca sözcükleri değil, o sözcüklerin çağrışımlarını da taşımak zorundadır. Kimi zaman sözlükteki karşılık doğrudur ama cümledeki ses yanlıştır. Bu yüzden iyi çeviri, ikinci bir yazarlıktır.",s:"Bu paragrafta asıl vurgulanan nedir?",o:["Çevirinin yaratıcı bir yazma işi olduğu","Sözlüklerin yetersiz kaldığı","Çevirmenlerin yazar olmak istediği","Her metnin çevrilebileceği"],k:"Bu yüzden iyi çeviri, ikinci bir yazarlıktır."},
{m:"Müzeye giren ziyaretçi, bir vazonun önünde ortalama birkaç saniye duruyor; ardından fotoğrafını çekip geçiyor. Görmek, kaydetmenin gölgesinde kalıyor. Oysa bir yapıt, karşısında geçirilen zaman kadar konuşur insanla.",s:"Bu paragrafın yazarı neyi eleştirmektedir?",o:["Yapıtlara yeterince zaman ayrılmamasını","Müzelerin kalabalık olmasını","Fotoğraf çekmenin yasaklanmasını","Yapıtların kötü sergilenmesini"],k:"Oysa bir yapıt, karşısında geçirilen zaman kadar konuşur insanla."},
{m:"Şair, gündelik dili şiire sokarken onu olduğu gibi bırakmaz. Pazardaki satıcının, otobüsteki yolcunun sözü dizeye girdiğinde yeni bir ışık alır. Sözcükler aynıdır; değişen, yan yana gelişleridir.",s:"Bu paragrafa göre gündelik sözü şiirleştiren nedir?",o:["Sözcüklerin bir araya getiriliş biçimi","Az bilinen sözcüklerin seçilmesi","Satıcıların konuşma tarzı","Şiirin uzunluğu"],k:"Sözcükler aynıdır; değişen, yan yana gelişleridir."},
{m:"Bilimsel bilgi kesin olduğu için değil, sınanabildiği için güvenilirdir. Bugün doğru sayılan bir açıklama, yarın yeni bir bulguyla değişebilir. Bu bir zayıflık değildir. Aksine, kendini düzeltebilen tek bilgi türü olması bilimin gücüdür.",s:"Bu paragraftan hangisine ulaşılamaz?",o:["Bilimsel bilgi zamanla değerini yitirir.","Bilimsel bilgi değişebilir.","Sınanabilirlik güven sağlar.","Bilim kendi yanlışını düzeltebilir."],k:"Bu bir zayıflık değildir."},
{m:"Anı yazarı, yaşadıklarını yıllar sonra kaleme alır. Bellek ise bir depo değil, sürekli yeniden düzenlenen bir odadır. Kimi eşyalar kaybolur, kimilerinin yeri değişir. Bu nedenle anılar tarih için tanıklık sayılsa da tek başına belge kabul edilmemelidir.",s:"Anıların tek başına belge sayılmamasının nedeni nedir?",o:["Belleğin zamanla değişmesi","Anıların geç yayımlanması","Yazarların tarih bilmemesi","Anıların kısa olması"],k:"Bellek ise bir depo değil, sürekli yeniden düzenlenen bir odadır."}]},
// b: başlık, m: metin (paragraflar), q: [soru, doğru, yanlış, yanlış]
okuma:{
1:[
{b:"Kayıp Eldiven",m:["Deniz o sabah kırmızı eldivenlerini takıp okula gitti. Bahçede kar vardı. Arkadaşlarıyla kocaman bir kardan adam yaptı. Zil çalınca hepsi koşarak sınıfa girdi.","Deniz sırasına oturunca bir eldiveninin olmadığını gördü. Çantasına baktı, cebine baktı, bulamadı. Çok üzüldü. O eldivenleri anneannesi örmüştü.","Teneffüste yeniden bahçeye çıktı. Kardan adam ona gülümsüyordu. Birden Deniz de güldü. Eldiven, kardan adamın süpürge tutan elindeydi!","Deniz eldivenini aldı. Sonra düşündü. Kardan adamın eli üşümesin diye oraya kuru bir yaprak koydu."],q:[["Eldivenleri kim örmüştü?","Anneannesi","Annesi","Öğretmeni"],["Eldiven neredeydi?","Kardan adamın elinde","Çantasında","Sınıfta"],["Eldivenler ne renkti?","Kırmızı","Mavi","Yeşil"],["Deniz eldivenin yerine ne koydu?","Kuru bir yaprak","Bir havuç","Bir atkı"]]},
{b:"Fırıncının Kedisi",m:["Bizim sokakta küçük bir fırın var. Fırının sahibi Hasan Amca'dır. Bir de kedisi var, adı Simit. Simit her sabah kapının önünde oturur.","Bir gün Simit yerinde yoktu. Hasan Amca çok merak etti. Bütün sokağa sordu. Kimse görmemişti.","Akşama doğru fırının deposundan ince sesler geldi. Hasan Amca yavaşça kapıyı açtı. Simit, un çuvallarının arasında yatıyordu. Yanında üç minik yavru vardı.","Hasan Amca gülümsedi. Yavrulara hemen ad buldu: Poğaça, Açma ve Börek. Artık kapının önünde dört kedi oturuyor."],q:[["Kedinin adı neydi?","Simit","Poğaça","Pamuk"],["Simit nerede bulundu?","Fırının deposunda","Okulun bahçesinde","Ağacın üstünde"],["Kaç yavru vardı?","Üç","İki","Dört"],["Hasan Amca'nın işi nedir?","Fırıncılık","Bakkallık","Şoförlük"]]}],
2:[
{b:"Arılar Nasıl Haberleşir?",m:["Bir arı güzel bir çiçek tarlası bulduğunda bunu kendine saklamaz. Kovana döner ve arkadaşlarına haber verir. Ama arıların bizim gibi sözcükleri yoktur. Onlar dans ederek konuşur.","Yiyecek yakındaysa arı daireler çizerek döner. Yiyecek uzaktaysa başka bir dans yapar: Düz bir çizgide ilerlerken karnını sallar, sonra başladığı yere döner ve bunu yeniden yapar. Bu dansın yönü, tarlanın güneşe göre nerede olduğunu gösterir. Sallanma süresi uzadıkça tarla da uzak demektir.","Kovandaki arılar dansçıyı dikkatle izler, ona dokunur ve üzerindeki kokuyu alır. Böylece hangi çiçeği arayacaklarını da öğrenirler. Sonra hep birlikte yola çıkarlar.","Bu dili çözen bilim insanı Karl von Frisch, çalışmalarıyla 1973 yılında Nobel Ödülü'nü paylaştı. Onun sorusu aslında çok basitti: Bir arı çiçeği bulunca neden biraz sonra yüzlercesi geliyor?"],q:[["Arılar yiyeceğin yerini nasıl anlatır?","Dans ederek","Ses çıkararak","Renk değiştirerek"],["Daireler çizen arı ne anlatır?","Yiyeceğin yakın olduğunu","Tehlike olduğunu","Yağmur yağacağını"],["Sallanma süresi neyi gösterir?","Tarlanın uzaklığını","Çiçeğin rengini","Arı sayısını"],["Arılar hangi çiçeği arayacağını nasıl öğrenir?","Dansçının üzerindeki kokudan","Kovanın renginden","Güneşin sıcaklığından"]]},
{b:"Terk Edilmiş Bisiklet",m:["Apartmanın bodrumunda paslı bir bisiklet duruyordu. Kimin olduğunu kimse bilmiyordu. Zeynep her geçişinde ona bakıyor, bir gün yeniden yola çıkacağını düşünüyordu.","Sonunda yönetici Nermin Hanım'a sordu. Nermin Hanım kapıya bir kâğıt astı: \"Bodrumdaki bisikletin sahibi varsa iki hafta içinde haber versin.\" İki hafta geçti, kimse gelmedi. Bisiklet artık Zeynep'indi.","Zeynep dedesiyle birlikte işe koyuldu. Önce pası zımparaladılar. Sonra zinciri yağladılar, lastikleri değiştirdiler. En zoru frenlerdi. Üç kez taktılar, üç kez söktüler. Dördüncüsünde tuttu.","Zeynep bisikleti sarıya boyadı. İlk turunu attığında en üst kattaki yaşlı komşu pencereden seslendi: \"O benim oğlumun bisikletiydi. Yirmi yıldır kimse binmemişti. Ne iyi ettin!\""],q:[["Bisiklet nerede duruyordu?","Bodrumda","Çatıda","Bahçede"],["Kapıya kâğıdı kim astı?","Nermin Hanım","Zeynep","Dedesi"],["Onarımda en zor olan neydi?","Frenler","Lastikler","Zincir"],["Bisiklet eskiden kimindi?","Komşunun oğlunun","Zeynep'in dedesinin","Yöneticinin"]]}],
3:[
{b:"Unutmanın Eğrisi",m:["1880'lerde Alman psikolog Hermann Ebbinghaus kendi üzerinde ilginç bir deney yaptı. Hiçbir anlamı olmayan yüzlerce hece uydurdu, bunları ezberledi ve ne kadar sürede unuttuğunu ölçtü. Anlamsız heceler seçmesinin bir nedeni vardı: Bildiği sözcükleri kullansaydı eski bilgileri işe karışacaktı.","Sonuç şaşırtıcıydı. Unutma en hızlı biçimde ilk saatlerde ve ilk günde gerçekleşiyordu. Sonraki günlerde kayıp yavaşlıyordu. Bu sonuç bir çizgiyle gösterildiğinde önce dik inen, sonra düzleşen bir eğri ortaya çıktı. Bugün buna unutma eğrisi deniyor.","Ebbinghaus başka bir şey daha fark etti. Aynı listeyi yeniden öğrenmek her seferinde daha kısa sürüyordu. Yani unuttuğunu sandığı bilgi bütünüyle silinmemişti. Üstelik tekrarları tek güne yığmak yerine günlere yaymak daha verimliydi.","Bu bulgu öğrenciler için önemli bir ipucu taşır. Sınavdan önceki gece aynı konuyu beş kez okumak, bilgiyi kısa süre ayakta tutar. Aynı süreyi bir haftaya bölmek ise bilgiyi kalıcı kılar. Unutmak bir kusur değil, belleğin çalışma biçimidir. Önemli olan, unutmaya başladığımız anda geri dönmektir."],q:[["Ebbinghaus neden anlamsız heceler seçti?","Eski bilgileri işe karışmasın diye","Daha kolay ezberlemek için","Yeni bir dil kurmak için"],["Unutma en hızlı ne zaman gerçekleşir?","İlk saatlerde ve ilk günde","Bir ay sonra","Bir yıl sonra"],["Listeyi yeniden öğrenmek neden kısa sürdü?","Bilgi bütünüyle silinmediği için","Liste kısaldığı için","Heceler anlam kazandığı için"],["Metne göre hangisi daha verimlidir?","Tekrarları günlere yaymak","Bir gecede beş kez okumak","Hiç tekrar etmemek"]]},
{b:"Son Durak",m:["Otobüs son durağa geldiğinde içeride yalnızca Kerem kalmıştı. Kulaklığını çıkardı, pencereden baktı. Burası evlerinin önü değildi. Uyuyakalmıştı.","Şoför dikiz aynasından ona baktı. \"Yirmi dakika sonra geri dönüyorum,\" dedi. \"İstersen çay ocağında bekle.\" Kerem telefonuna uzandı, ekran kapkaraydı. Şarjı bitmişti.","Çay ocağında yaşlı bir adam satranç tahtasının başında tek başına oturuyordu. Taşlar dizilmişti ama karşısı boştu. Kerem'i görünce sandalyeyi işaret etti. Kerem satrancı yalnızca telefondan oynamıştı. Gerçek taşların ağırlığı ona garip geldi.","Adam konuşmuyor, her hamlesinden önce uzun uzun düşünüyordu. Kerem ise alışkanlıkla hemen oynuyordu. On hamle sonra vezirini kaptırdı. \"Acelen mi vardı?\" dedi adam. Kerem ilk kez saate bakmadığını fark etti.","Otobüsün kornası çaldı. Kerem ayağa kalktı, tahtaya bir kez daha baktı. \"Yarın aynı saatte burada mısınız?\" diye sordu. Adam cevap vermedi. Yalnızca taşları yeniden dizmeye başladı, bu kez beyazları Kerem'in tarafına koyarak."],q:[["Kerem son durağa neden geldi?","Uyuyakaldığı için","Satranç oynamak için","Yanlış otobüse bindiği için"],["Kerem vezirini neden kaptırdı?","Düşünmeden oynadığı için","Kuralları bilmediği için","Adam hile yaptığı için"],["Kerem'in saate bakmadığını fark etmesi neyi gösterir?","Oyuna daldığını","Canının sıkıldığını","Saatinin bozulduğunu"],["Adamın beyazları Kerem'in tarafına koyması ne anlama gelebilir?","Yarın yine oynamak istediğini","Oyunu bıraktığını","Kerem'e kızdığını"]]}],
4:[
{b:"Boşluğun Dili",m:["Bir şiir kitabını açtığınızda gözünüze ilk çarpan şey, sözcüklerden önce boşluklardır. Düzyazı sayfayı doldurur; şiir ise sayfanın büyük bölümünü beyaz bırakır. Bu beyazlık, kâğıt israfı değil, anlamın bir parçasıdır.","Dize bittiğinde göz bir an durur. Bu duruş, cümlenin bittiği yere denk gelmeyebilir. Şair, cümleyi tam ortasından kırıp alt satıra geçtiğinde okurda küçük bir beklenti yaratır. Alt satırdaki sözcük bu beklentiyi ya karşılar ya boşa çıkarır. Şiirdeki gerilimin önemli bir bölümü, işte bu kırılma noktalarında doğar.","Müzikte de benzer bir durum vardır. İki nota arasındaki sessizlik kaldırıldığında ezgi tanınmaz hâle gelir. Usta bir icracı, yalnızca hangi sese basacağını değil, ne kadar susacağını da bilir. Konuşmada da öyle değil midir? Önemli bir sözden önceki kısa duraksama, bazen sözün kendisinden daha çok şey anlatır.","Günümüzün hızlı okuma alışkanlığı bu boşlukları atlamaya yatkındır. Ekranda parmağımızı kaydırırken gözümüz bir sonraki bilgiyi arar. Bir haberi böyle okumak mümkündür; hatta bazen gereklidir. Ama şiiri böyle okuyan, onun yalnızca sözcüklerini görmüş olur.","Demek ki iyi okur, her metni aynı hızla okuyan kişi değildir. Ne zaman hızlanacağını, ne zaman duracağını bilen kişidir. Hız bir beceridir, durmak da öyle."],q:[["Şiirdeki gerilimin önemli bir bölümü nerede doğar?","Dizelerin kırılma noktalarında","Şiirin başlığında","Uyaklı sözcüklerde"],["Yazar müzik örneğini niçin vermiştir?","Boşluğun anlam taşıdığını göstermek için","Müziğin şiirden üstün olduğunu göstermek için","Hızlı okumayı savunmak için"],["Yazara göre haber nasıl okunabilir?","Hızla göz gezdirilerek","Yalnızca yüksek sesle","Ezberlenerek"],["Metne göre iyi okur kimdir?","Hızını metne göre ayarlayan","Her metni çok hızlı okuyan","Yalnızca şiir okuyan"]]},
{b:"Kentin Belleği",m:["Bir kentte yıllar sonra yeniden yürüyen kişi, aslında iki kentte birden dolaşır. Biri ayağının altındaki kaldırımlardır; öteki, belleğinde taşıdığı sokaklar. Eski sinemanın yerinde şimdi bir otopark vardır ama o, film çıkışındaki kalabalığı hâlâ görür.","Mimarlar bir yapının ömrünü malzemeyle ölçer. Oysa yapılar bir de hatırlanarak yaşar. Köşedeki fırın, mahallelinin buluşma yeriyse yalnızca ekmek satılan bir dükkân değildir. Yıkıldığında kaybolan, dört duvardan fazlasıdır; insanların birbirine rastlama olasılığı da onunla birlikte yok olur.","Elbette kentler donup kalamaz. Nüfus artar, gereksinimler değişir, eskiyen yapılar güvensiz hâle gelir. Her eski binayı korumaya çalışmak, kenti yaşanmaz bir müzeye çevirebilir. Sorun değişimin kendisi değil, değişirken neyi yitirdiğimizi hiç konuşmamamızdır.","Bazı kentler buna yalın çözümler buluyor. Yıkılan bir okulun giriş kapısı yeni parkın duvarına ekleniyor. Bir sokağın eski adı, yeni tabelanın altına küçük harflerle yazılıyor. Bunlar pahalı işler değil. Yine de oradan geçen bir çocuğun \"Burada ne vardı?\" diye sormasına yetiyor.","Bir kentin belleği, bu soruyu soranlar ve yanıtlayabilenler var olduğu sürece canlıdır."],q:[["\"İki kentte birden dolaşmak\" ne demektir?","Bugünkü kentle hatıralardaki kenti birlikte görmek","İki ayrı şehre yolculuk yapmak","Yolunu kaybetmek"],["Yazara göre asıl sorun nedir?","Neyin yitirildiğinin konuşulmaması","Kentlerin değişmesi","Yeni yapıların pahalı olması"],["Yazar her eski binanın korunmasına nasıl bakar?","Kenti yaşanmaz kılabileceğini düşünür","Kesinlikle gerekli bulur","Bu konuya değinmez"],["Okul kapısının parka eklenmesi neye örnektir?","Belleği canlı tutan yalın çözümlere","Pahalı mimari projelere","Bakımsız yapılara"]]}]},
// birbirine benzeyen sözcük kümeleri
flas:{
1:`kedi,kadı,keçi,kendi;balık,balon,salık,balta;masa,kasa,tasa,yasa;kuzu,kutu,kuru,kuyu;dere,tere,dede,deve;kaşık,kayık,kazık,katık;bal,bel,bil,bol;yaz,kaz,yay,yas;para,kara,yara,tara;çiçek,çilek,böcek,çelik;kale,kule,kare,lale;soba,sopa,soda,oda`,
2:`kitap,hitap,kebap,kitabe;yazar,pazar,nazar,mezar;kavram,kavrama,bayram,kavrak;orman,harman,derman,ferman;görev,görüş,gören,görgü;toplum,toplam,toplantı,topluluk;yarın,yakın,yayın,yarım;dalga,damga,dalgın,dalgıç;silgi,bilgi,ilgi,sergi;sorun,sorum,soru,sonuç;masal,masaj,misal,hasat;kaynak,kaymak,kıymık,konak`,
3:`karşılık,karışık,karşıt,kardeşlik;betimleme,benimseme,besteleme,belirleme;anlatım,anlayış,anlatı,anlaşma;öneri,önceki,önder,önerge;düşünce,düşünür,düşünme,düşürme;bağımsız,bağımlı,bağlantı,bağışlı;gözlem,gözlük,özlem,gizem;eleştiri,eğlence,eleştirel,eşleştirme;kurgu,kuşku,kurgan,korku;çelişki,çekişme,çelişme,ilişki;örnekleme,önemseme,ötekileme,öyküleme`,
4:`öznel yargı,nesnel yargı,genel yargı,özel yargı;divan şiiri,divan nesri,duvar şiiri,divan şairi;olay örgüsü,olay öyküsü,olay örtüsü,ortak örgü;iç konuşma,ön konuşma,iç çatışma,iç kavuşma;bilinç akışı,bilinç yapısı,bilgi akışı,bilinç açısı;ana düşünce,yan düşünce,ana düşünür,öz düşünce;anlam kayması,anlam kaynağı,anlam kaybı,alan kayması;yazım yanlışı,yapım yanlışı,yazım anlayışı,yazım yarışı;söz sanatı,ses sanatı,söz sırası,öz sanatı;kapalı anlatım,kapalı anlam,kapsamlı anlatım,kalıplı anlatım`},
hikaye:{
kahraman:["Uykusu gelmeyen bir baykuş","Yalan söyleyemeyen bir satıcı","Emekli bir gemi kaptanı","Sesini kaybeden bir şarkıcı","Sınıfa yeni gelen bir öğrenci","Yolunu şaşıran bir postacı","Karanlıktan korkan bir ateş böceği","Rüya toplayan bir çocuk","Hiç gülmeyen bir palyaço","Konuşan bir sokak lambası"],
yer:["terk edilmiş bir istasyonda","okulun çatı katında","haritada olmayan bir adada","kar altında kalmış bir köyde","gece açılan bir kütüphanede","dönme dolabın en tepesinde","eski bir saat kulesinde","denizin altındaki bir pazarda","bir otobüsün son durağında","sisin hiç dağılmadığı bir ormanda"],
zaman:["son ders zili çalarken","ilk kar yağdığında","gece yarısına beş kala","elektrikler kesildiğinde","bayram sabahı","yüz yıl sonra","güneş tutulurken","yaz tatilinin son günü"],
nesne:["paslı bir anahtar","içi boş bir zarf","durmuş bir kol saati","tek bir kırmızı eldiven","yarısı yırtık bir fotoğraf","kendi kendine çalan bir radyo","boyası bitmeyen bir kalem","üstünde adı yazan bir şişe"],
sorun:["Bir sır saklamak zorunda","Birinden özür dilemesi gerekiyor","Yalnızca üç cümle kurma hakkı var","Herkes onu başkası sanıyor","Verdiği sözü unuttu","Geri dönmek için bir bilmece çözmeli","Çok değerli bir şeyi yanlış kişiye verdi","Doğruyu söylerse arkadaşını kaybedecek"],
gorev:["En az iki benzetme kullan.","Bir konuşma bölümü ekle.","Hikâyeyi sondan başlat.","Bir atasözü yerleştir.","Beş duyudan en az üçünü kullan.","Bir kişileştirme kullan.","İlk cümlen beş sözcüğü geçmesin."]}
};
