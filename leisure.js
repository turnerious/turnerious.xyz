'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const paths={
 search:'M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
 book:'M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z',
 moon:'M20.8 14A9.2 9.2 0 0 1 10 3.2 9.1 9.1 0 1 0 20.8 14Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.4 1.4m13.2 13.2L20 20M4 20l1.4-1.4M18.6 5.4 20 4',
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',up:'M6 18 18 6M6 6h12v12',
 lab:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15q2-1 5 0t5 0',
 chart:'M3 3v18h18M8 17v-5m5 5V6m5 11V9',range:'M4 5v4m0-2h16m0-2v4M8 5v4M4 15v4m0-2h16m0-2v4m-5-4v4',
 code:'M8 6l-6 6 6 6m8-12 6 6-6 6m-3-14-3 16',
 close:'M5 5l14 14M5 19 19 5',menu:'M3 5h18M3 12h18M3 19h18',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',copy:'M9 9h12v12H9zM5 15H3V3h12v2',
 page:'M4 3h11l5 5v13H4zM15 3v6h5M8 12h8m-8 4h6',
 print:'M6 7V3h12v4M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
}
const ic=k=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const store={get(k,d){try{return JSON.parse(localStorage.getItem('turnerious-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('turnerious-'+k,JSON.stringify(v));return true}catch{return false}}}
const saved=new Set(store.get('daily-favs',[]))
document.documentElement.classList.toggle('dark',store.get('dark',false))
Object.assign(paths,{
 dice:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2M7 7h.6v.6H7zM16 7h.6v.6H16zM7 16h.6v.6H7zM16 16h.6v.6H16zM12 12h.3v.3H12z',
 clock:'M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 8v5l3 2M9 1h6M12 1v3',
 rain:'M5 14a4 4 0 0 1 1-8 6 6 0 0 1 11.5 1A3.5 3.5 0 1 1 19 14M9 13l-2 4m7-4-4 8m7-4-2 4',
 play:'M9 8v8M5 12h8M16 13h.4M18 10h.4M8 5h8q4 0 5 5l1 7q0 5-6 0H8q-6 5-6 0l1-7q1-5 5-5Z',
 list:'M4 4h16v17H4zM8 8l1 1 2-2m-3 7 1 1 2-2M14 8h3m-3 6h3',
 chat:'M5 16Q2 14 2 10a10 8 0 1 1 10 8l-7 3zM8 10h.5M12 10h.5M16 10h.5',
 mute:'M4 9h4l5-5v16l-5-5H4zM17 9l5 6m0-6-5 6',sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14'
})
const games=[
 ['chess','松间五子棋','黑白对弈 · 人机 / 双人','play','横、竖或斜向，先连成五子的一方获胜。黑棋先行，不设禁手。'],
 ['pairs','花鸟对对碰','翻转卡片 · 记忆配对','play','每次翻开两张，找齐八对相同的图案。试试用更少的步数过关。'],
 ['fox','小狐拾秋','接住落叶 · 30 秒挑战','play','滑动、点击或按左右键移动小狐。红叶加 1 分，金叶加 3 分，松果扣 2 分。']]
const life=[['timer','专注时钟','留一段不被打扰的时间','clock'],['choice','今天选什么','转动轮盘，替选择困难解围','dice'],['tasks','随手清单','写下要做的小事，逐个勾掉','list']]
const qa=[
 ['只有十分钟，能做些什么？','把手机调到静音，喝口水。用两分钟收好桌面上最碍眼的三件东西，剩下八分钟去窗边看看远处。也可以给自己定一个十分钟的小挑战。','timer','定个计时器'],
 ['今晚吃什么？','写下三件事，冰箱里现成的食材、今晚愿意花的时间、最想吃的口味。赶时间可以选番茄鸡蛋面，想吃清爽的可以选时蔬拌饭。还有几道菜拿不准？把候选项放进轮盘。','choice','帮我选一道'],
 ['周末不出远门，怎么玩？','挑一个离家两站的地方，去时走熟路，回来绕一条没走过的街。沿路拍三样同色的东西，用三张照片给今天取一个名字。下雨就留在屋里，下盘棋。','chess','来一盘五子棋'],
 ['朋友来家里，玩点什么？','两个人可以在同一台设备上轮流落子。人多时可以轮流挑战翻牌，记下每人完成八对所用的步数，步数相同就加赛一局。','pairs','开始翻牌'],
 ['出门前总觉得忘了什么？','先按走出家门的路径写一遍。桌边拿手机和证件，玄关取钥匙和雨伞，临出门再回头看一次窗户与电器。把常忘的三样保留在清单里。','tasks','建一张清单'],
 ['事情太多，先做哪一件？','写下今天必须完成的一件事，把它拆成一个五分钟内能开始的动作。比如把“收拾屋子”改成“先清空餐桌”。做完再决定下一件。','tasks','记下第一步'],
 ['想放空一会儿怎么办？','可以先把屏幕调暗，在首页打开听雨，把音量调到舒适的程度。什么也不安排，等下一次想起时间再回来。','home','回江边听雨'],
 ['想和朋友比一比反应速度？','轮流挑战三十秒的拾秋。金叶值得追，但别为了它撞上松果。每人三次机会，取最好的一局。','fox','去拾秋']]
const nav=[['home','首页'],['games','小游戏'],['life','生活工具'],['ask','生活问答'],['about','关于']]
const entries=[...games,...life,...qa.map(([q],i)=>['q'+i,q,'生活问答','chat'])]
const lookup=id=>entries.find(t=>t[0]===id)
const link=(id,text)=>`<a class="btn main" href="#${id}">${text}${ic('arrow')}</a>`
const action=(id,t,k='',cls='btn')=>`<button type="button" class="${cls}" data-action="${id}">${k?ic(k):''}${t}</button>`
const icon=(act,k,t,on=false)=>`<button type="button" class="iconbtn ${act.startsWith('save:')?'book ':''}${on?'on':''}" title="${t}" aria-label="${t}" data-action="${act}">${ic(k)}</button>`
const mark=id=>icon('save:'+id,'book',saved.has(id)?'取消收藏':'收藏',saved.has(id))
const tool=(t,i)=>`<a class="tool" href="#${t[0]}"><span class="tile s${i%3}">${ic(t[3])}</span><span><b>${t[1]}</b><small>${t[2]}</small></span>${ic('up')}</a>`
const back=(id,title)=>`<a href="#${id}" class="back">${ic('back')}${title}</a>`
const section=(title,id,txt='查看全部')=>`<div class="section"><h2>${title}</h2><a class="more" href="#${id}">${txt}${ic('arrow')}</a></div>`
const card=t=>`<article class="game"><a href="#${t[0]}"><div class="cover" style="--x:${games.indexOf(t)*50}%"></div><div class="row"><h3>${t[1]}</h3>${ic('up')}</div><small>${t[2]}</small></a>${mark(t[0])}</article>`
const gallery=()=>`<div class="gallery">${games.map(card).join('')}</div>`
const hero=()=>`<section class="hero"><canvas aria-hidden="true" id="water"></canvas><div class="wrap"><h1>浮生半日<span class="stamp">山居</span></h1><p>下一盘棋，听一场雨，偷得浮生半日闲。</p><div class="actions">${action('random','随便玩玩','play','btn main')}${action('rain',rain?'停雨':'听雨','rain')}</div></div></section>`
const questions=items=>items.map(i=>`<a class="question row" href="#q${i}"><span>${qa[i][0]}</span>${ic('arrow')}</a>`).join('')
function home(){return hero()+`<div class="wrap home"><section>${section('游戏小筑','games','全部游戏')}${gallery()}</section><aside>${section('生活工具','life','全部工具')}${life.map(tool).join('')}</aside></div><section class="wrap bottom">${section('生活问答','ask','更多问题')}<div class="qs">${questions([0,1,2,3])}</div></section>`}
const wrap=s=>`<div class="wrap page">${s}</div>`
const about=()=>wrap(`<h1>关于这间小筑</h1><div class="essay"><p class="intro">Turnerious · 浮生半日</p><p>给漫长的一天留一点空白。想静一静时，在江边听会儿雨。想动动脑筋时，找人下一盘棋。一个人来也可以，白棋会等你先落子。</p><h2>怎么使用</h2><p>点击书签，把常用的游戏和工具放进<a href="#saved">我的收藏</a>。按 / 键可以站内搜索。月亮和太阳切换明暗，声音默认关闭，点首页的“听雨”开启。生活问答是预先写好的建议卡。</p><h2>你留下的小事</h2><p>收藏、清单、游戏纪录与显示偏好只保存在当前浏览器。网站没有账号系统，不会把清单发送给站点。清除站点数据会一并清除这些内容。</p><p>配画由 AI 生成，题字采用 <a href="OFL.txt">Ma Shan Zheng 字体</a>。背景雨声由浏览器实时合成。</p></div>${link('home','回到江边')}`)
let route='home',cleanup=()=>{},act=()=>{},toastTimer,rain=false,ctx,source,volume,level=18
const $text=(selector,t)=>{const el=$(selector);if(el)el.textContent=t}
function notify(t){clearTimeout(toastTimer);$text('#toast',t);toastTimer=setTimeout(()=>$text('#toast',''),2350)}
function header(tab){
 const dark=document.documentElement.classList.contains('dark')
 $('header').innerHTML=`<div class="wrap bar"><a class="logo" href="#home"><img alt="" src="seal.svg">Turnerious</a><nav aria-label="主导航">${nav.map(([id,t])=>`<a href="#${id}" ${tab===id?'class="on" aria-current="page"':''}>${t}</a>`).join('')}</nav><div class="icons">${icon('find','search','搜索站内（/）')}<a class="iconbtn ${tab==='saved'?'on':''}" href="#saved" aria-label="我的收藏" title="我的收藏">${ic('book')}</a><span class="sep"></span>${icon('dark',dark?'sun':'moon',dark?'浅色模式':'深色模式')}<button class="iconbtn menu" data-action="menu" aria-expanded="false" aria-label="导航菜单">${ic('menu')}</button></div></div>`
}
function sky(){
 const el=$('#water'),c=el.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
 let w,h,frame,last=0
 const resize=()=>{w=el.clientWidth;h=el.clientHeight;el.width=w*2;el.height=h*2;c.scale(2,2)}
 resize();window.addEventListener('resize',resize)
 function draw(ms){
  frame=requestAnimationFrame(draw)
  if(ms-last<33)return
  last=ms;c.clearRect(0,0,w,h)
  if(motion.matches)return
  let t=ms/1000
  for(let i=0;i<48;i++){
   let alpha=Math.max(0,Math.sin(t*1.55+i*32.23)),x=w*(.03+(i*.5271)%.8),y=h*(.825+(i*.1715)%.17)
   c.fillStyle=`rgba(255,253,224,${alpha*.78})`;c.beginPath();c.ellipse(x+Math.sin(i+t)*4,y,1+alpha*7,.85,0,0,Math.PI*2);c.fill()
  }
  if(rain){
   c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1;c.beginPath()
   for(let i=0;i<w/4;i++){let x=((i*.32171-t*.07)%1+1)%1*w,y=((t*(.97+(i%7)*.12)+i*.7272)%1)*h;c.moveTo(x,y);c.lineTo(x-2,y+11+i%9)}c.stroke()
  }else{
   for(let i=0;i<5;i++){
    const x=w*((t*.023+.38+i*.019)%1.18)-w*.08,y=h*(w<660?.61:.21)+Math.sin(t*.75+i)*5+Math.abs(i-2)*6
    let a=Math.sin(t*4.2+i)*4
    c.strokeStyle='#28392ebd';c.lineWidth=1.3;c.beginPath();c.moveTo(x-7,y+a);c.quadraticCurveTo(x-2,y-2,x,y+2);c.quadraticCurveTo(x+2,y-2,x+7,y+a);c.stroke()
   }
  }
 }
 frame=requestAnimationFrame(draw)
 cleanup=()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize)}
}
function audio(){ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume();return ctx}
function chime(){
 try{const ac=audio();for(let i=0;i<3;i++){let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.17;o.frequency.value=[523,659,784][i];g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.0001,t+.7);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.75)}}catch{}
}
function toggleRain(){
 if(rain){source.stop();source.disconnect();volume.disconnect();rain=false}
 else try{
  const ac=audio(),b=ac.createBuffer(2,ac.sampleRate*6,ac.sampleRate)
  for(let k=0;k<2;k++){
   let ch=b.getChannelData(k),v=0
   for(let j=0;j<ch.length;j++){let x=Math.random()*2-1;v=v*.916+.084*x;ch[j]=v*1.9+x*.11}
   for(let j=0;j<630;j++){let p=Math.floor(Math.random()*(ch.length-1200)),f=.09+Math.random()*.31;for(let z=0;z<1200;z++)ch[p+z]+=.15*Math.sin(z*f)*Math.exp(-z/158)}
  }
  source=ac.createBufferSource();source.buffer=b;source.loop=true;volume=ac.createGain();volume.gain.value=level/165;source.connect(volume).connect(ac.destination);source.start();rain=true
 }catch{notify('当前浏览器无法播放声音');return}
 $('#soundbar').innerHTML=rain?`${ic('rain')}<label>雨声<input type="range" aria-label="雨声音量" min="0" max="100" value="${level}"></label>${icon('rain','close','关闭雨声')}`:''
 if(rain)$('#soundbar input').oninput=e=>{level=+e.target.value;volume.gain.setTargetAtTime(level/165,ctx.currentTime,.03)}
 if($('.hero'))$('.hero [data-action=rain]').innerHTML=ic('rain')+(rain?'停雨':'听雨')
}
const shuffle=arr=>{for(let i=arr.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
const msg=t=>$text('#msg',t)
const record=(k,v,low=false)=>{const prev=store.get(k,null);if(prev==null||(low?v<prev:v>prev))store.set(k,v);return store.get(k,v)}
function chess(){
 $('#stage').innerHTML=`<div class="row"><select aria-label="对弈模式" id="mode"><option>人机对弈</option><option>双人同屏</option></select><div class="actions">${action('undo','悔棋')}${action('again','新开一局')}</div></div><p id="msg" role="status"></p><div id="board"></div>`
 const grid=$('#board'),N=15,axes=[[1,0],[0,1],[1,1],[1,-1]]
 let board=[],moves=[],over=false,pending=false,tid
 const ok=(x,y)=>x>=0&&y>=0&&x<N&&y<N
 const cpu=()=>$('#mode').selectedIndex===0
 const line=(p,v,dx,dy)=>{
  const cells=[p];let open=0
  for(let s of [-1,1]){
   let x=p%N+dx*s,y=Math.floor(p/N)+dy*s
   while(ok(x,y)&&board[y*N+x]===v){cells.push(y*N+x);x+=dx*s;y+=dy*s}
   if(ok(x,y)&&!board[y*N+x])open++
  }
  return [cells,open]
 }
 const score=(p,v)=>axes.reduce((sum,[dx,dy])=>{
  let [cells,o]=line(p,v,dx,dy),n=cells.length
  return sum+(n>=5?1e7:!o?0:n===4?(o===2?80000:14000):n===3?(o===2?2700:240):n===2?o*28:o)
 },0)
 function draw(){
  grid.innerHTML=board.map((v,i)=>`<button class="point ${v===1?'black':v?'white':''} ${i===moves.at(-1)?'last':''}" data-action="stone:${i}" aria-label="第${1+Math.floor(i/N)}行第${1+i%N}列${v===1?'黑':v?'白':'空'}">${v?'<i></i>':''}</button>`).join('')
  msg(pending?'白棋思考中…':moves.length%2?'轮到白棋':'轮到黑棋')
 }
 function move(p){
  const v=moves.length%2+1
  moves.push(p);board[p]=v
  const win=axes.map(([x,y])=>line(p,v,x,y)[0]).find(l=>l.length>=5)
  over=!!win||moves.length===225;pending=cpu()&&v===1&&!over;draw()
  if(win){win.forEach(i=>grid.children[i].classList.add('win'));msg((v===1?'黑':'白')+'棋胜 · 共 '+moves.length+' 手');return}
  if(over){msg('棋盘已满，平局');return}
  if(pending)tid=setTimeout(()=>{
   let best=-1,where
   board.forEach((v,i)=>{if(v)return;let value=score(i,2)*1.15+score(i,1)+Math.random()*3-Math.hypot(i%15-7,Math.floor(i/15)-7)*.25
    if(value>best){best=value;where=i}})
   move(where)
  },380)
 }
 function reset(){clearTimeout(tid);moves=[];board=Array(225).fill(0);over=pending=false;draw()}
 $('#mode').onchange=reset;reset()
 act=(k,id)=>{
  if(k==='again')reset()
  if(k==='stone'&&!pending&&!over&&!board[id])move(+id)
  if(k==='undo'){
   if(!moves.length)return notify('还没有落子')
   clearTimeout(tid)
   const count=cpu()&&moves.length%2===0?2:1
   for(let i=0;i<count;i++)board[moves.pop()]=0
   over=pending=false;draw()
  }
 }
 cleanup=()=>clearTimeout(tid)
}
function pairs(){
 const faces=['山','云','月','舟','竹','花','鸟','雨']
 let deck=shuffle([...faces,...faces]),selected=null,locked=false,steps=0,done=0,tid
 $('#stage').innerHTML=`<div class="row"><b id="steps">0 步 · 0 / 8 对</b>${action('again','重新洗牌')}</div><div class="deck">${deck.map((s,i)=>`<button data-action="flip:${i}" class="flip" aria-label="第 ${i+1} 张牌"><span><i>✧</i><em aria-hidden="true">${s}</em></span></button>`).join('')}</div><p id="msg" role="status">最佳纪录　${store.get('pairs','—')} 步</p>`
 const els=$$('.flip')
 act=(k,id)=>{
  if(k==='again')return render(false)
  if(k!=='flip'||locked)return
  let i=+id,el=els[i]
  if(el.classList.contains('open'))return
  el.classList.add('open');el.setAttribute('aria-label',deck[i])
  if(selected===null){selected=i;return}
  let j=selected;selected=null;steps++
  if(deck[i]===deck[j]){done++;for(let n of [i,j])els[n].classList.add('match')}
  else{locked=true;tid=setTimeout(()=>{for(let n of [i,j]){els[n].classList.remove('open');els[n].setAttribute('aria-label',`第 ${n+1} 张牌`)}locked=false},720)}
  $text('#steps',`${steps} 步 · ${done} / 8 对`)
  if(done===8)msg(`配对完成！共 ${steps} 步，最佳 ${record('pairs',steps,true)} 步。`)
 }
 cleanup=()=>clearTimeout(tid)
}
function fox(){
 $('#stage').innerHTML=`<div class="row"><b id="points">0 分 · 30 秒</b>${action('run','开始游戏','play','btn main')}</div><div class="arena"><canvas id="leaves" width="900" height="620" tabindex="0" aria-label="左右移动小狐接住枫叶"></canvas></div><p id="msg" role="status">最高分　${store.get('fox',0)}</p>`
 const el=$('#leaves'),c=el.getContext('2d')
 const rnd=Math.random,clamp=v=>Math.min(857,Math.max(43,v))
 let x=450,target=450,left=30,score=0,status='idle',last=0,frame,next=0,items=[],key=0,pops=[]
 function paint(){
  c.clearRect(0,0,900,620);c.textAlign='center';c.textBaseline='middle'
  c.fillStyle='#473e26aa';c.beginPath();c.ellipse(x,598,48,7,0,0,Math.PI*2);c.fill()
  c.save();c.translate(x,547);c.rotate(Math.sin(30-left)*.045)
  c.fillStyle='#c14d13';c.beginPath();c.moveTo(-48,-53);c.lineTo(-10,-33);c.lineTo(10,-33);c.lineTo(48,-53);c.lineTo(41,15);c.quadraticCurveTo(0,58,-41,15);c.fill()
  c.fillStyle='#fff8e5';c.beginPath();c.moveTo(-44,0);c.quadraticCurveTo(-16,-3,0,22);c.quadraticCurveTo(16,-3,44,0);c.quadraticCurveTo(0,61,-44,0);c.fill()
  c.fillStyle='#25160f';for(let i of [-19,19]){c.beginPath();c.arc(i,-6,4,0,7);c.fill()}
  c.beginPath();c.arc(0,19,6,0,7);c.fill();c.restore()
  for(let a of items){
   c.save();c.translate(a.x,a.y);c.rotate(a.spin+Math.sin(a.y*.016)*.7)
   if(a.v<0){c.fillStyle='#613822';c.beginPath();c.ellipse(0,0,16,25,0,0,7);c.fill();c.strokeStyle='#cc9a69';c.lineWidth=3;for(let i=-14;i<19;i+=9){c.beginPath();c.moveTo(-12,i);c.lineTo(0,i+6);c.lineTo(12,i);c.stroke()}}
   else{c.fillStyle=a.v===3?'#ffc414':'#cd3d21';c.strokeStyle='#924721';c.lineWidth=1.6;c.beginPath();c.moveTo(0,-29);for(let [u,v] of [[8,-13],[20,-19],[16,-4],[27,-5],[12,12],[1,11],[-1,25],[-2,11],[-15,13],[-26,-4],[-16,-3],[-20,-18],[-7,-13]])c.lineTo(u,v);c.closePath();c.fill();c.stroke()}
   c.restore()
  }
  for(let p of pops){c.fillStyle=p.v<0?'#a42f22':'#0e4639';c.font='bold 35px Georgia';c.fillText((p.v>0?'+':'')+p.v,p.x,p.y)}
  if(status!=='run'){c.fillStyle='#113b36c9';c.beginPath();c.roundRect(240,242,420,105,22);c.fill();c.font='bold 43px serif';c.fillStyle='white';c.fillText(status==='idle'?'小狐拾秋':status==='pause'?'暂停中':`得分 ${score}`,450,296)}
 }
 function tick(now){
  if(status!=='run')return
  const dt=Math.min(.08,(now-last)/1000);last=now;left=Math.max(0,left-dt)
  if(key)target=clamp(target+key*dt*880)
  x+=(target-x)*Math.min(1,dt*17)
  next-=dt
  if(next<=0){let r=rnd();items.push({x:60+rnd()*780,y:-28,dy:170+rnd()*85+(30-left)*3.4,spin:rnd()*6,v:r<.17?-2:r<.38?3:1});next=.28+left*.007}
  items=items.filter(a=>{
   a.y+=a.dy*dt;a.x+=Math.sin(a.spin+a.y*.014)*dt*52
   if(a.y>=498&&a.y<586&&Math.abs(a.x-x)<65){score=Math.max(0,score+a.v);pops.push({x,y:470,v:a.v});return false}
   return a.y<662
  })
  pops=pops.filter(p=>(p.y-=dt*150)>395)
  $text('#points',`${score} 分 · ${Math.ceil(left)} 秒`)
  if(!left){status='done';msg('本局 '+score+' 分 · 最高分 '+record('fox',score));$text('[data-action=run]','再玩一次')}
  paint();if(left)frame=requestAnimationFrame(tick)
 }
 function pause(){if(status==='run'){status='pause';cancelAnimationFrame(frame);key=0;$text('[data-action=run]','继续游戏');paint()}}
 act=k=>{if(k!=='run')return;if(status==='run')return pause()
  if(status==='done'){score=0;left=30;items=[];pops=[];target=x=450;next=0}
  status='run';$text('[data-action=run]','暂停');last=performance.now();frame=requestAnimationFrame(tick)
 }
 const move=e=>{let box=el.getBoundingClientRect();target=clamp((e.clientX-box.left)/box.width*900)}
 el.onpointerdown=el.onpointermove=move
 const keys=e=>{if(status==='run'&&['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();key=e.type==='keyup'?0:e.key==='ArrowLeft'?-1:1}}
 window.addEventListener('keydown',keys);window.addEventListener('keyup',keys);window.addEventListener('blur',pause)
 cleanup=()=>{cancelAnimationFrame(frame);window.removeEventListener('keydown',keys);window.removeEventListener('keyup',keys);window.removeEventListener('blur',pause)}
 paint()
}
let clock={seconds:1500,end:0,minutes:25}
function clockPaint(){
 const t=clock.end?Math.max(0,Math.ceil((clock.end-Date.now())/1000)):clock.seconds
 if(clock.end&&!t){clock.end=0;clock.seconds=0;chime();notify('时间到了，休息一下吧')}
 let str=[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':')
 $text('#timerFace',str);$text('#clockTag',clock.end?str:'')
 if($('#timerFace')){
  $('#timerFace').style.setProperty('--remain',t/(clock.minutes*60)*360+'deg')
  $text('[data-action=start]',clock.end?'暂停':!t?'再来一次':t===clock.minutes*60?'开始计时':'继续')
 }
}
setInterval(clockPaint,400)
function timer(){
 $('#stage').innerHTML=`<div class="actions centered">${[1,5,15,25,45].map(n=>action('time:'+n,n+' 分钟','','btn'+(n===clock.minutes?' main':''))).join('')}</div><div id="timerFace"></div><div class="actions centered">${action('start','开始计时','','btn main')}${action('reset','重置')}${action('rain',rain?'停雨':'听雨','rain')}</div><p class="fine">计时结束时会响起提示音。切换站内页面时继续计时，刷新或关闭网页会重置。</p>`
 act=(k,id)=>{
  if(k==='time'||k==='reset'){clock.end=0;if(id)clock.minutes=+id;clock.seconds=clock.minutes*60;timer();return}
  if(k==='start'){
   if(clock.end){clock.seconds=Math.max(0,Math.ceil((clock.end-Date.now())/1000));clock.end=0}
   else{try{audio()}catch{}clock.end=Date.now()+1000*(clock.seconds||clock.minutes*60)}
   clockPaint()
  }
 }
 clockPaint()
}
function choice(){
 $('#stage').innerHTML=`<div class="wheelbox"><div id="wheel"></div></div><p id="msg" role="status">转一转，让指针来选</p><label>候选项（每行一个，2 至 10 项）<textarea maxlength="600" id="options">番茄鸡蛋面\n时蔬拌饭\n馄饨\n小火锅\n煲仔饭\n饺子</textarea></label><div class="actions centered">${action('spin','转动轮盘','dice','btn main')}${action('default','恢复示例')}</div>`
 let items=[],angle=0,tid,busy=false
 const el=$('#wheel'),area=$('#options'),spin=$('[data-action=spin]')
 function build(){
  let a=area.value.trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
  items=[...new Set(a)]
  spin.disabled=items.length<2||items.length>10
  if(spin.disabled){el.innerHTML='';el.style.background='var(--rule)';msg('请输入 2 至 10 个不同的选项');return}
  let step=360/items.length,colors=['#22594f','#b75032','#8f672c','#406372','#7c4f44']
  el.style.transition='none';el.style.transform='rotate(0deg)';angle=0
  el.style.background=`conic-gradient(from ${-step/2}deg,${items.map((_,i)=>`${colors[i%5]} ${i*step}deg ${(i+1)*step}deg`).join(',')})`
  el.innerHTML=items.map((s,i)=>`<span style="transform:rotate(${i*step-90}deg)">${esc([...s].slice(0,5).join(''))}${[...s].length>5?'…':''}</span>`).join('')
  msg(a.length>items.length?'已合并重复项，点击转动':'转一转，让指针来选')
 }
 area.oninput=build;build()
 act=k=>{
  if(k==='default'){clearTimeout(tid);return render(false)}
  if(k!=='spin'||busy||spin.disabled)return
  busy=true;area.disabled=true;spin.disabled=true;msg('转动中…')
  let index=Math.floor(Math.random()*items.length)
  angle+=1440+(360-angle%360-index*360/items.length+360)%360
  let ms=matchMedia('(prefers-reduced-motion: reduce)').matches?20:2900
  el.style.transition=`transform ${ms}ms cubic-bezier(.14,.7,.08,1)`;el.style.transform=`rotate(${angle}deg)`
  tid=setTimeout(()=>{busy=area.disabled=spin.disabled=false;msg('就选它了 · '+items[index])},ms+40)
 }
 cleanup=()=>clearTimeout(tid)
}
function tasks(){
 let list=store.get('todo',[]),undo=null
 $('#stage').innerHTML=`<form class="quick"><input aria-label="新事项" id="new" maxlength="120" placeholder="写下一件小事…" required autocomplete="off"><button class="btn main">添加</button></form><p id="msg"></p><div id="items"></div><p class="fine">清单只保存在这台设备的当前浏览器。</p>`
 function draw(){
  msg(list.length?`完成 ${list.filter(v=>v.done).length} / ${list.length}`:'清单空空，今天从容一点。')
  $('#items').innerHTML=list.map(({text,done},i)=>`<div class="row task"><label><input type="checkbox" data-index="${i}" ${done?'checked':''}><span>${esc(text)}</span></label>${icon('remove:'+i,'close','移除这项')}</div>`).join('')+(undo?action('restore','撤销移除'):'')
 }
 function write(){if(!store.set('todo',list))notify('浏览器未允许保存');draw()}
 $('#stage form').onsubmit=e=>{e.preventDefault();let text=$('#new').value.trim();if(!text)return;list.push({text,done:false});$('#new').value='';write()}
 $('#items').onchange=e=>{if(e.target.matches('[data-index]')){list[e.target.dataset.index].done=e.target.checked;write()}}
 act=(k,id)=>{if(k==='remove'){undo=[+id,list.splice(+id,1)[0]];write()}if(k==='restore'&&undo){list.splice(undo[0],0,undo[1]);undo=null;write()}}
 draw()
}
const launch={pairs,fox,chess,choice,timer,tasks}
const search=$('#search')
document.body.insertAdjacentHTML('beforeend','<div id="soundbar"></div><a href="#timer" id="clockTag"></a>')
$('footer').innerHTML=`<div class="wrap row"><span>© 2026 Turnerious</span><div class="actions"><a href="#about">关于本站</a><a href="#saved">我的收藏</a>${action('top','回到顶部','', 'more')}</div></div>`
function render(move=true){
 cleanup();cleanup=act=()=>{}
 if(search.open)search.close()
 route=location.hash.slice(1)||'home'
 let t=lookup(route),isGame=games.includes(t),isQA=t&&route.startsWith('q')
 let tab=isGame?'games':isQA?'ask':t?'life':route,content=''
 if(route==='home')content=home()
 else if(route==='about')content=about()
 else if(route==='games')content=wrap(`<h1>游戏小筑</h1><p class="lede">一个人玩，或和身边的人一起。</p>${gallery()}<div class="actions" style="margin-top:32px">${action('random','随机选一局','dice','btn main')}</div>`)
 else if(route==='life')content=wrap(`<h1>生活工具</h1><p class="lede">安排时间、做个选择，或记住几件小事。</p>${life.map(tool).join('')}`)
 else if(route==='ask')content=wrap(`<h1>生活问答</h1><p class="lede">点开一个日常小问题，翻一张建议卡。</p>${questions(qa.map((_,i)=>i))}`)
 else if(route==='saved'){
  const items=entries.filter(e=>saved.has(e[0]))
  content=wrap(`<h1>我的收藏</h1>${items.length?items.map((item,i)=>`<div class="row fav">${tool(item,i)}${mark(item[0])}</div>`).join(''):`<div class="empty"><h2>还没有收藏</h2><p>点一下书签，留下喜欢的游戏、工具和问答。</p>${link('games','去挑个游戏')}</div>`}`)
 }else if(isQA){
  let i=Number(route.slice(1)),[q,a,to,go]=qa[i]
  content=wrap(`${back('ask','生活问答')}<div class="row"><h1>${q}</h1>${mark(route)}</div><div class="essay"><p class="intro">${a}</p></div><div class="actions">${link(to,go)}<a class="btn" href="#q${(i+1)%qa.length}">下一问 ${ic('arrow')}</a></div>`)
 }else if(t)content=wrap(`${back(tab,isGame?'游戏小筑':'生活工具')}<div class="row"><h1>${t[1]}</h1>${mark(route)}</div><p class="lede">${t[4]||t[2]}</p><section class="block" id="stage"></section>`)
 else{location.replace('#home');return}
 header(tab)
 document.title=(t?.[1]||({home:'浮生半日',saved:'我的收藏'})[route]||nav.find(a=>a[0]===route)[1])+' · Turnerious'
 $('#main').innerHTML=content
 if(route==='home')sky()
 if(t&&!isQA)launch[route]()
 if(move){window.scrollTo(0,0);$('#main').focus({preventScroll:true})}
}
function results(){
 const words=$('#query').value.trim().toLowerCase().split(/\s+/)
 const items=entries.filter(t=>words.every(w=>(t.join(' ')+(t[0].startsWith('q')?qa[+t[0].slice(1)][1]:'')).toLowerCase().includes(w)))
 $('.results').innerHTML=items.map(tool).join('')||'<p class="empty">没有匹配项，试试「五子棋」「专注」或「周末」。</p>'
}
function find(){
 if(search.open)return
 search.innerHTML=`<div class="quick">${ic('search')}<input id="query" type="search" aria-label="搜索" placeholder="搜索游戏、工具和问答" autocomplete="off">${icon('close','close','关闭搜索')}</div><div class="results"></div>`
 $('#query').oninput=results;search.showModal();results();$('#query').focus()
}
function closeMenu(){$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{
 const a=e.target.closest('a'),b=e.target.closest('[data-action]')
 if(a){if(search.open)search.close();closeMenu();if(a.hash==='#'+route){e.preventDefault();window.scrollTo(0,0)}return}
 if(e.target===search){search.close();return}
 if(!b){closeMenu();return}
 const [k,id]=b.dataset.action.split(':')
 if(k==='menu')b.setAttribute('aria-expanded',$('nav').classList.toggle('open'))
 else closeMenu()
 if(k==='find')find()
 if(k==='close')search.close()
 if(k==='top')window.scrollTo({top:0,behavior:'smooth'})
 if(k==='dark'){let d=document.documentElement.classList.toggle('dark');store.set('dark',d);b.innerHTML=ic(d?'sun':'moon');b.title=d?'浅色模式':'深色模式';b.setAttribute('aria-label',b.title)}
 if(k==='save'){
  if(saved.has(id))saved.delete(id);else saved.add(id)
  let ok=store.set('daily-favs',[...saved])
  if(route==='saved')render(false);else b.outerHTML=mark(id)
  notify(!ok?'仅在当前页面保留':saved.has(id)?'已加入我的收藏':'已取消收藏')
 }
 if(k==='random')location.hash=games[Math.floor(Math.random()*games.length)][0]
 if(k==='rain'){toggleRain();if(route==='timer')$('#stage [data-action=rain]').innerHTML=ic('rain')+(rain?'停雨':'听雨')}
 act(k,id)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')closeMenu()
 if(e.key==='Enter'&&!e.isComposing&&e.target.id==='query')$('.results a')?.click()
 if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();find()}
})
window.addEventListener('hashchange',()=>render())
render()
