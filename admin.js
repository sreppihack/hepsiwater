const A=window.AYAR,GR=[["Logo",[A.logo],600],["Favicon",[A.favicon],256],["Hizmetler",A.hizmetler,1400],["Ürünler",A.urunler,1400],["Nasıl çalışıyoruz",A.asama,1400],["Tek adres görseli",[A.tekadres],1600],["Çalıştığımız markalar",A.markalar,1400,["Big Water","AQUA","LG","alkalix","Waterjobs"]],["Merak edilenler görseli",[A.merak],1600],["Referanslar",A.referanslar,1400],["Kalite belgeleri",A.belgeler||[],1800],["Galeri",A.galeri||[],1600]];
let live=false,pw=sessionStorage.getItem('pw')||'';const pend=new Map(),gone=new Set(),has={},urls={};let cur=0;
const $=s=>document.querySelector(s);
async function fit(file,max,name){const b=await createImageBitmap(file),r=Math.min(1,max/b.width),c=document.createElement('canvas');c.width=Math.round(b.width*r);c.height=Math.round(b.height*r);c.getContext('2d').drawImage(b,0,0,c.width,c.height);
 let jpg=/\.jpe?g$/i.test(name);if(!jpg&&!/^(logo|favicon)/.test(name)){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let saydam=false;for(let i=3;i<d.length;i+=4)if(d[i]<250){saydam=true;break}jpg=!saydam}return new Promise(ok=>c.toBlob(ok,jpg?'image/jpeg':'image/png',.86))}
function sayi(){$('#sayi').textContent=(pend.size||gone.size)?'('+pend.size+' yeni, '+gone.size+' kaldırılan)':'';$('#zip').disabled=!(pend.size||gone.size||kirli)}
function paint(n,el){const im=el.querySelector('.im'),p=pend.get(n);el.classList.toggle('new',!!p);el.classList.toggle('off',gone.has(n));
 if(p){urls[n]&&URL.revokeObjectURL(urls[n]);urls[n]=URL.createObjectURL(p);im.style.backgroundImage='url('+urls[n]+')';im.textContent='';has[n]=1;return}
 if(gone.has(n)){im.style.backgroundImage='';im.textContent='Kaldırılacak';return}
 const t=new Image();t.onload=()=>{im.style.backgroundImage='url('+t.src+')';im.textContent='';has[n]=1};t.onerror=()=>{im.style.backgroundImage='';im.textContent='Boş';has[n]=0};t.src=A.klasor+n+'?v='+Date.now()}
function toast(m,h){const t=$('#toast');t.textContent=m;t.className=h?'bad on':'on';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',3500)}
async function phpApi(islem,ad,blob,veri){const fd=new FormData();if(veri)fd.append('veri',veri);fd.append('islem',islem);fd.append('sifre',pw);if(ad)fd.append('ad',ad);if(blob)fd.append('dosya',blob,ad);
 try{const r=await fetch('yukle.php',{method:'POST',body:fd}),j=await r.json();return j}catch(e){return{ok:false,mesaj:'Sunucuya ulaşılamadı.'}}}
let mode='zip';const GH=()=>JSON.parse(localStorage.getItem('gh')||'null');
const api=(...a)=>mode==='gh'?ghApi(...a):phpApi(...a);
const hata=async r=>{const m=(await r.json().catch(()=>({}))).message||String(r.status);
 if(/not accessible|Forbidden|Bad credentials|Not Found/i.test(m))return 'GitHub: '+m+' → Anahtarın bu depoya "Contents: Read and write" izni olmalı (ya da depo/kullanıcı adı yanlış).';return 'GitHub: '+m};
async function ghApi(islem,ad,blob){const c=GH();if(!c)return{ok:false,mesaj:'GitHub ayarı yok.'};
 const H={Authorization:'Bearer '+c.token,Accept:'application/vnd.github+json'},base='https://api.github.com/repos/'+c.owner+'/'+c.repo;
 try{if(islem==='ping'){const r=await fetch(base,{headers:H});if(!r.ok)return{ok:false,mesaj:await hata(r)};const j=await r.json();return j.permissions&&!j.permissions.push?{ok:false,mesaj:'Bu anahtarın yazma izni yok.'}:{ok:true,mesaj:'Bağlandı'}}
  const url=base+'/contents/'+(c.klasor||'img/')+ad,g=await fetch(url+'?ref='+encodeURIComponent(c.dal),{headers:H}),sha=g.ok?(await g.json()).sha:undefined;
  if(islem==='sil'){if(!sha)return{ok:false,mesaj:'Dosya zaten yok.'};const r=await fetch(url,{method:'DELETE',headers:H,body:JSON.stringify({message:'Fotoğraf sil: '+ad,sha,branch:c.dal})});return r.ok?{ok:true,mesaj:'Silindi. Site 1-2 dk içinde güncellenir.'}:{ok:false,mesaj:await hata(r)}}
  const b64=await new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(f.result.split(',')[1]);f.readAsDataURL(blob)});
  const r=await fetch(url,{method:'PUT',headers:H,body:JSON.stringify({message:'Fotoğraf yükle: '+ad,content:b64,branch:c.dal,sha})});
  return r.ok?{ok:true,mesaj:'Yüklendi. Site 1-2 dk içinde güncellenir.'}:{ok:false,mesaj:await hata(r)}}catch(e){return{ok:false,mesaj:'GitHub’a ulaşılamadı.'}}}
