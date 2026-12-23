
(()=>{
const q=s=>document.querySelector(s), menu=q('#menu'), links=q('#links'),mast=q('#mast'),vista=q('#vista'),intro=q('#intro'),canvas=q('#embers'),ctx=canvas.getContext('2d')

function toggle(open){links.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!links.classList.contains('open'))
mast.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function clock(){q('.clock time').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'Asia/Manila',hour:'2-digit',minute:'2-digit'})}
clock();setInterval(clock,10000)
const dots=Array.from({length:68},()=>[Math.random(),Math.random(),Math.random()*6,Math.random()*1.8+.4])
let x=0,y=0,X=0,Y=0
function size(){canvas.width=q('#shore').clientWidth;canvas.height=q('#shore').clientHeight}
size();addEventListener('resize',size)
addEventListener('pointermove',e=>{x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5})
let model
if(new URLSearchParams(location.search).has('still'))reduceMotion=true
try{
 if(sessionStorage.getItem('coast.recover')==='1'){reduceMotion=true;sessionStorage.removeItem('coast.recover')}
}catch{}
if(!reduceMotion)try{model=lighthouse()}catch(error){console.warn('Using static coast',error)}
 intro.querySelector('.available').textContent='Mariah Fiby Clado   /   Portfolio'
 intro.querySelector('h1').innerHTML='I build worlds<br>people <em>return to.</em>'
 intro.querySelector('.roles').textContent='I work in sales and operations, and build games with my partner at STS Studio.'
