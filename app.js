const SB_URL='https://ebinlqzyeisityniwjwd.supabase.co';
const SB_KEY='sb_publishable_g-R4BDd6LBR1qf9T7-tVEQ_hHpawejQ';
const SITE='amora';
const PROD=[
{id:'vestido-liberty',nome:'Vestido Liberty com Smocks Bordados à Mão',cat:'Menina',preco:14850,img:IMG['p1.jpg'],mat:'Algodão orgânico Liberty, forro em voile de algodão',desc:'Smocks bordados à mão no peito, saia rodada e manga curta bufante. Um clássico intemporal para os dias bonitos.'},
{id:'vestido-rosa',nome:'Vestido Rosa Pálido Bordado à Mão',cat:'Bebé',preco:12900,img:IMG['p2.jpg'],mat:'Algodão fino, bordado manual',desc:'Gola redonda, peito bordado à mão e corte evasé que deixa o bebé livre para se mexer.'},
{id:'vestido-azul',nome:'Vestido Azul-Marinho Floral de Cerimónia',cat:'Menina',preco:16400,img:IMG['p3.jpg'],mat:'Popelina de algodão, smocks multicolores',desc:'Azul-marinho profundo com flores delicadas e smocks bordados à mão — para casamentos, batizados e festas.'},
{id:'vestido-floral',nome:'Vestido Floral de Manga Longa',cat:'Menina',preco:13950,img:IMG['p4.jpg'],mat:'Algodão orgânico estampado, forro integral',desc:'Estampado floral miúdo, gola bordada e manga longa. Elegância calma para todos os dias.'},
{id:'cardigan-branco',nome:'Cardigan Branco Leite em Caxemira',cat:'Nascimento',preco:11750,img:IMG['p5.jpg'],mat:'100% caxemira',desc:'A doçura absoluta para os primeiros dias: caxemira leve, botões de madrepérola e gola redonda.'},
{id:'cardigan-rosa',nome:'Cardigan Rosa com Cerejas Ajourées',cat:'Bebé',preco:11200,img:IMG['p6.jpg'],mat:'Caxemira com ponto ajouré',desc:'Rosa empolvado com cerejas em ponto aberto, assinatura delicada da casa.'},
{id:'cardigan-creme',nome:'Cardigan Creme de Gola em V',cat:'Nascimento',preco:10850,img:IMG['p7.jpg'],mat:'Caxemira e algodão orgânico',desc:'Ponto fantasia miúdo e gola em V para vestir sobre bodies e vestidos.'},
{id:'cardigan-cereja',nome:'Cardigan Pêssego com Cereja Bordada',cat:'Bebé',preco:11950,img:IMG['p8.jpg'],mat:'Caxemira fina, bordado manual',desc:'Tom pêssego suave e uma cereja bordada no peito. Fecha com botões forrados.'},
{id:'camisola-riscas',nome:'Camisola de Riscas Marinhas',cat:'Menino',preco:10400,img:IMG['p9.jpg'],mat:'Lã e algodão',desc:'Riscas marinhas sobre fundo cru, corte direito e punhos canelados. O essencial do guarda-roupa.'},
{id:'camisola-tricolor',nome:'Camisola Tricolor de Riscas',cat:'Menino',preco:10950,img:IMG['p10.jpg'],mat:'Algodão orgânico e caxemira',desc:'Riscas vermelhas e azuis sobre cru, botões no ombro para vestir sem esforço.'},
{id:'vestido-veludo',nome:'Vestido de Veludo Vermelho com Smocks',cat:'Festa',preco:18900,img:IMG['p12.jpg'],mat:'Veludo de seda, smocks bordados à mão, forro em pongé',desc:'Veludo vermelho profundo e smocks bordados à mão. A peça de festa que fica nas fotografias de família.'},
{id:'mala-nascimento',nome:'Mala de Nascimento com Enxoval',cat:'Nascimento',preco:24600,img:IMG['valise.jpg'],mat:'Mala rígida forrada, peças em algodão orgânico',desc:'O enxoval completo dos primeiros dias, arrumado numa mala que se guarda para sempre.'}];
const fmt=n=>n.toLocaleString('pt-PT')+' MT';
const $=s=>document.querySelector(s);
async function api(p,m,b,t,prefer){let r=await fetch(SB_URL+p,{method:m,headers:{apikey:SB_KEY,Authorization:'Bearer '+(t||SB_KEY),'Content-Type':'application/json',Prefer:prefer||'return=minimal'},body:b?JSON.stringify(b):undefined});let x=await r.text();let j=null;try{j=x?JSON.parse(x):null}catch(e){}if(!r.ok)throw new Error((j&&(j.message||j.msg||j.error_description||j.hint))||x||r.status);return j;}
const logado=()=>!!localStorage.amora_token;
function pedirLogin(next){location.href='conta.html?next='+encodeURIComponent(next||'index.html');}
function cart(){try{return JSON.parse(localStorage.amora_cart||'[]')}catch(e){return[]}}
function saveCart(c){localStorage.amora_cart=JSON.stringify(c);paintCart();}
function paintCart(){let n=cart().reduce((a,i)=>a+i.q,0);document.querySelectorAll('.cartn').forEach(e=>{e.textContent=n>0?' ('+n+')':'';});}
function toast(t){let e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);requestAnimationFrame(()=>e.classList.add('show'));setTimeout(()=>{e.classList.remove('show');setTimeout(()=>e.remove(),500)},2800);}
function addCart(id,tam,q){let c=cart();let f=c.find(i=>i.id===id&&i.tam===tam);if(f)f.q+=q;else c.push({id,tam,q});saveCart(c);toast('Adicionado à sua encomenda.');}
const cherrySVG='<svg viewBox="0 0 100 110" fill="none"><path d="M50 8 C42 34 30 52 22 68 M50 8 C58 30 66 44 74 56" stroke="#5a6b4a" stroke-width="3" stroke-linecap="round"/><path d="M50 8 C62 0 78 2 86 12 C74 22 58 20 50 8Z" fill="#7d8f66"/><circle cx="22" cy="82" r="19" fill="#a63a2e"/><circle cx="76" cy="72" r="21" fill="#b8452f"/><circle cx="15" cy="75" r="5" fill="#e8a08e" opacity=".8"/><circle cx="68" cy="64" r="6" fill="#eda894" opacity=".8"/></svg>';
function openMenu(){document.querySelector('.menu').classList.add('open');document.documentElement.classList.add('lock');}
function closeMenu(){document.querySelector('.menu').classList.remove('open');document.documentElement.classList.remove('lock');}
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
function chrome(){
document.body.insertAdjacentHTML('afterbegin',
'<div class="progress" aria-hidden="true"></div>'+
'<div class="bar">Embalagem de presente oferecida em todas as encomendas</div>'+
'<header><div class="hrow"><button class="burger" aria-label="Menu" onclick="openMenu()"><div><span></span><span></span><span></span></div></button>'+
'<a class="logo" href="index.html">AMORA<i>.</i></a>'+
'<div class="hbtns"><a class="btn ghost small" href="conta.html">'+(logado()?'A minha conta':'Entrar / Criar conta')+'</a><a class="btn small" href="encomenda.html">Encomenda<span class="cartn"></span></a></div></div>'+
'<nav class="desk"><a href="index.html#nascimento">Nascimento &amp; Bebé</a><a href="index.html#menina">Menina</a><a href="index.html#menino">Menino</a><a href="index.html#festa">Festa</a><a href="chat.html">Falar connosco</a></nav></header>'+
'<div class="menu" role="dialog" aria-label="Menu"><div class="menu-veil" onclick="closeMenu()"></div><div class="menu-panel">'+
'<button class="close" aria-label="Fechar" onclick="closeMenu()">×</button><div class="menu-cherry">'+cherrySVG+'</div>'+
'<p class="menu-eyebrow">Coleções</p>'+
[['01','Nascimento & Bebé','index.html#nascimento'],['02','Menina','index.html#menina'],['03','Menino','index.html#menino'],['04','Trajes de Festa','index.html#festa']]
.map((m,i)=>'<a class="big" style="transition-delay:'+(0.07*i+0.18)+'s" href="'+m[2]+'" onclick="closeMenu()"><small>'+m[0]+'</small>'+m[1]+'</a>').join('')+
'<div class="mfoot"><a class="btn" href="conta.html">'+(logado()?'A minha conta':'Entrar / Criar conta')+'</a><a class="btn ghost" href="encomenda.html">Encomenda<span class="cartn"></span></a><a class="btn ghost" href="chat.html">Falar connosco</a></div></div></div>');
addEventListener('scroll',()=>{let h=document.documentElement,p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);document.querySelector('.progress').style.transform='scaleX('+p+')';document.querySelector('header').classList.toggle('scrolled',h.scrollTop>10);},{passive:true});
document.body.insertAdjacentHTML('beforeend',
'<footer><div class="fgrid"><div><a class="logo" href="index.html">AMORA<i>.</i></a><p style="margin-top:14px;line-height:1.8;font-size:14px">Roupa de bebé e criança feita para durar, passar de irmão para irmão e guardar para sempre.</p></div>'+
'<div><h5>Coleções</h5><a href="index.html#nascimento">Nascimento &amp; Bebé</a><a href="index.html#menina">Menina</a><a href="index.html#menino">Menino</a><a href="index.html#festa">Festa</a></div>'+
'<div><h5>A sua conta</h5><a href="conta.html">Entrar / Criar conta</a><a href="encomenda.html">Encomenda</a><a href="chat.html">Falar connosco</a></div>'+
'<div><h5>Ajuda</h5><a href="privacidade.html">Privacidade</a><a href="termos.html">Termos e condições</a><a href="chat.html">Entregas e devoluções</a></div></div>'+
'<div class="fbot"><span>© 2026 AMORA — Roupa de bebé e criança</span><span>Pagamento discreto por M-Pesa e e-Mola</span></div></footer>');
paintCart();
let hero=document.querySelector('.hero');
if(hero){for(let i=0;i<14;i++){let s=document.createElement('i');s.className='petal';let z=7+Math.random()*9;s.style.cssText='left:'+(4+Math.random()*92)+'%;width:'+z+'px;height:'+z+'px;animation-duration:'+(9+Math.random()*8)+'s;animation-delay:'+(-Math.random()*14)+'s';hero.appendChild(s);}
hero.insertAdjacentHTML('beforeend','<div class="cue" aria-hidden="true"></div>');
let cap=hero.querySelector('.cap');addEventListener('scroll',()=>{let y=scrollY;if(y<hero.offsetHeight&&cap){cap.style.transform='translateY('+(y*.28)+'px)';cap.style.opacity=Math.max(0,1-y/(hero.offsetHeight*.75));}},{passive:true});}
let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.05,rootMargin:'90px'});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
}
function card(p,i){return '<article class="card reveal" style="transition-delay:'+(i%4*0.08)+'s" onclick="location.href=\'produto.html?id='+p.id+'\'"><div class="ph"><img loading="lazy" src="'+p.img+'" alt="'+p.nome+'"></div><div class="cat">'+p.cat+'</div><h3>'+p.nome+'</h3><div class="pr">'+fmt(p.preco)+'</div></article>';}
async function saveOrder(items,name,phone,email,total,pay,address){let n='AMO-'+new Date().getFullYear()+String(new Date().getMonth()+1).padStart(2,'0')+String(new Date().getDate()).padStart(2,'0')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
await api('/rest/v1/site_orders','POST',{site:SITE,order_number:n,customer_name:name,phone:phone,email:email||'',address:address||'',payment_method:pay,items:items,subtotal:total,total:total,status:'pendente',notes:''});
try{await api('/rest/v1/site_payments','POST',{site:SITE,order_number:n,provider:pay,phone:phone,amount:total,status:'pendente'});
await api('/rest/v1/rpc/upsert_site_customer','POST',{p_site:SITE,p_name:name,p_email:email||'',p_phone:phone,p_address:address||''});}catch(e){}
return n;}
