/* LIFT: comportamento comum a todas as páginas */
window.LIFT=(()=>{
const ZAP='5563992668827';
const zapUrl=t=>`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduz=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* topo muda ao rolar */
const topo=document.getElementById('topo');
const zap=document.getElementById('zap');
let mini=null;
function onScroll(){
  const y=scrollY;
  topo&&topo.classList.toggle('rolou',y>40);
  const m=!!window.LIFT_ZAP_MINI||y>innerHeight*.35;
  if(zap&&m!==mini){mini=m;zap.classList.toggle('mini',m);ping()}
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* botão do WhatsApp: chama atenção de tempos em tempos */
function ping(){if(!zap||reduz)return;zap.classList.remove('ping');void zap.offsetWidth;zap.classList.add('ping')}
if(zap){
  zap.href=zapUrl('Olá! Vim pelo site e gostaria de falar com o time da LIFT.');
  setTimeout(ping,2600);
  setInterval(()=>{if(mini&&!document.hidden)ping()},9000);
}

/* menu do celular */
const sand=document.getElementById('sand');
if(sand){

  /* linhas do menu desenhadas em canvas (cinza no claro, branco no escuro) */
  const linhas=sand.querySelectorAll('canvas'),mq=matchMedia('(prefers-color-scheme: dark)');
  const pinta=()=>{const h=document.documentElement,esc=h.classList.contains('escuro')||(mq.matches&&!h.classList.contains('claro'));
    const cor=esc?'#fff':getComputedStyle(sand).color;
    linhas.forEach(cv=>{const x=cv.getContext('2d');x.clearRect(0,0,52,6);x.fillStyle=cor;x.beginPath();x.roundRect?x.roundRect(0,0,52,6,3):x.rect(0,0,52,6);x.fill()})};
  pinta();mq.addEventListener&&mq.addEventListener('change',pinta);
  new MutationObserver(pinta).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  const fecha=()=>{document.body.classList.remove('menu');sand.setAttribute('aria-expanded','false')};
  sand.onclick=()=>{const on=document.body.classList.toggle('menu');sand.setAttribute('aria-expanded',on)};
  document.querySelectorAll('.menu-cel a').forEach(a=>a.addEventListener('click',fecha));
  addEventListener('keydown',e=>{if(e.key==='Escape'){fecha()}});
}

/* marca a página atual no menu */
const pgN=p=>p.replace(/\.html$/,'').replace(/\/index$/,'/');
const aqui=pgN(location.pathname);
document.querySelectorAll('.links a,.menu-cel a').forEach(a=>{if(pgN(new URL(a.href,location.href).pathname)===aqui)a.setAttribute('aria-current','page')});

/* revelar ao rolar */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.revela').forEach(el=>io.observe(el));

/* produtos do catálogo 2026 (nome + C.A.), usados na busca e na ficha de EPI */
const PRODUTOS=[{"n": "Avental de raspa de couro com emenda Plastcor 90x60 cm", "ca": "35.231"}, {"n": "Avental de bagum branco de amarrar Medeiros", "ca": "37.634"}, {"n": "Bota de PVC Vulcaflex cano médio antiderrapante", "ca": "42.291"}, {"n": "Bota Vulcaflex bidensidade elástico bico PVC 10VB48-BP", "ca": "43.377"}, {"n": "Bota Marluvas bidensidade nobuck cadarço bico PVC 50B26-CB-BP", "ca": "45.611"}, {"n": "Botina de segurança Crival CP080 elástico bico PVC", "ca": "40.043"}, {"n": "Botina de segurança Crival elástico sem biqueira", "ca": "31.701"}, {"n": "Bota Crival Infinity 095G bidensidade biqueira de aço", "ca": "30.259"}, {"n": "Bota Crival MB400 manobreiro biqueira composite e palmilha antiperfuro", "ca": "51.983"}, {"n": "Bota Crival Micro300 microfibra biqueira composite e palmilha antiperfuro", "ca": "51.524"}, {"n": "Sapato polimérico bidensidade antiderrapante", "ca": "42.031"}, {"n": "Capacete de proteção Vonder aba frontal tipo II classe B com carneira", "ca": "31.469"}, {"n": "Capacete de eletricista Plastcor aba total tipo I classe B com carneira", "ca": "25.883"}, {"n": "Capacete de proteção aba frontal tipo II classe B com carneira", "ca": "5862"}, {"n": "Capacete de proteção 3M H-700 aba frontal com carneira e jugular", "ca": ""}, {"n": "Touca de proteção clipada em TNT branca", "ca": ""}, {"n": "Protetor facial Carbografite incolor acoplável ao capacete com abafador 15 dB", "ca": "25.720 / 25.721"}, {"n": "Jugular para capacete Plastcor cinza", "ca": ""}, {"n": "Cinto tipo paraquedista uma conexão Plastcor PL1071", "ca": "46.668"}, {"n": "Talabarte com um gancho Plastcor PL2003", "ca": "46.668"}, {"n": "Cinto tipo paraquedista duas conexões MG Cinto", "ca": "35.513"}, {"n": "Cinto tipo paraquedista três conexões MG Cinto", "ca": "36.810"}, {"n": "Talabarte em Y com absorvedor de energia MG Cinto", "ca": ""}, {"n": "Talabarte de posicionamento em corda MG Cinto", "ca": ""}, {"n": "Trava-quedas com extensor em fita 12 mm MG Cinto", "ca": ""}, {"n": "Luva tricotada tátil banhada em PU", "ca": "30.916 / 37.816 / 29.014"}, {"n": "Luva tricotada pigmentada quatro fios", "ca": "46.575"}, {"n": "Luva de látex impermeável com forro", "ca": "15.532"}, {"n": "Luva de neoprene bicolor impermeável com forro", "ca": "16.779"}, {"n": "Luva tricotada banhada em látex vulcanizado", "ca": "51.343"}, {"n": "Luva tricotada banhada em látex corrugado", "ca": "38.800"}, {"n": "Luva tricotada banhada em poliéster corrugado", "ca": "41.737"}, {"n": "Luva tricotada banhada em nitrilo", "ca": "25.084"}, {"n": "Luva nitrílica sem forro punho 45 cm", "ca": "44.466"}, {"n": "Luva de PVC forrada punho 45 cm", "ca": "46.837"}, {"n": "Luva tricotada com punho acabamento em nitrilo", "ca": ""}, {"n": "Luva de nitrilo Sensi Black Slim sem pó preta", "ca": ""}, {"n": "Luva petroleira vaqueta total", "ca": "35.234"}, {"n": "Luva petroleira mista sem reforço", "ca": "35.234"}, {"n": "Luva de raspa de couro punho 18 cm", "ca": "40.750"}, {"n": "Luva de nitrilo super-resistente Ignite Supermax", "ca": "48.823"}, {"n": "Mangote de raspa de couro Plastcor", "ca": "35.234"}, {"n": "Máscara Allteck com filtro para gases VO/GA", "ca": "33.596"}, {"n": "Máscara de solda com escurecimento automático", "ca": ""}, {"n": "Respirador PFF2 MFQ com válvula", "ca": "36.857"}, {"n": "Óculos de proteção tipo Águia", "ca": "36.655"}, {"n": "Óculos de proteção tipo Fênix", "ca": "28.018"}, {"n": "Protetor auricular tipo plug 15 dB com cordão", "ca": "51.378"}, {"n": "Protetor auricular tipo concha 11 dB", "ca": "19.714"}, {"n": "Colete de sinalização Danny com bolso e faixa refletiva", "ca": ""}, {"n": "Camisa de proteção uniforme NR-10 risco II Ledan", "ca": "43.836"}, {"n": "Calça de proteção uniforme NR-10 risco II Ledan", "ca": "43.834"}];
/* busca: produto escolhido abre o WhatsApp */
const PROD=[...PRODUTOS.map(p=>p.n),'Capa de chuva','Cone de sinalização','Corrente de sinalização','Fita zebrada','Cavalete piso molhado','Bastão de sinalização','Sinalizador de degraus fotoluminescente','Luva nitrílica descartável','Perneira'];
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
/* busca inteligente: exatos (todas as palavras no nome) + "também podem servir" (sinônimos, mesma categoria, descrição) */
const SIN=[
 ['bota','botina','coturno','sapato','calcado','babuche','galocha','tenis','sapatao','bota de borracha','bota de pvc'],
 ['capacete','casco','carneira','jugular','suspensao'],
 ['oculos','lente','protetor facial','viseira','mascara de solda','solda','escudo'],
 ['protetor auricular','abafador','concha','plug','tampao','ouvido','ruido','auditivo','auricular'],
 ['mascara','respirador','pff2','pff','poeira','filtro','respiratoria'],
 ['luva','mangote','mao','maos','braco'],
 ['cinto','cinturao','paraquedista','talabarte','trava quedas','trava-quedas','corda','mosquetao','altura','linha de vida','ancoragem'],
 ['colete','refletivo','faixa refletiva'],
 ['avental','jaleco','uniforme','roupa','capa de chuva','capa','chuva','impermeavel'],
 ['cone','corrente','pedestal','cavalete','fita zebrada','zebrada','tela tapume','tapume','sinalizador','sinalizacao','isolamento','placa','espelho','piso tatil'],
 ['protetor solar','solar','sol','bone','bone arabe','repelente','mosquito'],
 ['touca','cabelo','descartavel'],
 ['lanterna','luz'],
];
const raiz=w=>w.length>4&&w.endsWith('s')?w.slice(0,-1):w;
function acha(t,cat){
  const L=(cat||window.LIFT_CAT||[]);
  const STOP=['de','da','do','das','dos','para','com','em','e','a','o','pra','um','uma','tipo'];
  const ws=norm(t).split(/\s+/).filter(w=>w&&!STOP.includes(w)).map(raiz);
  if(!ws.length)return{exatos:[],parecidos:[]};
  const tx=p=>norm(p.nome+' '+p.ca+' '+p.ops.map(o=>o.op).join(' '));
  const exatos=L.filter(p=>ws.every(w=>tx(p).includes(w)));
  const viz=new Set();
  const frase=ws.join(' ');
  SIN.forEach(g=>{if(g.some(s=>ws.some(w=>s===w||s.startsWith(w)&&w.length>=4||w.startsWith(s)&&s.length>=4)||frase.includes(s)&&s.length>=4))g.forEach(s=>viz.add(s))});
  const cats=new Set(exatos.map(p=>p.cat));
  const pts=new Map();
  L.forEach(p=>{if(exatos.includes(p))return;const n=norm(p.nome);let s=0;
    viz.forEach(v=>{if(n.startsWith(v))s=Math.max(s,5);else if(n.includes(v))s=Math.max(s,3)});
    if(ws.some(w=>w.length>=4&&n.includes(w)))s=Math.max(s,6);else if(ws.some(w=>w.length>=4&&tx(p).includes(w)))s=Math.max(s,4);
    if(cats.has(p.cat))s=Math.max(s,2);
    if(!s&&ws.every(w=>w.length>=4&&norm(p.desc||'').includes(w)))s=1;
    if(s)pts.set(p,s)});
  const parecidos=[...pts].sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,24);
  return{exatos,parecidos};
}
function busca(q,res){
  if(!q||!res)return;
  q.addEventListener('input',()=>{
    const t=q.value.trim();if(!t){res.classList.remove('on');return}
    const p=norm(t).split(/\s+/);
    const {exatos,parecidos}=acha(t);
    const hc=[...exatos,...parecidos].slice(0,5),tot=exatos.length+parecidos.length;
    const hits=hc.length?[]:PROD.filter(x=>p.every(w=>norm(x).includes(w))).slice(0,5);
    res.innerHTML=hc.map(x=>`<a href="/produtos#p${x.id}">${esc(x.nome)}<small>${exatos.includes(x)?'ver produto':'pode servir'}</small></a>`).join('')+
      (tot?`<a class="ver" href="/produtos?q=${encodeURIComponent(t)}">Ver itens<small>${tot} ${tot===1?'item':'itens'} →</small></a>`:'')+
      hits.map(x=>`<a href="${zapUrl('Olá! Vim pelo site e tenho interesse em: '+x)}" target="_blank" rel="noopener">${esc(x)}<small>pedir orçamento</small></a>`).join('')+
      `<a class="wa" href="${zapUrl('Olá! Vim pelo site e estou procurando: '+t)}" target="_blank" rel="noopener">${tot||hits.length?'Não é isso?':'Não encontrou?'} Pergunte ao nosso time<small>→</small></a>`;
    res.classList.add('on');
  });
  q.addEventListener('keydown',e=>{if(e.key==='Enter'&&q.value.trim()){e.preventDefault();location.href='/produtos?q='+encodeURIComponent(q.value.trim())}});
  document.addEventListener('click',e=>{if(!e.target.closest('.busca,#lupaBtn'))res.classList.remove('on')});
}

/* lupa do topo nas páginas sem busca própria: leva à busca de Produtos */
addEventListener('DOMContentLoaded',()=>{const lb=document.getElementById('lupaBtn');if(!lb||document.getElementById('res'))return;
  lb.addEventListener('click',()=>{const f=document.getElementById('pfQ');if(f){f.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>f.focus(),300)}else location.href='/produtos?busca=1'})});

/* transição entre páginas do site */
(()=>{
  const h=document.documentElement;
  if(h.classList.contains('casa')){requestAnimationFrame(()=>requestAnimationFrame(()=>{h.classList.add('casa-vai');setTimeout(()=>h.classList.remove('casa','casa-vai'),1700)}))}
  if(h.classList.contains('chegando')){requestAnimationFrame(()=>{h.classList.add('chegou');h.classList.remove('chegando');setTimeout(()=>h.classList.remove('chegou'),1200)})}
  addEventListener('pageshow',e=>{if(e.persisted)h.classList.remove('saindo','saindo-casa','chegando','chegou','casa','casa-vai')});
  if(reduz)return;
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    if(a.target==='_blank'||a.hasAttribute('download'))return;
    const u=new URL(a.href,location.href);
    const pag=p=>p.replace(/\/index\.html$|\/$/,'/').replace(/\.html$/,'');
    if(u.origin!==location.origin||!/(\.html|\/|\/[a-z-]+)$/.test(u.pathname)||pag(u.pathname)===pag(location.pathname))return;
    e.preventDefault();
    const casa=pag(u.pathname).endsWith('/'); /* indo para a home: tela clareia em branco */
    try{sessionStorage.setItem('liftTroca',casa?'casa':'1')}catch(_){}
    h.classList.add(casa?'saindo-casa':'saindo');setTimeout(()=>{location.href=a.href},casa?520:700);
  });
})();
return {ZAP,zapUrl,esc,reduz,busca,acha,norm,PRODUTOS};
})();

/* busca de C.A.: só números; confere se o C.A. existe (/api/ca/<n> no nosso Worker) e abre a página dele no consultaca.com */
const caCache={};
const caConfere=n=>caCache[n]||(caCache[n]=fetch('/api/ca/'+n).then(r=>r.ok?r.json():{existe:null}).then(j=>j.existe).catch(()=>null));
document.querySelectorAll('.ca-busca').forEach(f=>{
  const i=f.querySelector('input'),av=f.querySelector('.ca-aviso');let t,d;
  const avisa=(m,ms)=>{av.textContent=m;f.classList.add('avisa');clearTimeout(t);t=setTimeout(()=>f.classList.remove('avisa'),ms||2600)};
  i.addEventListener('input',()=>{const so=i.value.replace(/\D/g,'');if(so!==i.value){i.value=so;avisa('O campo para procurar C.A. só aceita números.')}
    clearTimeout(d);if(so.length>=3)d=setTimeout(()=>caConfere(+so),350)}); /* confere enquanto digita: no Enter a resposta já está pronta */
  f.addEventListener('submit',async e=>{e.preventDefault();const n=+i.value.replace(/\D/g,'')||0;
    if(!n){avisa('Digite o número do C.A.');i.focus();return}
    const url='https://consultaca.com/'+n;
    let pronto;caConfere(n).then(v=>pronto={v});await new Promise(r=>setTimeout(r,0));
    if(pronto){ if(pronto.v===false){avisa('Não encontramos esse C.A. Verifique se o número está correto.',3000);return}
      window.open(url,'_blank','noopener');return}
    /* resposta ainda não chegou: abre a aba já (sem bloqueio de pop-up) e decide em seguida */
    const w=window.open('','_blank');f.classList.add('buscando');
    const v=await caConfere(n);f.classList.remove('buscando');
    if(v===false){if(w)w.close();avisa('Não encontramos esse C.A. Verifique se o número está correto.',3000);return}
    if(w){try{w.opener=null}catch(_){}w.location.href=url}else location.href=url});
});
