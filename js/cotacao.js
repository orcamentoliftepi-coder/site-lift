/* Pedido de Cotação: monta o documento (modelo do Ian, A4) e o link que vai na mensagem do WhatsApp.
   O WhatsApp não aceita anexar arquivo por link; por isso a mensagem leva os itens em texto
   e um link para cotacao.html, que mostra o documento pronto e baixa o PDF. */
window.LIFT_COT=(()=>{
  const PAR=/\b(luva|bota|botina|sapato|coturno|mangote|perneira)\b/i;
  const unidade=nome=>PAR.test(nome)?'PAR':'UND';
  const UNIDADES=['UND','PAR','CX','PCT','KIT','M','ROLO'];

  /* dados = {c: cliente, i: [[descrição, quantidade, unidade], ...]} -> texto curto para o link */
  const b64=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const deB64=s=>decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))));
  const codifica=d=>b64(JSON.stringify(d));
  const decodifica=s=>{try{const d=JSON.parse(deB64(s));if(d&&Array.isArray(d.i))return d}catch(_){}return null};
  const BASE=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?location.origin+'/':'https://liftepi.com.br/';
  const link=d=>BASE+'cotacao.html#d='+codifica(d);

  function mensagem(d){
    const ola=d.c?`Olá! Sou ${d.c} e vim pelo site da LIFT.`:'Olá! Vim pelo site da LIFT.';
    return ola+'\nGostaria de uma cotação destes itens:\n\n'+
      d.i.map(([n,q,u])=>`• ${q} ${u} – ${n}`).join('\n')+
      '\n\n📄 Pedido de cotação em PDF:\n'+link(d);
  }

  function carregaJsPdf(){
    if(window.jspdf)return Promise.resolve();
    return new Promise((ok,erro)=>{const s=document.createElement('script');s.src='js/jspdf.umd.min.js';s.onload=ok;s.onerror=erro;document.head.appendChild(s)});
  }
  function carregaImg(src){return new Promise(ok=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);ok({url:c.toDataURL('image/png'),w:i.naturalWidth,h:i.naturalHeight})};i.onerror=()=>ok(null);i.src=src})}

  /* PDF A4 igual ao modelo: formas verdes nos cantos, logo à direita, título, cliente, itens em faixas cinza arredondadas */
  async function pdf(d){
    await carregaJsPdf();
    const {jsPDF}=window.jspdf,doc=new jsPDF({unit:'mm',format:'a4'});
    const logo=await carregaImg('img/logo_cinza.png');
    const W=210,H=297,X1=19,X2=145.5,Q1=150.7,Q2=190.8;
    const forma=pts=>{doc.setFillColor(140,230,173);const [x0,y0]=pts[0];doc.lines(pts.slice(1).map(([x,y],k)=>[x-pts[k][0],y-pts[k][1]]),x0,y0,[1,1],'F',true)};
    function moldura(){
      forma([[8.5,17],[31.2,7.4],[32.2,31.6],[26,34.2],[18.6,27.5],[8.9,23]]);
      forma([[0,0],[4.6,0],[4.6,10.4],[1.5,11.1],[0,9.2]]);
      forma([[10.4,3.7],[16.2,0.7],[16.6,7.7],[14.6,7.7]]);
      forma([[0,25],[3.3,24.6],[3.3,31],[0,29.7]]);
      forma([[163,280],[202,263],[203.7,297],[176,297],[164,290.3]]);
      forma([[145.5,297],[153.7,293.3],[154,297]]);
      if(logo){const lw=27,lh=lw*logo.h/logo.w;doc.addImage(logo.url,'PNG',166,11,lw,lh)}
      doc.setFont('helvetica','normal');doc.setTextColor(130);doc.setFontSize(10);
      doc.text('LIFT EQUIPAMENTOS DE PROTEÇÃO LTDA',W/2,268.8,{align:'center'});
      doc.text('WhatsApp: 63 9 9266 8827  |  Instagram: @lift.epis  |  liftepi.com.br',W/2,274.4,{align:'center'});
    }
    moldura();
    doc.setTextColor(20);doc.setFontSize(24);doc.text('Pedido de Cotação',W/2,52,{align:'center'});
    doc.setFontSize(14);doc.text('Cliente: '+(d.c||'Não informado'),24,69);
    const data=new Date().toLocaleDateString('pt-BR');doc.setFontSize(10);doc.setTextColor(120);doc.text('Data: '+data,190.8,69,{align:'right'});
    let y=86;
    const cab=()=>{doc.setTextColor(20);doc.setFontSize(14);doc.text('Descrição do Item',24,y);doc.text('Quantidade',(Q1+Q2)/2,y,{align:'center'});y+=5};
    cab();
    doc.setFontSize(12.5);
    for(const [n,q,u] of d.i){
      const linhas=doc.splitTextToSize(String(n).toUpperCase(),X2-X1-10);
      const h=Math.max(9.7,linhas.length*5.6+4.4);
      if(y+h>258){doc.addPage();moldura();y=30;cab();doc.setFontSize(12.5)}
      doc.setFillColor(217,217,217);
      doc.roundedRect(X1,y,X2-X1,h,4.8,4.8,'F');
      doc.roundedRect(Q1,y+(h-9.7)/2,Q2-Q1,9.7,4.8,4.8,'F');
      doc.setTextColor(20);
      doc.text(linhas,X1+5,y+(h-(linhas.length-1)*5.6)/2+1.6);
      doc.text(`${q} ${u}`,(Q1+Q2)/2,y+h/2+1.6,{align:'center'});
      y+=h+3.7;
    }
    return doc;
  }
  const nomeArq=d=>'pedido-cotacao-lift'+(d.c?'-'+d.c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'-').toLowerCase():'')+'.pdf';
  return {unidade,UNIDADES,codifica,decodifica,link,mensagem,pdf,nomeArq};
})();
