const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog')
const paths={
scan:'M3 9V5Q3 3 5 3H9M15 3H19Q21 3 21 5V9M21 15V19Q21 21 19 21H15M9 21H5Q3 21 3 19V15M7 10H17M7 14H14',
home:'M3 10L12 3L21 10V19Q21 21 19 21H15V15H9V21H5Q3 21 3 19Z',
book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
play:'M8 6H16Q20 6 21 11L22 17Q22 22 16 16H8Q2 22 2 17L3 11Q4 6 8 6ZM6 11H10M8 9V13M15 12H15.2M18 10H18.2',
stats:'M5 20V13M12 20V4M19 20V9',
save:'M5 21V5Q5 3 7 3H17Q19 3 19 5V21L12 16Z',
sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19',
next:'M9 6L15 12L9 18',x:'M6 6L18 18M18 6L6 18',
flame:'M13 2Q14 7 9 11Q7 10 7 7C0 15 6 22 12 22S24 15 17 8Q17 11 15 11Q17 6 13 2Z',
settings:'M3 7H6M12 7H21M3 17H12M18 17H21M6 7A3 3 0 1 0 12 7A3 3 0 1 0 6 7M12 17A3 3 0 1 0 18 17A3 3 0 1 0 12 17',
film:'M3 6L20 2L21 6L3 10ZM3 10H21V20H3ZM8 5L11 8M14 4L17 7M9 10L6 14M15 10L12 14M3 14H21',
camera:'M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 0 8 13A4 4 0 1 0 16 13',
plus:'M5 12H19M12 5V19'}
function icon(n,fill=false){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const B=(act,body,cls='',label='')=>`<button type="button" data-a="${esc(act)}" class="${cls}" ${label?'aria-label="'+esc(label)+'"':''}>${body}</button>`
const seeds=[
['linger','oyalanmak','Can we linger here a little longer?'],
['glimpse','bir anlık bakış','I caught a glimpse of the city lights.'],
['whisper','fısıldamak','You can whisper it in my ear.'],
['wander','dolaşmak','We could wander around the city all night.'],
['distant','uzak','I heard a distant train.'],
['reckless','gözü kara','It was reckless to drive in that storm.'],
['familiar','tanıdık','Something about this place feels familiar.'],
['hesitate','tereddüt etmek','Don’t hesitate to call me.'],
['vanish','gözden kaybolmak','I watched the train vanish into the fog.'],
['awkward','tuhaf, rahatsız edici','There was an awkward silence.'],
['beautiful','güzel','The city looks beautiful at night.'],
['amazing','inanılmaz','You did an amazing job today.'],
['run','koşmak','We have to run to catch the train.'],
['hello','merhaba','I just wanted to say hello.'],
['serendipity','güzel bir tesadüf','Meeting you on that train was pure serendipity.'],
['resilient','dayanıklı','Children can be incredibly resilient.'],
['subtle','ince, belli belirsiz','She gave me a subtle smile.'],
['promise','söz vermek','I promise to tell you everything.'],
['remember','hatırlamak','Do you remember our first trip?'],
['inevitable','kaçınılmaz','A delay was inevitable in this weather.'],
['light','ışık','A warm light filled the room.'],
['leave','ayrılmak','What time do we leave?'],
['trust','güvenmek','Can I trust you with a secret?'],
['enough','yeterli','We have enough time for coffee.'],
['hope','umut','There is still hope.']
].map(([w,t,e])=>({w,t,e,n:0}))
const day=()=>{let d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
let data=JSON.parse(localStorage.getItem('kare1')||'null')||{cards:[],days:{},start:day(),online:true}
function save(){try{localStorage.setItem('kare1',JSON.stringify(data))}catch{alert('Depolama alanı kapalı veya dolu. Değişiklikler kalıcı olmayabilir.')}}
save()
let page='home',current,round,timer,request=0
const daily=()=>seeds[Math.abs(day()-data.start)%seeds.length]
const find=w=>data.cards.find(c=>c.w===w)
const speak=w=>B('sound:'+w,icon('sound'),'sound','Dinle '+w)
const games=['Eşleştir','Boşluğu bul','Dinle ve yaz']
function art(i){
let shape=[
'<g transform="rotate(-17 45 46)"><rect x="19" y="12" width="46" height="60" rx="10" fill="#9170cd"/><path d="M27 23H54M27 31H48" stroke="#dbcbff" stroke-width="4"/></g><g transform="rotate(13 62 45)"><rect x="37" y="16" width="45" height="60" rx="10" fill="#9677c8"/><rect x="37" y="12" width="45" height="60" rx="10" fill="url(#g0)"/><path d="M48 53L59 29H61L71 53M53 45H67" fill="none" stroke="#7553b3" stroke-width="5"/></g>',
'<g transform="rotate(-11 50 44)"><rect x="14" y="14" width="72" height="56" rx="13" fill="#b06447"/><rect x="14" y="10" width="72" height="54" rx="13" fill="url(#g1)"/><path d="M27 26H72M27 38H45M27 50H62" stroke="#a85036" stroke-width="5"/><rect x="50" y="33" width="25" height="10" rx="4" fill="#fff2da"/></g><path d="M56 69L79 50L86 58L63 77L52 79Z" fill="#ff925c"/><path d="M52 79L56 69L63 77Z" fill="#fff2da"/>',
'<g transform="rotate(13 50 44)"><path d="M19 53V40A31 31 0 0 1 81 40V53" fill="none" stroke="#458e81" stroke-width="11"/><path d="M19 49V38A31 31 0 0 1 81 38V49" fill="none" stroke="url(#g2)" stroke-width="9"/><rect x="11" y="38" width="26" height="35" rx="12" fill="url(#g2)"/><rect x="63" y="38" width="26" height="35" rx="12" fill="url(#g2)"/><path d="M34 44V68M66 44V68" stroke="#347769" stroke-width="8"/></g>'][i]
return `<svg aria-hidden="true" viewBox="0 0 100 87" stroke-linecap="round"><defs><linearGradient id="g${i}" x2=".5" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="currentColor"/></linearGradient></defs>${shape}</svg>`}
function tiles(){return '<div class="games">'+games.map((g,i)=>B('game:'+i,art(i)+g,'game')).join('')+'</div>'}
function streak(){let d=day(),n=0;if(!data.days[d])d--;while(data.days[d--])n++;return n}
const example=c=>esc(c.e).replace(new RegExp('\\b'+c.w+'\\b','ig'),'<mark>$&</mark>')
function rows(list){return list.map(c=>B('detail:'+c.w,`<i>${c.w[0].toUpperCase()}</i><span><b>${esc(c.w)}</b><small>${esc(c.t)}</small></span>${c.n>=3?'✓':''}${icon('next')}`,'row')).join('')}
function show(p=page){
 modal.close();page=p
 let c=daily(),saved=find(c.w),cards=data.cards
 let tabs={home:'Ana sayfa',book:'Kelimelerim',scan:'Kelime tara',play:'Oyunlar',stats:'İlerleme'}
 $('nav').innerHTML=Object.entries(tabs).map(([k,v])=>B(k,icon(k)+(k==='scan'?'':v),k==='scan'?'capture':p===k?'active':'',v)).join('')
 let head=`<header><h1>${p==='home'?icon('scan')+'Kare':tabs[p]}</h1>${B('stats',icon('flame')+streak()+' gün','pill')}${B('settings',icon('settings'),'round','Ayarlar')}</header>`
 let body=''
 if(p==='home')body=`<div class="dashboard"><section><div class="hero"><div class="top"><span class="tag">${icon('film')}Günün kelimesi</span>${B('bookmark',icon('save',saved),'round '+(saved?'active':''),saved?'Kaydı görüntüle':'Kaydet')}</div><div><div class="pair"><h2 class="big">${c.w}</h2>${speak(c.w)}</div><div class="meaning">${c.t}</div><p>${example(c)}</p></div></div><div class="line"><h2>Pratik yap</h2>${B('play','Oyunlar'+icon('next'),'link')}</div>${tiles()}</section><aside><div class="line"><h2>${cards.length?'Son eklenenler':'Başlangıç kelimeleri'}</h2>${B('book','Tümü'+icon('next'),'link')}</div>${rows(cards.length?cards.slice(0,6):seeds.slice(1,7))}${B('scan',icon('plus')+'Kelime ekle','btn note')}</aside></div>`
 if(p==='book')body=`<input id="filter" placeholder="Kelime veya anlam ara" aria-label="Kelime ara"><div class="line"><h2>${cards.length?cards.length+' kayıt':'Başlangıç kelimeleri'}</h2>${B('scan',icon('plus')+'Ekle','link')}</div><section id="list">${rows(cards.length?cards:seeds)}</section>`
 if(p==='play')body=`<p class="muted note">${cards.length?'Kendi kelimelerinle çalış. Önce zorlandıkların gelecek.':'İlk kelimeni kaydedene kadar başlangıç kelimeleriyle oyna.'}</p>${tiles()}${['İngilizce kelimenin Türkçe karşılığını seç.','Cümlede eksik olan kelimeyi bul.','Duyduğun İngilizce kelimeyi yaz.'].map((s,i)=>B('game:'+i,`<span><b>${games[i]}</b><small>${s}</small></span>${icon('next')}`,'row')).join('')}`
 if(p==='stats')body=`<h2 class="note">Bugünkü hedefin</h2><div class="big">${data.days[day()]||0} / 5</div><progress value="${data.days[day()]||0}" max="5"></progress><p class="muted">Her doğru cevap seni günlük hedefine yaklaştırır.</p><div class="line"><h2>Öğrenilen kelimeler</h2>${cards.filter(c=>c.n>=3).length} / ${cards.length}</div><p class="muted">Bir kelimeyi üst üste üç kez doğru bildiğinde burada görürsün.</p>${rows(cards.filter(c=>c.n>=3))}${B('play','Pratik yap','btn primary note')}`
 main.innerHTML=p==='home'?head+body:'<div class="single">'+head+body+'</div>'
 if($('#filter'))$('#filter').oninput=e=>$('#list').innerHTML=rows((cards.length?cards:seeds).filter(c=>(c.w+' '+c.t).toLowerCase().includes(e.target.value.toLowerCase().trim())))||'<p class="note">Kelime bulunamadı.</p>'
}
function sheet(title,body){
 request++
 modal.innerHTML='<div class="top"><h2>'+title+'</h2>'+B('close',icon('x'),'round','Kapat')+'</div>'+body
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function notify(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2600)}
function store(c){
 data.cards=[c,...data.cards.filter(x=>x.w!==c.w)];save();show();notify(c.w+' kaydedildi')
}
function detail(c){
 current=c
 sheet(find(c.w)?'Kelimelerim':'Yeni kelime',`<div class="pair"><div class="big">${esc(c.w)}</div>${speak(c.w)}</div><form id="edit" class="stack"><label>Türkçe anlamı<input required maxlength="110" id="meaning" value="${esc(c.t)}" placeholder="Anlamını gir"></label><label>İngilizce örnek cümle<textarea required rows="3" maxlength="400" id="sentence" placeholder="Kelimeyi içeren bir cümle gir">${esc(c.e)}</textarea></label>${!c.t||!c.e?'<small>Eksik alan bulunamadı. Yazarak tamamlayabilirsin.</small>':''}<small id="error"></small><button class="btn primary">Kaydet</button>${find(c.w)?B('delete','Kelimeyi sil','link'):''}</form>`)
 $('#edit').onsubmit=e=>{
 e.preventDefault();let t=$('#meaning').value.trim(),s=$('#sentence').value.trim()
 if(!t||!new RegExp('\\b'+c.w+'\\b','i').test(s))return $('#error').textContent='Anlamı ve “'+c.w+'” geçen bir cümle gir.'
 store({...c,t,e:s})}
}
const json=async u=>{try{return await (await fetch(u,{signal:AbortSignal.timeout(6500)})).json()}catch{return {}}}
const db=Promise.all(['dict','examples'].map(k=>json(k+'.json')))
let source=''
async function lookup(w){
 let c=find(w)||seeds.find(x=>x.w===w)
 if(c)return detail(c)
 sheet(esc(w),'<p>Aranıyor…</p>');let id=request
 let [d,a]=await db
 let t=Object.hasOwn(d,w)?d[w]:'',e=Object.hasOwn(a,w)?a[w]:''
 if(!e&&source.split(/[^a-z'-]+/i).length>3&&new RegExp('\\b'+w+'\\b','i').test(source))e=source.slice(0,400)
 if(data.online){
 await Promise.all([!t&&json('https://api.mymemory.translated.net/get?q='+encodeURIComponent(w)+'&langpair=en%7Ctr').then(r=>{if(r.responseStatus==200&&r.responseData?.translatedText?.toLowerCase()!==w)t=r.responseData.translatedText}),
 !e&&json('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(w)).then(r=>{if(Array.isArray(r))e=r.flatMap(m=>m.meanings.flatMap(n=>n.definitions)).find(v=>v.example&&new RegExp('\\b'+w+'\\b','i').test(v.example))?.example||''})])
 }
 if(modal.open&&request===id)detail({w,t,e,n:0})
}
function scan(msg='',words=[]){
 sheet('Kelime yakala',`<div class="stack">${B('camera',icon('camera')+'Fotoğraf çek','btn primary')}${B('gallery','Galeriden seç','btn')}</div><p>${esc(msg)}</p><div class="tokens">${words.map(w=>B('lookup:'+w,esc(w))).join('')}</div><form id="search" class="pair"><input id="query" placeholder="İngilizce kelime yaz" aria-label="İngilizce kelime" maxlength="55" required autocapitalize="none"><button class="pill">Çevir</button></form><small class="note">Fotoğrafın cihazında kalır. ${data.online?'Eksik sonuçlar için yalnızca seçtiğin kelime MyMemory veya DictionaryAPI’ye gönderilir.':'Çevrimiçi arama kapalı.'}</small>`)
 $('#search').onsubmit=e=>{e.preventDefault();let w=$('#query').value.trim().toLowerCase().replaceAll('’',"'");if(/^[a-z]+(['-][a-z]+)*$/.test(w))lookup(w);else scan('Tek bir İngilizce kelime yaz.')}
}
let crop,worker
async function photo(file){
 sheet('Fotoğraf','Açılıyor…');let id=request
 try{
 let img=await createImageBitmap(file)
 if(!modal.open||id!==request)return
 sheet('Metni seç','<small>Altyazının çevresine parmağınla bir kutu çiz veya tüm fotoğrafı tara.</small><div class="note"><canvas></canvas></div>'+B('read','Metni oku','btn primary')+B('reset','Seçimi sıfırla','link note'))
 let v=$('canvas'),ctx=v.getContext('2d'),k=Math.min(1,2200/Math.max(img.width,img.height))
 v.width=img.width*k;v.height=img.height*k
 let start,box
 const draw=()=>{ctx.drawImage(img,0,0,v.width,v.height);if(box){ctx.fillStyle='#08040c99';ctx.fillRect(0,0,v.width,v.height);ctx.save();ctx.beginPath();ctx.rect(...box);ctx.clip();ctx.drawImage(img,0,0,v.width,v.height);ctx.restore();ctx.strokeStyle='#ffa9c9';ctx.lineWidth=v.width/130;ctx.strokeRect(...box)}}
 v.style.width='min(100%, '+42*v.width/v.height+'dvh)';v.style.margin='auto';draw()
 const xy=e=>{let r=v.getBoundingClientRect();return [Math.min(v.width,Math.max(0,(e.clientX-r.left)*v.width/r.width)),Math.min(v.height,Math.max(0,(e.clientY-r.top)*v.height/r.height))]}
 v.onpointerdown=e=>{start=xy(e);v.setPointerCapture(e.pointerId)}
 v.onpointermove=e=>{if(!start)return;let [x,y]=xy(e),[a,b]=start;box=[Math.min(a,x),Math.min(b,y),Math.abs(x-a),Math.abs(y-b)];draw()}
 v.onpointerup=v.onpointercancel=()=>{start=null;if(box&&(box[2]<10||box[3]<8)){box=null;draw()}}
 $('[data-a=reset]').onclick=()=>{box=null;draw()}
 crop=()=>{let [x,y,w,h]=box||[0,0,v.width,v.height],out=document.createElement('canvas'),scale=Math.min(3,1850/Math.max(w,h));out.width=w*scale;out.height=h*scale;let g=out.getContext('2d');g.drawImage(img,x/k,y/k,w/k,h/k,0,0,out.width,out.height);img.close();return out}
 }catch{scan('Fotoğraf açılamadı. JPG veya PNG dene.')}
}
async function read(){
 let canvas=crop();crop=null
 sheet('Metin okunuyor','<p>Fotoğraf cihazında işleniyor…</p><progress></progress>');let id=request
 try{
 let url=f=>new URL(f,location.href).href
 worker??=Tesseract.createWorker('eng',1,{workerPath:url('worker.min.js'),corePath:url('tesseract-core-lstm.wasm.js'),langPath:url('.').slice(0,-1),errorHandler:()=>{}})
 let o=await worker
 await o.setParameters({tessedit_pageseg_mode:'6'})
 let r=await o.recognize(canvas)
 if(!modal.open||id!==request)return
 source=r.data.text.trim().replaceAll('’',"'").replace(/\s+/g,' ')
 let words=[...new Set(source.toLowerCase().match(/[a-z]+(?:['-][a-z]+)*/g)||[])].slice(0,90)
 if(words.length===1)lookup(words[0]);else scan(words.length?'Çevirmek istediğin kelimeye dokun.':'Metin okunamadı. Daha yakından çekmeyi dene.',words)
 }catch{worker=null;if(id===request&&modal.open)scan('Okuma başarısız. Bağlantını kontrol edip tekrar dene.')}
}
for(let el of [$('#camera'),$('#gallery')])el.onchange=()=>{if(el.files[0])photo(el.files[0]);el.value=''}
function sound(w){if(!window.speechSynthesis)return false;speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(w);u.lang='en-US';u.rate=.85;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error)&&$('#audioHelp'))$('#audioHelp').textContent='Ses kullanılamıyor. Türkçe ipucu: '+round.card.t};speechSynthesis.speak(u);return true}
function mix(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function game(i){
 round={i,queue:mix(data.cards.length?data.cards:seeds).sort((a,b)=>a.n-b.n).slice(0,5),index:0,score:0}
 question()
}
function question(){
 let {i,index,queue,score}=round
 if(index===queue.length){sheet('Tur tamamlandı',`<div class="big">${score} / ${index}</div><p>doğru cevap</p>`+B('game:'+i,'Tekrar oyna','btn primary')+B('play','Oyunlara dön','btn note'));return}
 let c=round.card=queue[index];round.done=false
 let key=i?'w':'t'
 let options=mix([c[key],...[...new Set(mix([...data.cards,...seeds]).filter(x=>x.w!==c.w&&x[key]!==c[key]).map(x=>x[key]))].slice(0,3)])
 round.options=options
 sheet(games[i]+' '+(index+1)+'/'+queue.length,`<div class="quiz">${i===0?esc(c.w):i===1?esc(c.e).replace(new RegExp('\\b'+c.w+'\\b','ig'),'_____'):B('listen',icon('sound')+'Tekrar dinle','pill')+'<small id="audioHelp"></small>'}</div><section id="answers">${i===2?'<form class="stack" id="guess"><input aria-label="Tahminin" placeholder="Duyduğunu yaz" autocomplete="off" spellcheck="false" required><button class="btn primary">Kontrol et</button></form>':'<div class="stack">'+options.map((v,j)=>B('answer:'+j,esc(v),'btn')).join('')+'</div>'}</section>`)
 if(i===2){if(!sound(c.w))$('#audioHelp').textContent=c.t;$('#guess').onsubmit=e=>{e.preventDefault();answer($('#guess input').value.trim().toLowerCase())}}
}
function answer(v){
 if(round.done)return;round.done=true
 let c=round.card,ok=v===(round.i?c.w:c.t)
 if(ok){round.score++;data.days[day()]=(data.days[day()]||0)+1}
 if(find(c.w))c.n=ok?c.n+1:0
 save();round.index++
 $('#answers').innerHTML=`<h2 class="${ok?'ok':'bad'}">${ok?'Doğru!':'Yanlış cevap'}</h2><p>${esc(c.w)} — ${esc(c.t)}</p><p>${example(c)}</p>${B('next',round.index===round.queue.length?'Sonucu gör':'Devam','btn primary')}`
}
function settings(){
 sheet('Ayarlar',`<label class="pair"><input type="checkbox" style="width:22px;height:22px" ${data.online?'checked':''}>Çevrimiçi sözlük desteği</label><p class="muted">Yerel sözlükte eksik sonuç varsa seçtiğin kelime MyMemory veya DictionaryAPI’ye gönderilir. Fotoğraflar gönderilmez. Kayıtların bu tarayıcıda tutulur.</p><h3>Telefona kur</h3><p>iPhone’da Safari’nin Paylaş menüsünden, Android’de Chrome menüsünden Ana Ekrana Ekle’yi seç.</p><small>FreeDict eng-tur 0.3 (GPL) / Tatoeba CC0 / Tesseract.js</small>`)
 $('dialog input').onchange=e=>{data.online=e.target.checked;save()}
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-a]');if(!b)return
 let [a,v]=b.dataset.a.split(':')
 switch(a){
 case 'home':case 'book':case 'play':case 'stats':show(a);scrollTo(0,0);break
 case 'close':modal.close();break
 case 'settings':settings();break
 case 'scan':source='';scan();break
 case 'camera':case 'gallery':$('#'+a).click();break
 case 'read':read();break
 case 'lookup':lookup(v);break
 case 'sound':if(!sound(v))notify('Ses desteklenmiyor');break
 case 'bookmark':find(daily().w)?detail(find(daily().w)):store({...daily()});break
 case 'detail':detail(find(v)||seeds.find(c=>c.w===v));break
 case 'delete':sheet('“'+esc(current.w)+'” silinsin mi?',B('remove','Evet, sil','btn')+B('detail:'+current.w,'Vazgeç','btn note'));break
 case 'remove':data.cards=data.cards.filter(c=>c.w!==current.w);save();show();break
 case 'game':game(Number(v));break
 case 'listen':sound(round.card.w);break
 case 'answer':answer(round.options[Number(v)]);break
 case 'next':question();break
 }
})
modal.onclose=()=>{if(!modal.open){request++;crop=null;modal.innerHTML='';show(page)}}
show()
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js')

