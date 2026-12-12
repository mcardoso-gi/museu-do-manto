
/* Sacola demonstrativa: não processa pagamento nem transmite dados. */
(() => {
 'use strict';
 const dialog=document.querySelector('#sacola');
 if(!dialog)return;
 const key='museu-do-manto-sacola-v1',data=window.CAMISAS;
 const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
 let bag=[];let toastTimer;
 try {const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))bag=saved.filter(x=>x&&data.some(c=>c.id===x.id&&Number.isFinite(c.preco))&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=20).filter((x,i,a)=>a.findIndex(y=>y.id===x.id)===i).map(x=>({id:x.id,qty:x.qty}));}catch{}
 function save(){try{localStorage.setItem(key,JSON.stringify(bag));}catch{}render();}
 function render(){
  document.querySelectorAll('.bag-count').forEach(el=>el.textContent=bag.reduce((n,x)=>n+x.qty,0));
  document.querySelector('#bag-items').innerHTML=bag.length?bag.map(x=>{const c=data.find(c=>c.id===x.id);return `<article class="bag-item"><a href="item.html?id=${c.id}"><img src="${c.imagens.frente}" alt="${c.creditoImagem.tipo==='fotografia'?'Fotografia':'Ilustração'} de ${c.time} ${c.ano}"></a><div><h3>${c.time} · ${c.ano}</h3><p>Tam. ${c.tamanho} · ${money(c.preco)}</p><div class="qty-controls"><button type="button" data-qty="${c.id}" data-delta="-1" aria-label="Diminuir quantidade de ${c.time}" ${x.qty===1?'disabled':''}>−</button><span aria-label="Quantidade">${x.qty}</span><button type="button" data-qty="${c.id}" data-delta="1" aria-label="Aumentar quantidade de ${c.time}" ${x.qty===20?'disabled':''}>+</button><button class="remove-item" type="button" data-remove="${c.id}">Remover</button></div></div></article>`}).join(''):'<div class="empty-bag"><span class="empty-bag-mark">M</span><h3>Sua próxima história<br>ainda não está aqui.</h3><p>Explore o acervo e adicione uma peça à sua coleção demonstrativa.</p></div>';
  document.querySelector('#bag-total').textContent=money(bag.reduce((n,x)=>n+data.find(c=>c.id===x.id).preco*x.qty,0));
  document.querySelector('#bag-finish').disabled=!bag.length;
 }
 function open(){document.querySelector('#bag-feedback').textContent='';if(!dialog.open)dialog.showModal();}
 document.addEventListener('click',e=>{
  const add=e.target.closest('[data-add]');
  if(add){const c=data.find(c=>c.id===add.dataset.add);if(!c||!Number.isFinite(c.preco))return;let entry=bag.find(x=>x.id===c.id);if(entry)entry.qty=Math.min(20,entry.qty+1);else bag.push({id:c.id,qty:1});save();const toast=document.querySelector('#shop-status');toast.innerHTML=`${c.time} ${c.ano} na sacola. <button type="button" data-open-bag>Ver sacola</button>`;toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),6000);}
  if(e.target.closest('.bag-toggle,[data-open-bag]'))open();
  const qty=e.target.closest('[data-qty]');if(qty){const entry=bag.find(x=>x.id===qty.dataset.qty);if(entry)entry.qty=Math.max(1,Math.min(20,entry.qty+Number(qty.dataset.delta)));save();document.querySelector(`[data-qty="${qty.dataset.qty}"][data-delta="${qty.dataset.delta}"]`)?.focus();}
  const remove=e.target.closest('[data-remove]');if(remove){bag=bag.filter(x=>x.id!==remove.dataset.remove);save();document.querySelector('#bag-close').focus();}
 });
 document.querySelector('#bag-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 document.querySelector('#bag-finish').addEventListener('click',()=>{bag=[];save();document.querySelector('#bag-feedback').textContent='Simulação concluída. Nenhum pedido foi criado e nenhum valor foi cobrado. Obrigado por visitar o Museu do Manto.';});
 render();
})();
