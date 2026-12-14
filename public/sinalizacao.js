const CatalogoSinalizacao=(()=>{
'use strict';
const sectionNames={
 all:'Todos',regulamentacao:'Regulamentação',advertencia:'Advertência',indicacao:'Indicação e serviços'
};
const volumes=[
 ['I','Regulamentação','Qual conduta é obrigatória, permitida ou proibida. PARE e Dê a preferência têm formatos próprios. Uma placa com restrição pode trazer condição, horário ou veículo abrangido em informação complementar.','Sin._Vert._Regulamentacao_F',5],
 ['II','Advertência','Antecipe o perigo: curvas, cruzamentos, pedestres, ciclistas, animais, obras e VLT. Advertência não concede preferência, e a forma e a cor têm exceções previstas no manual.','Sin._Vert._Advertencia',4],
 ['III','Indicação','Encontre destinos, rotas, distâncias, serviços e atrativos. Painéis podem combinar legendas, setas e símbolos. Um pictograma sozinho não mostra todas as configurações possíveis de painel.','Sin._Vert._Indicacao',275],
 ['IV','Marcas na pista','Estude linhas de divisão de fluxos, linha de retenção, faixa de pedestres, setas de faixa, inscrições e áreas zebradas. Na dupla linha mista, observe a linha do seu lado. A marcação não dispensa analisar visibilidade e segurança.','Sinalizacao_Horizontal',1],
 ['V','Semáforos','Verde não autoriza bloquear cruzamento. Amarelo pede parada quando for seguro. Vermelho exige parar, ressalvada a conversão à direita sinalizada. Quem já iniciou a travessia conserva preferência nas condições do CTB.','Sinalizacao_Semaforica',1],
 ['VI','Dispositivos auxiliares','Tachas e delineadores realçam trajetos; barreiras e outros dispositivos separam ou protegem áreas. Saiba reconhecer canalização e delimitação: o dispositivo não cria espaço livre por conta própria.','Dispositivos_Auxiliares',1],
 ['VII','Obras e sinalização temporária','Siga cones, barreiras, avisos e desvio autorizado. Laranja costuma identificar a advertência de obra e temporária. Não atravesse uma área isolada mesmo que a faixa antiga ainda esteja pintada.','Sinalizacao_Temporaria',1],
 ['VIII','Sinalização cicloviária','Diferencie ciclovia, ciclofaixa, ciclorrota e travessia rodocicloviária. Procure símbolos, placas e marcas em conjunto; vermelho pode enfatizar trechos, mas a cor sozinha não explicita toda a regra.','Sinalizacao_Cicloviaria',1],
 ['IX','Travessias ferroviárias','Reconheça a cruz de Santo André, a sinalização de aproximação e os dispositivos ativos. Pare antes de transpor a linha férrea. Nunca entre sem espaço para sair por completo.','Cruzamentos_Rodoferroviarios',1]
];
const files=[...Array.from({length:3},(_,i)=>'regulamentacao-'+(i+1)),...Array.from({length:3},(_,i)=>'advertencia-'+(i+1)),...Array.from({length:4},(_,i)=>'indicacao-'+(i+1))];
const examples=[
 ['Linha amarela contínua','Linha longitudinal','Separa fluxos opostos e, na situação em que proíbe transposição, não deve ser cruzada para ultrapassar.','amarela'],
 ['Linha branca tracejada','Linha longitudinal','Em geral separa faixas no mesmo sentido; a transposição depende das demais regras e da segurança.','branca'],
 ['Faixa de pedestres','Marca transversal','Identifica a travessia. Atenção a quem já começou a atravessar.','faixa'],
 ['Linha de retenção','Marca transversal','Indica onde parar quando exigido, antes da interseção ou travessia.','retencao'],
 ['Área zebrada','Canalização','Orienta a distribuição dos fluxos. Não use como faixa normal para corrigir saída perdida.','zebra'],
 ['Semáforo veicular','Controle luminoso','Verde permite prosseguir com cautela; amarelo encerra a passagem quando é seguro parar; vermelho manda parar.','semaforo']
];
const application=[
 {q:'O semáforo está verde, mas um agente manda parar. Qual ordem seguir?',c:'A ordem do agente',a:['O semáforo','A placa permanente','A regra da direita'],w:'A ordem do agente prevalece sobre as demais sinalizações. Depois vêm os semáforos, os outros sinais e as regras gerais (CTB, art. 89).'},
 {q:'A linha amarela do seu lado é contínua. A do lado oposto é tracejada. Pode cruzar para ultrapassar?',c:'Não; respeite a linha contínua voltada à sua faixa',a:['Sim, qualquer traço libera os dois lados','Sim, se der seta','Sim, porque a linha contínua só vale à noite'],w:'Nas linhas mistas, o lado de circulação determina qual marca observar. A sinalização não dispensa a avaliação de espaço e visibilidade.'},
 {q:'Você se aproxima de um semáforo verde, mas não tem espaço para sair do cruzamento. O que fazer?',c:'Esperar antes dele até haver espaço',a:['Entrar e aguardar no meio','Parar sobre a faixa de pedestres','Entrar com o pisca-alerta'],w:'Mesmo com indicação luminosa favorável, não entre se puder ficar imobilizado dentro da interseção (CTB, art. 45).'},
 {q:'Cones fecham uma faixa com pintura permanente visível. Qual conduta correta?',c:'Seguir o trajeto temporário que desvia da faixa fechada',a:['Usar a faixa porque a pintura continua visível','Remover os cones que impedem sua passagem','Usar a calçada como faixa extra'],w:'A sinalização temporária orienta o desvio e protege o trecho em obra. A marca antiga não libera a área isolada.'},
 {q:'Antes da linha férrea, o espaço do outro lado ainda está ocupado. Como agir?',c:'Parar e só atravessar quando houver espaço para sair totalmente',a:['Parar sobre os trilhos enquanto espera','Avançar porque não vê trem','Passar atrás do carro da frente sem conferir'],w:'É obrigatório parar antes de transpor a linha férrea (CTB, art. 212). Não entre no cruzamento ferroviário sem saída livre.'},
 {q:'O que diferencia placa de advertência de placa de regulamentação?',c:'A advertência alerta sobre a condição; a regulamentação estabelece regra',a:['Toda advertência dá preferência','Toda regulamentação é recomendação','As duas só funcionam com semáforo'],w:'O alerta orienta a antecipação do risco; a regulamentação determina obrigações, proibições e restrições.'},
 {q:'O veículo da frente parou perto de uma faixa de pedestres, prejudicando sua visão. Como agir?',c:'Reduzir e aguardar, sem ultrapassar perto da travessia',a:['Ultrapassar pela direita','Buzinar e seguir no mesmo ritmo','Parar sobre as listras para olhar'],w:'O carro pode esconder quem atravessa. Reduza e deixe livre a área de travessia.'},
 {q:'Ao ver a marca de circulação de bicicletas, o que fazer?',c:'Reconhecer o espaço sinalizado e conferir conflitos antes de converter',a:['Estacionar rapidamente se estiver vazio','Presumir que todo piso vermelho dá preferência absoluta','Usar a área para ultrapassar motoristas'],w:'O conjunto de placas e marcas determina a organização da infraestrutura cicloviária. Atenção a ciclistas, especialmente ao converter.'},
 {q:'Qual é a função de uma placa com pictograma de hospital em um painel de orientação?',c:'Indicar serviço ou orientar o caminho para ele',a:['Mandar parar imediatamente','Proibir seguir em frente','Determinar uso de farol alto'],w:'Sinais de indicação orientam destinos e serviços. Não confunda um pictograma com ordem de trânsito.'}
];
const official=(v,page)=>{
 const [rom,,,part,std]=volumes[v-1];
 return 'https://www.gov.br/transportes/pt-br/assuntos/transito/arquivos-senatran/docs/copy_of___'+String(v).padStart(2,'0')+'___MBST_Vol._'+rom+'___'+part+'.pdf/@@display-file/file#page='+(page||std)
};
const esc=x=>String(x).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const mix=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let z=Math.floor(Math.random()*(i+1));[b[i],b[z]]=[b[z],b[i]]}return b};
let root, data, loadPromise, selected='all', view='catalog', query='', page=1, game=null;
const limit=20;
const texts={
 regulam: 'A regulamentação estabelece obrigações, proibições ou restrições no ponto ou trecho sinalizado.',
 advert: 'A advertência alerta para uma condição à frente. Observe o risco e adapte a condução; não presuma preferência.',
 indic: 'A indicação orienta itinerários, serviços, áreas acessíveis ou atrativos; não é ordem de circulação.'
};
function diagram(key){
 const parts={
 amarela:'<path d="M8 48H212" stroke="#f7ce36" stroke-width="7"/>',
 branca:'<path d="M8 48H212" stroke="#fff" stroke-width="7" stroke-dasharray="28 16"/>',
 faixa:'<path d="M43 30H177M43 48H177M43 66H177" stroke="#fff" stroke-width="8"/>',
 retencao:'<path d="M45 66H175" stroke="white" stroke-width="9"/><path d="M110 12v41m-12-16l12 15 12-15" fill="none" stroke="#a8dcce" stroke-width="4"/>',
 zebra:'<path d="M43 70L174 70 114 22Z" fill="none" stroke="white" stroke-width="5"/><path d="M67 69l50-43m-24 43 37-33m-10 33 24-23m1 24 12-13" stroke="white" stroke-width="4"/>',
 semaforo:'<rect x="92" y="7" rx="9" width="36" height="80" fill="#151919"/><circle cx="110" cy="23" r="8" fill="#ef6762"/><circle cx="110" cy="47" r="8" fill="#f8cb5b"/><circle cx="110" cy="71" r="8" fill="#4acd93"/>'
 };
 return '<svg viewBox="0 0 220 96" class="sg-diagram" aria-hidden="true">'+parts[key]+'</svg>';
}
function chooseView(v){view=v;render();}
function manual(){return '<section><h2>Guia dos nove volumes</h2><p>Os exemplos abaixo são didáticos. Use os manuais para ver todas as configurações previstas, inclusive placas de destino que mudam de acordo com o lugar.</p><div class="sg-guide">'+volumes.map(([r,t,d],i)=>'<article class="panel"><h3>'+r+' · '+t+'</h3><p>'+d+'</p><a href="'+official(i+1)+'" target="_blank" rel="noopener">Abrir volume '+r+' oficial ↗</a></article>').join('')+'</div><h2>Como reconhecer na via</h2><div class="sg-guide">'+examples.map(([a,b,c,k])=>'<article class="panel">'+diagram(k)+'<h3>'+a+'</h3><small>'+b+'</small><p>'+c+'</p></article>').join('')+'</div></section>'}
function cards(){
 let rows=(data||[]).filter(x=>(selected==='all'||x.group===selected)&&(!query||norm(x.code+' '+x.name+' '+x.family+(x.code==='R-1'?' pare':'')).includes(norm(query))));
 const count=rows.length,max=Math.max(1,Math.ceil(count/limit));page=Math.min(page,max);
 const countNode=root.querySelector('#sg-count');countNode.textContent= data ? count+' resultado'+(count===1?'':'s')+' · página '+page+' de '+max : 'Carregando o catálogo…';
 root.querySelector('#sg-grid').innerHTML=data?(count?rows.slice((page-1)*limit,page*limit).map(x=>'<article class="sg-card"><div class="sg-symbol"><img loading="lazy" alt="'+esc(x.name)+'" src="data:image/webp;base64,'+x.image+'"></div><strong>'+esc(x.name)+'</strong><small>'+esc(x.code)+' · '+x.family+'</small><a href="'+official(x.volume,x.page)+'" target="_blank" rel="noopener" aria-label="Fonte de '+esc(x.code)+'">Ver no manual ↗</a></article>').join(''):'<p>Nenhum resultado. Tente buscar pelo código ou por uma palavra curta.</p>'):'';
 root.querySelector('#sg-pages').innerHTML=max>1?'<button type="button" data-step="-1" '+(page===1?'disabled':'')+'>Anterior</button><span>'+page+' / '+max+'</span><button type="button" data-step="1" '+(page===max?'disabled':'')+'>Próxima</button>':'';
 root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{page+=Number(b.dataset.step);cards();countNode.focus();});
}
function start(kind){
 const pool=(data||[]).filter(x=>selected==='all'||selected===x.group);
 let qs=kind==='pratica'?mix(application):mix(pool).slice(0,12).map(x=>{
  const unique=[...new Map(mix(pool).filter(y=>y.name!==x.name).map(y=>[y.name,y])).values()].slice(0,3);
  return {q:'O que esta imagem representa?',c:x.name,a:unique.map(y=>y.name),x,w:texts[x.group==='indicacao'?'indic':x.group==='advertencia'?'advert':'regulam']};
 });
 if(!qs.length)return;
 game={qs:qs.map(q=>({...q,opts:mix([q.c,...q.a])})),i:0,score:0,chosen:null};render();
}
function gameHtml(){
 if(!game)return '<div class="panel"><h2>Treinar sinalização</h2><p>Reconheça imagens do catálogo e pratique situações que aparecem na prova. Este treino é separado do simulado de 30 questões.</p><label for="sg-pool">Grupo de imagens</label> <select id="sg-pool">'+Object.entries(sectionNames).map(([key,name])=>'<option value="'+key+'" '+(selected===key?'selected':'')+'>'+name+'</option>').join('')+'</select><div class="sg-tools"><button type="button" class="btn" id="sg-visual" '+(data?'':'disabled')+'>Treinar 12 imagens</button><button type="button" class="btn secondary" id="sg-apply">Treinar situações da prova</button></div></div>';
 const {qs,i,chosen,score}=game;
 if(i>=qs.length)return '<div class="panel" aria-live="polite"><h2>Resultado</h2><p><strong>'+score+' de '+qs.length+'</strong> corretas.</p><button type="button" class="btn" id="sg-again">Escolher outro treino</button></div>';
 const q=qs[i], prev=chosen!==null;
 return '<div class="panel"><p class="muted">Questão '+(i+1)+' de '+qs.length+'</p><h2>'+esc(q.q)+'</h2>'+(q.x?'<div class="sg-symbol sg-large"><img alt="'+(prev?esc(q.x.name):'Sinal a identificar pelo desenho. Há também treino por texto.')+'" src="data:image/webp;base64,'+q.x.image+'"></div>':'')+
 q.opts.map((v,k)=>'<button type="button" class="option '+(prev?(v===q.c?'correct':v===chosen?'wrong':''):'')+'" data-opt="'+k+'" '+(prev?'disabled':'')+'><b>'+('ABCD'[k])+'.</b><span>'+esc(v)+'</span></button>').join('')+
 (prev?'<div class="note" aria-live="polite"><strong>'+(chosen===q.c?'Correta!':'Resposta correta: '+esc(q.c))+'</strong><br>'+esc(q.w)+(q.x?' <a href="'+official(q.x.volume,q.x.page)+'" target="_blank" rel="noopener">Conferir '+esc(q.x.code)+' no manual</a>.':'')+'</div><button class="btn" type="button" id="sg-next">'+(i===qs.length-1?'Ver resultado':'Próxima questão')+'</button>':'')+'</div>';
}
function render(){
 if(!root||!root.isConnected)return;
 root.innerHTML='<div class="sg-tabs" aria-label="Opções de estudo"><button type="button" data-v="catalog">Catálogo</button><button type="button" data-v="manual">Guia e manuais</button><button type="button" data-v="game">Treinar</button></div>'+
 (view==='manual'?manual():view==='game'?gameHtml():'<div class="panel sg-overview"><p><strong>225 imagens oficiais:</strong> 57 de regulamentação, 73 de advertência e 95 pictogramas de indicação, serviços e turismo. Os painéis de destino e suas combinações estão no volume III.</p><label for="sg-search">Buscar pelo nome ou código</label><input type="search" id="sg-search" placeholder="Ex.: PARE, A-41, hospital" value="'+esc(query)+'"><div class="sg-tools">'+Object.entries(sectionNames).map(([k,n])=>'<button type="button" data-group="'+k+'" aria-pressed="'+(k===selected)+'">'+n+'</button>').join('')+'</div></div><p id="sg-count" tabindex="-1" aria-live="polite"></p><div id="sg-grid" class="sg-grid"></div><div id="sg-pages" class="sg-tools sg-pages"></div><p class="muted">Fonte dos recortes: CONTRAN/SENATRAN, Manual Brasileiro de Sinalização de Trânsito, volumes I a III. O conteúdo didático do site não é oficial.</p>');
 root.querySelectorAll('[data-v]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.v===view));b.onclick=()=>chooseView(b.dataset.v)});
 if(view==='catalog'){
  root.querySelector('#sg-search').oninput=e=>{query=e.target.value;page=1;cards()};
  root.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{selected=b.dataset.group;page=1;root.querySelectorAll('[data-group]').forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.group===selected)));cards()});
  cards();
 }
 if(view==='game'){
  const by=id=>root.querySelector(id);
  if(by('#sg-pool'))by('#sg-pool').onchange=e=>{selected=e.target.value;page=1};
  if(by('#sg-visual'))by('#sg-visual').onclick=()=>start('visual');
  if(by('#sg-apply'))by('#sg-apply').onclick=()=>start('pratica');
  if(by('#sg-again'))by('#sg-again').onclick=()=>{game=null;render()};
  if(by('#sg-next'))by('#sg-next').onclick=()=>{game.i++;game.chosen=null;render();root.querySelector('h2')?.scrollIntoView({block:'nearest'})};
  root.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{const q=game.qs[game.i];game.chosen=q.opts[Number(b.dataset.opt)];if(game.chosen===q.c)game.score++;render();root.querySelector('#sg-next')?.focus()});
 }
}
function mount(target){
 root=target;render();
 if(data)return;
 if(!loadPromise)loadPromise=Promise.all(files.map(k=>fetch('./placas/'+k+'.json').then(r=>{if(!r.ok)throw Error('Catálogo indisponível');return r.json()}))).then(a=>{data=a.flat()}).catch(()=>{loadPromise=null;throw Error('Catálogo indisponível')});
 loadPromise.then(render).catch(()=>{if(root?.isConnected){const e=root.querySelector('#sg-count');if(e)e.innerHTML='Não foi possível carregar as imagens. Abra o <a href="'+official(1)+'" target="_blank" rel="noopener">manual oficial</a> ou tente novamente com internet.'}});
}
return {mount};
})();
