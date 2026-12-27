// FOTOĞRAF AYARLARI
// Fotoğrafları "img" klasörüne koyun. Farklı bir ad kullanacaksanız
// aşağıda tırnak içindeki adı değiştirin. Sıralamayı ve virgülleri bozmayın.
window.AYAR = {
  klasor: "img/",
  logo: "logo.png",
  // 1 Su arıtma, 2 Tesisat, 3 Petek, 4 Kombi, 5 Teknik servis, 6-10 ek galeri
  hizmetler: [
    "hizmetler1.png",
    "hizmetler2.png",
    "hizmetler3.png",
    "hizmetler4.png",
    "hizmetler5.png",
    "hizmetler6.png",
    "hizmetler7.png",
    "hizmetler8.png",
    "hizmetler9.png",
    "hizmetler10.png"
  ],
  // 1-6 mevcut ürün kartları, 7-10 ek kart
  urunler: [
    "urunler1.png",
    "urunler2.png",
    "urunler3.png",
    "urunler4.png",
    "urunler5.png",
    "urunler6.png",
    "urunler7.png",
    "urunler8.png",
    "urunler9.png",
    "urunler10.png"
  ],
  // 1-3 mevcut referans kartları, 4-50 ek kart
  referanslar: [
    "referanslar1.png",
    "referanslar2.png",
    "referanslar3.png",
    "referanslar4.png",
    "referanslar5.png",
    "referanslar6.png",
    "referanslar7.png",
    "referanslar8.png",
    "referanslar9.png",
    "referanslar10.png",
    "referanslar11.png",
    "referanslar12.png",
    "referanslar13.png",
    "referanslar14.png",
    "referanslar15.png",
    "referanslar16.png",
    "referanslar17.png",
    "referanslar18.png",
    "referanslar19.png",
    "referanslar20.png",
    "referanslar21.png",
    "referanslar22.png",
    "referanslar23.png",
    "referanslar24.png",
    "referanslar25.png",
    "referanslar26.png",
    "referanslar27.png",
    "referanslar28.png",
    "referanslar29.png",
    "referanslar30.png",
    "referanslar31.png",
    "referanslar32.png",
    "referanslar33.png",
    "referanslar34.png",
    "referanslar35.png",
    "referanslar36.png",
    "referanslar37.png",
    "referanslar38.png",
    "referanslar39.png",
    "referanslar40.png",
    "referanslar41.png",
    "referanslar42.png",
    "referanslar43.png",
    "referanslar44.png",
    "referanslar45.png",
    "referanslar46.png",
    "referanslar47.png",
    "referanslar48.png",
    "referanslar49.png",
    "referanslar50.png"
  ],
  // Ek kartlara yazı vermek için (isteğe bağlı). Sıra numarasını kullanın.
  yazilar: {
    "referanslar4": ["Kart başlığı", "Kart açıklaması."]
  }
};
// Kalite belgesi görselleri (img klasörüne koyun)
AYAR.belgeler = ["belge1.png", "belge2.png", "belge3.png", "belge4.png", "belge5.png", "belge6.png", "belge7.png", "belge8.png", "belge9.png", "belge10.png"];
AYAR.galeri = ["galeri1.png", "galeri2.png", "galeri3.png", "galeri4.png", "galeri5.png", "galeri6.png", "galeri7.png", "galeri8.png", "galeri9.png", "galeri10.png", "galeri11.png", "galeri12.png", "galeri13.png", "galeri14.png", "galeri15.png", "galeri16.png", "galeri17.png", "galeri18.png", "galeri19.png", "galeri20.png", "galeri21.png", "galeri22.png", "galeri23.png", "galeri24.png", "galeri25.png", "galeri26.png", "galeri27.png", "galeri28.png", "galeri29.png", "galeri30.png", "galeri31.png", "galeri32.png", "galeri33.png", "galeri34.png", "galeri35.png", "galeri36.png", "galeri37.png", "galeri38.png", "galeri39.png", "galeri40.png", "galeri41.png", "galeri42.png", "galeri43.png", "galeri44.png", "galeri45.png", "galeri46.png", "galeri47.png", "galeri48.png", "galeri49.png", "galeri50.png", "galeri51.png", "galeri52.png", "galeri53.png", "galeri54.png", "galeri55.png", "galeri56.png", "galeri57.png", "galeri58.png", "galeri59.png", "galeri60.png", "galeri61.png", "galeri62.png", "galeri63.png", "galeri64.png", "galeri65.png", "galeri66.png", "galeri67.png", "galeri68.png", "galeri69.png", "galeri70.png", "galeri71.png", "galeri72.png", "galeri73.png", "galeri74.png", "galeri75.png", "galeri76.png", "galeri77.png", "galeri78.png", "galeri79.png", "galeri80.png", "galeri81.png", "galeri82.png", "galeri83.png", "galeri84.png", "galeri85.png", "galeri86.png", "galeri87.png", "galeri88.png", "galeri89.png", "galeri90.png", "galeri91.png", "galeri92.png", "galeri93.png", "galeri94.png", "galeri95.png", "galeri96.png", "galeri97.png", "galeri98.png", "galeri99.png", "galeri100.png"];
AYAR.urunler = Array.from({length:100},(_,i)=>"urunler"+(i+1)+".png"); // 100 ürün
AYAR.asama = ["asama1.png","asama2.png","asama3.png","asama4.png"]; // Nasıl çalışıyoruz
AYAR.tekadres = "tekadres.png"; // "Tek adres" bölümü görseli
AYAR.favicon = "favicon.png"; // Sekme simgesi (img klasörüne koyun)
AYAR.markalar = ["markalar1.png","markalar2.png","markalar3.png","markalar4.png","markalar5.png"]; // 1 Big Water, 2 AQUA, 3 LG, 4 alkalix, 5 Waterjobs
AYAR.merak = "merak.png"; // Anasayfa "Merak edilenler" görseli
AYAR.adres = ""; // Dükkan adresini tırnak içine yazın; İletişim sayfasında görünür
