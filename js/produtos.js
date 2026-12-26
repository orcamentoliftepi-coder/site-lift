/* Página Produtos: grade, filtros, janela do produto e lista de orçamento */
(()=>{
const {zapUrl,esc}=window.LIFT;
const CAT=(window.LIFT_CAT||[]);
const $=id=>document.getElementById(id);
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const CORES={amarelo:'#f2c500',azul:'#1f5fbf',branco:'#fff',cinza:'#9a9b9d',verde:'#1f9a3a',vermelho:'#d62b2b',laranja:'#f07a13',preto:'#222',fumê:'#4b4f55',incolor:'#e9eef2','verde-limão':'#c6e82b','marrom café':'#6b4423'};
const corDe=o=>o.cor||CORES[norm(o.op.split(' · ')[0])]||CORES[o.op.split(' · ')[0].toLowerCase()]||'';
const ehCor=p=>p.ops.length>0&&p.ops.every(o=>corDe(o));
const SEM='img/logo_cinza.png';
const todosTam=p=>{const s=[];p.ops.forEach(o=>o.tam.forEach(t=>{if(!s.includes(t))s.push(t)}));return s};
const faixa=t=>{if(!t.length)return'';const n=t.every(x=>/^\d+$/.test(x));const seg=n&&t.every((x,i)=>!i||+x===+t[i-1]+1);return t.length>3&&seg?`Nº ${t[0]} ao ${t[t.length-1]}`:(n?'Nº ':'Tam. ')+t.join(', ')};
const AREAS=[...new Set(CAT.map(p=>p.cat))];
const FIL=window.LIFT_FILTROS||{profissao:[],empresa:[]};
let fil=null,aberto=null,q='';   /* fil = {t:'profissao'|'empresa'|'area', n:'Pedreiro'} */
const opsDe=t=>t==='area'?AREAS.map(n=>({n})):(FIL[t]||[]);
function passa(p){
  if(!fil)return true;
  if(fil.t==='area')return p.cat===fil.n;
  const seg=(window.LIFT_SEG||{})[p.id],cod=(window.LIFT_COD||{})[fil.n];
  if(seg&&cod)return seg.includes(cod);
  const o=(FIL[fil.t]||[]).find(x=>x.n===fil.n);if(!o)return true;
  const n=norm(p.nome);return o.k.some(k=>n.includes(norm(k)));
}
function tipos(){
  [...$('pfTipos').children].forEach(b=>{const t=b.dataset.t;b.setAttribute('aria-expanded',aberto===t);b.classList.toggle('ativo',!!fil&&fil.t===t)});
  if(!aberto){$('pfOps').hidden=true;return}
  $('pfOps').hidden=false;
  $('pfOps').innerHTML=opsDe(aberto).map(o=>{const n=CAT.filter(p=>{const f=fil;fil={t:aberto,n:o.n};const r=passa(p);fil=f;return r}).length;
    return n?`<button data-n="${esc(o.n)}" aria-pressed="${!!fil&&fil.t===aberto&&fil.n===o.n}">${esc(o.n)}</button>`:''}).join('');
  $('pfOps').classList.remove('entra');void $('pfOps').offsetWidth;$('pfOps').classList.add('entra');
}
$('pfTipos').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;aberto=aberto===b.dataset.t?null:b.dataset.t;tipos()});
$('pfOps').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  fil=fil&&fil.t===aberto&&fil.n===b.dataset.n?null:{t:aberto,n:b.dataset.n};
  if(fil&&innerWidth<=760)aberto=null; /* no celular fecha a lista para mostrar os produtos */
  tipos();desenha();if(fil)$('pfN').scrollIntoView({behavior:LIFT.reduz?'auto':'smooth',block:'start'})});
$('pfQ').addEventListener('input',()=>{q=$('pfQ').value.trim();desenha()});
function limpaFiltro(){fil=null;tipos();desenha()}

