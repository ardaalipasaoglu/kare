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
const profile={
 user:null,auth:null,api:null,net:null,db:null,
 state:'Google bağlantısı kuruluyor…',task:null,pending:false,timer:0,epoch:0,restore:null
}
function guestKey(){return localStorage.getItem('kare7.guest')||'kare1'}
function readLocal(key){return JSON.parse(localStorage.getItem(key)||'null')||Backup.blank()}
function hasContent(d){return d.cards.length||d.lists?.length||Object.keys(d.days).length}
function currentKey(){return profile.user?'kare7.user.'+profile.user.uid:guestKey()}
function status7(message){
 profile.state=message
 if($('#cloudState'))$('#cloudState').textContent=message
}
function accountPanel(){
 const me=profile.user,guest=readLocal(guestKey())
 const count=d=>d.cards.length+' kelime, '+(d.lists?.length||0)+' liste'
 const prompt=me&&hasContent(guest)?`<section class="migration"><b>Bu tarayıcıda ${count(guest)} var.</b><small>Bu kayıtlar sana aitse yukarıdaki hesapla birleştir. Aynı kelimenin liste bağlantıları korunur.</small>${B('moveGuest','Kayıtlarımı hesabıma ekle','btn primary')}${B('exportGuest','Önce cihaz yedeğini indir','link')}</section>`:''
 return `<section class="stack" id="cloudPanel"><h3>${me?esc(me.email||'Google hesabım'):'Hesap ve yedekleme'}</h3>
 <small>${me?'Hesabım':'Bu tarayıcı'} · ${count(data)}</small><small role="status" id="cloudState">${esc(profile.state)}</small>
 ${prompt}
 ${me?B('sync','Şimdi yedekle','btn')+B('logout','Çıkış yap','link'):(profile.auth?B('google','Google ile giriş yap','btn google'):B('retryGoogle','Google bağlantısını dene','btn'))}
 <small>Giriş yaptığında kelimelerin, listelerin ve ilerlemen Firebase’e yedeklenir. Kamera görüntüsü gönderilmez. Cihazdaki eski kayıtları eklemek için hesabını kontrol edip onayla.</small>
 <div class="pair">${B('export','Yedek indir','btn')}${B('import','Yedek yükle','btn')}</div></section>`
}
function redraw(){
 if(page==='list'&&!shelf())page='library'
 if(!modal.open)show()
 else if($('#cloudPanel'))$('#cloudPanel').outerHTML=accountPanel()
}
function scheduleSync(){
 if(!profile.user)return
 clearTimeout(profile.timer);status7('Cihaza kaydedildi. Yedekleme bekliyor.')
 profile.timer=setTimeout(syncCloud,500)
}
async function syncCloud(){
 if(!profile.user)return
 if(profile.task){profile.pending=true;return}
 if(!navigator.onLine){status7('Çevrimdışı. İnternet gelince yeniden denenecek.');return}
 const key=currentKey(),uid=profile.user.uid,epoch=profile.epoch,net=profile.net
 if(profile.auth.currentUser?.uid!==uid)return
 const current=()=>profile.epoch===epoch&&profile.auth.currentUser?.uid===uid
 status7('Bulutla eşitleniyor…')
 const warning=setTimeout(()=>{if(current())status7('Bağlantı bekleniyor. Cihaz kaydın korunuyor.')},11000)
 profile.task=(async()=>{
  const ref=net.ref(profile.db,'kare7/'+uid)
  const sent=JSON.stringify(data),local=Backup.check(JSON.parse(sent))
  const base=readLocal(key+'.base')
  const unpack=value=>value===null?Backup.blank():Backup.check(JSON.parse(value))
  const result=await net.runTransaction(ref,value=>{
   if(!current())return
   const remote=unpack(value)
   const combined=value===null?local:Backup.merge(local,remote,base)
   const text=JSON.stringify(combined)
   if(new TextEncoder().encode(text).length>2000000)throw Error('limit')
   return text
  },{applyLocally:false})
  if(!current()||!result.committed)return
  const saved=unpack(result.snapshot.val())
  const changed=sent!==JSON.stringify(data)
  const next=changed?Backup.merge(data,saved,local):saved
  localStorage.setItem(key,JSON.stringify(next))
  data=next
  localStorage.setItem(key+'.base',JSON.stringify(saved))
  if(changed)profile.pending=true
  status7('Buluta yedeklendi · '+new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}))
  redraw()
 })()
 try{await profile.task}
 catch(err){if(current())status7(err.message==='limit'?'Yedek boyut sınırını aştı. Dosya olarak indir.':'Bulut eşitlenemedi. Cihaz kaydın korunuyor. Tekrar dene.')}
 finally{clearTimeout(warning);if(epoch===profile.epoch){profile.task=null;if(profile.pending){profile.pending=false;scheduleSync()}}}
}
function switchUser(user){
 if(!user&&!profile.user){status7('Oturum kapalı. Kayıtlar bu tarayıcıda.');if(document.querySelector("#cloudPanel"))redraw();return}
 ContextAI.reset();profile.epoch++;profile.task=null;profile.pending=false;clearTimeout(profile.timer)
 profile.user=user
 selected='';round=null;draft=null;current=null;profile.restore=null;source='';watchedOnly=false
 storageKey=currentKey()
 data=readLocal(storageKey);data.lists??=[]
 stopLive();show('home')
 if(user){
  status7('Yedek kontrol ediliyor…')
  if(hasContent(readLocal(guestKey()))||profile.signing)settings();syncCloud()
 }else{status7('Oturum kapalı.');notify('Hesaptan çıkış yapıldı')}
}
let loading7=false
async function initCloud(){
 if(loading7||profile.auth)return
 loading7=true
 try{
  const url='https://www.gstatic.com/firebasejs/13.5.1/firebase-'
  const [app,api,net]=await Promise.all(['app','auth','database'].map(s=>import(url+s+'.js')))
  const firebase=app.getApps().find(a=>a.name==='kare')||app.initializeApp({
   apiKey:'AIzaSyAeqnLO0TeFWSQ8OJcYv39pau__gw3yZ3M',
   authDomain:'ai-studio-applet-webapp-1c093.firebaseapp.com',
   projectId:'ai-studio-applet-webapp-1c093',
   databaseURL:'https://ai-studio-applet-webapp-1c093-default-rtdb.europe-west1.firebasedatabase.app',
   appId:'1:932477551232:web:40aadf523cc47efa55dc65'
  },'kare')
  profile.api=api;profile.net=net;profile.db=net.getDatabase(firebase)
  profile.auth=api.getAuth(firebase)
  api.onAuthStateChanged(profile.auth,switchUser,()=>status7('Oturum okunamadı. Sayfayı yeniden aç.'))
 }catch{status7('Google bağlantısı kurulamadı. İnternetini kontrol et.')}
 finally{loading7=false}
}
function incorporate(extra,guest=false){
 let original=data
 try{
  extra.lists??=[]
  const next=Backup.merge(data,extra,Backup.blank(),true)
  localStorage.setItem(storageKey+'.beforeMerge',JSON.stringify(data))
  localStorage.setItem(storageKey,JSON.stringify(next))
  data=next
  if(guest){
   localStorage.setItem(storageKey+'.original',guestKey())
   localStorage.setItem('kare7.guest','kare7.guest.'+crypto.randomUUID())
  }
  if(profile.user)scheduleSync()
  show('home');settings()
 }catch{data=original;alert('Birleştirme tamamlanamadı. Mevcut kayıtlarını silmeden dosyayı ve cihaz alanını kontrol et.')}
}
async function accountAction(a){
 if(a==='google'){
  try{
   const provider=new profile.api.GoogleAuthProvider()
   provider.setCustomParameters({prompt:'select_account'})
   profile.signing=true;await profile.api.signInWithPopup(profile.auth,provider)
  }catch(err){status7(err.code==='auth/popup-closed-by-user'?'Giriş iptal edildi.':'Giriş açılamadı. Safari veya Chrome’da açılır pencerelere izin ver. '+(err.code||''))}
 }
 if(a==='retryGoogle')initCloud()
 if(a==='sync')syncCloud()
 if(a==='logout'){
  if(profile.task||localStorage.getItem(storageKey+'.base')!==JSON.stringify(data)){
   if(!confirm('Bulut yedeği henüz doğrulanmadı. Bu cihazdaki hesap kopyası korunacak. Çıkış yapılsın mı?'))return
  }
  await profile.api.signOut(profile.auth)
 }
 if(a==='moveGuest'&&profile.user){
  const guest=readLocal(guestKey())
  if(hasContent(guest)&&confirm('Bu tarayıcıdaki '+guest.cards.length+' kelime ve '+guest.lists.length+' liste '+profile.user.email+' hesabına eklensin mi?'))incorporate(guest,true)
 }
 if(a==='export')Backup.download(data)
 if(a==='exportGuest')Backup.download(readLocal(guestKey()))
 if(a==='import')$('#loadBackup').click()
 if(a==='confirmImport'&&profile.restore){let d=profile.restore;profile.restore=null;incorporate(d)}
}
$('#loadBackup').onchange=async e=>{
 const file=e.target.files[0],epoch=profile.epoch;e.target.value=''
 if(!file)return
 try{
  if(file.size>6000000)throw Error()
  const parsed=JSON.parse(await file.text())
  if(parsed.format!=='kare-1')throw Error()
  if(epoch!==profile.epoch)return
  const d=Backup.check(parsed.data)
  profile.restore=d
  sheet('Yedeği birleştir','<p>'+d.cards.length+' kelime ve '+d.lists.length+' liste '+esc(profile.user?.email||'bu cihaz')+' ile birleştirilecek. Mevcut kelimelerin korunacak.</p>'+B('confirmImport','Birleştir','btn primary'))
 }catch{alert('Geçerli bir Kare yedeği seç. Kayıtların değişmedi.')}
}
window.addEventListener('online',()=>profile.auth?syncCloud():initCloud())
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&profile.user&&!modal.open)syncCloud()})

