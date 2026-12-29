'use strict'
const Backup=(()=>{
 const key=/^[a-zA-Z0-9_-]{1,100}$/
 const number=n=>Number.isSafeInteger(n)&&n>=0
 function check(x){
  if(!x||!Array.isArray(x.cards)||!Array.isArray(x.lists)||!number(x.start)||typeof x.days!=='object'||!x.days||Array.isArray(x.days))throw Error('format')
  for(const [k,n] of Object.entries(x.days))if(!/^\d{1,7}$/.test(k)||!number(n))throw Error('day')
  for(const l of x.lists)if(typeof l.id!=='string'||!key.test(l.id)||typeof l.title!=='string'||typeof l.type!=='string'||(l.imdb&&!/^tt\d+$/.test(l.imdb)))throw Error('list')
  for(const l of x.lists){
   if(l.parentId!==undefined&&(typeof l.parentId!=='string'||!key.test(l.parentId)||l.parentId===l.id||!number(l.season)||!l.season||l.season>999))throw Error('season')
   if(l.coverId!=null&&!number(l.coverId)||l.isbn!=null&&!/^\d{13}$/.test(l.isbn)||l.author!=null&&typeof l.author!=='string')throw Error('book')
  }
  for(const c of x.cards){
   if(typeof c.w!=='string'||!/^[a-z]+(?:[-'][a-z]+)*(?: [a-z]+(?:[-'][a-z]+)*){0,11}$/.test(c.w)||typeof c.t!=='string'||typeof c.e!=='string'||!number(c.n))throw Error('word')
   if(c.ids&&(!Array.isArray(c.ids)||!c.ids.every(id=>typeof id==='string'&&key.test(id))))throw Error('ids')
   if(c.credit&&(!Array.isArray(c.credit)||c.credit.length!==2||c.credit.some(s=>typeof s!=='string')))throw Error('credit')
  }
  return x
 }
 function blank(){return {cards:[],lists:[],days:{},start:day(),online:true}}
 function merge(local,remote,base=blank(),adding=false){
  check(local);check(remote);check(base)
  const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
  function combine(group,field){
   const map=d=>new Map(d[group].map(c=>[c[field],c]))
   const l=map(local),r=map(remote),old=map(base)
   const rows=[]
   for(const k of new Set([...l.keys(),...r.keys()])){
    const a=l.get(k),b=r.get(k),before=old.get(k)
    if(!adding&&eq(a,before)){if(b)rows.push(b);continue}
    if(!adding&&eq(b,before)){if(a)rows.push(a);continue}
    if(!a||!b){rows.push(a||b);continue}
    const out={...b,...a}
    if(group==='cards'){
     out.ids=[...new Set([...(a.ids||[]),...(b.ids||[])])]
     out.n=adding?Math.max(a.n,b.n):a.n===before?.n?b.n:a.n
     if(!a.t)out.t=b.t
     if(!a.e){out.e=b.e;out.credit=b.credit||null}
    }else out.seen=adding?!!(a.seen||b.seen):a.seen===before?.seen?b.seen:a.seen
    rows.push(out)
   }
   return rows
  }
  const lists=combine('lists','id'),cards=combine('cards','w')
  const ids=new Set(lists.map(l=>l.id))
  const days={...remote.days}
  for(const [k,n] of Object.entries(local.days))days[k]=Math.max(n,days[k]||0)
  return {...local,lists,cards:cards.map(c=>({...c,ids:(c.ids||[]).filter(id=>ids.has(id))})),days,start:Math.min(local.start,remote.start)}
 }
 function download(d){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'kare-1',data:d})],{type:'application/json'}))
  a.download='Kare-'+new Date().toISOString().slice(0,10)+'.json'
  document.body.append(a);a.click();a.remove()
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }
 return {check,blank,merge,download}
})()



