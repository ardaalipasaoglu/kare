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
data.lists??=[]
let selected='',watchedOnly=false,draft=null,results=[],searchTimer,liveStream
const shelf=()=>data.lists.find(x=>x.id===selected)
const members=l=>data.cards.filter(c=>c.ids?.includes(l.id))
const picks=[
 ['tt0903747','Breaking Bad','Dizi'],['tt0816692','Interstellar','Film'],['tt0108778','Friends','Dizi'],['tt1375666','Inception','Film'],['tt4574334','Stranger Things','Dizi'],['tt0133093','The Matrix','Film'],['tt5753856','Dark','Dizi'],['tt0468569','The Dark Knight','Film'],['tt0944947','Game of Thrones','Dizi'],['tt0111161','The Shawshank Redemption','Film']
].map(([imdb,title,type])=>({imdb,title,type}))
const poster=x=>x.imdb?`<img referrerpolicy="no-referrer" src="https://images.metahub.space/poster/small/${x.imdb}/img" alt="">`:''
document.addEventListener('error',e=>{if(e.target.matches?.('.cover img'))e.target.remove()},true)
const cover=x=>`<span class="cover">${icon('film')}${poster(x)}${x.seen?'<em>✓</em>':''}</span>`
function posters(items,mode){
 return items.map((x,i)=>B(mode+':'+(mode==='list'?x.id:i),cover(x)+'<strong>'+esc(x.title)+'</strong><small>'+(mode==='list'?members(x).length+' kelime':esc(x.type))+'</small>','poster')).join('')
}
function collection(full=false){
 let items=data.lists
 if(full&&watchedOnly)items=items.filter(x=>x.seen)
 let bar=full?'<div class="line">'+B('seen',watchedOnly?'✓ İzlediklerim':'İzlediklerim','pill '+(watchedOnly?'active':''))+B('new',icon('plus')+'Yeni liste','link')+'</div>':'<div class="line"><h2>Listelerim</h2>'+B('library','Tümü'+icon('next'),'link')+'</div>'
 return bar+(full?'<div class="grid">':'<div class="rail">'+B('new','<span class="cover">'+icon('plus')+'</span><strong>Yeni liste</strong>','poster add'))+posters(items,'list')+(!items.length&&!watchedOnly?posters(picks,'pick'):'')+'</div>'+(full&&!items.length?'<small class="note">'+(watchedOnly?'Henüz izlediğin bir yapım işaretlemedin.':'İlk listeni oluşturmak için bir afiş seç.')+'</small>':'')
}
function listView(){
 let l=shelf(),cards=members(l)
 return B('library','‹ Listelerim','link')+`<div class="feature">${cover(l)}<div class="grow"><small>${esc(l.type)}</small><h2>${esc(l.title)}</h2>${B('watched',l.seen?'✓ İzledim':'İzledim olarak işaretle','pill note '+(l.seen?'active':''))}<br>${B('manage','Listeyi düzenle','link')}</div></div>`+B('scan',icon('scan')+'Kelime ekle','btn primary')+(cards.length?'<div class="line"><h2>Bu listeyle oyna</h2></div>'+tiles()+'<h3 class="note">'+cards.length+' kelime</h3>'+rows(cards):'<p class="note muted">Bu yapımdan ilk kelimeni eklediğinde oyunlar açılır.</p>')
}
function picker(){
 sheet('Film veya dizi seç','<form id="catalog" class="pair"><input type="search" maxlength="80" placeholder="Film veya dizi adı" aria-label="Yapım ara"><button class="pill">Ara</button></form><div class="line">'+B('custom','Kendi listemi oluştur','link')+'<small>Cinemeta</small></div><div id="matches" class="grid"></div>')
 let field=$('#catalog input'),area=$('#matches'),seq=0
 function paint(a){results=a;area.innerHTML=posters(a,'choose')||'<small class="wide">Sonuç alınamadı. Orijinal adı dene veya kendi listeni oluştur.</small>'}
 paint(picks)
 async function search(){
 clearTimeout(searchTimer)
 let term=field.value.trim(),n=++seq
 if(!term)return paint(picks)
 area.innerHTML='<small class="wide">Afişler aranıyor…</small>'
 let found=[]
 await Promise.all(['series','movie'].map(async type=>{
 let r=await json('https://v3-cinemeta.strem.io/catalog/'+type+'/top/search='+encodeURIComponent(term)+'.json')
 if(!area.isConnected||seq!==n)return
 found.push(...(r.metas||[]).slice(0,16).filter(m=>/^tt\d+$/.test(m.imdb_id||m.id)&&m.name).map((m,j)=>({imdb:m.imdb_id||m.id,title:m.name,type:(type==='movie'?'Film':'Dizi')+' '+(m.releaseInfo||''),rank:j})))
 paint(found.slice().sort((a,b)=>a.rank-b.rank))
 }))
 }
 field.oninput=()=>{seq++;clearTimeout(searchTimer);searchTimer=setTimeout(search,500)}
 $('#catalog').onsubmit=e=>{e.preventDefault();search()}
}
function listForm(x){
 let old=x.id?shelf():null
 sheet(old?'Listeyi düzenle':'Yeni liste',`<form class="stack" id="listForm">${x.imdb?'<div class="mini">'+cover(x)+'</div>':''}<label>Liste adı<input id="title" required maxlength="100" value="${esc(x.title)}"></label><label class="pair"><input type="checkbox" id="seen" ${x.seen?'checked':''}>İzledim</label><button class="btn primary">${old?'Güncelle':'Liste oluştur'}</button>${old?B('drop','Listeyi sil','link'):B('new','Diğer afişler','link')}</form>`)
 $('#listForm').onsubmit=e=>{
 e.preventDefault()
 let title=$('#title').value.trim()
 if(!title)return
 let l=old||{id:crypto.randomUUID(),imdb:x.imdb,type:x.type}
 Object.assign(l,{title,seen:$('#seen').checked})
 if(!old)data.lists.unshift(l)
 save()
 if(draft){let d=draft;draft=null;detail({...d,ids:[...new Set([...d.ids,l.id])]});return}
 selected=l.id;show('list');scrollTo(0,0)
 }
}
function listChoices(c){
 let ids=c.ids||[]
 return '<div><div class="top"><b>Listelerim</b>'+B('createForWord',icon('plus')+'Yeni liste','link')+'</div><div class="choices">'+data.lists.map(l=>`<label class="pair">${cover(l)}<span class="grow">${esc(l.title)}</span><input type="checkbox" value="${l.id}" ${ids.includes(l.id)||page==='list'&&selected===l.id?'checked':''}></label>`).join('')+'</div></div>'
}
const checkedLists=()=>Array.from(document.querySelectorAll('.choices input:checked'),el=>el.value)
function listAction(a,v){
 switch(a){
 case 'library':watchedOnly=false;show('library');scrollTo(0,0);break
 case 'seen':watchedOnly=!watchedOnly;show();break
 case 'new':picker();break
 case 'custom':listForm({title:$('#catalog input').value,type:'Özel liste'});break
 case 'choose':listForm(results[v]);break
 case 'pick':listForm(picks[v]);break
 case 'list':selected=v;show('list');scrollTo(0,0);break
 case 'manage':listForm(shelf());break
 case 'watched':shelf().seen=!shelf().seen;save();show();break
 case 'createForWord':draft={...current,t:$('#meaning').value,e:current.e,ids:checkedLists()};picker();break
 case 'drop':sheet('Liste silinsin mi?','<p>Kelimelerin defterinde kalır.</p>'+B('confirmDrop','Listeyi sil','btn primary'));break
 case 'confirmDrop':data.lists=data.lists.filter(l=>l.id!==selected);data.cards.forEach(c=>c.ids=c.ids?.filter(id=>id!==selected));save();watchedOnly=false;show('library');break
 }
}
function stopLive(){
 liveStream?.getTracks().forEach(t=>t.stop())
 liveStream=null
}
async function engine(){
 let url=f=>new URL(f,location.href).href
 worker??=Tesseract.createWorker('eng',1,{workerPath:url('worker.min.js'),corePath:url('tesseract-core-lstm.wasm.js'),langPath:url('.').slice(0,-1),errorHandler:()=>{}})
 let o=await worker
 await o.setParameters({tessedit_pageseg_mode:'6'})
 return o
}
async function live(){
 source=''
 sheet('Canlı altyazı',`<div class="view"><video muted playsinline autoplay></video><div class="band"></div></div><div class="line"><small id="status">Kamera açılıyor…</small>${B('freeze','Dondur','pill')}</div><div class="tokens" id="words"></div><div class="pair">${B('manual','Elle yaz veya fotoğraf seç','link')}</div><small>Altyazıyı çerçeveye al. Çevirmek için alttaki kelimeye dokun.</small>`)
 let video=$('video'),status=$('#status'),tokens=$('#words'),pause=$('[data-a=freeze]'),frozen=false,last='',id=request
 const active=()=>modal.open&&id===request&&video.isConnected
 pause.onclick=()=>{frozen=!frozen;pause.textContent=frozen?'Devam':'Dondur';if(frozen)video.pause();else video.play();status.textContent=frozen?'Görüntü durdu':'Okunuyor…'}
 try{
 let stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false})
 if(!active()||document.hidden){stream.getTracks().forEach(t=>t.stop());return}
 liveStream=stream;video.srcObject=stream;video.muted=true;await video.play()
 }catch{if(active())scan('Kamera açılamadı. Tarayıcıdan kamera iznini kontrol et.');return}
 if(!active())return
 status.textContent='Okuyucu hazırlanıyor…'
 try{
 let o=await engine(),out=document.createElement('canvas'),g=out.getContext('2d',{willReadFrequently:true}),miss=0
 async function tick(){
 if(!active())return
 if(!frozen&&video.readyState>=2){
 let w=video.videoWidth,h=video.videoHeight
 let ratio=video.clientWidth/video.clientHeight
 let cw=Math.min(w,h*ratio)*.94,ch=Math.min(h,w/ratio)*.32
 out.width=Math.min(1480,Math.round(cw*1.6));out.height=Math.round(out.width*ch/cw)
 g.drawImage(video,(w-cw)/2,(h-ch)/2,cw,ch,0,0,out.width,out.height)
 let pixels=g.getImageData(0,0,out.width,out.height),p=pixels.data
 if(miss%3!==2){
 for(let i=0;i<p.length;i+=4){let v=Math.min(p[i],p[i+1],p[i+2]);p[i]=p[i+1]=p[i+2]=255-(v-145)*3}
 g.putImageData(pixels,0,0)
 }
 let {data:r}=await o.recognize(out)
 if(!active())return
 if(!frozen){
 let line=r.text.replaceAll('’',"'").replace(/\s+/g,' ').trim()
 let words=(line.match(/[A-Za-z]+(?:['-][A-Za-z]+)*/g)||[]).filter(w=>w.length>1||/^[ai]$/i.test(w))
 if(words.length&&r.confidence>=36){
 miss=0
 if(last!==line&&!tokens.matches(':active')){
 source=last=line
 tokens.innerHTML=words.slice(0,32).map(w=>B('lookup:'+w.toLowerCase(),esc(w))).join('')
 }
 status.textContent='Bir kelime seç'
 }else{miss++;status.textContent=last?'Son okunan altyazı':'Altyazıyı çerçeveye al'}
 }
 }
 if(active())setTimeout(()=>tick().catch(fail),300)
 }
 await tick()
 }catch{fail()}
 function fail(){if(active()){worker=null;scan('Okuyucu başlatılamadı. Bağlantını kontrol edip tekrar dene.')}}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&$('video'))scan('Kamera durduruldu.')})
window.addEventListener('pagehide',stopLive)
function save(){
 try{localStorage.setItem('kare1',JSON.stringify(data));return true}
 catch{alert('Kayıt yapılamadı. Tarayıcı depolaması kapalı veya dolu.');return false}
}
for(const c of data.cards){
 if(c.w==='start'&&(c.t==='geyik boynuzunun ucu'||/droidcam/i.test(c.e))){
  c.t='başlamak';c.e='We can start the movie after dinner.';c.version=6
 }
}
window.addEventListener('storage',event=>{
 if(event.key!=='kare1'||!event.newValue)return
 const latest=JSON.parse(event.newValue)
 if(!Array.isArray(latest.cards))return
 data=latest;data.lists??=[]
 if(page==='list'&&!shelf())page='library'
 if(!modal.open)show()
})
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
const example=c=>esc(norm(c.e)).replace(new RegExp('\\b'+c.w+'\\b','ig'),'<mark>$&</mark>')
function rows(list){return list.map(c=>B('detail:'+c.w,`<i>${c.w[0].toUpperCase()}</i><span><b>${esc(c.w)}</b><small>${esc(c.t||"Çeviri bekleniyor")}</small></span>${c.n>=3?'✓':''}${icon('next')}`,'row')).join('')}
function show(p=page){
 modal.close();page=p
 let c=daily(),saved=find(c.w),cards=data.cards
 let tabs={home:'Ana sayfa',book:'Kelimelerim',scan:'Kelime tara',play:'Oyunlar',stats:'İlerleme'}
 $('nav').innerHTML=Object.entries(tabs).map(([k,v])=>B(k,icon(k)+(k==='scan'?'':v),k==='scan'?'capture':p===k?'active':'',v)).join('')
 let head=`<header><h1>${p==='home'?icon('scan')+'Kare':tabs[p]}</h1>${B('stats',icon('flame')+streak()+' gün','pill')}${B('settings',icon('settings'),'round','Ayarlar')}</header>`
 let body=''
 if(p==='library'||p==='list'){
 head='<header><h1>Listelerim</h1>'+B('new',icon('plus'),'round','Yeni liste')+'</header>'
 body=p==='list'?listView():collection(true)
 }
 if(p==='home')body=`<div class="dashboard"><section><div class="hero"><div class="top"><span class="tag">${icon('film')}Günün kelimesi</span>${B('bookmark',icon('save',saved),'round '+(saved?'active':''),saved?'Kaydı görüntüle':'Kaydet')}</div><div><div class="pair"><h2 class="big">${c.w}</h2>${speak(c.w)}</div><div class="meaning">${c.t}</div><p>${example(c)}</p></div></div>${collection()}<div class="line"><h2>Pratik yap</h2>${B('play','Oyunlar'+icon('next'),'link')}</div>${tiles()}</section><aside><div class="line"><h2>${cards.length?'Son eklenenler':'Başlangıç kelimeleri'}</h2>${B('book','Tümü'+icon('next'),'link')}</div>${rows(cards.length?cards.slice(0,6):seeds.slice(1,7))}${B('scan',icon('plus')+'Kelime ekle','btn note')}</aside></div>`
 if(p==='book')body=`${B('library',icon('film')+'Listelerim','btn note')}<input id="filter" placeholder="Kelime veya anlam ara" aria-label="Kelime ara"><div class="line"><h2>${cards.length?cards.length+' kayıt':'Başlangıç kelimeleri'}</h2>${B('scan',icon('plus')+'Ekle','link')}</div><section id="list">${rows(cards.length?cards:seeds)}</section>`
 if(p==='play')body=`${collection()}<p class="muted note">${cards.length?'Kendi kelimelerinle çalış. Önce zorlandıkların gelecek.':'İlk kelimeni kaydedene kadar başlangıç kelimeleriyle oyna.'}</p>${tiles()}${['İngilizce kelimenin Türkçe karşılığını seç.','Cümlede eksik olan kelimeyi bul.','Duyduğun İngilizce kelimeyi yaz.'].map((s,i)=>B('game:'+i,`<span><b>${games[i]}</b><small>${s}</small></span>${icon('next')}`,'row')).join('')}`
 if(p==='stats')body=`<h2 class="note">Bugünkü hedefin</h2><div class="big">${data.days[day()]||0} / 5</div><progress value="${data.days[day()]||0}" max="5"></progress><p class="muted">Her doğru cevap seni günlük hedefine yaklaştırır.</p><div class="line"><h2>Öğrenilen kelimeler</h2>${cards.filter(c=>c.n>=3).length} / ${cards.length}</div><p class="muted">Bir kelimeyi üst üste üç kez doğru bildiğinde burada görürsün.</p>${rows(cards.filter(c=>c.n>=3))}${B('play','Pratik yap','btn primary note')}`
 main.innerHTML=p==='home'?head+body:'<div class="single">'+head+body+'</div>'
 if($('#filter'))$('#filter').oninput=e=>$('#list').innerHTML=rows((cards.length?cards:seeds).filter(c=>(c.w+' '+c.t).toLowerCase().includes(e.target.value.toLowerCase().trim())))||'<p class="note">Kelime bulunamadı.</p>'
}
function sheet(title,body){
 stopLive();clearTimeout(searchTimer)
 request++
 modal.innerHTML='<div class="top"><h2>'+title+'</h2>'+B('close',icon('x'),'round','Kapat')+'</div>'+body
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function notify(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2600)}
const pairs={
 start:[['başlamak','We can start the movie after dinner.'],['başlatmak','Can you start the car for me?'],['başlangıç','This is the start of a new chapter.']],
 starts:[['başlıyor','The movie starts in ten minutes.']],
 started:[['başladı','It started raining on the way home.']],
 starting:[['başlıyor','The show is starting right now.']],
 stop:[['durmak','We need to stop for a minute.'],['durdurmak','Can you stop the car here?'],['durak','Is this our bus stop?']],
 book:[['kitap','I left my book on the train.'],['yer ayırtmak','Can we book a table for two?']],
 right:[['doğru, haklı','You were right about the ending.'],['sağ','Turn right at the next corner.'],['hak','You have the right to remain silent.']],
 get:[['almak','Can I get a glass of water?'],['varmak','What time did you get home?'],['anlamak','I don’t get the joke.']],
 set:[['ayarlamak','I always set my alarm for seven.'],['takım, set','He bought a set of kitchen knives.']],
 leave:[['ayrılmak','We should leave before it gets dark.'],['bırakmak','Please leave your keys on the table.']],
 watch:[['izlemek','Shall we watch one more episode?'],['kol saati','My watch is five minutes slow.']],
 fine:[['iyi','I feel fine this morning.'],['para cezası','I had to pay a parking fine.']],
 run:[['koşmak','We need to run to catch the bus.'],['yönetmek','My parents run a small hotel.']],
 make:[['yapmak','Let’s make dinner together.']],
 take:[['almak','Can I take one of these cookies?'],['sürmek','How long will it take?']],
 turn:[['dönmek','Turn left after the bridge.'],['sıra','It’s your turn to play.']],
 point:[['konu, asıl mesele','That’s not the point.'],['puan','We won by one point.']],
 spring:[['ilkbahar','We met in the spring.'],['yay','The spring in my pen broke.']],
 light:[['ışık','I saw a light in the window.'],['hafif','This jacket is surprisingly light.']],
 mean:[['anlamına gelmek','What does that word mean?'],['kaba, kırıcı','Why are you being so mean?']],
 mind:[['zihin, akıl','I can’t get it out of my mind.'],['sakıncası olmak','Would you mind closing the window?']],
 match:[['maç','We watched the match together.'],['eşleşmek','These colors match perfectly.']],
 break:[['ara, mola','Let’s take a short break.'],['kırmak','Be careful not to break the glass.']],
 still:[['hâlâ','Are you still awake?'],['hareketsiz','Please stand still for a moment.']],
 like:[['sevmek, beğenmek','I like your new jacket.'],['gibi','You sound just like your sister.']],
 close:[['kapatmak','Please close the door behind you.'],['yakın','We live close to the station.']],
 miss:[['özlemek','I miss my friends back home.'],['kaçırmak','We might miss the train.']],
 look:[['bakmak','Look at the stars tonight.'],['görünmek','You look happy today.']],
 sound:[['ses','I heard a strange sound outside.'],['kulağa gelmek','Does that sound good to you?']],
 back:[['geri','I’ll be back in an hour.'],['sırt','My back hurts after the long trip.']],
 lie:[['yalan söylemek','Why would I lie to you?'],['uzanmak','I need to lie down for a minute.']],
 stubborn:[['inatçı','My brother is too stubborn to ask for help.']],
 "can't":[['yapamamak','I can’t find my keys.']], "don't":[['yapmamak','I don’t know the answer.']], "won't":[['yapmayacak','She won’t be late.']], "i'm":[['ben …im','I’m ready to go.']], "it's":[['o …, bu …','It’s a beautiful morning.']]
}
const irregular=Object.fromEntries(('went:go gone:go came:come saw:see seen:see got:get gotten:get took:take taken:take ate:eat eaten:eat did:do done:do was:be were:be been:be had:have made:make thought:think knew:know known:know ran:run brought:bring bought:buy caught:catch felt:feel found:find gave:give given:give told:tell said:say heard:hear wrote:write written:write kept:keep met:meet spoke:speak spoken:speak chose:choose chosen:choose stood:stand paid:pay lost:lose slept:sleep drove:drive driven:drive broke:break broken:break began:begin begun:begin wore:wear worn:wear').split(' ').map(s=>s.split(':')))
const norm=s=>String(s||'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()
const usable=(s,w)=>s&&s.length<260&&s.length>6&&!/[<>]|https?:|DroidCam/i.test(s)&&norm(s).toLowerCase().match(/[a-z]+(?:['-][a-z]+)*/g)?.includes(w)
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k)?o[k]:undefined
function stems(w){
 let a=[own(irregular,w)]
 if(/ies$|ied$/.test(w))a.push(w.slice(0,-3)+'y')
 if(/ing$|ed$/.test(w)){
  const root=w.replace(/(ing|ed)$/,'')
  a.push(root,root+'e')
  if(/(.)\1$/.test(root))a.push(root.slice(0,-1))
 }
 if(w.endsWith('s'))a.push(w.slice(0,-1))
 if(w.endsWith('es'))a.push(w.slice(0,-2))
 return a.filter(Boolean)
}
async function resolveWord(w,remote=data.online){
 const list=own(pairs,w),seed=seeds.find(c=>c.w===w)
 if(list)return {w,t:list[0][0],e:list[0][1],credit:null}
 if(seed)return {...seed,credit:null}
 const [meanings,examples,d,legacy]=await db
 let t=own(meanings,w)
 if(!t){
 const base=stems(w).find(b=>own(meanings,b))
 if(base)t=meanings[base]
 }
 let hit=own(examples,w),e=hit?.[0]||own(legacy,w)||'',credit=hit?[hit[1],hit[2]]:null
 if(!usable(e,w)){e='';credit=null}
 if(remote&&navigator.onLine){
 await Promise.all([
 !t&&json('https://api.mymemory.translated.net/get?q='+encodeURIComponent(w)+'&langpair=en%7Ctr').then(r=>{
 const result=norm(r.responseData?.translatedText)
 if(r.responseStatus==200&&!r.quotaFinished&&result.length>1&&result.length<80&&result.toLowerCase()!==w&&!/[<>{}\d]|MYMEMORY|https?:|PLEASE|quota|INVALID/i.test(result))t=result
 }),
 !e&&json('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(w)).then(r=>{
 if(Array.isArray(r))e=r.flatMap(m=>m.meanings||[]).flatMap(m=>m.definitions||[]).map(v=>v.example).find(s=>usable(s,w))||''
 if(e)credit=['dictionary',w]
 })])
 }
 if(!t){
 let alt=norm(own(d,w)).replace(/^.*?\)\s*/,'')
 if(alt&&!/[()0-9<>]|^[-.,]/.test(alt)&&alt.toLowerCase()!==w)t=alt
 }
 return {w,t:t||'',e,credit}
}
function store(c){
 const previous=data.cards
 data.cards=[c,...previous.filter(x=>x.w!==c.w)]
 if(!save()){
 data.cards=previous
 const error=$('#error')
 if(error)error.textContent='Kaydedilemedi. Tarayıcıda yer açıp tekrar dene.'
 return
 }
 show();notify(c.w+' kaydedildi')
}
function creditLink(c){
 if(!c.credit)return ''
 let [id,author]=c.credit
 return id==='dictionary'?'<small>DictionaryAPI.dev</small>':`<small><a href="https://tatoeba.org/en/sentences/show/${encodeURIComponent(id)}" target="_blank" rel="noopener noreferrer">Tatoeba · ${esc(author)}</a> / CC BY 2.0</small>`
}
function detail(c){
 current={...c}
 let list=own(pairs,c.w)||[]
 sheet(find(c.w)?'Kelimelerim':'Yeni kelime',`<div class="pair"><div class="big">${esc(c.w)}</div>${speak(c.w)}</div><form id="edit" class="stack">
 <label>Türkçe anlamı<input id="meaning" value="${esc(c.t)}" placeholder="Anlam henüz bulunamadı"></label>
 ${list.length>1?'<div class="tokens meanings">'+list.map(([t],i)=>B('sense:'+i,esc(t))).join('')+'</div>':''}
 <section class="sentence"><small>İngilizce örnek cümle</small><p id="sentence" lang="en"></p><div id="credit"></div></section>
 ${B('refresh','Anlamı ve örneği yenile','link')}
 ${listChoices(c)}<small role="alert" id="error"></small><button class="btn primary">Kaydet</button>${find(c.w)?B('delete','Kelimeyi sil','link'):''}</form>`)
 paintSentence()
 $('#edit').onsubmit=e=>{
 e.preventDefault()
 store({...current,t:$('#meaning').value.trim()||current.t,e:current.e||'',ids:checkedLists(),version:6})}
}
function paintSentence(){
 $('#sentence').innerHTML=current.e?example(current):'Örnek bulunamadı. Kelimeyi yine de kaydedebilirsin.'
 $('#credit').innerHTML=creditLink(current)
 document.querySelectorAll('.meanings button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===current.t)))
}
async function refreshWord(b){
 let id=request
 b.disabled=true;b.textContent='Aranıyor…'
 let result=await resolveWord(current.w)
 if(!modal.open||id!==request||!b.isConnected)return
 if(result.t)current.t=$('#meaning').value=result.t
 if(result.e){current.e=result.e;current.credit=result.credit}
 paintSentence();b.disabled=false;b.textContent='Anlamı ve örneği yenile'
}
const json=async u=>{
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),u.startsWith('https:')?4500:15000)
 try{const r=await fetch(u,{signal:ctl.signal});return r.ok?await r.json():{}}catch{return {}}finally{clearTimeout(timer)}
}
const db=Promise.all(['meanings6','sentences6','dict','examples'].map(k=>json(k+'.json')))
let source=''
async function lookup(w){
 const existing=find(w)
 if(existing?.t&&existing.e)return detail(existing)
 sheet(esc(w),'<p>Aranıyor…</p>');let id=request
 let c=await resolveWord(w)
 if(modal.open&&request===id)detail({...existing,...c,t:existing?.t||c.t,e:existing?.e||c.e,n:existing?.n||0})
}
function scan(msg='',words=[]){
 sheet('Kelime yakala',`<div class="stack">${B('scan',icon('camera')+'Canlı tara','btn primary')}${B('camera','Fotoğraf çek','btn')}${B('gallery','Galeriden seç','btn')}</div><p>${esc(msg)}</p><div class="tokens">${words.map(w=>B('lookup:'+w,esc(w))).join('')}</div><form id="search" class="pair"><input id="query" placeholder="İngilizce kelime yaz" aria-label="İngilizce kelime" maxlength="55" required autocapitalize="none"><button class="pill">Çevir</button></form><small class="note">Fotoğrafın cihazında kalır. ${data.online?'Eksik sonuçlar için yalnızca seçtiğin kelime MyMemory veya DictionaryAPI’ye gönderilir.':'Çevrimiçi arama kapalı.'}</small>`)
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
 let o=await engine()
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
 let pool=(page==='list'?members(shelf()):data.cards.length?data.cards:seeds).filter(c=>c.t&&(i!==1||usable(c.e,c.w)))
 if(!pool.length){sheet('Pratik yap','<p>Bu oyun için anlamı ve örneği olan bir kelime ekle.</p>');return}
 round={i,pool:page==='list'?pool:null,queue:mix(pool).sort((a,b)=>a.n-b.n).slice(0,5),index:0,score:0}
 question()
}
function question(){
 let {i,index,queue,score}=round
 if(index===queue.length){sheet('Tur tamamlandı',`<div class="big">${score} / ${index}</div><p>doğru cevap</p>`+B('game:'+i,'Tekrar oyna','btn primary')+B(round.pool?'close':'play',round.pool?'Listeye dön':'Oyunlara dön','btn note'));return}
 let c=round.card=queue[index];round.done=false
 let key=i?'w':'t'
 let options=mix([c[key],...[...new Set(mix(round.pool||[...data.cards,...seeds]).filter(x=>x[key]&&x.w!==c.w&&x[key]!==c[key]).map(x=>x[key]))].slice(0,3)])
 round.options=options
 sheet((round.pool?esc(shelf().title)+' / ':'')+games[i]+' '+(index+1)+'/'+queue.length,`<div class="quiz">${i===0?esc(c.w):i===1?esc(c.e).replace(new RegExp('\\b'+c.w+'\\b','ig'),'_____'):B('listen',icon('sound')+'Tekrar dinle','pill')+'<small id="audioHelp"></small>'}</div><section id="answers">${i===2||options.length===1?'<form class="stack" id="guess"><input aria-label="Tahminin" placeholder="Cevabını yaz" autocomplete="off" spellcheck="false" required><button class="btn primary">Kontrol et</button></form>':'<div class="stack">'+options.map((v,j)=>B('answer:'+j,esc(v),'btn')).join('')+'</div>'}</section>`)
 if($('#guess')){if(i===2&&!sound(c.w))$('#audioHelp').textContent=c.t;$('#guess').onsubmit=e=>{e.preventDefault();answer($('#guess input').value.trim().toLowerCase())}}
}
function answer(v){
 if(round.done)return;round.done=true
 let c=round.card,ok=round.i?v===c.w:c.t.split(/[,;/]/).concat(c.t).some(t=>v.toLocaleLowerCase('tr')===t.trim().toLocaleLowerCase('tr'))
 if(ok){round.score++;data.days[day()]=(data.days[day()]||0)+1}
 if(find(c.w))c.n=ok?c.n+1:0
 save();round.index++
 $('#answers').innerHTML=`<h2 class="${ok?'ok':'bad'}">${ok?'Doğru!':'Yanlış cevap'}</h2><p>${esc(c.w)} — ${esc(c.t)}</p><p>${example(c)}</p>${creditLink(c)}${B('next',round.index===round.queue.length?'Sonucu gör':'Devam','btn primary')}`
}
function settings(){
 sheet('Ayarlar',`<label class="pair"><input type="checkbox" style="width:22px;height:22px" ${data.online?'checked':''}>Çevrimiçi sözlük desteği</label><p class="muted">Yerel sözlükte eksik sonuç varsa seçtiğin kelime MyMemory veya DictionaryAPI’ye gönderilir. Fotoğraflar gönderilmez. Kayıtların bu tarayıcıda tutulur.</p><h3>Kare 6</h3>${B('version','Güncellemeleri kontrol et','btn note')}<h3>Telefona kur</h3><p>iPhone’da Safari’nin Paylaş menüsünden, Android’de Chrome menüsünden Ana Ekrana Ekle’yi seç.</p><small>FreeDict / Tatoeba / <a href="README.md" target="_blank" rel="noopener">Kaynaklar ve lisanslar</a></small>`)
 $('dialog input').onchange=e=>{data.online=e.target.checked;save()}
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-a]');if(!b)return
 let [a,v]=b.dataset.a.split(':')
 switch(a){
 case 'home':case 'book':case 'play':case 'stats':show(a);scrollTo(0,0);break
 case 'close':modal.close();break
 case 'settings':settings();break
 case 'version':checkVersion(b);break
 case 'scan':live();break
 case 'manual':scan();break
 default:listAction(a,v);break
 case 'camera':case 'gallery':$('#'+a).click();break
 case 'read':read();break
 case 'lookup':lookup(v);break
 case 'sound':if(!sound(v))notify('Ses desteklenmiyor');break
 case 'bookmark':find(daily().w)?detail(find(daily().w)):store({...daily()});break
 case 'detail':lookup(v);break
 case 'refresh':refreshWord(b);break
 case 'sense':{
 let [t,s]=pairs[current.w][Number(v)]
 current={...current,t,e:s,credit:null};$('#meaning').value=t;paintSentence();break
 }
 case 'delete':sheet('“'+esc(current.w)+'” silinsin mi?',B('remove','Evet, sil','btn')+B('detail:'+current.w,'Vazgeç','btn note'));break
 case 'remove':data.cards=data.cards.filter(c=>c.w!==current.w);save();show();break
 case 'game':game(Number(v));break
 case 'listen':sound(round.card.w);break
 case 'answer':answer(round.options[Number(v)]);break
 case 'next':question();break
 }
})
modal.onclose=()=>{if(!modal.open){stopLive();draft=null;request++;crop=null;modal.innerHTML='';show(page)}}
show()
let pendingUpdate=false
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 const previous=navigator.serviceWorker.controller
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(!previous)return
  if(modal.open)pendingUpdate=true
  else location.reload()
 })
 modal.addEventListener('close',()=>{if(pendingUpdate)location.reload()})
 navigator.serviceWorker.register('./sw.js?release=6',{updateViaCache:'none'}).then(reg=>{
  document.addEventListener('visibilitychange',()=>{
   if(!document.hidden)reg.update().catch(()=>{})
  })
 }).catch(()=>{})
}
async function checkVersion(button){
 button.disabled=true;button.textContent='Kontrol ediliyor…'
 try{
  const url='./guncelle.html?kontrol='+Date.now()
  const response=await fetch(url,{cache:'no-store'})
  if(!response.ok)throw Error()
  const v=new DOMParser().parseFromString(await response.text(),'text/html').querySelector('meta[name="kare-release"]')?.content
  if(!v)throw Error()
  if(v!=='6'){location.replace(url);return}
  button.textContent='Kare 6 güncel'
 }catch{button.textContent='Bağlantını kontrol et ve tekrar dene'}
 button.disabled=false
}



