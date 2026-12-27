const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const stick=()=>$('#bar').classList.toggle('stuck',scrollY>30);addEventListener('scroll',stick,{passive:true});stick();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.1});$$('[data-r]').forEach(e=>io.observe(e));
function menu(o){$('#drawer').classList.toggle('translate-x-full',!o);$('#drawer').classList.toggle('invisible',!o);$('#shade').classList.toggle('hidden',!o)}
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function slide(d){const t=$('#track'),w=t.firstElementChild.offsetWidth+24,end=t.scrollLeft+t.clientWidth>=t.scrollWidth-5;t.scrollTo({left:d>0&&end?0:t.scrollLeft+d*w})}
if(location.protocol.startsWith('http'))$$('.next').forEach(i=>{i.value=new URL('tesekkurler.html',location.href).href;i.disabled=false});
const q=$('#quote');if(q){const h=new URLSearchParams(location.search).get('h');$$('.svc').forEach(c=>c.checked=c.dataset.k===h);q.addEventListener('submit',e=>{const v=[...$$('.svc:checked')].map(c=>c.value);$('#chosen').value=v.join(', ');if(!v.length){e.preventDefault();$('#err').textContent='Lütfen en az bir hizmet seçin.';$('#err').scrollIntoView({block:'center'})}})}
$$('[data-r]').forEach(e=>e.style.animationDelay=([...e.parentNode.children].indexOf(e)%4)*.12+'s');
$$('.open').forEach(b=>b.addEventListener('click',()=>{$('#di').src=b.querySelector('img').src;$('#dt').textContent=b.dataset.t;$('#dd').textContent=b.dataset.d;$('#dlg').showModal()}));
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')e.target.close()});
const INFO=[["Sediment", "Kum, pas ve tortu gibi gözle görülen parçacıkları tutar."], ["Granül karbon", "Kloru, kötü kokuyu ve tadı azaltmaya yardımcı olur."], ["Blok karbon", "Kalan kloru ve daha ince parçacıkları tutar."], ["Membran", "Ters ozmozla çözünmüş maddelerin büyük bölümünü ayırır."], ["Son karbon", "Suyu içmeden önce tadını dengeler."]];function stg(i){$('#sn').textContent=(i+1)+'. '+INFO[i][0];$('#sd').textContent=INFO[i][1];$$('.stg').forEach((b,j)=>b.classList.toggle('act',i===j))}
(()=>{const A=window.AYAR;if(!A)return;
const dene=(ad,ok)=>{if(!ad)return;const i=new Image();i.onload=()=>ok(i.src);i.src=A.klasor+ad};
dene(A.logo,src=>$$('[data-logo]').forEach(e=>{const i=new Image();i.src=src;i.alt='Hepsi Water';i.className='h-14 w-auto';e.replaceChildren(i)}));
['aritma','tesisat','petek','kombi','teknik'].forEach((k,n)=>{const ad=[...$$('nav a[href="'+k+'.html"]')][0];const baslik=ad?ad.textContent.trim():'';
 dene(A.hizmetler[n],src=>{$$('main a[href="'+k+'.html"] img, footer a[href="'+k+'.html"] img, main img[alt="'+baslik+'"]').forEach(i=>i.src=src);})});
const ac=b=>b.addEventListener('click',()=>{$('#di').src=b.querySelector('img').src;$('#dt').textContent=b.dataset.t;$('#dd').textContent=b.dataset.d;$('#dlg').showModal()});
const sayfa=location.pathname.split('/').pop();
const varMi=ad=>location.protocol.startsWith('http')?fetch(A.klasor+ad,{method:'HEAD',cache:'no-cache'}).then(r=>r.ok,()=>false):new Promise(ok=>{const i=new Image();i.onload=()=>ok(true);i.onerror=()=>ok(false);i.src=A.klasor+ad});
(A.asama||[]).forEach((ad,n)=>dene(ad,src=>$$('[data-asama="'+(n+1)+'"]').forEach(i=>i.src=src)));
dene(A.tekadres,src=>$$('[data-tek]').forEach(i=>i.src=src));
(A.markalar||[]).forEach((ad,n)=>dene(ad,src=>$$('[data-marka="'+(n+1)+'"]').forEach(i=>i.src=src)));dene(A.merak,src=>$$('[data-merak]').forEach(i=>i.src=src));if(A.adres)$$('[data-adres]').forEach(e=>e.textContent=A.adres);
[['urunler','Ürün'],['referanslar','Referans çalışma']].forEach(([k,etiket])=>{if(sayfa!==k+'.html')return;
 const grid=$('.open').closest('.grid'),kartlar=[...grid.children],ornek=kartlar[0].cloneNode(true);
 const yaz=(c,t,d)=>{const b=c.querySelector('.open');b.dataset.t=t;b.dataset.d=d;b.setAttribute('aria-label',t);b.querySelector('img').alt=t;c.querySelector('h3').textContent=t;c.querySelector('p').textContent=d};
 const kur=()=>{const Y=k==='urunler'?(window.ICERIK?.urunler||{}):{};
  const isler=A[k].map((ad,n)=>{const m=Y[n+1]||{};let c=kartlar[n];const eski=!!c;
   if(!eski){c=ornek.cloneNode(true);c.removeAttribute('data-r');c.hidden=true;c.querySelector('small')?.remove();grid.append(c);ac(c.querySelector('.open'))}
   const b=c.querySelector('.open'),[yt,yd]=A.yazilar[k+(n+1)]||[];
   yaz(c,m.baslik||yt||(eski?b.dataset.t:etiket+' '+(n+1)),m.aciklama||yd||(eski?b.dataset.d:''));
   return varMi(ad).then(v=>{const img=c.querySelector('img');if(v){img.src=A.klasor+ad;c.hidden=false}else if(!eski&&m.baslik){img.src=A.klasor+'favicon.svg';c.hidden=false}})});
  if(k==='urunler')Promise.all(isler).then(()=>{const q=new URLSearchParams(location.search).get('urun');if(q)grid.children[q-1]?.querySelector('.open').click()})};
 if(k!=='urunler')return kur();
 const sc=document.createElement('script');sc.src=A.klasor+'icerik.js?v='+Date.now();sc.onload=sc.onerror=kur;document.head.append(sc)});
if(sayfa==='hizmetler.html'){const g=document.createElement('div');g.className='max-w-7xl mx-auto px-5 pb-10 grid sm:grid-cols-3 gap-4';$('main').append(g);
 A.hizmetler.slice(5).forEach(ad=>{const i=document.createElement('img');i.alt='Hizmet fotoğrafı';i.className='w-full h-auto rounded-2xl';i.style.display='none';g.append(i);dene(ad,src=>{i.src=src;i.style.display=''})})}
})();
const ilk=$('main>div:first-child');if(ilk)ilk.classList.add('wave');

