// Funciones de la página. Los textos se cambian en textos.js, no aquí.
{
const EN=document.documentElement.lang==='en',T=TEXTOS[EN?'en':'es'],B=EN?'../':'';
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)'),mob=matchMedia('(max-width:760px)');
const AR={n16:1.5004,n14:.6669,n12:1.5748,n19:1.7778,a15:1.7778,a14:1.7778,dsc:.6669,p45:1.5137,c22:.6669,s64:1.4995,cs15:1.4995,t34:.6537,e35:2.3493,t36:.5575,t22:.6669,x25:.5625,j15:.7412,u18:.64,h30:1.7021,h32:1.636,m10:.7394,m1:1.6211};
// d = filas en escritorio, m = filas en celular
const N=[
 {...T.categorias[0],v:'v1',f:'turismo',d:'n16 n14|a15 a14|n19 dsc n12|e35',m:'n16|n14 dsc|a15|a14|n19|n12|e35'},
 {...T.categorias[1],v:'v2',f:'bodas',d:'p45 c22|s64 cs15|t34 t36 t22',m:'p45|s64|c22 t34|cs15|t36 t22'},
 {...T.categorias[2],v:'v3',f:'artistas',d:'x25 j15 u18|h30 h32|m10 m1',m:'x25 j15|h30|u18 m10|h32|m1'}];
// La foto e35 usa el archivo original completo en computadora y una versión de 2400 px en celular.
const pic=k=>`${B}img/${k}${k==='e35'&&!mob.matches?'-original':''}.jpg`;
let cur=0,rows=[];
// El video corre solo, sin sonido, mientras está a la vista. Tocar lo pausa o lo reanuda.
const watch=new IntersectionObserver(([e])=>{const v=e.target;if(!e.isIntersecting)v.pause();else if(!calm.matches&&!navigator.connection?.saveData&&!v.dataset.off)v.play().catch(()=>{})},{threshold:.35});

$('tabs').innerHTML=N.map((n,i)=>`<button role="tab" id="t${i}" aria-controls="panel">${n.t}</button>`).join('');
function show(i,go){
  cur=i;const n=N[i],nx=N[(i+1)%N.length];
  [...$('tabs').children].forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
  $('panel').setAttribute('aria-labelledby','t'+i);
  $('panel').innerHTML=`<div class="intro"><h3>${n.t}</h3><p class="dim">${n.s}</p></div>
  <button class="video" data-v aria-label="${T.pausa}"><video src="${B}video/${n.f}.mp4" poster="${B}img/${n.v}.jpg" muted loop playsinline preload="none"></video><i></i></button>
  <div class="rows">${(mob.matches?n.m:n.d).split('|').map(r=>`<div class="row">${r.split(' ').map(k=>`<button style="--a:${AR[k]}" data-k="${k}" aria-label="${T.verFoto}: ${n.t}"><img src="${pic(k)}" alt="${n.t}" loading="lazy" decoding="async"></button>`).join('')}</div>`).join('')}</div>
  <button class="next" data-n><span><span class="dim">${T.sigue}</span><b>${nx.t}</b></span><svg width="40" height="24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M0 12h38M28 2l10 10-10 10"/></svg></button>`;
  watch.disconnect();const V=$('panel').querySelector('video');
  if(V){V.muted=true;V.onplay=V.onpause=()=>V.parentNode.classList.toggle('on',!V.paused);watch.observe(V)}
  rows=[...$('panel').querySelectorAll('.row')];
  const L=$('tabs'),b=$('t'+i);L.scrollTo({left:b.offsetLeft-L.offsetLeft-20,behavior:calm.matches?'auto':'smooth'});
  if(go)scrollTo({top:$('panel').getBoundingClientRect().top+scrollY-68,behavior:'auto'});
  tick();
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)show(+b.id[1],true)};
$('tabs').onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:N.length-1}[e.key];if(d){e.preventDefault();show((cur+d)%N.length,true);$('t'+cur).focus()}};
$('panel').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if('n' in b.dataset)show((cur+1)%N.length,true);
  else if('v' in b.dataset){const v=b.querySelector('video');if(v.paused){delete v.dataset.off;v.play().catch(()=>{})}else{v.dataset.off=1;v.pause()}}
  else openPic(b.dataset.k);
};

