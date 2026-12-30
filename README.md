# Portfólio Miranda

Portfólio de Thiago Miranda, Product Designer pleno, em React + Vite + CSS + GSAP.
Esta rodada aproxima a experiência da linguagem Windows XP e usa Segoe UI em todo o site.

## Estado atual — revisão desktop de 23/11

Site de produção: https://portfolio-miranda-tawny.vercel.app/.
A versão pública está publicada na Vercel. Alterações entram por branch e PR,
com prévia para verificação antes da publicação.

XP é a experiência pública. A entrada abre Sobre mim; ANIMAE, Ultragrip e CIAO for Men
são os cases completos, com URL própria e janela XP. Navaja permanece em construção.
Playground foi removido. Sobre tem navegação por abas, busca real e links sociais;
Medium permanece inativo. O desktop inclui currículo PT/EN, MSN, mídia e jogos.

Nesta revisão: currículos e previews atualizados, texto Shopify sem checkout,
copy/grid/decisões/banner do ANIMAE refinados, reprodução Headspace corrigida,
Codex no menu, links diretos no MSN e adaptação mobile com Media Player vertical.
Mobile: contato compacto com ícone ao lado do texto, conteúdo com 16 px, tags
uniformes, controles compactos,
atalhos centralizados e demos do ANIMAE em loop. Headspace fica desativado no
celular e recupera falhas transitórias no desktop.
Purble Place original fica oculto no menu, com a flag de integração desativada;
a recriação foi retirada. As imagens dos cases não abrem arquivos ao clicar.
Reiniciar, logoff e refresh voltam a Sobre. Links novos para cases seguem diretos.
Detalhes: [desktop](docs/REFINEMENT-2026-11-23.md) e
[continuação mobile e pesquisa do original](docs/REFINEMENT-MOBILE-2026-11-23.md).

## Rodar

```bash
npm ci
npm run dev
npm run build
```

Se o cache padrão do npm não for gravável, configure `npm_config_cache` para um
subdiretório gravável do ambiente antes de instalar.

## Experiência pública

O modo XP usa janelas redimensionáveis e leitura dentro do container do case.
Os componentes Rápido/Noite são históricos e não têm seletor público nesta versão.
Segoe UI usa system-ui/Roboto/Arial como fallback; os PDFs usam Inter local.
Nenhum arquivo proprietário de fonte é distribuído.

## Tela de entrada — rodada 09/11

**Desde 29/12/2026 a raiz abre direto no desktop.** A tela de contas aparece só em Sair,
Reiniciar ou `/?entrada=1`. O som de logon toca uma vez por sessão, no primeiro clique ou tecla.

Na tela de contas, selecione
**Thiago Miranda · Product Designer** para entrar.
O espaço do avatar permanece vazio. Hover e foco usam azul escuro e amarelo.
Após o clique, uma tela “Bem-vindo” em Segoe UI itálico aparece por 2,4 segundos
antes da Home; “Ir para o portfólio” permite pular.
A sessão memoriza a entrada para não interromper a volta dos cases.
O botão “Tela inicial” e a URL `/?entrada=1` permitem rever a abertura.
Links diretos para cases e seções não exigem passar pela abertura.

As novas escalas de azul, neutros e destaque ficam em `src/styles/tokens.css`;
a interface de entrada não usa preto ou branco puros. O logo personalizado enviado
pelo usuário e o ícone de reinício são arquivos locais. A instrução de login usa
20 px em peso medium (exceção explícita à escala de 8), em off-white (#F5F7FB), conforme a escolha visual mais recente.
As fontes de origem estão em [docs/XP_WELCOME.md](docs/XP_WELCOME.md).

## Som de login

O som clássico de login do XP é um MP3 local de aproximadamente 4,1 segundos,
iniciado apenas pelo clique/ativação do perfil. Nunca toca ao abrir o site.
O volume inicial é 35%; o botão de som na entrada, transição e cabeçalho permite
silenciar e salva a preferência. Falhas ou bloqueios de reprodução não impedem
a entrada. A opção “Tocar som” permite tentar novamente durante a transição.
A Home não espera o áudio terminar e não o repete em loop.

## Design system

Layout, grids, medidas fixas, espaçamentos e tipografia seguem a escala de 8 pontos
nos três modos e nos cases. Textos começam em 16 px. A única exceção tipográfica
é a instrução da abertura, em 20 px/medium, conforme solicitado.
Execute `npm run check:design` para verificar a escala.
Detalhes: [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).

## Paleta XP

As cores-base solicitadas são `#002697` (azul profundo) e `#5179E1` (azul central),
centralizadas nos tokens `--color-xp-deep` e `--color-xp-mid`. Janelas, botões,
links, filtros e foco usam essas cores ou tonalidades derivadas. Os modos claro
e escuro preservam suas superfícies neutras.

A abertura tem faixas planas nas cores exatas, logo com 280 px no desktop/224 px
no celular, nome de perfil em 24 px e avatar
vazio de 64 px (56 px no celular). Uma textura CRT estática e discreta cobre a
abertura e a experiência XP, sem animação ou bloqueio de cliques.

## Arquitetura

- `src/App.jsx`: seleção de modo, persistência e resolução de rotas.
- `src/components/`: cabeçalho, janela, ícone retrô, card e seções preservadas da Home.
- `src/pages/`: entrada, transição “Bem-vindo”, Home editorial, desktop XP e cases.
- `src/hooks/useXPLogin.js`: fases da entrada, temporizador, áudio e preferência de som.
- `src/data/cases.js`: conteúdo dos projetos, separado das interfaces.
- `src/styles/`: base, tokens, layout e camada XP.
- `public/assets/retro/`: dez SVGs locais criados para esta implementação.

Rotas: `/cases/animae`, `/cases/ultragrip` e `/cases/ciao`.
No computador, abra por `http://localhost:5173`: em `127.0.0.1` o YouTube recusa os vídeos do Reprodutor de mídia (erro 150). A hospedagem deve servir `index.html` para rotas da aplicação
que não correspondam a arquivos estáticos. Vite já faz isso no desenvolvimento.

## Validação e pendências

Build e testes de interação no DOM passaram. A prévia visual está indisponível
nesta sessão, portanto desktop 1440 px e mobile ainda precisam de avaliação no
navegador. Detalhes em [docs/AUDIT.md](docs/AUDIT.md).

Ainda faltam screenshots reais/autorizados dos cases, curadoria editorial detalhada,
e-mail público, LinkedIn e CV revisado. As interfaces indicam essas pendências;
nenhum contato ou resultado foi inventado.

A direção visual usa Mitch Ivin como referência. A rodada inicial usou assets originais; na rodada de 09/11, o logo personalizado fornecido pelo usuário e o ícone de
reinício foram incorporados com origem e atribuição registradas. Origem dos
assets e alternativas avaliadas: [docs/ASSETS.md](docs/ASSETS.md).

## Fontes oficiais

- [Figma — Portfólio v1](https://www.figma.com/design/xAoPbyHrtEQ4VjGZ7ZvYO6)
- [Notion — Curadoria final de 03/11](https://app.notion.com/p/40d34785429b81f48205ed2d6dc28fdb)