const IDX=[["Su arıtma sistemleri", "Hizmet", "aritma.html", "Cihaz satışı, montaj, filtre değişimi ve bakım. Tüm marka ve modellere hizmet. filtre membran cihaz sebil yumuşatma Evinize ve iş yerinize uygun cihazı seçiyor, kuruyor ve bakımını üstleniyoruz. Tüm marka ve model cihazlara servis veriyoruz. Cihaz seçimi ve satışı Tezgâh altı montaj Filtre ve membran değişimi Kaçak, pompa ve tank arızaları Arıtmalı sebil ve sanayi tipi sistemler Su yumuşatma Suyun tadı veya kokusu değiştiyse Akış yavaşladıysa Cihazdan su damlıyorsa Atık su sürekli akıyorsa"], ["Tesisat", "Hizmet", "tesisat.html", "Sıhhi tesisat montajı, su kaçağı, musluk ve boru onarımı. musluk boru su kaçağı gider klozet Küçük bir damlamadan yeni hat çekimine kadar sıhhi tesisat işlerinizi yerinde çözüyoruz. Musluk ve batarya değişimi Boru onarımı ve yenileme Su kaçağı kontrolü Gider ve sifon arızaları Klozet, lavabo ve rezervuar montajı Arıtma ve beyaz eşya su bağlantısı Fatura sebepsiz yükseldiyse Duvarda veya tavanda nem varsa Su basıncı düştüyse Giderden koku veya geri tepme varsa"], ["Petek temizliği", "Hizmet", "petek.html", "Tortu ve çamur temizliğiyle daha dengeli ısınan petekler. kalorifer radyatör ısınma temizlik Peteklerde biriken tortu ve çamur ısınmayı zorlaştırır. Tesisatı temizleyerek dolaşımı rahatlatıyoruz. Tesisat ve petek kontrolü Makineli devridaim temizliği Petek havası alma Vana ve bağlantı kontrolü Merkezi ve bireysel sistemler İşlem sonrası ısınma testi Peteğin altı soğuk, üstü sıcaksa Bazı odalar geç ısınıyorsa Peteklerden ses geliyorsa Yakıt tüketimi arttıysa"], ["Kombi bakım ve servis", "Hizmet", "kombi.html", "Periyodik bakım, arıza tespiti ve onarım. bakım arıza doğalgaz sıcak su Kışa hazırlık bakımı ve arıza onarımıyla kombinizin düzenli çalışmasına destek oluyoruz. Periyodik bakım Arıza tespiti Parça değişimi Su basıncı ve genleşme tankı kontrolü Eşanjör kontrolü ve temizliği Oda termostatı bağlantısı Sıcak su dalgalanıyorsa Ekranda hata kodu varsa Basınç sık sık düşüyorsa Kombi sesli çalışıyorsa"], ["Teknik servis", "Hizmet", "teknik.html", "Mekanik sistemler ve merkezi ısıtma için yerinde destek. hidrofor pompa merkezi ısıtma servis Mekanik sistemler, merkezi ısıtma ve cihaz arızaları için yerinde teknik destek veriyoruz. Mekanik sistem bakımı Merkezi ısıtma desteği Pompa ve hidrofor kontrolü Arıza tespiti ve raporlama Apartman ve iş yeri bakımı Yedek parça temini Hidrofor sürekli devreye giriyorsa Üst katlara su zor çıkıyorsa Ortak sistemde ısınma dengesizse Aynı arıza tekrarlıyorsa"], ["Evsel arıtma cihazları", "Ürün", "urunler.html?ac=Evsel arıtma cihazları", "su arıtma tezgah altı mutfak"], ["Arıtmalı sebiller", "Ürün", "urunler.html?ac=Arıtmalı sebiller", "sebil ofis damacana"], ["Sanayi tipi arıtma", "Ürün", "urunler.html?ac=Sanayi tipi arıtma", "endüstriyel işletme"], ["Su yumuşatma sistemleri", "Ürün", "urunler.html?ac=Su yumuşatma sistemleri", "kireç sertlik"], ["Filtre ve yedek parça", "Ürün", "urunler.html?ac=Filtre ve yedek parça", "membran tank musluk"], ["Isıtma sistemi desteği", "Ürün", "urunler.html?ac=Isıtma sistemi desteği", "kombi petek parça"], ["Galeri", "Sayfa", "galeri.html", "fotoğraf resim çalışmalar"], ["Kalite Belgeleri", "Sayfa", "kalite.html", "sertifika belge alkalix"], ["Teklif al", "Sayfa", "teklif.html", "fiyat arama talebi"], ["İletişim", "Sayfa", "iletisim.html", "telefon numarası mail whatsapp Tunahan YILDIRIM Numan YILDIRIM Hamit KARASU"], ["Hakkımızda", "Sayfa", "hakkimizda.html", "hepsi water firma"], ["Referanslarımız", "Sayfa", "referanslar.html", "çalışmalar markalar Big Water AQUA LG alkalix Waterjobs"]];
const sade=s=>s.toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ş/g,'s').replace(/ö/g,'o').replace(/ç/g,'c').replace(/â/g,'a');
function bul(){const k=sade($('#q').value).split(/\s+/).filter(Boolean),r=IDX.filter(x=>{const m=sade(x[0]+' '+x[3]);return k.every(w=>m.includes(w))});
$('#sonuc').innerHTML=r.length?r.map(x=>'<a class="flex justify-between gap-4 p-4 border-b hover:bg-slate-100" href="'+x[2]+'"><b>'+x[0]+'</b><span class="text-slate-500">'+x[1]+'</span></a>').join(''):'<p class="p-4">Sonuç bulunamadı. Bizi arayın: <a class="text-blue font-bold" href="tel:05354305260">0535 430 52 60</a></p>'}
function ara(o){$('#ara').classList.toggle('hidden',!o);if(o){menu(false);$('#q').value='';bul();$('#q').focus()}}
$('#q').addEventListener('input',bul);
$('#q').addEventListener('keydown',e=>{const a=$('#sonuc a[href$=".html"],#sonuc a[href*="?ac="]');if(e.key==='Enter'&&a)a.click()});
$('#ara').addEventListener('click',e=>{if(e.target.id==='ara')ara(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')ara(false)});
const ac=new URLSearchParams(location.search).get('ac');if(ac){const b=[...$$('.open')].find(x=>x.dataset.t===ac);if(b)b.click()}

const kutu=$('#belgeler');if(kutu)(AYAR.belgeler||[]).forEach((ad,n)=>{const a=document.createElement('a'),i=new Image();a.target='_blank';a.style.display='none';i.alt='Kalite belgesi '+(n+1);i.className='w-full border bg-white';a.append(i);kutu.append(a);i.onload=()=>{a.href=i.src;a.style.display=''};i.src=AYAR.klasor+ad});

(()=>{const gal=$('#galeri');if(!gal)return;const lb=$('#lb');
(AYAR.galeri||[]).forEach(ad=>{const i=new Image();i.className='w-full mb-4 border cursor-zoom-in';i.alt='Galeri fotoğrafı';i.style.display='none';gal.append(i);
i.onload=()=>{i.style.display='';$('#bos').style.display='none'};i.onclick=()=>{$('#lbi').src=i.src;lb.classList.remove('hidden')};i.src=AYAR.klasor+ad});
lb.onclick=()=>lb.classList.add('hidden');addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.add('hidden')})})();

(()=>{const A=window.AYAR;if(!A||!A.favicon)return;const i=new Image();i.onload=()=>{let l=document.querySelector('link[rel=icon]');if(!l){l=document.createElement('link');l.rel='icon';document.head.append(l)}l.type='image/png';l.href=i.src};i.src=A.klasor+A.favicon})();

// Fotoğrafın tamamı görünür; kenar boşlukları aynı fotoğrafın bulanık haliyle dolar
const dolgu=i=>{const p=i.parentElement;if(i.tagName==='IMG'&&p?.matches('.foto,[data-foto]')&&i.src)p.style.setProperty('--bg','url("'+i.src+'")')};
document.addEventListener('load',e=>dolgu(e.target),true);$$('.foto img,[data-foto] img').forEach(i=>i.complete&&dolgu(i));
document.body.insertAdjacentHTML('beforeend','<nav class="altbar" aria-label="Hızlı iletişim"><a href="tel:05354305260"><i class="fa-solid fa-phone"></i>Ara</a><a href="https://wa.me/905354305260"><i class="fa-brands fa-whatsapp"></i>WhatsApp</a><a href="teklif.html"><i class="fa-solid fa-file-pen"></i>Teklif al</a></nav>');
