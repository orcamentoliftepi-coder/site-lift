/* Filtros da página Produtos. Cada opção lista trechos do NOME do produto (sem acento, minúsculo).
   Um produto entra se o nome contiver qualquer um dos trechos. Para ajustar, edite as listas. */
window.LIFT_FILTROS={
profissao:[
 {n:'Pedreiro',k:['capacete','jugular','carneira','oculos','luva volk green','luva imbat','luva kalipso','luva de latex','luva volk orange','luva de malha','bota','botina','pff2','protetor auricular','protetor solar','bone arabe']},
 {n:'Ajudante de pedreiro',k:['capacete','jugular','oculos','luva volk green','luva imbat','luva kalipso','luva de latex','luva volk orange','luva de malha','luva protebom em raspa','bota','botina','pff2','protetor auricular','protetor solar','bone arabe','cone','fita zebrada']},
 {n:'Serralheiro',k:['mascara de solda','protetor facial','luva protebom','luva petroleira','avental plastcor em raspa','mangote','bone arabe deltaplus','oculos','protetor auricular','botina','bota crival','bota marluvas vulcaflex 10','capacete']},
 {n:'Soldador',k:['mascara de solda','protetor facial','luva protebom','luva petroleira','avental plastcor em raspa','mangote','bone arabe deltaplus','protetor auricular','botina','bota crival infinity','pff2']},
 {n:'Calheiro',k:['cinto paraquedista','talabarte','trava-quedas','corda','mosquetao','capacete','jugular','luva volk tatil','luva plastcor supertato','luva danny flextatil','luva petroleira','oculos','protetor solar','bone arabe','bota crival','botina']},
 {n:'Montador / trabalho em altura',k:['cinto paraquedista','talabarte','trava-quedas','corda','mosquetao','capacete','jugular','luva volk tatil','luva plastcor supertato','luva danny flextatil','bota crival','botina']},
 {n:'Eletricista',k:['micro300','capacete','jugular','oculos','cinto paraquedista','talabarte','trava-quedas','lanterna','luva volk tatil','luva plastcor supertato']},
 {n:'Carpinteiro / Marceneiro',k:['oculos','protetor facial','protetor auricular','pff2','luva volk tatil','luva plastcor supertato','luva danny flextatil','luva kalipso','botina','bota crival','avental plastcor em raspa','capacete']},
 {n:'Pintor',k:['pff2','oculos','luva nitrilica','luva de latex','luva volk banhada em nitrilo','touca','capacete','cinto paraquedista','talabarte','bota crival sul']},
 {n:'Jardineiro',k:['oculos','protetor facial','protetor auricular','luva protebom','luva nitrilica volk verde','luva de latex','luva volk green','bota','bone arabe','protetor solar','repelente']},
 {n:'Fazendeiro / Trabalhador rural',k:['bota de pvc','bota crival','botina','coturno','bone arabe','protetor solar','repelente','luva protebom','luva volk green','luva nitrilica volk verde','oculos','capa de chuva','lanterna']},
 {n:'Mecânico',k:['luva nitrilica','luva volk banhada em nitrilo','luva volk nitril full','luva volk tatil','oculos','botina','bota crival','protetor auricular']},
 {n:'Açougueiro',k:['avental impermeavel','touca','bota de pvc','babuche','luva nitrilica','luva de pvc','luva de latex','mangote']},
 {n:'Cozinheiro',k:['touca','avental impermeavel','babuche','luva nitrilica','luva de latex']},
 {n:'Entregador / Motoboy',k:['antena','capa de chuva','colete','protetor solar','repelente','luva volk tatil','luva danny flextatil','coturno']},
 {n:'Auxiliar de limpeza',k:['luva de latex','luva nitrilica volk verde','luva de pvc','luva de neoprene','avental impermeavel','bota de pvc','babuche','cavalete','oculos','touca']},
 {n:'Manicure / Cabeleireiro',k:['luva nitrilica','touca','pff2','avental impermeavel','oculos']},
 {n:'Vigia / Porteiro',k:['colete','lanterna','capa de chuva','repelente','coturno','cone','sinalizador']}
],
empresa:[
 {n:'Construção civil',k:['capacete','jugular','carneira','oculos','luva','bota','botina','protetor auricular','pff2','protetor solar','bone arabe','cinto paraquedista','talabarte','trava-quedas','corda','mosquetao','cone','fita zebrada','tela tapume','corrente','pedestal','colete','mascara de solda','protetor facial']},
 {n:'Facilities',k:['luva de latex','luva nitrilica','luva de pvc','luva de neoprene','luva volk tatil','avental impermeavel','bota de pvc','botina','babuche','oculos','protetor auricular','cavalete','cone','fita zebrada','lanterna','cinto paraquedista','talabarte','capacete','touca']},
 {n:'Indústria de pré-moldado',k:['capacete','jugular','oculos','protetor facial','mascara de solda','protetor auricular','pff2','luva protebom','luva petroleira','luva kalipso','luva de malha','luva volk orange','luva volk green','bota crival','bota marluvas','botina','avental plastcor em raspa','mangote','cinto paraquedista','talabarte','protetor solar','bone arabe']},
 {n:'Saúde e beleza',k:['luva nitrilica','touca','pff2','avental impermeavel','oculos']},
 {n:'Varejo',k:['colete','luva volk tatil','luva plastcor supertato','cinto ergonomico','botina','bota crival sul','cone','fita zebrada','espelho convexo','cavalete','corrente','pedestal']},
 {n:'Logística',k:['cinto ergonomico','colete','luva volk tatil','luva plastcor supertato','luva danny flextatil','luva kalipso','botina','bota crival','bota marluvas vulcaflex 10','capacete','cone','corrente','pedestal','espelho convexo','fita zebrada','sinalizador','protetor auricular']},
 {n:'Alimentos',k:['touca','avental impermeavel','bota de pvc','babuche','luva nitrilica','luva de pvc','luva de latex','luva de neoprene']},
 {n:'Agronegócio',k:['bota de pvc','bota crival','botina','bone arabe','protetor solar','repelente','luva','oculos','pff2','capa de chuva','protetor auricular']}
]
};