function card(p,i){
  const o=p.ops[0]||{img:''},t=todosTam(p);
  const dots=ehCor(p)?`<span class="dots">${p.ops.map(o=>`<i class="dot" style="background:${corDe(o)}" title="${esc(o.op)}"></i>`).join('')}</span>`:(p.ops.length>1?`<span>${p.ops.length} opções</span>`:'');
  return `<button class="pc" data-id="${p.id}" style="--i:${Math.min(i,16)}">
    <span class="pc-img">${o.img?`<img src="${o.img}" alt="${esc(p.nome)}" loading="lazy">`:`<img class="pc-sem" src="${SEM}" alt="">`}</span>
    <span class="pc-tx"><span class="pc-cat">${esc(p.cat)}</span><span class="pc-nome">${esc(p.nome)}</span>${p.ca?`<span class="pc-ca">C.A. ${esc(p.ca)}</span>`:''}
    <span class="pc-pe">${dots}${t.length?`<span>${esc(faixa(t))}</span>`:''}</span></span></button>`;
}
function desenha(){
  const naCat=CAT.filter(passa);
  let l=naCat,par=[];
  if(q){const r=window.LIFT.acha(q,naCat);l=r.exatos;par=r.parecidos}
  $('pg').innerHTML=l.map(card).join('');
  $('pg2').innerHTML=par.map((p,i)=>card(p,i+l.length)).join('');
  $('pgPar').hidden=!par.length;
  $('pfN').innerHTML=(l.length===1?'1 produto':l.length+' produtos')+(fil?` em <span class="pf-termo">${esc(fil.n)}<button id="pfLimpaF" aria-label="Tirar filtro">×</button></span>`:'')+(q?` para <span class="pf-termo">“${esc(q)}”<button id="pfLimpa" aria-label="Limpar busca">×</button></span>`:'');
  $('pgVazio').hidden=l.length+par.length>0;
  $('pgVazioZap').href=zapUrl('Olá! Vim pelo site e estou procurando: '+(q||(fil?fil.n:'EPIs')));
}
$('pfN').addEventListener('click',e=>{if(e.target.id==='pfLimpaF'){limpaFiltro();return}if(e.target.id==='pfLimpa'){$('pfQ').value='';q='';desenha();history.replaceState(null,'',location.pathname)}});
$('pg2').addEventListener('click',e=>{const c=e.target.closest('.pc');if(c)abre(c.dataset.id)});
$('pg').addEventListener('click',e=>{const c=e.target.closest('.pc');if(c)abre(c.dataset.id)});