// Parallax: cada foto llega completa, a distinta velocidad, y encaja con las demás. Solo se mueve; no se recorta ni se deforma.
let busy=false;
function tick(){
  busy=false;const H=innerHeight,still=calm.matches,amp=mob.matches?1:1.5;
  const y=scrollY;if(y<H*1.1)$('hp').style.transform=still?'':`translate3d(0,${y*.28}px,0)`;
  for(const r of rows){
    const t=r.getBoundingClientRect();if(t.top>H*1.6||t.bottom<-H*.5)continue;
    const p=still?0:Math.min(1,Math.max(0,(t.top-H*.38)/(H*.62))),e=p*p;
    [...r.children].forEach((c,i)=>{const k=r.children.length<2?34:i%2?92:30;c.style.transform=`translate3d(0,${(e*k*amp).toFixed(1)}px,0) scale(${(1-e*.07).toFixed(4)})`});
  }
  const f=$('proyecto').getBoundingClientRect();$('dock').classList.toggle('show',y>H*.8&&f.top>H*.75);
}
const ask=()=>{if(!busy){busy=true;requestAnimationFrame(tick)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
mob.addEventListener('change',()=>show(cur));

// Foto completa
const list=()=>(mob.matches?N[cur].m:N[cur].d).split(/[| ]/);
const move=d=>$('strip').scrollBy({left:d*innerWidth,behavior:calm.matches?'auto':'smooth'});
function openPic(k){$('strip').innerHTML=list().map(q=>`<img src="${pic(q)}" alt="${N[cur].t}">`).join('');$('dlg').showModal();$('strip').scrollLeft=list().indexOf(k)*innerWidth}
$('x').onclick=()=>$('dlg').close();$('pv').onclick=()=>move(-1);$('nx').onclick=()=>move(1);
$('dlg').onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}};

// Marcas
const cells=[...$('logos').children];let at=-1,timer=0;
const light=i=>{at=i;cells.forEach((c,j)=>c.classList.toggle('on',j===i))};
cells.forEach((c,i)=>{c.onpointerenter=c.onclick=()=>{light(i);play()}});
const play=()=>{clearInterval(timer);if(!calm.matches)timer=setInterval(()=>light((at+1)%8),1700)};
const see=new IntersectionObserver(([e])=>{if(e.isIntersecting){$('logos').classList.add('in');if(calm.matches)cells.forEach(c=>c.classList.add('on'));else{if(at<0)light(0);play()}}else clearInterval(timer)},{threshold:.2});
see.observe($('logos'));

// Formulario
const WA='529851139993'; // Tu número: código de país + número, sin espacios ni signos
const F=T.form;
let st={n:0};
const ops=k=>`<div class="opts three" role="group" aria-labelledby="l-${k}">${F[k].map(v=>`<button type="button" data-o="${k}" data-val="${v}" aria-pressed="${st[k]===v}">${v}</button>`).join('')}</div>`;
const S=[
 [F.titulo1,()=>`<label for="f-idea">${F.idea}</label><textarea id="f-idea" data-i="idea" maxlength="700" placeholder="${F.ideaEj}"></textarea><p class="lab" id="l-type">${F.necesitas}</p>${ops('type')}`],
 [F.titulo2,()=>`<label for="f-name">${F.nombre}</label><input id="f-name" data-i="name" maxlength="80" autocomplete="name"><p class="lab" id="l-who">${F.para}</p>${ops('who')}<label for="f-when">${F.cuando} <span class="dim">${F.opcional}</span></label><input id="f-when" data-i="when" maxlength="140" placeholder="${F.cuandoEj}">`]];
const need=[['idea','type'],['name','who']],val=k=>(st[k]||'').trim();
const msg=()=>F.mensaje({nombre:val('name'),idea:val('idea'),tipo:st.type,para:st.who,cuando:val('when')});
function draw(focus){
  const n=st.n,X=$('box');
  X.innerHTML=`<div class="bar"><i style="width:${(n+1)*50}%"></i></div><h3 tabindex="-1">${S[n][0]}</h3>${S[n][1]()}<p class="err" role="alert" id="err"></p><div class="go">${n?`<button class="btn ghost" data-b>${F.atras}</button><a class="btn" data-w href="https://wa.me/${WA}" target="_blank" rel="noopener">${F.enviar}</a>`:`<button class="btn" data-f>${F.continuar}</button>`}</div>${n?`<p class="dim after">${F.nota}</p>`:''}`;
  X.querySelectorAll('[data-i]').forEach(e=>e.value=st[e.dataset.i]||'');
  if(focus){X.querySelector('h3').focus({preventScroll:true});scrollTo({top:$('proyecto').getBoundingClientRect().top+scrollY-20,behavior:'auto'})}
}
const miss=()=>{const k=need[st.n].find(k=>!val(k));if(k)$('err').textContent=F.falta[k];return k};
$('box').oninput=e=>{if(e.target.dataset.i){st[e.target.dataset.i]=e.target.value;$('err').textContent=''}};
$('box').onclick=e=>{
  const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
  if(d.o){st[d.o]=d.val;$('box').querySelectorAll(`[data-o=${d.o}]`).forEach(x=>x.setAttribute('aria-pressed',x===b));$('err').textContent=''}
  else if('f' in d){if(miss())return;st.n=1;draw(true)}
  else if('b' in d){st.n=0;draw(true)}
  else if('w' in d){if(miss())e.preventDefault();else b.href=`https://wa.me/${WA}?text=${encodeURIComponent(msg())}`}
};
show(0);draw();
}