if(!model){
 document.body.classList.add('stillMode')
 const ids=['projects','casestudy','services','about','skills','tools','work']
 ids.forEach((name,index)=>{const num=q('#'+name+' .idx');if(num)num.textContent=String(index+3).padStart(2,'0')})
}else{
 model.gl.addEventListener('webglcontextlost',evt=>{
   evt.preventDefault()
   try{sessionStorage.setItem('coast.recover','1');location.reload()}
   catch{const url=new URL(location.href);url.searchParams.set('still','1');location.replace(url)}
 },{once:true})
}
const wingLink=q('#wingLink')
let voyage,shore=q('#shore'),reel,flare,progress=0,dirty=true,base=q('.base'),mark
const clamp=v=>Math.min(1,Math.max(0,v))
function smooth(a,b,v){let k=clamp((v-a)/(b-a));return k*k*(3-2*k)}
if(model){
 voyage=document.createElement('div');voyage.id='voyage';shore.before(voyage);voyage.append(shore)
 document.body.classList.add('cinema')
 base.insertAdjacentHTML('afterbegin','<div id="chapters"><a href="#voyage" aria-label="01 Introduction">01</a><a href="#stats" aria-label="02 Sales and studio">02</a><a href="#projects" aria-label="03 Work">03</a><a href="#casestudy" aria-label="04 Case studies">04</a></div>')
 shore.insertAdjacentHTML('beforeend','<aside id="passage" aria-hidden="true"><small>02 &nbsp; / &nbsp; Sales &amp; studio</small><strong>From conversations<br>to communities.</strong><div><span>$379K<small>Attributed sales</small></span><span>4,000+<small>Discord members</small></span></div></aside><div id="rightNote">Philippines &nbsp; / &nbsp; <time id="localTime"></time></div>')
 document.body.prepend(model.gl)
 shore.insertAdjacentHTML('beforeend','<div id="reel" inert></div>')
 reel=q('#reel')
 reel.append(q('#gallery'))
 q('#projects h2').textContent='Projects & demos'
 q('.more').href='#projects'
 q('.identity').href='#voyage'
 document.body.style.overflowX='clip'
 let tween
 function cancel(){cancelAnimationFrame(tween)}
 for(const name of ['wheel','touchstart','keydown','pointerdown'])addEventListener(name,cancel,{passive:true})
 function go(){
  const end=shore.offsetHeight*4.83
  if(scrollY>40){scrollTo({top:end,behavior:'smooth'});return}
  const start=performance.now(),from=scrollY
  function move(t){
   let k=clamp((t-start)/7400)
   scrollTo({top:from+(end-from)*smooth(0,1,k),behavior:'instant'})
   if(k<1)tween=requestAnimationFrame(move)
  }
  tween=requestAnimationFrame(move)
 }
 document.querySelectorAll('a[href="#projects"]').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault();go()
 }))
 q('#chapters a[href="#stats"]').onclick=e=>{e.preventDefault();scrollTo({top:shore.offsetHeight*4.83*.205,behavior:'smooth'})}
 function resize(){size();model.resize(canvas.width,canvas.height);dirty=true}
 resize();addEventListener('resize',resize)
}
let actual=0,previous=0,travel=0,track=0,station=0,slideTo=0
function scrollScene(){
 mast.classList.toggle('down',scrollY>50)
 if(!model)return
 progress=clamp(scrollY/(shore.offsetHeight*4.83));slideTo=3*clamp((scrollY/shore.offsetHeight-4.83)/2.46)
 const bottom=voyage.offsetHeight-shore.offsetHeight*1.02
 track=clamp((scrollY-bottom)/Math.max(1,document.documentElement.scrollHeight-innerHeight-bottom))
}
scrollScene();addEventListener('scroll',scrollScene,{passive:true})
function draw(t){
 requestAnimationFrame(draw)
 if(!model||document.hidden)return
 const dt=Math.min(360,t-previous)
 const idle=progress===actual&&station===slideTo&&Math.abs(track-travel)<.001
 if(dt<(idle&&innerWidth<850?30:14))return
 previous=t
 X+=(x-X)*.06;Y+=(y-Y)*.06
 actual+=(progress-actual)*(1-Math.exp(-dt*.014))
 if(Math.abs(progress-actual)<.0003)actual=progress
 const p=actual,show=smooth(.897,.992,p),hide=smooth(.001,.073,p)
 travel+=(track-travel)*(1-Math.exp(-dt*.012));if(actual<.999||travel<.0001)travel=0
 station+=(slideTo-station)*(1-Math.exp(-dt*.014))
 if(Math.abs(slideTo-station)<.001)station=slideTo
 if(Math.round(station)!==i){i=Math.round(station);updateGallery()}
 model.render(canvas.width,canvas.height,p,t*.001,X,Y,travel,station)
 mast.classList.toggle('flight',p>.011&&p<.97)
 reel.inert=p<.95
 intro.inert=base.inert=p>.14;wingLink.hidden=p>.018
 reel.style.pointerEvents=p<.95?'none':'auto'
 reel.style.opacity=show
 reel.style.transform='translate3d('+(1-show)*9+'%,0,0)'
 intro.style.transform='translate3d('+(-hide*18)+'%,0,0)'
 q('#passage').style.opacity=smooth(.155,.193,p)*(1-smooth(.27,.324,p));q('#passage').style.transform='translateY('+(p-.22)*-60+'px)';q('#rightNote').style.opacity=base.style.opacity=intro.style.opacity=1-hide
 shore.style.setProperty('--veil',1-hide)
}
if(!reduceMotion)requestAnimationFrame(draw)
document.body.append(q('.sound'));
(()=>{
 const button=document.querySelector('.sound')
 if(!button||button.dataset.ready)return
 button.dataset.ready='1'
 const label=button.querySelector('#audioLabel')
 const title=document.createElement('span')
 title.className='scoreTitle';title.setAttribute('aria-hidden','true');button.prepend(title)
 const songs=['Until I Found You','Rewrite the Stars','Cupid','Golden Hour','Save Your Tears','Risk It All']
 const levels=[.101,.081,.082,.12,.106,.094]
 const player=new Audio()
 player.preload='none';player.setAttribute('playsinline','')
 let saved=-1,muted=false,on=false,failures=0,sequence=0,ac,level,source,bed
 function shuffle(first){
  const out=songs.map((_,i)=>i)
  for(let i=out.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[out[i],out[j]]=[out[j],out[i]]
  }
  if(out[0]===first){const i=1+Math.floor(Math.random()*(out.length-1));[out[0],out[i]]=[out[i],out[0]]}
  return out
 }
 const here=new URL(location.href),handoff=here.searchParams.get('score')
 const resume=handoff&&/^([0-5])-(\d{1,6})-([01])$/.exec(handoff)
 if(resume){
  here.searchParams.delete('score')
  try{history.replaceState(history.state,'',here.href)}catch{}
 }
 try{saved=Number(localStorage.getItem('mfc.opening')??-1);muted=localStorage.getItem('mfc.muted')==='yes'}catch{}
 let queue=shuffle(saved),song=resume?Number(resume[1]):queue[0]
 if(resume)muted=resume[3]==='0'
 queue=queue.filter(i=>i!==song)
 function remember(){
  try{localStorage.setItem('mfc.opening',song);localStorage.setItem('mfc.muted',muted?'yes':'no')}catch{}
 }
 remember()
 const songSource=i=>window.portfolioTracks?.[i]||'./audio/'+i+'.mp3'
 function paint(active){
  button.setAttribute('aria-pressed',String(active))
  label.textContent=active?'Sound on':'Sound off'
  button.setAttribute('aria-label',active?'Mute music and ocean':'Play music and ocean')
 }
 function loadSong(){
  title.textContent=songs[song];button.title=songs[song]+' · Violin cover'
  if(level)level.gain.value=levels[song]
  else player.volume=levels[song]
  player.src=songSource(song)
 }
 function mix(){
  if(ac)return
  const Context=window.AudioContext||window.webkitAudioContext
  if(!Context)return
  try{
   ac=new Context()
   level=ac.createGain();level.gain.value=levels[song];level.connect(ac.destination)
   source=ac.createMediaElementSource(player);source.connect(level)
   player.volume=1
   const wave=ac.createBufferSource(),noise=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),data=noise.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   const low=ac.createBiquadFilter(),osc=ac.createOscillator(),amp=ac.createGain()
   low.frequency.value=510;osc.frequency.value=.077;amp.gain.value=.015
   wave.buffer=noise;wave.loop=true
   bed=ac.createGain();bed.gain.value=.027;osc.connect(amp).connect(bed.gain)
   wave.connect(low).connect(bed).connect(ac.destination)
   osc.start();wave.start()
   ac.onstatechange=()=>paint(!muted&&!player.paused&&ac.state==='running')
  }catch{if(!source){ac?.close().catch(()=>{});ac=null;level=null;player.volume=levels[song]}}
 }
 function stop(){
  sequence++;on=false;paint(false);player.pause();ac?.suspend().catch(()=>{})
 }
 function start(){
  if(muted||document.hidden)return
  if(failures>=songs.length){failures=0;loadSong()}
  mix()
  const token=++sequence
  on=true
  if(ac&&ac.state!=='running')ac.resume().catch(()=>{})
  const started=player.play()
  if(started)started.catch(e=>{
   if(token!==sequence)return
   if(e.name==='NotAllowedError'||e.name==='AbortError')stop()
  })
 }
 function next(){
  if(!queue.length)queue=shuffle(song)
  song=queue.shift();loadSong();start()
 }
 player.onplaying=()=>{
  failures=0
  if(muted||document.hidden){stop();return}
  paint(!ac||ac.state==='running')
  title.classList.remove('reveal');void title.offsetWidth;title.classList.add('reveal')
 }
 player.onended=next
 player.onerror=()=>{
  if(muted||!on)return
  if(++failures<songs.length)next()
  else{stop();button.title='Audio unavailable. Try again.'}
 }
 if(resume)player.addEventListener('loadedmetadata',()=>{
  const time=Number(resume[2])/10
  if(time<player.duration-.3)player.currentTime=time
 },{once:true})
 button.addEventListener('click',()=>{
  muted=button.getAttribute('aria-pressed')==='true'
  remember()
  if(muted)stop();else start()
 })
 const unlock=e=>{
  if(!e.isTrusted||button.contains(e.target)||muted)return
  if(!on||player.paused||ac&&ac.state!=='running')start()
 }
 for(const type of ['click','touchend','keydown'])document.addEventListener(type,unlock,{capture:true,passive:true})
 document.addEventListener('visibilitychange',()=>document.hidden?stop():start())
 addEventListener('pagehide',stop)
 addEventListener('pageshow',e=>{if(e.persisted)start()})
 document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href]')
  if(!a)return
  const u=new URL(a.href)
  if(!['pets.mariahfiby.com','mariahfiby.com'].includes(u.hostname)||u.hostname===location.hostname&&!a.matches('#back,#portfolio')||!['/','/index.html'].includes(u.pathname))return
  u.searchParams.set('score',[song,Math.round((player.currentTime||0)*10),muted?0:1].join('-'))
  a.href=u.href
 },true)
 paint(false);loadSong();if(!muted)start()
})()
;
const items=[['Drama Queen','Character animation · 3D pets'],['Roblox Game','Environment design · In development','csStudioWrap'],['Gala Client','Minecraft · Java & Bedrock','csGalaWrap'],['BreezeMC','Community operations · Minecraft','csBreezeWrap']]
let i=0,move=0
const moves=['Diva','Runway','Soar']
function dance(){
 model?.dance(moves[move]);q('#movePet').textContent='Play '+moves[(move+1)%moves.length].toLowerCase()
}
q('#movePet').onclick=()=>{move=(move+1)%moves.length;dance()}
function updateGallery(){
 const [name,role]=items[i]
 if(!model)q('#gallery').style.backgroundImage='url("'+['./stills/diva.png','./stills/waterfront.png','./stills/gala.png','./stills/breeze.png'][i]+'")'
 q('#gallery h3').textContent=name
 q('#gallery .micro').textContent='0'+(i+1)+' / 04    —    '+role
 q('#story').hidden=i===0;q('#galaLink').hidden=i!==2
 q('#explorePets').hidden=i!==0
 q('#movePet').hidden=i!==0||!model
 if(!reduceMotion&&model){const caption=q('#gallery h3');caption.animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:480,easing:'ease-out'})}
}
function change(n){
 if(!model){i=n;updateGallery();return}
 scrollTo({top:(4.83+n*.82)*shore.offsetHeight,behavior:'smooth'})
}
q('#prev').onclick=()=>change((i+3)%4)
q('#next').onclick=()=>change((i+1)%4)
q('#story').onclick=()=>{
 const b=q('[aria-controls="'+items[i][2]+'"]')
 if(model){
 const row=b.closest('.indexRow'),button=row.querySelector('.lineTrigger')
 if(!row.classList.contains('isOpen'))button.click()
 button.focus({preventScroll:true});row.scrollIntoView({block:'start'});return
 }
 if(b.getAttribute('aria-expanded')!=='true')b.click()
 b.focus({preventScroll:true});b.scrollIntoView({block:'center'})
}
updateGallery()
function editorial(){
 const qa=(s,el=document)=>Array.from(el.querySelectorAll(s))
 const closeAll=()=>{document.querySelectorAll('.indexRow.isOpen').forEach(el=>{el.classList.remove('isOpen');el.querySelector('.lineTrigger').setAttribute('aria-expanded','false')})}
 function fold(el,label,caption,kind){
  const row=document.createElement('div')
  row.className='indexRow '+kind
  const trigger=document.createElement('button')
  trigger.className='lineTrigger'
  trigger.innerHTML='<span>'+label+'</span><small>'+caption+'</small><b aria-hidden="true">+</b>'
  if(kind==='portfolioLine'){
   const num=document.createElement('i')
   num.textContent=String(el.closest('section').querySelectorAll('.indexRow').length+1).padStart(2,'0')
   num.setAttribute('aria-hidden','true');trigger.prepend(num)
  }
  trigger.setAttribute('aria-expanded','false')
  el.before(row);row.append(trigger,el)
  trigger.onclick=()=>{
    const expand=!row.classList.contains('isOpen')
    closeAll()
    if(expand){
     row.classList.add('isOpen');trigger.setAttribute('aria-expanded','true')
     const toggle=el.querySelector('.demo-toggle')
     if(toggle&&toggle.getAttribute('aria-expanded')!=='true')toggle.click()
     requestAnimationFrame(()=>{if(row.getBoundingClientRect().bottom>innerHeight||row.getBoundingClientRect().top<88)row.scrollIntoView({block:'start',behavior:'smooth'})})
    }
  }
 }
 qa('.project-card').forEach((el,j)=>{
  const title=['STS Studio','STS Studio CRM','Bridgepoint','Game builds & scripts','Salary tracker','Social Medias','Building STS Studio from scratch','Gala Client · Minecraft Java &amp; Bedrock','How I closed $379K in sales','Running a community of 4,000+ players'][j]||el.querySelector('h3').textContent
  fold(el,title,['Studio','Web app','Web app','Game design','Web app','TikTok & Instagram','Studio','Product','Sales','Community'][j]||'','portfolioLine')
 })
 qa('.svc-card').forEach(el=>fold(el,el.querySelector('h3').textContent,'','skillLine'))
 qa('.work-item').forEach(el=>fold(el,el.querySelector('h3').textContent,el.querySelector('.when').textContent,'jobLine'))

 q('#projects h2').textContent='Projects & demos'
 q('#casestudy h2').textContent='Case studies'
 q('#services h2').textContent='What I do'
 q('#about h2').textContent='About me'
 q('#work h2').textContent='Experience'
 const nums=['03','04','05','06','07','08','09']
 const ids=['projects','casestudy','services','about','skills','tools','work']
 ids.forEach((id,i)=>{
  const section=q('#'+id)
  section.classList.add('coastChapter')
  section.querySelector('.idx').textContent=nums[i]
 })
 const nav=document.createElement('nav')
 nav.id='trail';nav.setAttribute('aria-label','Section navigation')
 ids.forEach((id,i)=>{
  const a=document.createElement('a');a.href='#'+id;a.innerHTML='<i></i>'+nums[i]
  a.setAttribute('aria-label',q('#'+id+' h2').textContent);nav.append(a)
 })
 document.body.append(nav)
 const sections=ids.map(id=>q('#'+id))
 function updateChapter(){
  const at=innerHeight*.48
  const active=sections.findIndex(s=>{const r=s.getBoundingClientRect();return r.top<=at&&r.bottom>=at})
  nav.hidden=active===-1
  sections.forEach((s,i)=>{
   const box=s.getBoundingClientRect()
   const d=Math.min(1,Math.max(0,(box.top-innerHeight*.46)/(innerHeight*.54)))
   s.style.setProperty('--arrival',d)
   nav.children[i].classList.toggle('here',i===active)
  })
 }
 updateChapter();addEventListener('scroll',updateChapter,{passive:true})
 if(window.ResizeObserver)new ResizeObserver(()=>{updateChapter();scrollScene()}).observe(document.body)
}

if(model){
 editorial()
 const jumpTo=location.hash.slice(1)
 if(['tools','skills','about','work','casestudy','services','contact','projects'].includes(jumpTo)){
  let interacted=false
  const cancelJump=()=>{interacted=true}
  for(const k of ['wheel','pointerdown','touchstart','keydown'])addEventListener(k,cancelJump,{passive:true,once:true})
  const restore=()=>{
   if(interacted||location.hash.slice(1)!==jumpTo)return
   if(jumpTo==='contact')scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})
   else document.getElementById(jumpTo)?.scrollIntoView({block:'start',behavior:'instant'})
  }
  requestAnimationFrame(()=>requestAnimationFrame(restore))
  addEventListener('load',()=>document.fonts.ready.then(()=>requestAnimationFrame(restore)),{once:true})
 }
}
})()