/* janela do produto */
let at=null,op=0,tm='';
function abre(id,semHist){
  at=CAT.find(p=>p.id===id);if(!at)return;op=0;tm='';
  $('pmCat').textContent=at.cat;$('pmNome').textContent=at.nome;
  $('pmCa').innerHTML=at.ca?`C.A. ${esc(at.ca)} · <a href="https://consultaca.com" target="_blank" rel="noopener">consultar</a>`:'';
  $('pmDesc').textContent=at.desc||'';
  const temOp=at.ops.length>1||(at.ops[0]&&at.ops[0].op);
  $('pmOpsG').hidden=!temOp;
  $('pmOpsT').textContent=ehCor(at)?'Cor':'Opção';
  $('pmOps').innerHTML=at.ops.map((o,i)=>`<button data-i="${i}">${corDe(o)?`<i class="dot" style="background:${corDe(o)}"></i>`:''}${esc(o.op||'Padrão')}</button>`).join('');
  pinta();
  $('pm').classList.add('on');$('pm').setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  if(!semHist&&location.hash!=='#p'+id)history.replaceState(null,'','#p'+id);
  setTimeout(()=>$('pm').querySelector('.pm-x').focus(),50);
}
function pinta(){
  const o=at.ops[op];
  [...$('pmOps').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===op));
  /* troca de foto suave (some no branco e volta), só quando a foto muda de fato */
  const im=$('pmImg'),nova=o.img||SEM,alt=at.nome+(o.op?' – '+o.op:'');
  if(im.dataset.src!==nova){
    const primeira=!im.dataset.src||!$('pm').classList.contains('on');
    im.dataset.src=nova;clearTimeout(im._t);
    if(primeira){im.style.transition='none';im.style.opacity=0;im.src=nova;im.alt=alt;im.onload=()=>{im.style.transition='opacity .45s ease';im.style.opacity=1};if(im.complete)im.onload()}
    else{im.style.transition='opacity .38s ease';im.style.opacity=0;
      const pre=new Image();pre.src=nova;
      im._t=setTimeout(()=>{const vai=()=>{if(im.dataset.src!==nova)return;im.src=nova;im.alt=alt;requestAnimationFrame(()=>{im.style.transition='opacity .5s ease';im.style.opacity=1})};pre.complete?vai():(pre.onload=pre.onerror=vai)},380)}
  }else im.alt=alt;
  if(!o.tam.includes(tm))tm=o.tam.length===1?o.tam[0]:'';
  $('pmTamG').hidden=!o.tam.length;
  $('pmTams').innerHTML=o.tam.map(t=>`<button data-t="${esc(t)}" aria-pressed="${t===tm}">${esc(t)}</button>`).join('');
  $('pmAdd').classList.remove('ok');$('pmAdd').textContent='+ Adicionar à lista';
}
$('pmOps').addEventListener('click',e=>{const b=e.target.closest('button');if(b){op=+b.dataset.i;pinta()}});
$('pmTams').addEventListener('click',e=>{const b=e.target.closest('button');if(b){tm=b.dataset.t;pinta()}});
function fecha(){$('pm').classList.remove('on');$('pm').setAttribute('aria-hidden','true');document.body.style.overflow='';if(location.hash)history.replaceState(null,'',location.pathname+location.search)}
$('pm').addEventListener('click',e=>{if(e.target.closest('[data-fecha]'))fecha()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('pm').classList.contains('on'))fecha()});
const doHash=()=>{const m=location.hash.match(/^#p(\d+)/);if(m)abre(m[1],true)};
addEventListener('hashchange',doHash);

/* lista de orçamento */
const K='liftLista';
let L=[];try{L=JSON.parse(localStorage.getItem(K))||[]}catch(_){}
const salva=()=>{try{localStorage.setItem(K,JSON.stringify(L))}catch(_){}};
function linha(x){return x.n+(x.op?' – '+x.op:'')+(x.t?' – tam. '+x.t:'')+(x.ca?' (C.A. '+x.ca+')':'')}
function lista(){
  $('lista').hidden=!L.length;$('listaN').textContent=L.reduce((s,x)=>s+(+x.q||1),0);
  $('listaUl').innerHTML=L.map((x,i)=>`<li><span>${esc(x.n)}<small>${esc([x.op,x.t&&'tam. '+x.t].filter(Boolean).join(' · ')||' ')}</small></span><input type="number" min="1" value="${x.q||1}" data-i="${i}" aria-label="Quantidade"><button data-r="${i}" aria-label="Remover">×</button></li>`).join('');
  if(!L.length)$('lista').classList.remove('on');
}
$('pmAdd').addEventListener('click',()=>{
  const o=at.ops[op];
  if(o.tam.length>1&&!tm){$('pmTams').animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:300});$('pmTamG').querySelector('b').textContent='Escolha o tamanho';return}
  const x={id:at.id,n:at.nome,ca:at.ca,op:o.op,t:tm,q:1};
  const j=L.findIndex(y=>y.id===x.id&&y.op===x.op&&y.t===x.t);
  if(j>=0)L[j].q=(+L[j].q||1)+1;else L.push(x);
  salva();lista();$('pmAdd').classList.add('ok');$('pmAdd').textContent='✓ Na lista';
  $('lista').classList.remove('pula');void $('lista').offsetWidth;$('lista').classList.add('pula');
  $('pmTamG').querySelector('b').textContent='Tamanhos disponíveis';
});
$('listaBt').addEventListener('click',()=>{const on=$('lista').classList.toggle('on');$('listaBt').setAttribute('aria-expanded',on)});
$('listaUl').addEventListener('input',e=>{const i=e.target.dataset.i;if(i!=null){L[i].q=Math.max(1,+e.target.value||1);salva();$('listaN').textContent=L.reduce((s,x)=>s+(+x.q||1),0)}});
$('listaUl').addEventListener('click',e=>{const r=e.target.dataset.r;if(r!=null){L.splice(+r,1);salva();lista()}});
$('listaLimpa').addEventListener('click',()=>{L=[];salva();lista()});
document.addEventListener('click',e=>{if(!e.target.closest('#lista'))$('lista').classList.remove('on')});

