/* Temas por data da LIFT (pedido do Ian, 26/12/2026).
   Cada tema tem período (mês-dia, ano não importa). Prévia fora da data: ?tema=<id> (vale para a aba). ?tema=nenhum desliga.
   Por enquanto: neve (Natal, 15 a 25/12). Os demais entram aqui com o mesmo formato. */
(function(){
  var TEMAS=[
    {id:'neve',de:'12-15',ate:'12-25'}
  ];
  function md(d){return ('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function ativo(t,hoje){return t.de<=t.ate?(hoje>=t.de&&hoje<=t.ate):(hoje>=t.de||hoje<=t.ate)}
  var tema=null,q=(location.search.match(/[?&]tema=([\w-]+)/)||[])[1];
  try{if(q)sessionStorage.setItem('liftTema',q);q=q||sessionStorage.getItem('liftTema')}catch(e){}
  if(q){tema=q==='nenhum'?null:q}
  else{var h=md(new Date());for(var i=0;i<TEMAS.length;i++)if(ativo(TEMAS[i],h)){tema=TEMAS[i].id;break}}
  if(!tema)return;
  document.documentElement.setAttribute('data-tema',tema);
  window.LIFT_TEMA=tema;
  if(tema==='neve')window.LIFT_TEMA_SEMVIDEO=true;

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
})();
