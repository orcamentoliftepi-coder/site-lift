/* Faixa de campanhas no topo, entre a logo e o menu (pedido do Ian, 26/12/2026).
   As frases passam na horizontal, uma após a outra; o emoji no fim de cada uma separa os assuntos.
   Ela começa logo depois da logo (e do enfeite de tema, se houver) e some suavemente antes de chegar neles.
   Prévia fora do período: ?faixa=1 (vale para a aba). ?faixa=0 desliga. */
(function(){
  var FAIXA={
    de:'2027-01-02',ate:'2027-03-31',
    frases:[
      'Sol de Palmas não perdoa. Empresas que fecharem compras acima de R$ 500 levam um boné árabe de graça para proteger os colaboradores do Sol, enquanto durar o estoque! ☀️',
      'Cuidar de você vale mais! Compras no CPF acima de R$ 150, pagando no PIX você ganha uma luva de látex ou um protetor auricular, enquanto durar o estoque. 🥰',
      'Tem restaurante, lanchonete ou pizzaria em Palmas? Peça seu kit amostra grátis de luvas e toucas e receba no mesmo dia! 🍕'
    ],
    vel:38 /* pixels por segundo */
  };
  var q=window.LIFT_FAIXA_FORCA||(location.search.match(/[?&]faixa=(\w+)/)||[])[1];
  try{if(q)sessionStorage.setItem('liftFaixa',q);q=q||sessionStorage.getItem('liftFaixa')}catch(e){}
  var d=new Date(),hoje=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
  var liga=q?q!=='0':(hoje>=FAIXA.de&&hoje<=FAIXA.ate);
  if(!liga)return;
  function monta(){
    var hd=document.getElementById('topo'),lg=hd&&hd.querySelector('.logo');if(!lg||hd.querySelector('.fcamp'))return;
    var fx=document.createElement('div');fx.className='fcamp';fx.setAttribute('role','marquee');fx.setAttribute('aria-label',FAIXA.frases.join(' '));
    var tr=document.createElement('div');tr.className='faixa-trilho';tr.setAttribute('aria-hidden','true');
    var um=document.createElement('span');um.className='faixa-volta';
    FAIXA.frases.forEach(function(f){var s=document.createElement('span');s.className='faixa-frase';s.textContent=f;um.appendChild(s)});
    tr.appendChild(um);tr.appendChild(um.cloneNode(true));fx.appendChild(tr);
    lg.insertAdjacentElement('afterend',fx);hd.classList.add('com-faixa');
    function tempo(){var w=um.getBoundingClientRect().width;if(w)tr.style.animationDuration=(w/FAIXA.vel)+'s'}
    tempo();addEventListener('resize',tempo);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(tempo);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',monta);else monta();
})();
