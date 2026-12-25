const el=id=>document.getElementById(id)
const splash=el('intro')
const nav=document.querySelector('nav')
function toggleMenu(open){
 nav.classList.toggle('open',open)
 el('toggle').setAttribute('aria-expanded',open)
 el('toggle').textContent=open?'Tutup ×':'Menu ☰'
}
el('toggle').onclick=()=>toggleMenu(!nav.classList.contains('open'))
nav.onclick=()=>toggleMenu(false)
document.onkeydown=e=>{if(e.key==='Escape')toggleMenu(false)}
const chat=name=>'<a target="_blank" rel="noopener" href="https://wa.me/628127841824?text='+encodeURIComponent('Halo Deozanka Catering, saya ingin menanyakan ketersediaan '+name+' untuk acara saya.')+'">Tanya via WhatsApp ↗</a>'
const prices=[37000,42000,47000,52000]
prices.forEach((price,i)=>{
 const name='Platinum '+'ABCD'[i]
 const foods=['Nasi putih',i>=2&&'Nasi minyak','Masakan ayam',i>0&&'Masakan daging','Masakan ikan',i===3&&'Lauk pendamping','Sayuran',i>=2?'Sop atau soto':'Sop','Kerupuk','Buah','Sambal','Air mineral']
 el('cards').innerHTML+='<article><h3>'+name+'</h3>Rp'+price.toLocaleString('id-ID')+' / porsi<p>'+foods.filter(Boolean).join('<br>')+'</p>'+chat('paket '+name)+'</article>'
})
const options={
'Sop & soto':'Sop bakso, sop telur puyuh, sop ayam jamur, sop kimlo, soto ayam',
'Ayam':'Ayam goreng lada hitam, ayam panggang, ayam rica-rica, ayam goreng telur, ayam kecap',
'Daging':'Sapi lada hitam, rendang, malbi, dendeng basah',
'Ikan':'Sate ikan kukus, ikan asam manis, ikan bumbu kuning, ikan rica-rica, ikan pentul',
'Sayur':'Capcay, gado-gado, sayur buncis, asinan Jakarta, buncis Singapur',
'Sambal':'Sambal cungkediro, sambal tumis, sambal nanas, sambal bajak'}
for(const [title,list] of Object.entries(options))el('choices').innerHTML+='<details><summary>'+title+'</summary><p>'+list+'</p></details>'
const names=['Kue 8 Jam','Lapis Legit','Lapis Kojo','Maksuba Kojo','Maksuba','Engkak Ketan','Daging Rendang','Daging Malbi','Ayam Opor','Ragit','Lontong Sayur','Pempek Telur','Tekwan']
const groups=['Semua','Kue basah','Lauk','Sarapan & snack']
function filter(group){
 el('products').innerHTML=''
 Array.from(el('filters').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===group))
 names.forEach((name,i)=>{
 if(group&&group!==(i<6?1:i<9?2:3))return
 const cost=i<6?'Rp230.000 / loyang<br>Rp120.000 / ½ loyang':i<8?'Rp300.000 / kg':i===8?'Rp10.000 / potong<br>Minimal 10 potong':'Rp'+(i===9?15:17)+'.000 / porsi<br>Minimal 50 porsi'
 el('products').innerHTML+='<article><img loading="lazy" src="'+i+'.webp" alt="'+name+'"><h3>'+name+'</h3>'+cost+chat(name)+'</article>'
 })
}
groups.forEach((g,i)=>{
 let b=document.createElement('button')
 b.textContent=g;b.onclick=()=>filter(i);el('filters').append(b)
})
filter(0)
const modal=document.querySelector('dialog')
modal.onclick=()=>modal.close()
;['Kue dalam loyang','Ragit dalam tampah','Meja Deozanka','Penyajian nasi','Prasmanan acara'].forEach((name,i)=>{
 let b=document.createElement('button')
 b.innerHTML='<img loading="lazy" src="'+(i+13)+'.webp" alt="'+name+'">'
 b.onclick=()=>{modal.querySelector('img').src=b.firstChild.src;modal.querySelector('img').alt=name;modal.showModal()}
 el('photos').append(b)
})

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const cover=splash.querySelector('img')

