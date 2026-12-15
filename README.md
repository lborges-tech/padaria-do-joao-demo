# Padaria do João — demonstração

Demonstração estática e responsiva das três primeiras sessões: apresentação, especialidades e unidades. Não exige dependências de build.

## Abrir

Abra `index.html` em um navegador. É necessária conexão com a internet para carregar as imagens do Unsplash e do Pexels e as fontes Google.

## Relatório do refinamento — 14/12/2026

- **HERO:** mantido sem alterações nesta etapa.
- **Especialidades:** quatro fotos ilustrativas foram substituídas por referências de banco com enquadramentos mais próximos e consistentes. A foto de coxinha permaneceu por mostrar um salgado brasileiro específico. Cada card informa que a imagem é ilustrativa; o texto da sessão esclarece que as imagens não representam o cardápio da empresa. Foram mantidos setas, indicador, navegação por teclado e rolagem horizontal para swipe. Removi as setas decorativas dentro dos cards, que não eram links.
- **Unidades:** não encontrei fotos reais das lojas que pudesse vincular com segurança à empresa. Removi os mapas abstratos e criei uma área tipográfica explícita como “Aguardando envio” para cada fotografia. Os cartões mantêm os nomes existentes e indicam que município, localização, endereço, funcionamento e fotos aguardam confirmação; não há links de mapa ativos.
- **Pesquisa de marca:** não localizei um perfil oficial do Instagram verificável para as três unidades. Os resultados públicos encontrados são diretórios ou referências de terceiros, não comprovação oficial. Não encontrei logotipo, tipografia, fotografias próprias nem elementos gráficos que permitam confirmar a identidade visual. O briefing informa amarelo, laranja e tons escuros; a paleta e o wordmark anteriores seguem provisórios. Mantive as famílias Fraunces e DM Sans e fiz apenas ajustes de escala e legibilidade nos cards. Nenhuma decisão abaixo é apresentada como identidade oficial.
- **Fotografias:** quatro imagens de produtos foram trocadas por referências Pexels; a imagem da coxinha e a do HERO continuam no Unsplash. As imagens são servidas pelos respectivos CDNs e não representam produtos ou instalações confirmados da Padaria do João. Autoria, páginas individuais e licenças estão no [inventário de imagens](IMAGE-SOURCES.md). Pexels autoriza uso em sites e não exige atribuição; os créditos foram mantidos para rastreabilidade. Confira a [licença do Pexels](https://www.pexels.com/license/) e a [licença do Unsplash](https://unsplash.com/license).

## Interações e acessibilidade

- Carrossel horizontal com setas, arraste/swipe nativo, snap, teclado e indicador de posição.
- Menu compacto no celular; navegação ancorada nas três sessões.
- Respeito a `prefers-reduced-motion`, foco visível, link para pular ao conteúdo e texto alternativo nas fotos.

## Validação do refinamento — 14/12/2026

`node --check script.js` passou. A revisão manual no Chrome foi feita em desktop e em largura estreita: as imagens carregaram, as setas avançaram o carrossel, a rolagem horizontal atualizou o indicador de 03 para 04, e o menu móvel abriu e navegou até a seção de sabores. A hierarquia e os cartões de unidades também foram conferidos. O console do navegador não foi inspecionado nesta etapa.

## Publicação no GitHub Pages

Repositório público independente: [padaria-do-joao-demo](https://github.com/lborges-tech/padaria-do-joao-demo). O site está configurado com **Deploy from a branch**, branch `main` e pasta `/(root)`: https://lborges-tech.github.io/padaria-do-joao-demo/ . O projeto é estático, com `index.html` na raiz e caminhos relativos para CSS e JavaScript; não requer build, workflow personalizado ou domínio próprio.

## Conferência local — 15/12/2026

- A página foi conferida no Edge em janela desktop e em largura móvel. O aviso de projeto independente aparece sobre o HERO; menu, âncoras e navegação do carrossel responderam como esperado. Os cinco cards e as imagens foram visualmente conferidos.
- O console não mostrou exceções do projeto. O Edge exibiu apenas um aviso informativo de carregamento tardio de imagens.
- Na recarga, 12 requisições iniciais de documento, CSS, JavaScript, imagem do HERO, fontes e imagens do carrossel retornaram HTTP 200; a última imagem do carrossel carregou depois, ao chegar ao card correspondente.
- As âncoras internas foram conferidas no HTML. Links de localização estão desativados até confirmação dos endereços.
- `node --check script.js` passou após a preparação.