async function put(n,file,max,el){if(!file||!file.type.startsWith('image/'))return;const b=await fit(file,max,n);
 if(live){el.classList.add('wait');const j=await api('yukle',n,b);el.classList.remove('wait');toast(n+': '+j.mesaj,!j.ok);if(j.ok){has[n]=1;if(mode==='gh'){const im=el.querySelector('.im');im.style.backgroundImage='url('+URL.createObjectURL(b)+')';im.textContent=''}else paint(n,el)}return}
 pend.set(n,b);gone.delete(n);paint(n,el);sayi()}
function show(i){cur=i;document.querySelectorAll('#tabs button').forEach((b,j)=>b.classList.toggle('on',j===i));const [,names,max,etik]=GR[i],P=$('#panel');P.innerHTML='';
 if(names.length>10){const d=document.createElement('div');d.className='drop';d.innerHTML='Birden çok fotoğrafı buraya sürükleyin; boş kutulara sırayla yerleşir.<br><input type="file" accept="image/*" multiple>';
  const fill=async fs=>{const els=[...P.querySelectorAll('.slot')];await Promise.all(names.map(n=>n in has?0:new Promise(ok=>{const t=new Image();t.onload=()=>{has[n]=1;ok()};t.onerror=()=>{has[n]=0;ok()};t.src=A.klasor+n+'?v='+Date.now()})));for(const f of fs){const e=els.find(x=>!has[x.dataset.n]&&!pend.has(x.dataset.n));if(!e)break;await put(e.dataset.n,f,max,e);has[e.dataset.n]=1}};
  d.querySelector('input').onchange=e=>fill([...e.target.files]);d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();fill([...e.dataTransfer.files])};P.append(d)}
 names.forEach(n=>{const el=document.createElement('div');el.className='slot';el.dataset.n=n;el.innerHTML='<div class="im">…</div><small></small><div class="b"><button>Seç</button><button>Kaldır</button></div><input type="file" accept="image/*" hidden>';
  el.querySelector('small').textContent=n+(etik?' — '+etik[names.indexOf(n)]:'');const inp=el.querySelector('input'),[sec,kal]=el.querySelectorAll('button');
  sec.onclick=()=>inp.click();inp.onchange=()=>put(n,inp.files[0],max,el);
  kal.onclick=async()=>{if(live){if(!confirm(n+' silinsin mi?'))return;const r=await api('sil',n);toast(n+': '+r.mesaj,!r.ok);if(r.ok){has[n]=0;if(mode==='gh'){const im=el.querySelector('.im');im.style.backgroundImage='';im.textContent='Kaldırıldı'}else paint(n,el)}return}if(pend.has(n)){pend.delete(n);has[n]=0}else gone.add(n);paint(n,el);sayi()};
  el.ondragover=e=>{e.preventDefault();el.classList.add('drag')};el.ondragleave=()=>el.classList.remove('drag');el.ondrop=e=>{e.preventDefault();el.classList.remove('drag');put(n,e.dataTransfer.files[0],max,el)};
  if(names===A.urunler){const no=names.indexOf(n)+1,t=document.createElement('input'),d=document.createElement('textarea');t.placeholder=no+'. ürün başlığı';t.maxLength=80;d.placeholder='Açıklama';d.rows=4;d.maxLength=1000;const m=yazi.urunler[no]||{};t.value=m.baslik||'';d.value=m.aciklama||'';t.disabled=d.disabled=!yaziHazir;
   t.oninput=d.oninput=()=>{yazi.urunler[no]={baslik:t.value.trim(),aciklama:d.value.trim()};kirli=true;kaydetDugme();sayi()};el.append(t,d)}
  P.append(el);paint(n,el)})}
let yazi={urunler:{}},yaziHazir=false,kirli=false;
const coz=m=>JSON.parse(m.slice(m.indexOf('{'),m.lastIndexOf('}')+1));
async function yaziYukle(){if(kirli)return;yaziHazir=false;try{let m=null;
  if(mode==='gh'){const c=GH(),r=await fetch('https://api.github.com/repos/'+c.owner+'/'+c.repo+'/contents/'+c.klasor+'icerik.js?ref='+encodeURIComponent(c.dal),{cache:'no-store',headers:{Authorization:'Bearer '+c.token,Accept:'application/vnd.github.raw+json'}});if(r.ok)m=await r.text();else if(r.status!==404)throw 0}
  else if(location.protocol.startsWith('http')){const r=await fetch(A.klasor+'icerik.js?v='+Date.now());if(r.ok)m=await r.text();else if(r.status!==404)throw 0}
  else await new Promise(ok=>{const s=document.createElement('script');s.src=A.klasor+'icerik.js';s.onload=()=>{m=JSON.stringify(window.ICERIK);ok()};s.onerror=ok;document.head.append(s)});
  yazi=m?coz(m):{urunler:{}};if(!yazi.urunler||Array.isArray(yazi.urunler))yazi.urunler={};yaziHazir=true}catch(e){toast('Ürün yazıları okunamadı. Sayfayı yenileyin.',1)}}
