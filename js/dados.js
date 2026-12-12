/* Adaptador entre o esquema editorial enviado e os componentes do site.
 * Carregado depois de camisas.js e antes de app.js/loja.js.
 * Nenhuma descrição, fabricante, preço ou fonte ausente é inventado.
 */
(() => {
 'use strict';
 const base=window.ACERVO_BASE;
 const categoryById=new Map(base.categorias.map(c=>[c.id,c]));
 const categories={};
 function addPath(path){const [type,region,leaf]=path;categories[type]??={};categories[type][region]??=[];if(!categories[type][region].includes(leaf))categories[type][region].push(leaf);}
 base.categorias.forEach(c=>addPath([c.nivel1,c.nivel2,c.nivel3]));
 const relative=path=>String(path||'').replace(/^\/+/, '');
 const period=year=>year<1970?'Pré-1970':year<1980?'Anos 1970':year<1990?'Anos 1980':year<2000?'Anos 1990':'Anos 2000+';
 // Enquanto as fotos não forem fornecidas, cada JPG usa uma ilustração SVG local.
 const localImage=path=>relative(path).replace(/\.jpe?g$/i,'.svg');
 const normalized=base.camisas.map(c=>{
  const cat=categoryById.get(c.categoriaId);
  if(!cat)throw new Error('Categoria inexistente na peça '+c.id);
  const views=(c.angulos360||[]).slice(0,1).map(a=>({nome:"Frente · ilustração",src:localImage(a.img)}));
  return {
   ...c, time:c.entidade, categoria:[cat.nivel1,cat.nivel2,cat.nivel3],
   descricao:c.historia, motivo:c.motivoCriacao,
   cronologia:c.cronologia||period(c.ano),
   edicao:c.edicao||(c.comemorativa?'Edição comemorativa':'Uniforme de competição'),
   preco:Number.isFinite(c.preco)?c.preco:null,
   tamanho:c.tamanho||'Não informado',fabricante:c.fabricante||'Não informado na base',
   cores:c.cores||'Consultar descrição histórica',material:c.material||'Não informado na base',
   estado:c.estado||'Registro histórico demonstrativo',
   procedencia:c.procedencia||'Texto fornecido para o projeto acadêmico; sem exemplar físico',
   fontes:c.fontes||[],tags:c.tags||[],relacionadas:c.relacionadas||[],vistas:views,
   imagens:{frente:views[0]?.src||'assets/camisas/sem-imagem.svg'}
  };
 });
 const extra=base.complementares.map(c=>({...c,cronologia:period(c.ano),comemorativa:c.tags.includes('Comemorativa'),relacionadas:[],vistas:Object.entries(c.imagens).map(([k,src])=>({nome:({frente:'Frente',costas:'Costas',detalhe:'Escudo/Detalhe',gola:'Gola'})[k],src}))}));
 extra.forEach(c=>addPath(c.categoria));
 window.CAMISAS=[...normalized,...extra].map(c=>({
  ...c, vistas:c.vistas.slice(0,1),
  creditoImagem:{tipo:'ilustracao',resumo:'Ilustração conceitual · Museu do Manto',nota:'Fotografia do modelo com autorização de uso ainda não documentada. Esta ilustração não reproduz todos os detalhes do uniforme.',fonte:null},
  subtitulo:c.subtitulo||c.titulo,
  lacunaFontes:c.fontes?.length?"As fontes sustentam o contexto histórico; detalhes materiais e autenticidade do exemplar exigem documentação própria.":"Referências históricas ainda não documentadas."
 }));
 // As imagens e os créditos são definidos exclusivamente em midias.js.
 window.CATEGORIAS=categories;
 window.PERIODOS=[...new Set([...base.periodos,...window.CAMISAS.map(c=>c.cronologia)])];
 // Links antigos da página inicial, linha do tempo e exposição continuam válidos.
 window.IDS_ANTIGOS={'brasil-1970':'bra-1970-titular','argentina-1986':'arg-1986-titular','franca-1998':'fra-1998-titular'};
 // Fallback também protege a navegação quando uma futura imagem estiver ausente.
 document.addEventListener('error',event=>{const img=event.target;if(img.tagName==='IMG'&&!img.dataset.fallback){img.dataset.fallback='true';img.src='assets/camisas/sem-imagem.svg';img.alt+=' — imagem indisponível';}},true);
})();