let finish, finger, autoEnter
function ready(){splash.classList.add('ready')}
cover.addEventListener('load',ready)
if(cover.complete)ready()
function enter(){
 if(!document.body.classList.contains('opening'))return

 clearTimeout(autoEnter)
 document.body.classList.remove('opening')
 document.body.classList.add('entered')
 document.querySelector('main').inert=false
 document.querySelector('header').inert=false
 finish=setTimeout(()=>{splash.hidden=true},reduced.matches?0:1550)
}
function start(){
 clearTimeout(finish)

 window.scrollTo({top:0,behavior:'instant'})
 document.body.classList.remove('entered')
 document.body.classList.add('opening')
 document.querySelector('main').inert=true
 document.querySelector('header').inert=true
 splash.hidden=false
 splash.focus({preventScroll:true})
 clearTimeout(autoEnter)
 autoEnter=setTimeout(enter,reduced.matches?1200:4300)

}
el('repeat').onclick=start
splash.onclick=enter
document.addEventListener('keydown',e=>{if(e.key==='Escape')enter()})
splash.addEventListener('wheel',e=>{if(e.deltaY>3)enter()},{passive:true})
splash.addEventListener('touchstart',e=>{finger=e.touches[0].clientY},{passive:true})
splash.addEventListener('touchend',e=>{if(finger-e.changedTouches[0].clientY>28)enter()},{passive:true})
splash.addEventListener('keydown',e=>{if(['ArrowDown','PageDown'].includes(e.key))enter()})
start()
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const item of entries)if(item.isIntersecting){
   item.target.classList.add('revealed')
   observer.unobserve(item.target)
  }
 },{threshold:0.05})
 document.querySelectorAll('.story>*, .story details, section:not(#cerita) h2,#cards article,#photos button,footer h2,#choices details').forEach((node,i)=>{
  node.classList.add('wait')
  node.style.setProperty('--delay',i%4*85+'ms')
  observer.observe(node)
 })
}
const scenes=[...document.querySelectorAll('.scenes img')]
let current=0
function changeScene(n){
 current=(current+n+scenes.length)%scenes.length
 scenes.forEach((photo,i)=>photo.classList.toggle('active',i===current))
 el('count').textContent='0'+(current+1)
 document.querySelector('.track').style.setProperty('--pos',current*100+'%')
}
document.querySelectorAll('.steps button').forEach((button,i)=>button.onclick=()=>changeScene(i?1:-1))
function headerTone(){document.querySelector('header').classList.toggle('solid',scrollY>45)}
addEventListener('scroll',headerTone,{passive:true})
headerTone()

if(!reduced.matches){
 const particles=splash.querySelector('.sparks')
 for(let i=0;i<32;i++){
  const point=document.createElement('i')
  point.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*8+'s;animation-duration:'+(4+Math.random()*4)+'s'
  particles.append(point)
 }
 let n=0
 for(const line of document.querySelectorAll('h1>span,h1>em')){
  const words=line.textContent.split(' ')
  line.textContent=''
  for(const word of words){
   const mask=document.createElement('span'),ink=document.createElement('span')
   mask.className='word'
   ink.textContent=word
   ink.style.animationDelay=(.65+.17*n++)+'s'
   mask.append(ink)
   line.append(mask,' ')
  }
 }
 const hero=el('cerita'),background=hero.querySelector('.scenes')
 let queued=false
 addEventListener('scroll',()=>{
  if(queued)return
  queued=true
  requestAnimationFrame(()=>{
   queued=false
   background.style.translate='0 '+Math.min(scrollY*.18,hero.offsetHeight*.18)+'px'
  })
 },{passive:true})
 const revealFood=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entry.target.classList.add('served')
   revealFood.unobserve(entry.target)
  }
 },{threshold:.08})
 function watchFood(){
  revealFood.disconnect()
  document.querySelectorAll('#products article').forEach((item,i)=>{
   item.style.setProperty('--course',i%3*110+'ms')
   item.classList.add('dish')
   revealFood.observe(item)
  })
 }
 new MutationObserver(watchFood).observe(el('products'),{childList:true})
 watchFood()
}
