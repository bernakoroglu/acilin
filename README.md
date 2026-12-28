# Açılın Ben Öğretmenim · Koçluk sitesi · @acilinbenogretmennim

TYT-AYT öğrencileri için koçluk takip sitesi. Koç tüm öğrencilerini görür; her öğrenci kendi e-posta ve şifresiyle girip yalnızca kendi ekranını görür. Telefona uygulama gibi eklenebilir.

Kurulum yaklaşık 20 dakika sürer ve ücretsizdir. Üç adım var: veritabanı (Supabase), dosyaların yüklenmesi (GitHub) ve iki bilginin birbirine bağlanması.

---

## 1. Veritabanını kurun (Supabase)

1. **supabase.com** adresine gidin, **Start your project** deyin ve **GitHub ile giriş yapın**.
2. **New project** deyin:
   - Name: `acilin`
   - Database Password: güçlü bir şifre seçin ve bir yere not edin.
   - Region: **Central EU (Frankfurt)**
3. Proje açılınca soldaki menüden **SQL Editor**'e girin, **New query** deyin.
4. `supabase-kurulum.sql` dosyasını açın, içeriğinin tamamını kopyalayıp yapıştırın ve **Run** deyin. Ekranda "Success" yazmalı.

## 2. Dosyaları GitHub'a yükleyin

1. **github.com**'da sağ üstteki **+** düğmesinden **New repository** deyin.
   - Repository name: `acilin`
   - **Public** seçili kalsın. Ücretsiz yayın için gerekli; kodda gizli bilgi yok.
   - **Create repository** deyin.
2. Açılan sayfada **uploading an existing file** bağlantısına tıklayın.
3. Zip'i açın, `acilin` klasörüne girin ve **içindeki bütün dosya ve klasörleri** sürükleyip bırakın (klasörün kendisini değil): `index.html`, `app.js`, `styles.css`, `config.js`, `sw.js`, `manifest.webmanifest`, `icons` ve `vendor` klasörleri.
   **Yedek dosyasını (…-yedek.json) yüklemeyin.** İçinde öğrenci bilgisi var ve depo herkese açık.
4. **Commit changes** deyin.
5. **Settings > Pages** bölümüne girin. Source: **Deploy from a branch**, Branch: **main** ve **/(root)** seçip **Save** deyin.
6. 1-2 dakika sonra adresiniz aynı sayfada görünür: `https://KULLANICIADINIZ.github.io/acilin/`

## 3. İkisini birbirine bağlayın

1. Supabase'de **Project Settings > API** bölümüne girin. Oradan iki bilgiyi kopyalayın:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **anon public** anahtarı (uzun bir metin)
2. GitHub'da `config.js` dosyasını açın, kalem simgesine tıklayın, iki bilgiyi tırnakların içine yapıştırın ve **Commit changes** deyin.
3. Supabase'de **Authentication > URL Configuration** bölümüne girin:
   - **Site URL** alanına site adresinizi yazın: `https://KULLANICIADINIZ.github.io/acilin/`
   - **Redirect URLs** listesine aynı adresi ekleyin.
   Bu ayar, onay ve şifre sıfırlama e-postalarındaki bağlantıların sitenize dönmesini sağlar.

## 4. İlk giriş

1. Sitenizi açıp **Hesap oluştur** deyin ve kendi e-postanızla kayıt olun. **Siteye ilk kayıt olan kişi koç olur.** Bu yüzden ilk hesabı siz açın.
2. E-postanıza gelen onay bağlantısına dokunun, ardından giriş yapın.
3. Ufuk'un verilerini aktarmak için "ya da yedek dosyasından yükle" düğmesine basıp `ufuk-koroglu-yedek.json` dosyasını seçin.

## Öğrenci ekleme

1. **Öğrenciler** sekmesinde öğrencinin adını, alanını ve e-postasını girin.
2. **Ayarlar** sekmesindeki **WhatsApp ile gönder** düğmesiyle site adresini öğrenciye iletin.
3. Öğrenci **Hesap oluştur** ile aynı e-postayla kayıt olur ve hesabı otomatik bağlanır. Öğrenci sadece kendi programını, konularını ve denemelerini görür; görüşme notlarınızı ve koç notlarınızı göremez.

## Telefona ekleme

- **Android (Chrome):** Sitede çıkan "Telefonuna uygulama olarak ekle" bandındaki **Ekle** düğmesine dokunun.
- **iPhone (Safari):** **Paylaş** düğmesine, ardından **Ana Ekrana Ekle**'ye dokunun.

## Bilmeniz gerekenler

- **Uyku modu:** Supabase'in ücretsiz planında proje **7 gün hiç kullanılmazsa uykuya geçer.** Supabase panelinden **Restore** deyince geri açılır. Her gün kullanıldığı sürece sorun olmaz.
- **E-posta sınırı:** Supabase'in hazır e-posta servisi saatte az sayıda e-posta gönderir (onay ve şifre sıfırlama). Birkaç öğrenci için yeterlidir; öğrenci sayısı artarsa kendi e-posta servisinizi bağlamanız gerekir.
- **Yedek:** Her öğrencinin **Ayarlar > Yedeği indir** düğmesiyle verisini dosya olarak saklayabilirsiniz.
- **Güncelleme:** Kodu değiştirdiğinizde `sw.js` dosyasındaki `yks-v1` yazısını bir artırın (`yks-v2` gibi). Böylece telefonlardaki eski sürüm yenilenir.

## Türkçe oyun alanı (`oyunlar/`)

Üyelik istemeyen, herkese açık oyun ve hızlı okuma sayfası. Sorular ve metinler `oyunlar/veri.js` içindedir; yeni soru için aynı biçimde bir satır ekleyin. Değişiklikten sonra `oyunlar/index.html` içindeki `?v=1` sayısını bir artırın. Her oyunun ayrı bağlantısı vardır: `oyunlar/#yazim-3` (3 = 7-8. sınıf). Puanlar yalnızca kullanılan cihazda saklanır.