const q0=new URLSearchParams(location.search).get('q');
if(q0){q=q0.trim();$('pfQ').value=q;}
if(new URLSearchParams(location.search).has('busca'))setTimeout(()=>$('pfQ').focus(),400);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="produtos.html?q="]');if(!a)return;e.preventDefault();const v=new URL(a.href).searchParams.get('q')||'';q=v;$('pfQ').value=v;fil=null;aberto=null;tipos();desenha();history.replaceState(null,'','?q='+encodeURIComponent(v));document.querySelectorAll('.res').forEach(r=>r.classList.remove('on'));$('pfN').scrollIntoView({behavior:'smooth',block:'center'})},true);
desenha();lista();doHash();

/* pedido de cotação: janela com nome (opcional) e quantidade (obrigatória); abre o WhatsApp com os itens e o link do PDF */
{
const COT=window.LIFT_COT,pq=$('pq');let itensPq=null,unico=false;
$('pqUn').innerHTML=COT.UNIDADES.map(u=>`<option>${u}</option>`).join('');
try{$('pqNome').value=localStorage.getItem('liftNome')||''}catch(_){}
function abrePq(itens,umSo){
  itensPq=itens;unico=umSo;
  $('pqQtdG').hidden=!umSo;$('pqErro').hidden=true;$('pqQtd').classList.remove('erro');
  $('pqItem').textContent=umSo?itens[0].n:itens.length+(itens.length===1?' item':' itens')+' da sua lista';
  if(umSo){$('pqQtd').value='';$('pqUn').value=COT.unidade(itens[0].nome)}
  pq.classList.add('on');pq.setAttribute('aria-hidden','false');
  setTimeout(()=>(umSo?$('pqQtd'):$('pqNome')).focus({preventScroll:true}),80);
}
function fechaPq(){pq.classList.remove('on');pq.setAttribute('aria-hidden','true')}
pq.addEventListener('click',e=>{if(e.target.closest('[data-pqfecha]'))fechaPq()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&pq.classList.contains('on')){e.stopImmediatePropagation();fechaPq()}},true);
$('pmZap').addEventListener('click',()=>{
  const o=at.ops[op];
  if(o.tam.length>1&&!tm){$('pmTams').animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:300});$('pmTamG').querySelector('b').textContent='Escolha o tamanho';return}
  abrePq([{n:linha({n:at.nome,ca:at.ca,op:o.op,t:tm}),nome:at.nome}],true);
});
$('listaZap').addEventListener('click',()=>{if(L.length)abrePq(L.map(x=>({n:linha(x),nome:x.n,q:+x.q||1})),false)});
$('pqForm').addEventListener('submit',e=>{
  e.preventDefault();
  const nome=$('pqNome').value.trim();
  let itens;
  if(unico){
    const q=parseInt($('pqQtd').value,10);
    if(!(q>0)){$('pqErro').hidden=false;$('pqQtd').classList.add('erro');$('pqQtd').focus();return}
    itens=[[itensPq[0].n,q,$('pqUn').value]];
  }else itens=itensPq.map(x=>[x.n,x.q,COT.unidade(x.nome)]);
  try{localStorage.setItem('liftNome',nome)}catch(_){}
  const d={c:nome,i:itens};
  window.open(zapUrl(COT.mensagem(d)),'_blank','noopener');
  fechaPq();
});
$('pqQtd').addEventListener('input',()=>{$('pqErro').hidden=true;$('pqQtd').classList.remove('erro')});
}
})();