const yaziDosya=()=>new Blob(['window.ICERIK='+JSON.stringify(yazi)+';'],{type:'text/javascript'});
function kaydetDugme(){$('#kaydet').hidden=!(live&&kirli)}
$('#kaydet').onclick=async()=>{const b=$('#kaydet');b.disabled=true;const j=mode==='gh'?await ghApi('yukle','icerik.js',yaziDosya()):await phpApi('yazi',null,null,JSON.stringify(yazi));b.disabled=false;toast(j.mesaj,!j.ok);if(j.ok){kirli=false;kaydetDugme()}};
addEventListener('beforeunload',e=>{if(kirli||pend.size)e.preventDefault()});
GR.forEach((g,i)=>{const b=document.createElement('button');b.textContent=g[0];b.onclick=()=>show(i);$('#tabs').append(b)});async function basla(){mode='php';live=false;const r=await phpApi('ping');
 if(r.ok)live=true;
 else if(r.mesaj!=='Sunucuya ulaşılamadı.'){$('#giris').hidden=false;$('#gmsg').textContent=pw||r.kurulum?r.mesaj:'';return}
 else{mode='zip';if(GH()){mode='gh';const g=await ghApi('ping');if(g.ok)live=true;else{toast(g.mesaj,1);mode='zip'}}}
 $('#giris').hidden=true;$('#zip').hidden=live;$('#ghb').hidden=mode==='php';
 $('#mod').innerHTML=mode==='php'?'<b>Canlı mod:</b> Seçtiğiniz fotoğraf hemen sitede değişir.':mode==='gh'?'<b>GitHub modu:</b> Seçtiğiniz fotoğraf depoya kaydedilir; site 1-2 dakikada güncellenir.':'<b>ZIP modu:</b> Canlı bağlantı yok. Sağ üstten <b>GitHub bağlantısı</b> kurabilir ya da fotoğrafları ZIP olarak indirebilirsiniz.';await yaziYukle();show(cur);kaydetDugme();sayi()}
const h=location.hostname,seg=location.pathname.split('/')[1]||'',o0=h.endsWith('.github.io')?h.split('.')[0]:'';
const g0=GH()||{owner:o0,repo:o0?(seg&&!seg.includes('.')?seg:o0+'.github.io'):'',dal:'main',klasor:'img/',token:''};
['owner','repo','dal','klasor'].forEach(k=>$('#g_'+k).value=g0[k]||'');
$('#ghb').onclick=()=>{$('#gform').hidden=false};$('#g_iptal').onclick=()=>{$('#gform').hidden=true};
$('#g_kaldir').onclick=()=>{localStorage.removeItem('gh');$('#gform').hidden=true;basla()};
$('#g_kaydet').onclick=()=>{const c={token:$('#g_token').value.trim()};['owner','repo','dal','klasor'].forEach(k=>c[k]=$('#g_'+k).value.trim());if(!c.token||!c.owner||!c.repo)return toast('Tüm alanları doldurun.',1);if(c.klasor&&!c.klasor.endsWith('/'))c.klasor+='/';localStorage.setItem('gh',JSON.stringify(c));$('#gform').hidden=true;basla()};
$('#gbtn').onclick=()=>{pw=$('#gpw').value;sessionStorage.setItem('pw',pw);basla()};$('#gpw').onkeydown=e=>{if(e.key==='Enter')$('#gbtn').click()};basla();
$('#zip').onclick=async()=>{const z=new JSZip(),f=z.folder('img');pend.forEach((b,n)=>f.file(n,b));if(kirli)f.file('icerik.js',yaziDosya());
 if(gone.size)z.file('SILINECEKLER.txt','Hosting’deki img klasöründen şu dosyaları silin:\r\n\r\n'+[...gone].join('\r\n')+'\r\n');
 z.file('OKUBENI.txt','img klasörünü hosting’deki img klasörünün üzerine yazın.\r\n');
 const blob=await z.generateAsync({type:'blob'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='img-guncelleme.zip';a.click()};

(()=>{const A=window.AYAR;if(!A||!A.favicon)return;const i=new Image();i.onload=()=>{let l=document.querySelector('link[rel=icon]');if(!l){l=document.createElement('link');l.rel='icon';document.head.append(l)}l.type='image/png';l.href=i.src};i.src=A.klasor+A.favicon})();