let storageKey=guestKey(),data=readLocal(storageKey)
data.lists??=[]
let selected='',watchedOnly=false,draft=null,results=[],searchTimer,liveStream
const shelf=()=>data.lists.find(x=>x.id===selected)
const isBook=x=>x?.type==='Kitap'
const series=x=>x?.type?.startsWith('Dizi')
const rootList=x=>data.lists.find(l=>l.id===x.parentId&&series(l)&&!l.parentId)||x
const children=x=>data.lists.filter(l=>l.parentId===x.id).sort((a,b)=>a.season-b.season)
const labelOf=x=>rootList(x).title+(x.season?' · '+x.season+'. sezon':'')
function members(l){
 const ids=new Set([l.id,...children(l).map(x=>x.id)])
 return data.cards.filter(c=>c.ids?.some(id=>ids.has(id)))
}
const books=[
 ['9780451524935','1984','George Orwell'],['9780743273565','The Great Gatsby','F. Scott Fitzgerald'],['9780547928227','The Hobbit','J.R.R. Tolkien'],['9780141439518','Pride and Prejudice','Jane Austen'],['9780060850524','Brave New World','Aldous Huxley'],['9780439708180',"Harry Potter and the Sorcerer's Stone",'J.K. Rowling']
].map(([isbn,title,author])=>({isbn,title,author,type:'Kitap'}))
const picks=[
 ['tt0903747','Breaking Bad','Dizi'],['tt0816692','Interstellar','Film'],['tt0108778','Friends','Dizi'],['tt1375666','Inception','Film'],['tt4574334','Stranger Things','Dizi'],['tt0133093','The Matrix','Film'],['tt5753856','Dark','Dizi'],['tt0468569','The Dark Knight','Film'],['tt0944947','Game of Thrones','Dizi'],['tt0111161','The Shawshank Redemption','Film']
].map(([imdb,title,type])=>({imdb,title,type}))
const poster=x=>isBook(x)&&(/^\d+$/.test(x.coverId)||/^\d{13}$/.test(x.isbn))?'<img loading="lazy" referrerpolicy="no-referrer" alt="" src="https://covers.openlibrary.org/b/'+(/^\d+$/.test(x.coverId)?'id/'+x.coverId:'isbn/'+x.isbn)+'-M.jpg?default=false">':/^tt\d+$/.test(x.imdb)?`<img referrerpolicy="no-referrer" src="https://images.metahub.space/poster/small/${x.imdb}/img" alt="">`:''
document.addEventListener('error',e=>{if(e.target.matches?.('.cover img'))e.target.remove()},true)
const cover=x=>`<span class="cover">${icon(isBook(x)?'book':'film')}${poster(x)}${x.seen?'<em>✓</em>':''}</span>`
function posters(items,mode){
 return items.map((x,i)=>B(mode+':'+(mode==='list'?x.id:i),cover(x)+'<strong>'+esc(x.title)+'</strong><small>'+(mode==='list'?members(x).length+' kelime':esc(x.author||x.type))+'</small>','poster')).join('')
}
function collection(full=false){
 let items=data.lists.filter(l=>rootList(l)===l)
 if(full&&watchedOnly)items=items.filter(x=>x.seen)
 let bar=full?'<div class="line">'+B('seen',watchedOnly?'✓ Bitirdiklerim':'Bitirdiklerim','pill '+(watchedOnly?'active':''))+B('new',icon('plus')+'Yeni liste','link')+'</div>':'<div class="line"><h2>Listelerim</h2>'+B('library','Tümü'+icon('next'),'link')+'</div>'
 return bar+(full?'<div class="grid">':'<div class="rail">'+B('new','<span class="cover">'+icon('plus')+'</span><strong>Yeni liste</strong>','poster add'))+posters(items,'list')+(!items.length&&!watchedOnly?posters(picks,'pick'):'')+'</div>'+(full&&!items.length?'<small class="note">'+(watchedOnly?'Henüz bir listeyi bitirmedin.':'İlk listeni oluşturmak için bir kapak seç.')+'</small>':'')
}
function listView(){
 let l=shelf(),cards=members(l),root=rootList(l),done=isBook(l)?'Okudum':'İzledim'
 return B('library','‹ Listelerim','link')+`<div class="feature">${cover(l)}<div class="grow"><small>${esc(l.author||l.type)}</small><h2>${esc(labelOf(l))}</h2>${B('watched',l.seen?'✓ '+done:done,'pill note '+(l.seen?'active':''))}<br>${B('manage','Listeyi düzenle','link')}</div></div>`+(series(root)?seasonBar(root):'')+B('scan',icon('scan')+'Kelime ekle','btn primary')+(cards.length?'<div class="line"><h2>Bu listeyle oyna</h2></div>'+tiles()+'<h3 class="note">'+cards.length+' kelime</h3>'+rows(cards):'<p class="note muted">Bu listeye ilk kelimeni eklediğinde oyunlar açılır.</p>')
}
function seasonBar(root){
 return '<div class="strip">'+B('season','+ Sezon','pill')+[root,...children(root)].map(l=>B('list:'+l.id,l.season?l.season+'. sezon':'Tümü','pill '+(selected===l.id?'chosen':''))).join('')+'</div>'
}
function seasonPicker(){
 const root=rootList(shelf()),used=children(root).map(x=>x.season)
 let next=1
 while(used.includes(next))next++
 sheet('Sezon ekle','<p>'+esc(root.title)+'</p><form id="seasonForm" class="stack"><label>Sezon numarası<input required type="number" min="1" max="999" inputmode="numeric" value="'+next+'"></label><div id="suggest" class="tokens"></div><button class="btn primary">Sezonu aç</button></form>')
 const box=$('#suggest'),field=$('#seasonForm input')
 if(root.imdb)json('https://v3-cinemeta.strem.io/meta/series/'+root.imdb+'.json').then(r=>{
  if(!box.isConnected)return
  const nums=[...new Set((r.meta?.videos||[]).map(v=>Number(v.season)).filter(n=>Number.isInteger(n)&&n>0&&n<=999&&!used.includes(n)))].sort((a,b)=>a-b)
  box.innerHTML=nums.map(n=>B('suggest:'+n,n+'. sezon')).join('')
  box.onclick=e=>{if(e.target.dataset.a)field.value=e.target.dataset.a.split(':')[1]}
 })
 $('#seasonForm').onsubmit=e=>{
  e.preventDefault()
  const season=field.valueAsNumber
  let l=children(root).find(x=>x.season===season)
  if(!l){
   l={...root,id:root.id.length<94?root.id+'-s'+season:crypto.randomUUID(),parentId:root.id,season,seen:false}
   data.lists.push(l)
   if(!save()){data.lists.pop();return}
  }
  selected=l.id;show('list')
 }
}
function picker(book=false){
 let initial=book?books:picks
 sheet('Yeni liste','<div class="strip">'+B('new',icon('film')+'Dizi ve film','pill '+(!book?'chosen':''))+B('books',icon('book')+'Kitap','pill '+(book?'chosen':''))+'</div><form id="catalog" class="pair"><input type="search" maxlength="80" placeholder="'+(book?'Kitap veya yazar adı':'Film veya dizi adı')+'" aria-label="Ara"><button class="pill">Ara</button></form><div class="line">'+B(book?'customBook':'custom','Kendi listemi oluştur','link')+'<small>'+(book?'Open Library':'Cinemeta')+'</small></div><div id="matches" class="grid"></div>')
 let field=$('#catalog input'),area=$('#matches'),seq=0
 function paint(a){results=a;area.innerHTML=posters(a,'choose')||'<small class="wide">Sonuç alınamadı. Orijinal adı dene veya kendi listeni oluştur.</small>'}
 paint(initial)
 async function search(){
 clearTimeout(searchTimer)
 let term=field.value.trim(),n=++seq
 if(!term)return paint(initial)
 area.innerHTML='<small class="wide">Kapaklar aranıyor…</small>'
 if(book){
  const r=await json('https://openlibrary.org/search.json?fields=title,author_name,cover_i,key&limit=24&q='+encodeURIComponent(term))
  if(!area.isConnected||seq!==n)return
  return paint((r.docs||[]).filter(x=>x.title).map(x=>({type:'Kitap',title:x.title.slice(0,100),author:x.author_name?.[0]||'',coverId:x.cover_i||null})))
 }
 let found=[]
 await Promise.all(['series','movie'].map(async type=>{
 let r=await json('https://v3-cinemeta.strem.io/catalog/'+type+'/top/search='+encodeURIComponent(term)+'.json')
 if(!area.isConnected||seq!==n)return
 found.push(...(r.metas||[]).slice(0,16).filter(m=>/^tt\d+$/.test(m.imdb_id||m.id)&&m.name).map((m,j)=>({imdb:m.imdb_id||m.id,title:m.name,type:(type==='movie'?'Film':'Dizi')+' '+(m.releaseInfo||''),rank:j})))
 paint(found.slice().sort((a,b)=>a.rank-b.rank))
 }))
 }
 field.oninput=()=>{seq++;clearTimeout(searchTimer);searchTimer=setTimeout(search,book?1050:500)}
 $('#catalog').onsubmit=e=>{e.preventDefault();search()}
}
function listForm(x){
 let old=x.id?shelf():null
 if(old?.season){
  sheet(esc(labelOf(old)),B('drop','Sezonu sil','btn'))
  return
 }
 sheet(old?'Listeyi düzenle':'Yeni liste',`<form class="stack" id="listForm">${x.imdb||isBook(x)?'<div class="mini">'+cover(x)+'</div>':''}<label>Liste adı<input id="title" required maxlength="100" value="${esc(x.title)}"></label><label class="pair"><input type="checkbox" id="seen" ${x.seen?'checked':''}>${isBook(x)?'Okudum':'İzledim'}</label><button class="btn primary">${old?'Güncelle':'Liste oluştur'}</button>${old?B('drop','Listeyi sil','link'):B(isBook(x)?'books':'new','Diğer kapaklar','link')}</form>`)
 $('#listForm').onsubmit=e=>{
 e.preventDefault()
 let title=$('#title').value.trim()
 if(!title)return
 let l=old||{...x,id:crypto.randomUUID()}
 let previous={...l}
 Object.assign(l,{title,seen:$('#seen').checked})
 if(!old)data.lists.unshift(l)
 else children(l).forEach(child=>child.title=title)
 if(!save()){
  if(!old)data.lists.shift()
  else{Object.assign(l,previous);children(l).forEach(child=>child.title=l.title)}
  return
 }
 if(draft){let d=draft;draft=null;detail({...d,ids:[...new Set([...d.ids,l.id])]});return}
 selected=l.id;show('list');scrollTo(0,0)
 }
}
function listChoices(c){
 let ids=c.ids||[]
 return '<div><div class="top"><b>Listelerim</b>'+B('createForWord',icon('plus')+'Yeni liste','link')+'</div><div class="choices">'+data.lists.filter(l=>rootList(l)===l).flatMap(l=>[l,...children(l)]).map(l=>`<label class="pair">${cover(l)}<span class="grow">${esc(labelOf(l))}</span><input type="checkbox" value="${l.id}" ${ids.includes(l.id)||page==='list'&&selected===l.id&&!children(l).some(x=>ids.includes(x.id))?'checked':''}></label>`).join('')+'</div></div>'
}
const checkedLists=()=>Array.from(document.querySelectorAll('.choices input:checked'),el=>el.value)
function listAction(a,v){
 switch(a){
 case 'library':watchedOnly=false;show('library');scrollTo(0,0);break
 case 'seen':watchedOnly=!watchedOnly;show();break
 case 'new':picker();break
 case 'books':picker(true);break
 case 'customBook':listForm({title:$('#catalog input').value,type:'Kitap'});break
 case 'season':seasonPicker();break
 case 'custom':listForm({title:$('#catalog input').value,type:'Özel liste'});break
 case 'choose':listForm(results[v]);break
 case 'pick':listForm(picks[v]);break
 case 'list':selected=v;show('list');scrollTo(0,0);break
 case 'manage':listForm(shelf());break
 case 'watched':shelf().seen=!shelf().seen;save();show();break
 case 'createForWord':draft={...current,t:$('#meaning').value,e:current.e,ids:checkedLists()};picker();break
 case 'drop':sheet('Liste silinsin mi?','<p>'+(children(shelf()).length?'Tüm sezonlar da silinir. ':shelf().season?'Sezonun kelimeleri ana dizide kalır. ':'')+'Kelimelerin defterinde kalır.</p>'+B('confirmDrop','Listeyi sil','btn primary'));break
 case 'confirmDrop':{
  const old=data,l=shelf(),removed=new Set([selected,...children(l).map(x=>x.id)])
  data={...old,lists:old.lists.filter(x=>!removed.has(x.id)),cards:old.cards.map(c=>{
   if(!c.ids)return c
   const ids=c.ids.filter(id=>!removed.has(id))
   if(l.parentId&&c.ids.includes(selected)&&!ids.includes(l.parentId))ids.push(l.parentId)
   return {...c,ids}
  })}
  if(!save()){data=old;break}
  watchedOnly=false;show('library');break
 }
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
function filterFrame(tsv,previous,known,strict){
 const next=new Set(),words=[],parts=[]
 for(const row of tsv.split('\n')){
  const col=row.split('\t'),score=Number(col[10])
  if(col[0]!=='5')continue
  parts.push('|')
  if(!Number.isFinite(score)||score<(strict?65:50))continue
  const token=(col[11]||'').trim().replaceAll('’',"'").replace(/^[“"'(‘—….,!?-]+|[)"'”.,!?:;…—-]+$/g,'')
  if(!/^[a-z]+(?:['-][a-z]+)*$/i.test(token)||token.length>32||/(.)\1\1/i.test(token))continue
  const w=token.toLowerCase()
  if(w.length===1&&!/^[ai]$/.test(w))continue
  const common=known(w)||stems(w).some(known)||(/'(s|re|m|ve|ll|d|t)$/.test(w)&&known(w.split("'")[0]))
  if(!common&&(w.length<3||!/[aeiouy]/.test(w)||score<(strict?90:76)))continue
  const repeat=previous.has(w)
  if(repeat||common&&score>=(strict?92:78)||!strict&&score>=96){
   if(words.length<32)parts[parts.length-1]=token+(/[.!?,;:]\s*$/.test(col[11])?'|':'')
   words.push(token)
  }
  next.add(w)
 }
 if(strict&&words.length===1&&!previous.has(words[0].toLowerCase()))return {next,words:[]}
 return {next,words:words.slice(0,32),phraseLine:parts.join(' ')}
}
async function live(){
 source=''
 let book=page==='list'&&isBook(shelf()),strict=true,epoch=0,frozenFrames=0,previous=new Set(),miss=0,settled=false
 sheet('Canlı tara',`<div class="strip" id="modes"></div><div class="view"><video muted playsinline autoplay></video><div class="band"></div></div><div class="line"><small id="status">Kamera açılıyor…</small>${B('freeze','Dondur','pill')}</div>${ContextAI.panel()}<div class="tokens" id="words"></div><div class="pair">${B('manual','Elle yaz veya fotoğraf seç','link')}</div><small>Metni çerçeveye al ve bir kelime seç. Eksik kelimeler için Hassas’a dokunup Dengeli’ye geç.</small>`)
 let video=$('video'),status=$('#status'),tokens=$('#words'),pause=$('[data-a=freeze]'),frozen=false,last='',id=request
 const active=()=>modal.open&&id===request&&video.isConnected
 function resetFrame(){
  ContextAI.clear();$('#aiBody').closest('.ai').outerHTML=ContextAI.panel()
  epoch++;frozenFrames=0;previous=new Set();miss=0;settled=false;tokens.innerHTML=last=source=''
  status.textContent=frozen?'Görüntü durdu':'Okunuyor…'
  $('#modes').innerHTML=B('subs','Altyazı','pill '+(!book?'chosen':''))+B('paper','Kitap','pill '+(book?'chosen':''))+B('sensitivity',strict?'Hassas':'Dengeli','pill')
 }
 $('#modes').onclick=e=>{
  const a=e.target.closest('button')?.dataset.a
  if(!a)return
  if(a==='sensitivity')strict=!strict
  else book=a==='paper'
  resetFrame()
 }
 resetFrame()
 pause.onclick=()=>{if(video.readyState<2)return;frozen=!frozen;pause.textContent=frozen?'Devam':'Dondur';if(frozen)video.pause();else video.play();resetFrame()}
 try{
 let stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false})
 if(!active()||document.hidden){stream.getTracks().forEach(t=>t.stop());return}
 liveStream=stream;video.srcObject=stream;video.muted=true;await video.play()
 }catch{if(active())scan('Kamera açılamadı. Tarayıcıdan kamera iznini kontrol et.');return}
 if(!active())return
 status.textContent='Okuyucu hazırlanıyor…'
 try{
 let o=await engine(),out=document.createElement('canvas'),g=out.getContext('2d',{willReadFrequently:true})
 let lex=[]
 db.then(a=>lex=a)
 const known=w=>!!(own(pairs,w)||lex.some(d=>d&&own(d,w))||seeds.some(c=>c.w===w))
 async function tick(){
 if(!active())return
 if(!settled&&video.readyState>=2){
 const frame=epoch
 let w=video.videoWidth,h=video.videoHeight
 let ratio=video.clientWidth/video.clientHeight
 let cw=Math.min(w,h*ratio)*.94,ch=Math.min(h,w/ratio)*.32
 out.width=Math.min(1480,Math.round(cw*1.6));out.height=Math.round(out.width*ch/cw)
 g.drawImage(video,(w-cw)/2,(h-ch)/2,cw,ch,0,0,out.width,out.height)
 let pixels=g.getImageData(0,0,out.width,out.height),p=pixels.data
 if(!book&&miss%3!==2){
 for(let i=0;i<p.length;i+=4){let v=Math.min(p[i],p[i+1],p[i+2]);p[i]=p[i+1]=p[i+2]=255-(v-145)*3}
 g.putImageData(pixels,0,0)
 }
 const {data:r}=await o.recognize(out,{}, {text:true,tsv:true})
 if(!active())return
 if(frame===epoch&&!tokens.matches(':active')){
  const {words,next,phraseLine}=filterFrame(r.tsv||'',previous,known,strict)
  previous=next
  if(words.length){
   const line=phraseLine
   miss=0
   if(last!==line){
    last=source=line
    tokens.innerHTML=phrasePanel(line)+[...new Set(words)].map(w=>B('lookup:'+w.toLowerCase(),esc(w))).join('')
   }
   const sentence=norm(r.text)
   const recognized=(sentence.toLowerCase().match(/[a-z]+(?:['-][a-z]+)*/g)||[])
   const complete=recognized.length>=2&&recognized.length<=65&&words.length>=Math.min(recognized.length,32)*.72&&r.confidence>=60
   ContextAI.observe(complete?sentence:'',true)
   status.textContent='Bir kelime seç'
  }else{
   if(++miss>=2){tokens.innerHTML=source=last='';ContextAI.observe('',true)}
   status.textContent=next.size?'Kontrol ediliyor…':'Metni çerçeveye al'
  }
  if(frozen&&++frozenFrames>=3){
   settled=true
   if(!last)status.textContent='Net bir kelime bulunamadı'
  }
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
 try{if(storageKey!==currentKey())throw Error();localStorage.setItem(storageKey,JSON.stringify(data));scheduleSync();return true}
 catch{alert('Kayıt yapılamadı. Tarayıcı depolaması kapalı veya dolu.');return false}
}
for(const c of data.cards){
 if(c.w==='start'&&(c.t==='geyik boynuzunun ucu'||/droidcam/i.test(c.e))){
  c.t='başlamak';c.e='We can start the movie after dinner.';c.version=6
 }
}
window.addEventListener('storage',event=>{
 if(event.key==='kare7.guest'&&!profile.user){storageKey=guestKey();data=readLocal(storageKey);show('home');return}
 if(event.key!==storageKey||!event.newValue)return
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
 let head=`<header><h1>${p==='home'?icon('scan')+'Kare':tabs[p]}</h1>${B('stats',icon('flame')+streak()+' gün','pill')}${p==='home'?B('settings',profile.user?esc((profile.user.email||'K')[0].toUpperCase()):'Giriş','pill active','Hesabım'):''}${B('settings',icon('settings'),'round','Ayarlar')}</header>`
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
 if(p==='list'){
  const tab=$('main .strip .chosen')
  if(tab)tab.parentElement.scrollLeft=tab.offsetLeft-tab.parentElement.offsetLeft-tab.parentElement.clientWidth/2+tab.clientWidth/2
 }
 if($('#filter'))$('#filter').oninput=e=>$('#list').innerHTML=rows((cards.length?cards:seeds).filter(c=>(c.w+' '+c.t).toLowerCase().includes(e.target.value.toLowerCase().trim())))||'<p class="note">Kelime bulunamadı.</p>'
}
function sheet(title,body){
 ContextAI.clear()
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
const irregular=Object.fromEntries(('held:hold hung:hang woke:wake woken:wake grew:grow grown:grow left:leave fell:fall fallen:fall went:go gone:go came:come saw:see seen:see got:get gotten:get took:take taken:take ate:eat eaten:eat did:do done:do was:be were:be been:be had:have made:make thought:think knew:know known:know ran:run brought:bring bought:buy caught:catch felt:feel found:find gave:give given:give told:tell said:say heard:hear wrote:write written:write kept:keep met:meet spoke:speak spoken:speak chose:choose chosen:choose stood:stand paid:pay lost:lose slept:sleep drove:drive driven:drive broke:break broken:break began:begin begun:begin wore:wear worn:wear').split(' ').map(s=>s.split(':')))
const norm=s=>String(s||'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()
const usable=(s,w)=>s&&s.length<260&&s.length>6&&!/[<>]|https?:|DroidCam/i.test(s)&&new RegExp('\\b'+w+'\\b','i').test(norm(s))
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
 if(w.includes(' '))return find(w)||{w,t:'',e:''}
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
const phraseBook=new Map(`hold with|uygun bulmak, tasvip etmek|I don't hold with shouting at children.
put up with|katlanmak|How do you put up with that noise?
come up with|bulmak, ortaya atmak|Can you come up with a better plan?
get away with|yanına kâr kalmak|You won't get away with this.
get along with|iyi geçinmek|I get along with my neighbors.
get on with|devam etmek, iyi geçinmek|Let's get on with our work.
look forward to|sabırsızlıkla beklemek|I look forward to meeting you.
look up to|örnek almak, saygı duymak|I look up to my older sister.
look down on|küçümsemek|Don't look down on people.
run out of|tüketmek, elinde kalmamak|We might run out of time.
take care of|ilgilenmek, bakmak|I'll take care of the dog.
take advantage of|yararlanmak, istismar etmek|Let's take advantage of the sunny weather.
get rid of|kurtulmak|We need to get rid of this smell.
keep up with|ayak uydurmak|I can't keep up with you.
catch up with|yetişmek, arayı kapatmak|I'll catch up with you later.
make up for|telafi etmek|Can I make up for lost time?
go through with|sonuna kadar götürmek|Will you go through with the plan?
stand up for|savunmak|You should stand up for yourself.
come down with|hastalığa yakalanmak|I think I've come down with a cold.
cut down on|azaltmak|I should cut down on sugar.
drop out of|yarıda bırakmak|Why did he drop out of school?
back out of|sözünden dönmek|You can't back out of our deal.
give up|vazgeçmek, pes etmek|Don't give up now.
give in|boyun eğmek|They refused to give in.
give away|bedava vermek, ele vermek|Don't give away the ending.
hold on|beklemek, sıkı tutunmak|Hold on a second.
hold back|tutmak, engellemek|I couldn't hold back my tears.
hold up|geciktirmek, havaya kaldırmak|Don't hold up the line.
hold on to|elinde tutmak, sıkıca tutunmak|Hold on to the railing.
hang on|beklemek, tutunmak|Hang on a minute.
hang out|vakit geçirmek|We hang out after school.
figure out|çözmek, anlamak|I can't figure out this puzzle.
find out|öğrenmek, ortaya çıkarmak|How did you find out?
work out|çözmek, yoluna girmek, spor yapmak|Things will work out.
point out|dikkat çekmek, belirtmek|Let me point out one thing.
turn out|sonuçlanmak, ortaya çıkmak|How did the cake turn out?
turn down|reddetmek, kısmak|Why did you turn down the offer?
turn up|çıkagelmek, sesini açmak|He might turn up late.
turn on|açmak, çalıştırmak|Please turn on the light.
turn off|kapatmak|Remember to turn off the stove.
pick up|alıp götürmek, yerden almak|Can you pick up the kids?
bring up|konuyu açmak, yetiştirmek|Please don't bring up the past.
bring back|geri getirmek|These photos bring back memories.
break down|bozulmak, çökmek|Cars can break down in winter.
break up|ayrılmak, dağılmak|Why did they break up?
break into|zorla girmek|Someone tried to break into our house.
show up|ortaya çıkmak, gelmek|Will she show up tonight?
end up|sonunda bir duruma gelmek|We might end up walking home.
wake up|uyanmak|I wake up at six.
grow up|büyümek|Where did you grow up?
get up|kalkmak|I get up early.
get over|atlatmak, üstesinden gelmek|It takes time to get over a loss.
get back|geri dönmek|When will you get back?
get out of|içinden çıkmak, kaçınmak|Get out of the car.
get in touch with|iletişime geçmek|I'll get in touch with your teacher.
go on|devam etmek, olup bitmek|The show must go on.
go ahead|devam etmek, buyurmak|Go ahead and ask.
go through|yaşamak, gözden geçirmek|Let's go through the details.
go out|dışarı çıkmak, sönmek|We rarely go out on Mondays.
go away|uzaklaşmak, geçmek|The pain will go away.
come across|rastlamak|Did you come across my keys?
come back|geri gelmek|Please come back soon.
come on|hadi, yapma|Come on, we're late!
come in|içeri girmek|May I come in?
come over|uğramak|Can you come over tonight?
run into|tesadüfen karşılaşmak, çarpmak|Did you run into anyone you know?
run away|kaçmak|Don't run away from your problems.
look after|bakmak, ilgilenmek|Can you look after my cat?
look for|aramak|Let's look for a quieter place.
look into|araştırmak|I'll look into the problem.
look up|araştırıp bulmak, yukarı bakmak|Look up the word in a dictionary.
look out|dikkat etmek|Look out for bikes.
look like|benzemek|You look like your mother.
put off|ertelemek, soğutmak|Don't put off your visit.
put on|giymek, takmak|Put on your coat.
put away|yerine kaldırmak|Please put away your toys.
take off|çıkarmak, havalanmak|The plane will take off soon.
take over|devralmak|Can you take over tomorrow?
take out|dışarı çıkarmak|Please take out the trash.
take back|geri almak|I take back what I said.
take place|gerçekleşmek|The race will take place in June.
make sure|emin olmak|Make sure the door is locked.
make sense|mantıklı gelmek|Does that make sense?
make up|uydurmak, barışmak|Don't make up excuses.
make it|başarmak, yetişmek|Can you make it by noon?
make fun of|alay etmek|Don't make fun of him.
pay attention to|dikkat etmek|Pay attention to the signs.
deal with|başa çıkmak, ilgilenmek|I'll deal with this later.
agree with|aynı fikirde olmak|I agree with you.
count on|güvenmek|You can count on me.
depend on|bağlı olmak, güvenmek|We depend on each other.
believe in|inanmak|I believe in you.
care about|önemsemek|I care about your opinion.
think of|aklına gelmek, düşünmek|Can you think of an example?
feel like|canı istemek, gibi hissetmek|I feel like going home.
leave alone|rahat bırakmak|There are some things you should leave alone.
let down|hayal kırıklığına uğratmak|I won't let down my team.
call off|iptal etmek|They had to call off the match.
calm down|sakinleşmek|Take a breath and calm down.
watch out|dikkat etmek|Watch out for ice.
check out|göz atmak, çıkış yapmak|Check out this book.
set up|kurmak, ayarlamak|Let's set up a meeting.
move on|yoluna devam etmek|It's time to move on.
pass away|vefat etmek|Did his father pass away?
fall apart|dağılmak|The box might fall apart.
fall in love|âşık olmak|You might fall in love with this city.
stay away from|uzak durmak|Stay away from the edge.
by the way|bu arada|By the way, how is your sister?
as soon as|olur olmaz|Call me as soon as you arrive.
as long as|olduğu sürece|You can stay as long as you like.
as far as I know|bildiğim kadarıyla|As far as I know, she's fine.
as if|sanki|He acts as if he owns the place.
even though|olmasına rağmen|We went out even though it was cold.
in spite of|rağmen|We won in spite of the rain.
instead of|yerine|I'll walk instead of driving.
because of|yüzünden, nedeniyle|We stayed home because of the storm.
in case|olur diye, ihtimaline karşı|Take a coat in case it gets cold.
in fact|aslında|In fact, I was there.
at all|hiç, hiçbir şekilde|It doesn't hurt at all.
at least|en azından|At least we tried.
at first|ilk başta|At first I was afraid.
all of a sudden|birdenbire|All of a sudden, the lights went out.
once in a while|arada bir|We talk once in a while.
on purpose|bilerek|Did you do that on purpose?
out of the blue|hiç beklenmedik bir anda|She called out of the blue.
no matter what|ne olursa olsun|I'll help you no matter what.
of course|elbette|Of course I remember you.
right away|hemen|I'll be there right away.
so far|şimdiye kadar|So far everything is fine.
after all|ne de olsa|He's just a kid after all.
in the end|sonunda|In the end we agreed.
on the other hand|öte yandan|On the other hand, we could wait.
used to|eskiden yapardı|I used to live here.
had better|yapsa iyi olur|You had better hurry.
would rather|tercih etmek|I would rather stay here.
supposed to|yapması beklenmek|We're supposed to leave now.
about to|yapmak üzere|I'm about to leave.
a piece of cake|çok kolay iş|The test was a piece of cake.
under the weather|keyifsiz, hafif hasta|I feel under the weather.
break the ice|ortamı yumuşatmak|I told a joke to break the ice.
spill the beans|sırrı ağzından kaçırmak|Please don't spill the beans.
hit the road|yola çıkmak|Let's hit the road.
hang in there|dayan, pes etme|Hang in there, it's almost over.
never mind|boş ver|Never mind, I found it.
no way|asla, imkânsız|There's no way we can lose.
a lot of|çok sayıda, bol miktarda|I have a lot of questions.`.split('\n').map(row=>{
 const [name,t,e]=row.split('|'),w=name.toLowerCase()
 return [w,{w,t,e}]
}))

const separable=new Set('put off|put on|put away|take off|take out|take back|turn down|turn off|turn on|turn up|pick up|figure out|work out|point out|give up|give away|bring back|bring up|hold back|hold up|look up|make up|check out|set up|calm down|let down|call off|wake up|leave alone'.split('|'))
const phraseRoots=new Set('hold put come get look run take keep catch make go stand cut drop back give hang figure find work point turn pick bring break show end wake grow deal agree count depend believe care think feel leave let call calm watch check set move pass fall stay hit spill'.split(' '))
function detectPhrases(line){
 const hits=new Map()
 for(const piece of norm(line).split(/[^A-Za-z' -]+| - |--/)){
  const tokens=piece.match(/[a-z]+(?:['-][a-z]+)*/ig)||[],words=tokens.map(x=>x.toLowerCase())
  for(let i=0;i<words.length;i++){
   const head=words[i],forms=[head,...stems(head).filter(w=>phraseRoots.has(w))]
   let hit
   for(let len=Math.min(5,words.length-i);len>=2&&!hit;len--){
    const tail=words.slice(i+1,i+len)
    for(const form of forms){
     const key=[form,...tail].join(' '),split=form+' '+tail[1]
     if(phraseBook.has(key))hit=key
     else if(len===3&&/^(me|you|it|him|her|us|them)$/.test(tail[0])&&separable.has(split))hit=split
     if(!hit)continue
     if(hit==='used to'&&/^(am|is|are|was|were|get|got|getting|be|been)$/.test(words[i-1])){hit='';continue}
     const seen=tokens.slice(i,i+len).join(' ')
     const negative=hit==='hold with'&&/^(don't|doesn't|didn't|wouldn't|not|never)$/.test(words[i-1])
     if(!hits.has(hit))hits.set(hit,{key:hit,seen,negative:negative?tokens[i-1]+' '+seen:''})
     i+=len-1
     break
    }
   }
  }
 }
 return [...hits.values()]
}
function phrasePanel(line){
 const hits=detectPhrases(line)
 if(!hits.length)return ''
 return '<section class="phrases"><small>Yerel sözlük · Kalıplar</small>'+hits.map(({key,seen,negative})=>B('phrase:'+key,'<strong>'+esc(negative||seen)+'</strong><span>'+esc(negative?'tasvip etmemek, hoş görmemek':phraseBook.get(key).t)+'</span>'+icon('next'))).join('')+'</section>'
}
function openPhrase(key){
 const entry=phraseBook.get(key)
 if(!entry)return
 const hit=detectPhrases(source).find(h=>h.key===key)
 detail({...entry,n:0,...find(key)},hit?.negative||hit?.seen)
}
function phraseNote(w,seen){
 const entry=phraseBook.get(w)
 if(!entry)return ''
 const usage=seen&&seen.toLowerCase()!==w?'<small>Metindeki biçimi · '+esc(seen)+'</small>':''
 const note=w==='hold with'?"Genellikle olumsuz kullanılır. “I don’t hold with shouting at children” cümlesi “Çocuklara bağırmayı doğru bulmuyorum” demektir.":''
 return usage+(note?'<p class="muted">'+note+'</p>':'')
}
function detail(c,seen=''){
 current={...c}
 let list=own(pairs,c.w)||[]
 sheet(find(c.w)?'Kelimelerim':c.w.includes(' ')?'Yeni kalıp':'Yeni kelime',`<div class="pair"><div class="big ${c.w.includes(' ')?'phraseTitle':''}">${esc(c.w)}</div>${speak(c.w)}</div>${phraseNote(c.w,seen)}<form id="edit" class="stack">
 <label>Türkçe anlamı<input id="meaning" value="${esc(c.t)}" placeholder="Anlam henüz bulunamadı"></label>
 ${list.length>1?'<div class="tokens meanings">'+list.map(([t],i)=>B('sense:'+i,esc(t))).join('')+'</div>':''}
 <section class="sentence"><small>İngilizce örnek cümle</small><p id="sentence" lang="en"></p><div id="credit"></div></section>
 ${c.contextual?'':B('refresh','Anlamı ve örneği yenile','link')}
 ${listChoices(c)}<small role="alert" id="error"></small><button class="btn primary">Kaydet</button>${find(c.w)?B('delete',c.w.includes(' ')?'Kalıbı sil':'Kelimeyi sil','link'):''}</form>`)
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
 let result=phraseBook.has(current.w)?{...phraseBook.get(current.w),credit:null}:await resolveWord(current.w)
 if(!modal.open||id!==request||!b.isConnected)return
 if(result.t)current.t=$('#meaning').value=result.t
 if(result.e){current.e=result.e;current.credit=result.credit}
 paintSentence();b.disabled=false;b.textContent='Anlamı ve örneği yenile'
}
const json=async u=>{
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),u.startsWith('https://openlibrary.org/')?12000:u.startsWith('https:')?4500:15000)
 try{const r=await fetch(u,{signal:ctl.signal});return r.ok?await r.json():{}}catch{return {}}finally{clearTimeout(timer)}
}
const db=Promise.all(['meanings6','sentences6','dict','examples'].map(k=>json(k+'.json')))
let source=''
async function lookup(w){
 const existing=find(w)
 if(phraseBook.has(w))return openPhrase(w)
 if(existing?.t&&existing.e)return detail(existing)
 sheet(esc(w),'<p>Aranıyor…</p>');let id=request
 let c=await resolveWord(w)
 if(modal.open&&request===id)detail({...existing,...c,t:existing?.t||c.t,e:existing?.e||c.e,n:existing?.n||0})
}
function scan(msg='',words=[]){
 sheet('Kelime yakala',`<div class="stack">${B('scan',icon('camera')+'Canlı tara','btn primary')}${B('camera','Fotoğraf çek','btn')}${B('gallery','Galeriden seç','btn')}</div><p>${esc(msg)}</p>${ContextAI.panel()}${words.length?phrasePanel(source):''}<div class="tokens">${words.map(w=>B('lookup:'+w,esc(w))).join('')}</div><form id="search" class="pair"><input id="query" placeholder="Kelime, kalıp veya cümle" aria-label="İngilizce metin" maxlength="1200" required autocapitalize="none"><button class="pill">Çevir</button></form><small class="note">Fotoğrafın cihazında kalır. ${data.online?'Eksik sonuçlar için yalnızca seçtiğin kelime MyMemory veya DictionaryAPI’ye gönderilir.':'Çevrimiçi arama kapalı.'}</small>`)
 if(words.length)ContextAI.observe(source)
 $('#search').onsubmit=e=>{
  e.preventDefault()
  source=norm($('#query').value)
  const w=source.toLowerCase()
  if(phraseBook.has(w)&&!ContextAI.active())return openPhrase(w)
  const tokens=w.match(/[a-z]+(?:['-][a-z]+)*/g)||[]
  if(tokens.length===1)return lookup(tokens[0])
  scan(!tokens.length?'İngilizce metin yaz.':'Bir kalıp veya kelime seç.',[...new Set(tokens)])
  $('#query').value=source
 }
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
 sheet((round.pool?esc(labelOf(shelf()))+' / ':'')+games[i]+' '+(index+1)+'/'+queue.length,`<div class="quiz">${i===0?esc(c.w):i===1?esc(c.e).replace(new RegExp('\\b'+c.w+'\\b','ig'),'_____'):B('listen',icon('sound')+'Tekrar dinle','pill')+'<small id="audioHelp"></small>'}</div><section id="answers">${i===2||options.length===1?'<form class="stack" id="guess"><input aria-label="Tahminin" placeholder="Cevabını yaz" autocomplete="off" spellcheck="false" required><button class="btn primary">Kontrol et</button></form>':'<div class="stack">'+options.map((v,j)=>B('answer:'+j,esc(v),'btn')).join('')+'</div>'}</section>`)
 if($('#guess')){if(i===2&&!sound(c.w))$('#audioHelp').textContent=c.t;$('#guess').onsubmit=e=>{e.preventDefault();answer($('#guess input').value.trim().toLowerCase())}}
}
function answer(v){
 if(round.done)return;round.done=true
 let c=round.card,ok=round.i?norm(v)===c.w:c.t.split(/[,;/]/).concat(c.t).some(t=>v.toLocaleLowerCase('tr')===t.trim().toLocaleLowerCase('tr'))
 if(ok){round.score++;data.days[day()]=(data.days[day()]||0)+1}
 if(find(c.w))c.n=ok?c.n+1:0
 save();round.index++
 $('#answers').innerHTML=`<h2 class="${ok?'ok':'bad'}">${ok?'Doğru!':'Yanlış cevap'}</h2><p>${esc(c.w)} — ${esc(c.t)}</p><p>${example(c)}</p>${creditLink(c)}${B('next',round.index===round.queue.length?'Sonucu gör':'Devam','btn primary')}`
}
function settings(){
 sheet('Ayarlar',`${accountPanel()}<label class="pair"><input type="checkbox" style="width:22px;height:22px" ${data.online?'checked':''}>Çevrimiçi sözlük desteği</label><p class="muted">Yerel sözlükte eksik sonuç varsa seçtiğin kelime MyMemory veya DictionaryAPI’ye gönderilir. Fotoğraflar gönderilmez. Oturum kapalıyken kayıtlar yalnızca cihazda tutulur.</p><h3>Gemini</h3><p class="muted">Taramada “Gemini ile analiz et”e dokun. Otomatik analiz bu sekmede geçerlidir. <a href="https://ai.google.dev/gemini-api/terms" target="_blank" rel="noopener">Google koşulları</a></p>${B('demoAI','Örnek cümleyle bağlantıyı dene','link')}<p id="demoAI" role="status"></p><h3>Kare 10</h3>${B('version','Güncellemeleri kontrol et','btn note')}<h3>Telefona kur</h3><p>iPhone’da Safari’nin Paylaş menüsünden, Android’de Chrome menüsünden Ana Ekrana Ekle’yi seç.</p><small>FreeDict / Tatoeba / <a href="README.md" target="_blank" rel="noopener">Kaynaklar ve lisanslar</a></small>`)
 $('dialog input').onchange=e=>{data.online=e.target.checked;save()}
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-a]');if(!b)return
 let [a,v]=b.dataset.a.split(':')
 switch(a){
 case 'home':case 'book':case 'play':case 'stats':show(a);scrollTo(0,0);break
 case 'close':modal.close();break
 case 'settings':settings();break
 case 'google':case 'export':case 'exportGuest':case 'logout':case 'moveGuest':case 'sync':case 'import':case 'confirmImport':case 'retryGoogle':accountAction(a);break
 case 'version':checkVersion(b);break
 case 'scan':live();break
 case 'manual':scan();break
 default:listAction(a,v);break
 case 'camera':case 'gallery':$('#'+a).click();break
 case 'read':read();break
 case 'ai':ContextAI.toggle();break
 case 'demoAI':ContextAI.demo(b);break
 case 'context':ContextAI.open(Number(v));break
 case 'retryAI':ContextAI.retry();break
 case 'phrase':openPhrase(v);break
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
modal.onclose=()=>{if(!modal.open){ContextAI.clear();stopLive();draft=null;request++;crop=null;modal.innerHTML='';show(page)}}
show()
initCloud()
let pendingUpdate=false
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 const previous=navigator.serviceWorker.controller
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(!previous)return
  if(modal.open)pendingUpdate=true
  else location.reload()
 })
 modal.addEventListener('close',()=>{if(pendingUpdate)location.reload()})
 navigator.serviceWorker.register('./sw.js?release=10',{updateViaCache:'none'}).then(reg=>{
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
  if(v!=='10'){location.replace(url);return}
  button.textContent='Kare 10 güncel'
 }catch{button.textContent='Bağlantını kontrol et ve tekrar dene'}
 button.disabled=false
}