/* Segmentação feita produto a produto (26/12). Vale mais que as palavras acima;
   as palavras só servem para produto novo que ainda não está nesta lista.
   Profissões: PE Pedreiro, AJ Ajudante, SE Serralheiro, SO Soldador, CA Calheiro, MO Montador/altura, EL Eletricista,
   CM Carpinteiro/Marceneiro, PI Pintor, JA Jardineiro, FA Fazendeiro/rural, ME Mecânico, AC Açougueiro, CO Cozinheiro,
   EN Entregador/Motoboy, LI Limpeza, MA Manicure/Cabeleireiro, VI Vigia/Porteiro.
   Empresas: CC Construção civil, FC Facilities, PM Pré-moldado, SB Saúde e beleza, VA Varejo, LO Logística, AL Alimentos, AG Agronegócio. */
window.LIFT_COD={'Pedreiro':'PE','Ajudante de pedreiro':'AJ','Serralheiro':'SE','Soldador':'SO','Calheiro':'CA','Montador / trabalho em altura':'MO','Eletricista':'EL','Carpinteiro / Marceneiro':'CM','Pintor':'PI','Jardineiro':'JA','Fazendeiro / Trabalhador rural':'FA','Mecânico':'ME','Açougueiro':'AC','Cozinheiro':'CO','Entregador / Motoboy':'EN','Auxiliar de limpeza':'LI','Manicure / Cabeleireiro':'MA','Vigia / Porteiro':'VI',
'Construção civil':'CC','Facilities':'FC','Indústria de pré-moldado':'PM','Saúde e beleza':'SB','Varejo':'VA','Logística':'LO','Alimentos':'AL','Agronegócio':'AG'};
(function(){
const capacete='PE AJ SE SO CA MO EL CM PI CC PM FC LO AG',oculos='PE AJ SE CA MO EL CM PI JA FA ME LI CC PM FC AG LO',
 altura='MO CA EL PI PE SE CC PM FC',pu='MO EL ME CM CA SE EN CC FC LO VA PM',sinal='PE AJ VI CC LO FC VA';
const S={
16693559716:'SE SO CA FA JA PE AJ CC PM AG',16690019592:'PE AJ JA FA CA EN CC PM AG FC',
16680414805:capacete,16710788205:capacete,16743152782:capacete,16680100276:capacete,16693556021:capacete,16693562611:capacete,16679502360:capacete,
16679536215:'AC CO MA LI AL SB VA',16699284528:'SE SO CA CC PM',16680436429:'JA FA CM SE CC AG FC',16680407506:'CM SE ME JA LI AC CC PM AL FC',
16680931382:oculos,16680937249:oculos,16679526792:oculos,16731830311:oculos,16680082705:oculos,16731831276:oculos,
16734995257:'PE AJ SE SO CA CM MO CC PM',16680097651:'CM SE JA ME PE AJ CC PM FC AG',16687345653:'PE AJ SE SO CA CM MO JA FA ME CC PM FC AG LO',16679505990:'PE AJ SE SO CA CM MO JA FA ME CC PM FC AG LO',
16679645542:'PE AJ PI CM JA FA LI SE SO CC PM FC AG SB',
16681070702:pu,16680091527:pu,16682573285:pu,16735797437:'ME MO CA EL CC PM LO FC',
16735794987:'PE AJ JA FA CC PM AG',16732311415:'PE AJ CA JA FA CC PM AG LO',16680725705:'PE AJ SE SO CA JA FA CC PM AG',16679532238:'PE AJ JA FA CC PM AG',
16682572319:'ME PI LI FC CC PM',16680085271:'PE AJ LI JA CC PM FC',16682379492:'ME PE AJ PI CC PM FC',16681123676:'LI PI FA AC FC AG AL',
16681033678:'LI CO AC FC AL SB VA',16680090083:'LI CO AC FC AL SB VA',16688700074:'PE AJ JA FA EN CC PM AG LO',16681038275:'LI PI FC AL SB',
16686134208:'ME MA AC CO SB AL FC VA',16679536943:'MA CO AC ME SB AL VA',16681022502:'LI PI FA AC FC AG AL',
16680726752:'PE AJ SE CA MO EL FA CC PM AG',16680726264:'PE AJ SE CA MO EL FA CC PM AG',16735802909:'SE SO CC PM',
16708923449:'PE AJ SE SO CA CM MO CC PM LO AG',16680446717:'PE AJ SE SO CC PM',16737633216:'EL MO PE CC LO FC',16680450189:'EL CC FC',
16679396340:'LI ME VI EN CO FC LO VA',16688686775:'FA JA VI LI AG FC',16681618737:'PE AJ CM MO PI FA JA CC PM AG LO',
16696303510:'PE AJ FA JA LI AC CC PM AG AL FC',16681087144:'PE AJ FA JA LI AC CC PM AG AL FC',16681622480:'PE AJ CM MO SE CC PM LO',
16682025821:'VI FA FC AG',16731849027:'CO AC MA LI AL SB',
16681067153:'SE SO CC PM',16735799895:'AC CO LI AL FC',16693830160:'AC CO LI AL FC',16732274953:'EN PE AJ FA VI JA CC LO AG FC',
16681091648:'EN LO VA',16682523677:'PE AJ EN VI MO CC LO FC',16679534541:'PE AJ EN VI MO CC LO FC',
16680722331:'PE AJ JA FA CA EN CC AG PM LO',16732235859:'FA JA PE AJ AG CC',
16694247954:altura,16694248760:altura,16680388553:altura,16680392786:altura,16731800701:altura,16694292361:altura,16694284764:altura,
16694275348:altura,16731802499:altura,16680398570:altura,16680395554:altura,16694287837:altura,16680397323:altura,
16680102116:'LI FC VA AL SB',16751539043:'PE AJ CC',16751536176:'PE AJ CC',16696886997:sinal,16684898448:sinal,16684894049:sinal,
16730527521:'VI LO VA FC',16749444658:'PE AJ VI EL CC FC LO',16696880189:'VI EN LO FC',16696109524:'PE AJ CC',
16684917525:'EN LO',16682186263:'PE AJ FA JA EN CC AG',16690828588:'EL ME VI FA FC AG CC'};
window.LIFT_SEG={};for(const k in S)window.LIFT_SEG[k]=S[k].split(' ');
})();
