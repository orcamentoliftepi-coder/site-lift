/* Temas por data da LIFT (pedido do Ian, 26/12/2026).
   Cada tema tem período (mês-dia, ano não importa). Prévia fora da data: ?tema=<id> (vale para a aba). ?tema=nenhum desliga.
   Por enquanto: neve (Natal, 15 a 25/12). Os demais entram aqui com o mesmo formato. */
(function(){
  var TEMAS=[
    {id:'neve',de:'12-15',ate:'12-25'},
    {id:'fogos',de:'12-27',ate:'01-01'},  /* Ano Novo, aprovado pelo Ian 26/12 */
    {id:'janeiro',de:'01-05',ate:'01-31'}  /* Janeiro Branco, aprovado pelo Ian 26/12 */
  ];
  function md(d){return ('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function ativo(t,hoje){return t.de<=t.ate?(hoje>=t.de&&hoje<=t.ate):(hoje>=t.de||hoje<=t.ate)}
  var tema=null,q=window.LIFT_TEMA_FORCA||(location.search.match(/[?&]tema=([\w-]+)/)||[])[1];
  try{if(q)sessionStorage.setItem('liftTema',q);q=q||sessionStorage.getItem('liftTema')}catch(e){}
  if(q){tema=q==='nenhum'?null:q}
  else{var h=md(new Date());for(var i=0;i<TEMAS.length;i++)if(!TEMAS[i].fora&&ativo(TEMAS[i],h)){tema=TEMAS[i].id;break}}
  if(!tema)return;
  document.documentElement.setAttribute('data-tema',tema);
  window.LIFT_TEMA=tema;
  if(tema==='neve'||tema==='fogos')window.LIFT_TEMA_SEMVIDEO=true;

  /* ---------- NEVE: flocos caindo no lugar do vídeo da home ---------- */
  if(tema==='neve'){
    var inicia=function(){
      var hero=document.getElementById('hero');if(!hero)return;
      var cv=document.createElement('canvas');cv.className='tema-fundo';cv.setAttribute('aria-hidden','true');
      hero.insertBefore(cv,hero.firstChild);
      var x=cv.getContext('2d'),W=0,H=0,R=Math.min(devicePixelRatio||1,2),F=[];
      var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
      var mq=matchMedia('(prefers-color-scheme: dark)');
      var escuro=function(){return document.documentElement.classList.contains('escuro')||mq.matches};
      function mede(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*R;cv.height=H*R;x.setTransform(R,0,0,R,0,0);
        var n=Math.round(Math.min(150,W*H/6500));while(F.length<n)F.push(novo(true));F.length=n}
      function novo(inicio){var z=Math.random();return{x:Math.random()*W,y:inicio?Math.random()*H:-10,z:z,r:1+z*3.2,v:.25+z*.9,a:Math.random()*6.28,s:.004+Math.random()*.01,d:.3+Math.random()*.8}}
      function quadro(){
        var esc=escuro();
        var g=x.createLinearGradient(0,0,0,H);
        if(esc){g.addColorStop(0,'#08111f');g.addColorStop(.55,'#0d1d33');g.addColorStop(1,'#091424')}
        else{g.addColorStop(0,'#ffffff');g.addColorStop(.6,'#f1f2f4');g.addColorStop(1,'#e6e8eb')}
        x.fillStyle=g;x.fillRect(0,0,W,H);
        for(var i=0;i<F.length;i++){var f=F[i];
          if(!calmo){f.a+=f.s;f.y+=f.v;f.x+=Math.sin(f.a)*f.d*.6+.15}
          if(f.y>H+10||f.x>W+10){F[i]=novo(false);continue}
          var al=.35+f.z*.55;
          x.fillStyle=esc?'rgba(190,210,235,'+al*.75+')':'rgba(150,156,164,'+al*.8+')';
          x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill()}
        if(!calmo&&!document.hidden)requestAnimationFrame(quadro);else rodando=false}
      var rodando=true;mede();addEventListener('resize',mede);quadro();
      document.addEventListener('visibilitychange',function(){if(!document.hidden&&!calmo&&!rodando){rodando=true;requestAnimationFrame(quadro)}});
    };
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inicia);else inicia();
  }
  /* ---------- FOGOS: fogos de artifício em loop no lugar do vídeo da home (Ano Novo) ---------- */
  if(tema==='fogos'){
    var iniciaF=function(){
      var hero=document.getElementById('hero');if(!hero)return;
      var cv=document.createElement('canvas');cv.className='tema-fundo';cv.setAttribute('aria-hidden','true');
      hero.insertBefore(cv,hero.firstChild);
      var x=cv.getContext('2d'),W=0,H=0,R=Math.min(devicePixelRatio||1,2),fog=[],pt=[],prox=0,rodando=true;
      var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,mq=matchMedia('(prefers-color-scheme: dark)');
      var de=document.documentElement;
      var escuro=function(){return de.classList.contains('escuro')||(mq.matches&&!de.classList.contains('claro'))};
      var COR_E=['#ffd36b','#ffffff','#01c84b','#7fd8ff','#ff8fa3','#ffb347'];
      var COR_C=['#c9a227','#9aa0a6','#01c84b','#b0b5bb','#d4af37','#7d848c'];
      function mede(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*R;cv.height=H*R;x.setTransform(R,0,0,R,0,0)}
      var G=.06; /* gravidade: a subida vira parábola */
      function lanca(){var lado=Math.random(),fx,vx,ap=H*(.12+Math.random()*.36),h0=H+10;
        if(lado<.35){fx=W*(.3+Math.random()*.4);vx=(Math.random()-.5)*.6}            /* de baixo, quase reto */
        else{var esq=lado<.675;fx=esq?W*(-.02+Math.random()*.14):W*(.88+Math.random()*.14); /* diagonal, das laterais para o centro */
          var alvoX=W*(.3+Math.random()*.4),tempo=Math.sqrt(2*(h0-ap)/G);vx=(alvoX-fx)/tempo}
        fog.push({x:fx,y:h0,vx:vx,vy:-Math.sqrt(2*G*(h0-ap)),c:Math.floor(Math.random()*6)})}
      function estoura(f){var n=Math.round(46+Math.random()*30),forca=(Math.max(320,Math.min(W*.6,H))/320)*(1.7+Math.random()*1.1),pal=escuro()?COR_E:COR_C,c=pal[f.c];
        for(var i=0;i<n;i++){var a=i/n*6.283+Math.random()*.15,v=forca*(.55+Math.random()*.5);pt.push({x:f.x,y:f.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,v:1,c:c,r:1+Math.random()*1.3,b:Math.random()<.3})}}
      var t0=0;
      function quadro(t){
        var esc=escuro(),dt=t0?Math.min(2.5,(t-t0)/16.7):1;t0=t;
        x.globalCompositeOperation='source-over';x.globalAlpha=1;
        x.fillStyle=esc?'#090a0e':'#fff';x.fillRect(0,0,W,H);
        if(t>prox){lanca();if(Math.random()<.45)lanca();if(W>900&&Math.random()<.5)lanca();prox=t+550+Math.random()*750}
        x.globalCompositeOperation=esc?'lighter':'source-over';x.lineCap='round';
        for(var i=fog.length-1;i>=0;i--){var f=fog[i];f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=G*dt;
          x.strokeStyle=esc?'rgba(255,230,180,.85)':'rgba(130,130,130,.7)';x.lineWidth=1.6;x.beginPath();x.moveTo(f.x,f.y);x.lineTo(f.x-f.vx*3,f.y-f.vy*3);x.stroke();
          if(f.vy>-.6){estoura(f);fog.splice(i,1)}}
        for(var j=pt.length-1;j>=0;j--){var p=pt[j];p.vx*=Math.pow(.975,dt);p.vy=p.vy*Math.pow(.975,dt)+.035*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.v-=(.0105+(p.b?.004:0))*dt;
          if(p.v<=0){pt.splice(j,1);continue}
          var al=p.b?(p.v*(.5+.5*Math.sin(t/40+j))):p.v;
          x.globalAlpha=Math.max(0,al)*(esc?1:.9);x.strokeStyle=p.c;x.lineWidth=p.r*1.5;
          x.beginPath();x.moveTo(p.x-p.vx*4,p.y-p.vy*4);x.lineTo(p.x,p.y);x.stroke()}
        x.globalAlpha=1;
        if(!document.hidden)requestAnimationFrame(quadro);else rodando=false}
      function fundo(){x.globalCompositeOperation='source-over';x.fillStyle=escuro()?'#090a0e':'#fff';x.fillRect(0,0,W,H)}
      /* "Feliz <ano>" em cursiva cinza, no meio entre o topo e a frase */
      var fl=document.createElement('link');fl.rel='stylesheet';fl.href='https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&display=swap';document.head.appendChild(fl);
      var hj=new Date(),ano=hj.getMonth()===11?hj.getFullYear()+1:hj.getFullYear();
      var fz=document.createElement('div');fz.className='tema-feliz';fz.textContent='Feliz '+ano;fz.setAttribute('aria-hidden','true');hero.appendChild(fz);
      function posFeliz(){var tp=document.getElementById('topo'),fr=document.getElementById('frase');if(!fr)return;
        var hr=hero.getBoundingClientRect(),a=tp?tp.getBoundingClientRect().bottom:0,b=fr.getBoundingClientRect().top;
        fz.style.top=((a+b)/2-hr.top-scrollY*0)+'px'}
      posFeliz();addEventListener('resize',posFeliz);addEventListener('load',posFeliz);setTimeout(posFeliz,1600);
      mede();fundo();addEventListener('resize',function(){mede();fundo()});
      new MutationObserver(fundo).observe(de,{attributes:true,attributeFilter:['class']});
      if(calmo){lanca();fog[0].y=fog[0].alvo;estoura(fog[0]);fog=[];for(var k=0;k<30;k++)quadro(k*16.7);return}
      requestAnimationFrame(quadro);
      document.addEventListener('visibilitychange',function(){if(!document.hidden&&!rodando){rodando=true;t0=0;requestAnimationFrame(quadro)}});
    };
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciaF);else iniciaF();
  }
  /* ---------- LAÇO das campanhas do mês, logo à DIREITA da logo (a logo continua no canto esquerdo) ---------- */
  var LACO={janeiro:'branco',setembro:'amarelo',outubro:'rosa',novembro:'azul'};
  var COR_LACO={ /* borda, claro, escuro, parte de trás */
    branco:['#aeb3b9','#ffffff','#dfe2e6','#c9cdd2'],
    amarelo:['#a87a00','#ffe680','#f2b705','#cf9a00'],
    rosa:['#a8285f','#ffc0da','#ec5f9b','#c94482'],
    azul:['#173f80','#9fd0ff','#2f7de1','#2160b5']};
  function svgLaco(c,id){
    var k=COR_LACO[c],G='url(#'+id+')';
    var alca='M30 47C38 35 45 22 41 12C37 3 23 3 19 12C15 22 22 35 30 47';
    var faixa=function(d,cor){return '<path d="'+d+'" stroke="'+k[0]+'" stroke-opacity=".75" stroke-width="12.4"/>'+
      '<path d="'+d+'" stroke="'+cor+'" stroke-width="11.2"/>'+
      '<path d="'+d+'" stroke="#fff" stroke-opacity=".6" stroke-width="3.6" filter="url(#'+id+'b)" transform="translate(-1.8 -.6)"/>'+
      '<path d="'+d+'" stroke="#000" stroke-opacity=".10" stroke-width="2.4" filter="url(#'+id+'b)" transform="translate(2.6 .8)"/>'};
    return '<svg viewBox="2 -2 56 94"><defs>'+
      '<linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+k[1]+'"/><stop offset=".55" stop-color="'+k[2]+'"/><stop offset="1" stop-color="'+k[1]+'"/></linearGradient>'+
      '<linearGradient id="'+id+'t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+k[3]+'"/><stop offset="1" stop-color="'+k[2]+'"/></linearGradient>'+
      '<filter id="'+id+'b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".9"/></filter>'+
      '<filter id="'+id+'s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="-1" dy="1.2" stdDeviation="1.1" flood-opacity=".28"/></filter>'+
      '<mask id="'+id+'m"><rect width="60" height="92" fill="#fff"/>'+
      '<polygon points="6.43,82.06 4.39,86.62 17.53,92.50 19.57,87.94 15.45,79.52" fill="#000"/>'+
      '<polygon points="40.43,87.94 42.47,92.50 55.61,86.62 53.57,82.06 44.55,79.52" fill="#000"/></mask></defs>'+
      '<g fill="none" stroke-linejoin="round" mask="url(#'+id+'m)">'+
      faixa('M30 47L13 85','url(#'+id+'t)')+       /* ponta de trás (mais escura) */
      faixa(alca,G)+                                 /* alça */
      '<g filter="url(#'+id+'s)">'+faixa('M30 47L47 85',G)+'</g>'+ /* ponta da frente, com sombra */
      '</g></svg>'}
  if(LACO[tema]){
    var poeLaco=function(){
      var lg=document.querySelector('#topo .logo');if(!lg||lg.querySelector('.tema-laco'))return;
      var sp=document.createElement('span');sp.className='tema-laco';sp.setAttribute('aria-hidden','true');
      sp.innerHTML=svgLaco(LACO[tema],'lc'+tema);lg.appendChild(sp)};
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',poeLaco);else poeLaco();
  }

  /* ---------- JANEIRO BRANCO: mensagem + frase aleatória + botão da NR-1 ---------- */
  if(tema==='janeiro'){
    var FRASES=[
      'Saúde mental também é segurança no trabalho.',
      'Pausas fazem parte de um trabalho seguro.',
      'Respeito no trabalho protege a mente.',
      'Pedir ajuda é sinal de força.',
      'Metas justas também previnem acidentes.',
      'Cansaço extremo também é um risco.',
      'Ambiente saudável começa pelo diálogo.',
      'Assédio é risco psicossocial. Denuncie.',
      'Mente cuidada, trabalho mais seguro.',
      'Escutar a equipe também previne acidentes.',
      'Estresse constante não é normal.',
      'Descanso também faz parte do trabalho.',
      'Ninguém precisa enfrentar tudo sozinho.',
      'Riscos psicossociais também se gerenciam.',
      'A NR-1 também cuida da saúde mental.',
      'Bom clima na equipe também é prevenção.',
      'Sobrecarga também é risco ocupacional.',
      'Quem está bem trabalha com mais segurança.'
    ];
    var iniciaJ=function(){
      var hero=document.getElementById('hero');if(!hero)return;
      var ult=-1;try{ult=+sessionStorage.getItem('liftFraseJan')}catch(e){}
      var n;do{n=Math.floor(Math.random()*FRASES.length)}while(n===ult&&FRASES.length>1);
      try{sessionStorage.setItem('liftFraseJan',n)}catch(e){}
      var bx=document.createElement('div');bx.className='tema-jan';
      bx.innerHTML='<p class="tj-t">Janeiro, mês da saúde mental</p><p class="tj-f"></p><a class="tj-b" href="downloads.html#nr-1">Leia a NR-1</a>';
      bx.querySelector('.tj-f').textContent=FRASES[n];hero.appendChild(bx);
      function pos(){var tp=document.getElementById('topo'),fr=document.getElementById('frase');if(!fr)return;
        var hr=hero.getBoundingClientRect(),a=tp?tp.getBoundingClientRect().bottom:0,b=fr.getBoundingClientRect().top;
        bx.style.top=(a+(b-a)*.44-hr.top)+'px'}
      pos();addEventListener('resize',pos);addEventListener('load',pos);setTimeout(pos,1600);
    };
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciaJ);else iniciaJ();
  }
})();
