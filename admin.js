const A=window.AYAR,GR=[["Logo",[A.logo],600],["Hizmetler",A.hizmetler,1400],["Ürünler",A.urunler,1400],["Referanslar",A.referanslar,1400],["Kalite belgeleri",A.belgeler||[],1800],["Galeri",A.galeri||[],1600]];
const pend=new Map(),gone=new Set(),has={},urls={};let cur=1;
const $=s=>document.querySelector(s);
async function fit(file,max,name){const b=await createImageBitmap(file),r=Math.min(1,max/b.width),c=document.createElement('canvas');c.width=Math.round(b.width*r);c.height=Math.round(b.height*r);c.getContext('2d').drawImage(b,0,0,c.width,c.height);
 const jpg=/\.jpe?g$/i.test(name);return new Promise(ok=>c.toBlob(ok,jpg?'image/jpeg':'image/png',.86))}
function sayi(){$('#sayi').textContent=(pend.size||gone.size)?'('+pend.size+' yeni, '+gone.size+' kaldırılan)':'';$('#zip').disabled=!(pend.size||gone.size)}
function paint(n,el){const im=el.querySelector('.im'),p=pend.get(n);el.classList.toggle('new',!!p);el.classList.toggle('off',gone.has(n));
 if(p){urls[n]&&URL.revokeObjectURL(urls[n]);urls[n]=URL.createObjectURL(p);im.style.backgroundImage='url('+urls[n]+')';im.textContent='';has[n]=1;return}
 if(gone.has(n)){im.style.backgroundImage='';im.textContent='Kaldırılacak';return}
 const t=new Image();t.onload=()=>{im.style.backgroundImage='url('+t.src+')';im.textContent='';has[n]=1};t.onerror=()=>{im.style.backgroundImage='';im.textContent='Boş';has[n]=0};t.src=A.klasor+n+'?v='+Date.now()}
async function put(n,file,max,el){if(!file||!file.type.startsWith('image/'))return;pend.set(n,await fit(file,max,n));gone.delete(n);paint(n,el);sayi()}
function show(i){cur=i;document.querySelectorAll('#tabs button').forEach((b,j)=>b.classList.toggle('on',j===i));const [,names,max]=GR[i],P=$('#panel');P.innerHTML='';
 if(names.length>10){const d=document.createElement('div');d.className='drop';d.innerHTML='Birden çok fotoğrafı buraya sürükleyin; boş kutulara sırayla yerleşir.<br><input type="file" accept="image/*" multiple>';
  const fill=async fs=>{const els=[...P.querySelectorAll('.slot')];for(const f of fs){const e=els.find(x=>!has[x.dataset.n]&&!pend.has(x.dataset.n));if(!e)break;await put(e.dataset.n,f,max,e);has[e.dataset.n]=1}};
  d.querySelector('input').onchange=e=>fill([...e.target.files]);d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();fill([...e.dataTransfer.files])};P.append(d)}
 names.forEach(n=>{const el=document.createElement('div');el.className='slot';el.dataset.n=n;el.innerHTML='<div class="im">…</div><small></small><div class="b"><button>Seç</button><button>Kaldır</button></div><input type="file" accept="image/*" hidden>';
  el.querySelector('small').textContent=n;const inp=el.querySelector('input'),[sec,kal]=el.querySelectorAll('button');
  sec.onclick=()=>inp.click();inp.onchange=()=>put(n,inp.files[0],max,el);
  kal.onclick=()=>{if(pend.has(n)){pend.delete(n);has[n]=0}else gone.add(n);paint(n,el);sayi()};
  el.ondragover=e=>{e.preventDefault();el.classList.add('drag')};el.ondragleave=()=>el.classList.remove('drag');el.ondrop=e=>{e.preventDefault();el.classList.remove('drag');put(n,e.dataTransfer.files[0],max,el)};
  P.append(el);paint(n,el)})}
GR.forEach((g,i)=>{const b=document.createElement('button');b.textContent=g[0];b.onclick=()=>show(i);$('#tabs').append(b)});show(0);sayi();
$('#zip').onclick=async()=>{const z=new JSZip(),f=z.folder('img');pend.forEach((b,n)=>f.file(n,b));
 if(gone.size)z.file('SILINECEKLER.txt','Hosting’deki img klasöründen şu dosyaları silin:\r\n\r\n'+[...gone].join('\r\n')+'\r\n');
 z.file('OKUBENI.txt','img klasörünü hosting’deki img klasörünün üzerine yazın.\r\n');
 const blob=await z.generateAsync({type:'blob'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='img-guncelleme.zip';a.click()};
