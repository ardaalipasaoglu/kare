# Kare

## Kare 11

Gemini, okunan İngilizce cümleyi ve sırayla her kelimenin o cümledeki anlamını verir. Bir kelimeye dokununca yeni örnek hazırlanır. Sonucu beklemeden kaydedersen kartta varsa okunan cümle kalır. Görüntü cihazda işlenir. Gemini açıkken okunan metin Google'a gönderilir. Otomatik analiz bu sekmede Kapat’a dokunana kadar sürer. Çeviri için internet ve kullanılabilir Gemini kotası gerekir. Eski sözlük dosyaları yalnızca kamera okumasını doğrulamada kullanılır. Daha önce kaydedilen kartlar ve oyunlar korunur.

## Kare 10

Gemini ile analiz et, açık olduğu sürece canlı taramada sabit okunan metni, seçilen fotoğraftan çıkarılan metni ve girilen cümleyi Firebase AI Logic üzerinden Google'a gönderir. Görüntü cihazda kalır. Ücretsiz hizmette metinler incelenebilir ve ürün geliştirmede kullanılabilir. Kişisel veya gizli bilgi paylaşma. Türkiye’deki 18 yaş ve üzeri kullanıcılar içindir. https://ai.google.dev/gemini-api/terms

Google App Check doğrulaması için web sitesi kimliği kullanılır. Gemini API anahtarı tarayıcıya konmaz. Sonuç önbelleği geçicidir. Kapat düğmesiyle otomatik gönderimi durdurabilirsin. Kaydettiğin kartlar normal yedekleme ayarlarına tabidir. Kota, hatalı okuma ve model hataları sonuçları etkileyebilir.

## Kare 9

Canlı kamera, fotoğraf ve elle girilen cümlelerde 146 İngilizce kalıbı cihazda arar. Bazı çekimleri ve araya zamir giren biçimleri tanır. Kalıplar sözlük biçimiyle kaydedilir. Birden fazla anlamı olan ifadelerde bağlama uygun anlamı kaydetmeden önce düzenleyebilirsin. Bu özellik serbest cümle çevirisi yapmaz.

## Kare 8

Canlı taramada Hassas modu düşük güvenli okumaları eler ve şüpheli kelimeleri bir sonraki görüntüde tekrar arar. Dengeli modu daha fazla kelime gösterir. Kitap modu açık sayfadaki koyu yazılar içindir.

Yeni liste → Kitap üzerinden ad veya yazarla arama yapabilirsin. Arama metni ve kapak istekleri Open Library’ye gider. Bir dizide + Sezon ile sezon numarası seçebilirsin. Bölüm bilgileri için Cinemeta’ya dizinin kimliği gönderilir. Tümü, eski kelimeleri ve sezonları birleştirir. Sezon silindiğinde kelimeleri ana dizide kalır.

İngilizce altyazı fotoğraflarından kelime seçip Türkçe anlam ve örnek cümleyle çalışmak için telefona kurulabilen web uygulaması.

## Çalıştırma

Dosyaları aynı dizinde tutun. Yerelde bu klasörde `python -m http.server 8080` çalıştırıp http://localhost:8080 adresini açın. GitHub Pages için ana dalın kök klasörünü yayınlayın. Telefonunuzda HTTPS adresini açın ve tarayıcı menüsünden ana ekrana ekleyin. Yeni sürüm dağıtırken sw.js dosyasındaki sürüm adını değiştirin.

Ortadaki tarama düğmesine dokunun. Fotoğraf çekin, galeriden seçin veya bir kelime yazın. Altyazıyı seçmek için fotoğrafta bir dikdörtgen çizin. Sonuçları kontrol edip kaydedin. Bir kelime için arka arkaya üç doğru cevap öğrenildi olarak sayılır.

Kayıtlar bu tarayıcıdaki localStorage içinde saklanır. Tarayıcı verilerini silmek kayıtları da siler. Çevrimiçi destek açıksa eksik karşılıklar için MyMemory, eksik örnekler için DictionaryAPI.dev seçilen kelimeyi alır. Otomatik sonuçlar hatalı veya eksik olabilir. Telaffuz cihazdaki ses desteğine bağlıdır.

## Kaynaklar

