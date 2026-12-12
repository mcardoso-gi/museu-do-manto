# Museu do Manto — Acervo & Curadoria Histórica

Site estático acadêmico em HTML, CSS e JavaScript puro. Organização fictícia e loja demonstrativa. São 50 fichas: 22 modelos históricos e 28 estudos de clubes fictícios, identificados como conceituais. Sem dependências externas, cadastro, pagamento ou processamento de pedidos.

## Publicação
Publique apenas o conteúdo desta pasta. index.html é a entrada; caminhos relativos funcionam em subpastas do GitHub Pages. A pasta work fica fora da publicação e preserva a pesquisa e as imagens sem autorização. O ZIP museu-do-manto.zip contém somente a versão atual do site.

## Imagens desta versão
- 22 ilustrações geradas com a ferramenta de imagens da OpenAI, a partir de descrições textuais, com direção editorial para este projeto. Nenhuma foto anterior foi usada como entrada da geração. São interpretações visuais, sem garantia de fidelidade de escudos, letras, grafismos ou acabamentos. Não documentam exemplares físicos. Só a frente foi desenhada.
- Todas as fotografias foram retiradas desta pasta e do ZIP, incluindo as duas que tinham reutilização documentada. Os arquivos e registros de autoria foram preservados fora da versão publicável.
- O laboratório acrescenta 28 desenhos vetoriais originais em assets/camisas/conceitos. São quatro estudos para cada um de sete clubes fictícios. Foram desenhados programaticamente em SVG com composição assistida por IA; não são fotografias nem lançamentos históricos. O ano de 2026 indica a criação do exercício acadêmico.

creditos.html reúne origem e limites de identificação. assets/camisas/midias-publicacao.json é o manifesto atual, com checksums; prompts-ilustracoes.json registra os prompts. Imagens mantidas sem edição de pixels. Os desenhos não são apresentados como fotos licenciadas nem como conteúdo de domínio público.

Marcas e emblemas identificam as peças no contexto acadêmico; não há vínculo, endosso ou loja oficial dos clubes. Esta revisão documenta as mídias utilizadas; não substitui revisão jurídica de outros direitos ou de uma futura operação comercial.

## Estrutura
index.html, catalogo.html, item.html, exposicoes.html, curadoria.html, indice.html, sobre.html, equipe.html, servicos.html, contato.html e creditos.html. css/style.css define estrutura e tipografia; css/dark.css aplica carvão, marfim, cobre e verde-lima. Georgia nos títulos e Arial no texto. Tema de impressão claro preservado.

Ordem dos scripts: camisas.js → dados.js → midias.js → historias.js → conceitos.js → app.js → loja.js. curadoria.js complementa o núcleo Vila Nova. camisas.js mantém os registros históricos; midias.js define suas ilustrações. conceitos.js reúne os 28 estudos ficcionais, com imagens, créditos, relações e categoria própria. O campo motivo continua na busca, sem o bloco removido das fichas.

## Design Thinking
Os comentários do autor orientaram o protótipo. A escolha de cores e navegação para jovens torcedores é uma hipótese de projeto. Pesquisa com jovens voluntários ainda não realizada; não se afirmam ganhos de conversão ou validação representativa. Próximo teste: localizar uma peça, compreender um fato histórico e usar a sacola demonstrativa. Referência: https://www.nngroup.com/articles/design-thinking/ .

## Validação desta entrega
Os testes das 22 fichas, fontes, busca, mídias locais e núcleo Vila Nova passaram. No navegador, as 22 imagens do catálogo carregaram, sem fallback nem largura excedente. Busca Vila Nova combinada com Comemorativa retornou uma peça. Início, Flamengo 1981 e Vila Nova 2026 conferidos; ficha Vila Nova 2026 e créditos em 390 × 844 sem largura excedente. Créditos exibem 22 entradas. Manifesto, transparência dos 22 desenhos e conteúdo do ZIP verificados.
