/* JavaScript puro. Scripts clássicos permitem uso local e GitHub Pages sem build. */
(() => {
 'use strict';
 const data=window.CAMISAS, cats=window.CATEGORIAS;
 const $=s=>document.querySelector(s);
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const money=n=>Number.isFinite(n)?n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):'Sob consulta';
 // A fonte identifica a fotografia; licença só vira link quando existe URL.
 const creditHtml=p=>`<p>${escape(p.resumo)}</p>${p.fonte?`<a href="${escape(p.fonte)}" target="_blank" rel="noopener noreferrer">Fonte da imagem</a>`:''}${p.licenca?`<p>${p.licencaUrl?`<a href="${escape(p.licencaUrl)}" target="_blank" rel="noopener noreferrer">${escape(p.licenca)}</a>`:escape(p.licenca)}</p>`:''}${p.alteracoes?`<p>${escape(p.alteracoes)}</p>`:''}<p>${escape(p.nota)}</p>`;
 const href=id=>'item.html?id='+encodeURIComponent(id);
 const catalog=(key,value)=>'catalogo.html?'+new URLSearchParams({[key]:value});
 const card=c=>`<article class="card"><a class="card-visual" href="${href(c.id)}"><div class="card-image${c.creditoImagem.tipo==='fotografia'?' photo-card':''}"><img class="${c.creditoImagem.tipo==='fotografia'?'real-photo':'card-illustration'}" decoding="async" loading="lazy" src="${c.imagens.frente}" alt="${escape(c.creditoImagem.tipo==='fotografia'?(c.rotuloImagem||'Fotografia'):(c.ficcional?'Estudo conceitual · fictício':'Ilustração da camisa'))}: ${escape(c.time)} ${c.ano}"><span class="year">${c.ano}</span><span class="card-badge">${c.creditoImagem.tipo==='fotografia'?(c.rotuloImagem||'Fotografia'):(c.ficcional?'Estudo conceitual · fictício':'Ilustração da camisa')}</span></div></a><div class="card-content"><p class="product-category">${escape(c.categoria[0])} / ${escape(c.categoria[1])}</p><h3><a href="${href(c.id)}">${escape(c.time)} · ${escape(c.temporada||c.ano)}</a></h3><p>${escape(c.subtitulo)}</p><a class="history-link" href="${href(c.id)}">Ver a peça</a><div class="card-bottom"><div><strong>${money(c.preco)}</strong><small>${Number.isFinite(c.preco)?'Preço simulado':'Preço não informado'}</small></div>${Number.isFinite(c.preco)?`<button type="button" class="add-bag" data-add="${c.id}" aria-label="Adicionar ${escape(c.time)} ${c.ano} à sacola demonstrativa">Adicionar</button>`:`<a class="add-bag" href="contato.html?peca=${encodeURIComponent(c.id)}#contato-form">Consultar</a>`}</div></div></article>`;
 $('.menu-toggle')?.addEventListener('click',e=>{const open=e.currentTarget.getAttribute('aria-expanded')!=='true';e.currentTarget.setAttribute('aria-expanded',open);$('#principal').classList.toggle('open',open)});
 if($('#destaques')) $('#destaques').innerHTML=window.ACERVO_BASE.destaques.map(id=>data.find(c=>c.id===id)).filter(Boolean).map(card).join('');
 document.querySelectorAll('[data-count]').forEach(el=>{el.textContent=data.filter(c=>el.dataset.count==='cups'?c.tags.includes('Copa do Mundo'):el.dataset.count==='commemorative'?c.comemorativa:true).length});

 document.querySelectorAll('[data-piece-image]').forEach(img=>{const c=data.find(c=>c.id===img.dataset.pieceImage);if(c){img.src=c.imagens.frente;img.alt=(c.creditoImagem.tipo==='fotografia'?(c.rotuloImagem||'Fotografia'):(c.ficcional?'Estudo conceitual · fictício':'Ilustração da camisa'))+': '+c.time+' '+c.ano;img.classList.toggle('real-photo',c.creditoImagem.tipo==='fotografia');img.classList.toggle('illustration',c.creditoImagem.tipo!=='fotografia')}});
 document.querySelectorAll('[data-piece-credit]').forEach(el=>{const c=data.find(c=>c.id===el.dataset.pieceCredit);if(c)el.textContent=c.creditoImagem.resumo});
 // Catálogo: estado único na URL; busca, década, categoria e tag são combinados por AND.
 if($('#lista')) {
  const params=new URLSearchParams(location.search);
  const state={q:params.get('q')||'',decada:params.get('decada')||'',categoria:params.get('categoria')||'',tag:params.get('tag')||'',ordem:params.get('ordem')||'antigos'};
  const allTags=[...new Set(data.flatMap(c=>c.tags))];
  $('#decada').innerHTML='<option value="">Todos os períodos</option>'+window.PERIODOS.map(p=>`<option value="${escape(p)}">${escape(p)}</option>`).join('');
  // URLs antigas (?decada=1970) são convertidas para os períodos da nova base.
  const oldPeriod={'1970':'Anos 1970','1980':'Anos 1980','1990':'Anos 1990','2000':'Anos 2000+'};
  state.decada=oldPeriod[state.decada]||state.decada;
  if(!window.PERIODOS.includes(state.decada))state.decada='';
  $('#categorias').innerHTML=Object.entries(cats).map(([type,regions])=>`<details ${state.categoria.startsWith(type)?'open':''}><summary>${type}</summary><a href="${catalog('categoria',type)}" data-cat="${type}">Todos: ${type}</a>${Object.entries(regions).map(([region,countries])=>`<details ${state.categoria.startsWith(type+' > '+region)?'open':''}><summary>${region}</summary><a data-cat="${type} > ${region}" href="${catalog('categoria',type+' > '+region)}">Toda a região</a><ul>${countries.map(country=>{const path=[type,region,country].join(' > ');return `<li><a data-cat="${path}" href="${catalog('categoria',path)}">${country}</a></li>`}).join('')}</ul></details>`).join('')}</details>`).join('');
  $('#q').value=state.q; $('#decada').value=state.decada; $('#ordem').value=state.ordem;
  function render(update=true){
   const results=data.filter(c=>(!state.q||norm([c.titulo,c.time,c.ano,c.cronologia,...c.categoria,c.descricao,c.motivo,...(c.termosBusca||[]),...c.tags].join(' ')).includes(norm(state.q)))&&(!state.decada||c.cronologia===state.decada)&&(!state.categoria||c.categoria.join(' > ').startsWith(state.categoria))&&(!state.tag||c.tags.includes(state.tag))).sort((a,b)=>state.ordem==='az'?a.time.localeCompare(b.time,'pt-BR'):state.ordem==='recentes'?b.ano-a.ano:state.ordem==='menor'?(a.preco??Infinity)-(b.preco??Infinity):state.ordem==='maior'?(b.preco??-Infinity)-(a.preco??-Infinity):a.ano-b.ano);
   $('#lista').innerHTML=results.length?results.map(card).join(''):'<div class="empty"><h2>Nenhuma peça encontrada.</h2><p>Experimente outra palavra ou limpe os filtros. Algumas categorias ainda não possuem peças.</p></div>';
   $('#resultados').textContent=`${results.length} de ${data.length} peças publicadas${state.categoria?' · '+state.categoria:''}${state.tag?' · '+state.tag:''}. Loja demonstrativa.`;
   $('#tags').innerHTML=allTags.map(t=>`<button type="button" data-tag="${escape(t)}" aria-pressed="${state.tag===t}">${escape(t)}</button>`).join('');
   document.querySelectorAll('[data-cat]').forEach(a=>{if(a.dataset.cat===state.categoria)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
   if(update){const url=new URLSearchParams();Object.entries(state).forEach(([k,v])=>{if(v)url.set(k,v)});history.replaceState(null,'',location.pathname+(url.size?'?'+url:''));}
  }
  $('#busca').addEventListener('submit',e=>{e.preventDefault();state.q=$('#q').value.trim();render()});
  $('#q').addEventListener('input',()=>{state.q=$('#q').value.trim();render()});
  ['decada','ordem'].forEach(k=>$('#'+k).addEventListener('change',e=>{state[k]=e.target.value;render()}));
  $('#categorias').addEventListener('click',e=>{const a=e.target.closest('[data-cat]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();state.categoria=a.dataset.cat;render()});
  $('#tags').addEventListener('click',e=>{const b=e.target.closest('[data-tag]');if(b){state.tag=state.tag===b.dataset.tag?'':b.dataset.tag;render()}});
  $('#limpar').addEventListener('click',()=>{Object.assign(state,{q:'',decada:'',categoria:'',tag:'',ordem:'antigos'});$('#q').value='';$('#decada').value='';$('#ordem').value='antigos';render()});
  render(false);
 }
 if($('#ficha')) {
  const requestedId=new URLSearchParams(location.search).get('id');
  const c=data.find(c=>c.id===(window.IDS_ANTIGOS[requestedId]||requestedId));
  if(!c){document.title='Peça não encontrada | Museu do Manto';$('#ficha').innerHTML='<h1>Peça não encontrada.</h1><p>O endereço não corresponde a uma ficha publicada.</p><a class="button" href="catalogo.html">Voltar ao acervo</a>';}
  else {
   document.title=c.time+' '+c.ano+' | Museu do Manto';
   const explicit=(c.relacionadas||[]).map(id=>data.find(x=>x.id===id)).filter(x=>x&&x.id!==c.id);
   const fallback=data.filter(x=>x.id!==c.id&&!explicit.some(y=>y.id===x.id)).sort((a,b)=>{const score=x=>x.categoria[0]===c.categoria[0]?10:0;return score(b)-score(a)||Math.abs(a.ano-c.ano)-Math.abs(b.ano-c.ano)});
   const related=[...new Map([...explicit,...fallback].map(x=>[x.id,x])).values()].slice(0,3);
   const views=c.vistas;
   const photo=c.creditoImagem;
   $('#ficha').innerHTML=`<!-- ÍNDICE: o breadcrumb localiza a peça na hierarquia. --><nav class="breadcrumb" aria-label="Você está aqui"><a href="index.html">Início</a><span>/</span><a href="catalogo.html">Acervo</a>${c.categoria.map((v,i)=>`<span>/</span><a href="${catalog('categoria',c.categoria.slice(0,i+1).join(' > '))}">${escape(v)}</a>`).join('')}<span>/</span><span aria-current="page">${escape(c.temporada||c.ano)}</span></nav>
   <div class="item-layout"><section aria-labelledby="vistas-title"><h2 id="vistas-title" class="small-title">Vistas da camisa</h2><div class="viewer ${photo.tipo==='fotografia'?'photo-viewer':'illustration-viewer'}" id="viewer" tabindex="0" role="region" aria-label="Vistas da camisa" aria-describedby="viewer-help"><img id="angle-image" draggable="false" src="${views[0].src}" alt="${escape(c.time)} ${c.ano} — ${escape(views[0].nome)}"></div><div class="angle-controls" aria-label="Selecionar vista">${views.map((v,i)=>`<button type="button" data-angle="${i}" aria-pressed="${i===0}">${escape(v.nome)}</button>`).join('')}</div><p id="angle-status" role="status" aria-live="polite">Vista: ${escape(views[0].nome)}</p><p class="viewer-note" id="viewer-help">${views.length>1?'Clique nas vistas, use as setas do teclado ou arraste para os lados.':(photo.tipo==='fotografia'?'Somente esta vista fotográfica está disponível.':'Ilustração gerada para o projeto. Uma vista frontal interpretativa; não documenta um exemplar físico.')}</p><div class="image-credit" id="image-credit">${creditHtml(photo)}</div></section>
   <article class="item-copy"><p class="eyebrow">${escape(c.edicao)} · ${escape(c.temporada||c.ano)}</p><h1>${escape(c.time)} <span>${escape(c.subtitulo)}</span></h1><div class="piece-story">${(c.paragrafos||[c.descricao]).map(p=>`<p>${escape(p)}</p>`).join('')}</div>${c.curadoria?`<section class="curatorial-reading"><h2>Cultura material e estética</h2><p>${escape(c.curadoria.culturaMaterial)}</p><h2>Nota de curadoria</h2><p>${escape(c.curadoria.nota)}</p><p class="viewer-note">Leitura curatorial · Revisão: ${escape(c.curadoria.verificadoEm)} · Sem exame físico do exemplar.</p><a class="editorial-link" href="curadoria.html#${c.id}">Ver a ficha do núcleo Vila Nova</a></section>`:''}<div class="tags">${c.tags.map(t=>`<a href="${catalog('tag',t)}">${escape(t)}</a>`).join('')}</div>
   <section class="purchase-panel" aria-label="Loja demonstrativa"><p class="eyebrow">Loja demonstrativa</p><p class="price">${money(c.preco)}</p>${c.tamanho!=='Não informado'?`<p>Tamanho de referência: ${escape(c.tamanho)}</p>`:''}${Number.isFinite(c.preco)?`<button class="button purchase-button" type="button" data-add="${c.id}">Adicionar à sacola</button><button class="text-button" type="button" data-open-bag>Ver sacola</button>`:''}<a class="button outline purchase-button" href="contato.html?peca=${encodeURIComponent(c.id)}#contato-form">Consultar a peça</a><p class="viewer-note">Projeto acadêmico. ${Number.isFinite(c.preco)?'Preço simulado.':'Preço não informado.'} Não há estoque, cobrança, pedido ou reserva.</p></section>
   <h2>Registro do modelo</h2><dl>${Object.entries({'Temporada':c.temporada||c.ano,'Período':c.cronologia,'Fabricante':c.fabricante,'Cores':c.cores,'Material':c.material,'Procedência':c.procedencia,'Código':c.id}).map(([k,v])=>`<dt>${k}</dt><dd>${escape(v)}</dd>`).join('')}</dl><h2>${c.ficcional?'Identificação do estudo':'Referências históricas'}</h2>${c.fontes.length?`<ul>${c.fontes.map(f=>`<li><a href="${escape(f.url)}" target="_blank" rel="noopener noreferrer">${escape(f.titulo)}</a>${f.escopo?`<small class="reference-scope">${escape(f.escopo)}</small>`:''}</li>`).join('')}</ul>`:(c.ficcional?'<p class="viewer-note">Criação ficcional para o laboratório acadêmico.</p>':(c.ficcional?'<p class="viewer-note">Criação ficcional para o laboratório acadêmico.</p>':'<p class="viewer-note">Referências históricas ainda não documentadas.</p>'))}<p class="viewer-note">${escape(c.lacunaFontes||'A descrição do modelo não autentica um exemplar físico.')}</p></article></div>
   <section class="section"><p class="eyebrow">Continue a visita</p><h2>Peças relacionadas</h2><div class="cards">${related.map(card).join('')}</div></section>`;
   const names=views.map(v=>v.nome);let angle=0,start=null;
   function show(n){angle=(n+views.length)%views.length;delete $('#angle-image').dataset.fallback;$('#angle-image').src=views[angle].src;$('#angle-image').alt=c.time+' '+c.ano+' — '+names[angle];$('#angle-status').textContent='Vista: '+names[angle];$('#image-credit').innerHTML=creditHtml(views[angle].credito||photo);document.querySelectorAll('[data-angle]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.angle)===angle));}
   document.querySelectorAll('[data-angle]').forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.angle))));
   const viewer=$('#viewer');viewer.addEventListener('keydown',e=>{if(views.length>1&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(angle+(e.key==='ArrowRight'?1:-1))}});
   viewer.addEventListener('pointerdown',e=>{if(e.button!==0)return;start=e.clientX;viewer.setPointerCapture(e.pointerId)});
   viewer.addEventListener('pointerup',e=>{if(views.length>1&&start!==null&&Math.abs(e.clientX-start)>35)show(angle+(e.clientX<start?1:-1));start=null});
   viewer.addEventListener('pointercancel',()=>start=null);
  }
 }
 if($('#az')) {
  const sorted=[...data].sort((a,b)=>a.time.localeCompare(b.time,'pt-BR'));const letters=[...new Set(sorted.map(c=>c.time[0].toUpperCase()))];
  $('#letras').innerHTML=letters.map(l=>`<a href="#letra-${l}">${l}</a>`).join('');
  $('#az').innerHTML=letters.map(l=>`<section class="az-group" id="letra-${l}"><h3>${l}</h3><ul>${sorted.filter(c=>c.time.startsWith(l)).map(c=>`<li><a href="${href(c.id)}">${escape(c.time)} · ${c.ano} — ${escape(c.titulo)}</a></li>`).join('')}</ul></section>`).join('');
  $('#mapa-itens').innerHTML=sorted.map(c=>`<li><a href="${href(c.id)}">${escape(c.time)} ${c.ano}</a></li>`).join('');
 }
 if($('#contato-form')) {
  const requestedPiece=new URLSearchParams(location.search).get('peca');
  const selected=data.find(c=>c.id===(window.IDS_ANTIGOS[requestedPiece]||requestedPiece));
  if(selected){$('#assunto').value='Interesse em uma peça';$('#mensagem').value='Gostaria de informações sobre '+selected.time+' '+selected.ano+' ('+selected.id+').';}
  $('#contato-form').addEventListener('submit',e=>{e.preventDefault();$('#form-status').textContent='Mensagem validada nesta demonstração. Nenhum dado foi enviado ou salvo.';});
 }
})();