* dict.json, [FreeDict eng-tur 0.3](https://download.freedict.org/dictionaries/eng-tur/0.3/freedict-eng-tur-0.3.src.tar.xz) sözlüğünün kısaltılmış, düzenlenebilir JSON sürümüdür. GPL v2 veya sonrası, FreeDict.txt ve GPL.txt. Orijinal veriler ve dönüştürme kodu sözlük kaynak arşivindedir.
* examples.json, [Tatoeba CC0](https://downloads.tatoeba.org/exports/per_language/eng/eng_sentences_CC0.tsv.bz2) İngilizce örneklerinden seçilmiştir.
* Tesseract.js 7, tesseract.js-core 7 ve @tesseract.js-data/eng 1.0.0 (Apache 2.0). Manrope (SIL OFL). Lisans metinleri aynı klasördedir.

## Canlı tarama ve listeler

Ortadaki düğme arka kamerayı açar. Altyazıyı pembe çerçeveye hizalayın. Altta beliren kelimeye dokunun veya Dondur ile görüntüyü sabitleyin. Kamera görüntüsü cihazda işlenir. Liste içinden tarama başlatırsanız liste otomatik işaretlenir. Kaydetmeden önce başka listeler de seçebilirsiniz.

Listelerim bölümünde bir afişe dokunun veya Yeni liste ile bir film veya dizi arayın. Arama metni Cinemeta hizmetine gönderilir. Afişler images.metahub.space üzerinden yüklenir. Görseller ve arama için internet bağlantısı gerekir. Özel listelere kendi adınızı verebilirsiniz. Liste silmek kelimeleri defterden silmez. Aynı kelimenin öğrenme ilerlemesi listeler arasında paylaşılır.

## Kare 6 sözlük ve cümle kaynakları

Kameradaki metin yalnızca kelime seçmek için kullanılır. İngilizce örnek otomatik gelir. Sözlükte eksik sonuçlar olsa da kelime kaydedilebilir. Çevirisi eksik kartlar alıştırmalara, cümlesi eksik kartlar boşluk doldurmaya girmez. Eski kayıtlarda “Anlamı ve örneği yenile” seçeneğinden sonra Kaydet’e dokunun.

* meanings6.json, [recepyagmur/EnglishPractice kelime listeleri](https://github.com/recepyagmur/EnglishPractice/tree/main/app/content/vocab) A1–C1 dosyalarından türetilmiştir. Sözcük türü etiketleri kaldırıldı ve basit kelimeler seçildi. Türkçe karşılıklar için [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Kaynaklar İngilizce ve Türkçe Vikisözlük yazarları, The CEFR-J Wordlist Version 1.5 (Yukio Tono, Tokyo University of Foreign Studies), Octanove Labs Vocabulary Profile C1/C2 1.0. Proje lisansı VOCAB-LICENSE.txt dosyasındadır.
* sentences6.json, [Tatoeba İngilizce cümleler](https://downloads.tatoeba.org/exports/per_language/eng/eng_sentences_detailed.tsv.bz2) içinden seçilmiştir. Her kayıtta özgün cümle, Tatoeba kimliği ve yazar yer alır. [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Kaynak adresi https://tatoeba.org/en/sentences/show/ sonuna kimlik eklenerek açılır. Oyunlarda hedef kelime gizlenir.
* Diğer otomatik örnekler Kare için yazılmış cümleler, CC0 arşivi veya DictionaryAPI.dev üzerinden gelen sözlük örnekleridir.

## Kare 7 hesaplar ve veri aktarımı

Önceden kayıt yaptığınız tarayıcı profilinde Kare’yi açın. Hesabım > Yedek indir ile bir JSON dosyası saklayabilirsiniz. Bu dosya kelime, liste ve ilerleme içerir. Başkalarıyla paylaşmayın.

Google ile oturum açınca hesabınızın yedeği Firebase Realtime Database üzerinden alınır. Bu tarayıcıda eski kayıt varsa hesap adresini kontrol edin ve Kayıtlarımı hesabıma ekle düğmesine dokunun. Onaydan sonra eski tarayıcı verisi korunur ve yeni misafir alanı açılır. Eski kayıtlar tek bir hesaba aktarılır. Başka bir telefonda aynı hesapla giriş yapın. Oturum kapatmak tarayıcıdaki yerel kopyaları temizlemez. Ortak cihazlarda ayrı tarayıcı profilleri kullanın.

Hesap yedekleri kare7/<uid> yolunda tutulur. Girişte, değişikliklerde ve uygulama tekrar görünür olduğunda eşitleme yapılır. Uygulamayı kapatmadan önce Hesabım ekranında Buluta yedeklendi mesajını kontrol edin. İnternet kesilirse veriler önce cihazda kalır. İki cihazda aynı kayıtta çakışma olursa yerel düzenleme önceliklidir, liste bağlantıları birleştirilir ve gün başına yüksek skor korunur. Dosyadan geri yükleme mevcut kartları silmeden birleştirir. Yedek sınırı 2 MB. Bulut eşitlemesi silme işlemlerini de diğer cihazlara yansıtır. Geçmişe dönmek için ayrıca dosya yedeği alın.

Firebase, hesap kimlik bilgilerini ve bulut yedeklerini işler. Veritabanı konumu Belçika. Kamera görüntüleri yedeğe girmez. Güvenlik kuralları sadece doğrulanmış Google oturumu ile eşleşen uid yoluna erişim verir. Firebase proje yöneticilerinin idari erişimi bulunur. Web SDK yapılandırması kamuya açık istemci bilgileridir. Yönetici kimlik bilgisi içermez.
