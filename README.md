# Kare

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
