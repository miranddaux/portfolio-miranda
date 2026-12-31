// Cases de loja online feitos na Agência DISCO. Textos: Cases_UltraGrip_e_CIAO_Thiago_Miranda.md, aprovados
// pelo Thiago em 30/12/2026, com os cortes que ele pediu no mesmo dia. Não reescrever sem pedido dele. Não inventar números, clientes nem resultados.
// Nunca publicar faturamento, meta, valor, contatos ou nomes. Telas das lojas públicas em 30/12/2026; as "arte" são do Thiago.
// Sem blocos de métricas no fim (pedido de 30/12/2026): os números relevantes ficam no texto. Venda, conversão, faturamento e ROI só entram com dado liberado pelo cliente.
const cel = (nome, alt) => ({ src: `/assets/cases/${nome}.webp`, width: 860, height: 1864, alt });
// mobile: tela de celular da mesma página, usada no lugar da tela larga quando o case é lido no celular.
const pc = (nome, height, alt, mobile) => ({ src: `/assets/cases/${nome}.webp`, width: 1440, height, alt, mobile });
const arte = (nome, alt, foco) => ({ src: `/assets/cases/${nome}.webp`, width: 1680, height: 900, alt, foco });
// Arte com fundo transparente. "sangria": o aparelho sai pela borda da imagem, então ela encosta na borda do quadro.
const recorte = (nome, alt, foco) => ({ ...arte(nome, alt, foco), recorte: "sangria" });
// foco: no celular a arte é ampliada, com este ponto no centro do recorte.
const p = (text) => ({ type: "p", text });
const larga = (...images) => ({ type: "larga", images });

export const ULTRAGRIP_URL = "https://www.ultragrip.com.br/";
export const CIAO_URL = "https://ciaoformen.com/";

export const ULTRAGRIP_COPY = {
  tags: ["E-commerce", "Shopify", "Assinaturas", "CRO"],
  h1: "UltraGrip",
  tagline: "Redesenhei a loja pra quem vai comprar o primeiro grip e pra quem já sabe quanto tempo dura uma bisnaga.",
  intro: "Agência DISCO · 2026",
  overview: [["Papel", ["Product Designer", "UX/UI"]], ["Ferramentas", ["Figma", "Shopify"]]],
  period: "2026",
  periodLabel: "Ano",
  cover: arte("ultragrip-arte-capa", "Página inicial da loja UltraGrip em um notebook, sobre fundo azul", "44%"),
  sections: [
    { id: "cliente", title: "O cliente", blocks: [
      p("Um goleiro aplica spray na luva. Quem treina CrossFit passa o gel nas mãos antes de pegar na barra."),
      p("A UltraGrip é a marca brasileira que fabrica os dois produtos. Atletas de mais de 15 modalidades usam seus géis e sprays para melhorar a aderência das mãos e das luvas."),
      larga(arte("ultragrip-arte-produto", "Goleiro aplicando o spray da UltraGrip na luva, ao lado do cartão do produto com opção de assinar", "50%")),
    ] },
    { id: "desafio", title: "O desafio", blocks: [
      p("A marca já vendia pela Shopify. Na loja antiga, era difícil navegar pelo catálogo e a equipe precisava adaptar as páginas a cada lançamento."),
      p("Eu queria organizar a loja por esporte. Se eu desenhasse uma página diferente pra cada modalidade, ia complicar ainda mais os próximos lançamentos."),
      p("**Quanto da página de Goleiros eu conseguiria reaproveitar na de CrossFit?**"),
    ] },
    { id: "responsabilidade", title: "Meu papel", semNumero: true, blocks: [
      p("Defini a arquitetura da informação e os fluxos de compra e assinatura. No Figma, desenhei os wireframes e as telas para desktop e celular. Depois do handoff, acompanhei a implementação com os desenvolvedores da DISCO."),
      { type: "listas", items: [
        ["UX", ["Análise da marca, do público e dos concorrentes", "Navegação e categorias por esporte", "Wireframes de todas as páginas", "Fluxo de compra, da página inicial ao carrinho", "Assinatura: escolher, mudar e cancelar"]],
        ["UI", ["Todas as páginas, desktop e mobile", "Componentes para campanhas e lançamentos", "Handoff e acompanhamento até o go-live"]],
      ] },
    ] },
    { id: "abordagem", title: "Decisões de design", blocks: [
      { type: "item", h3: "A escolha começa pelo esporte", blocks: [
        p("Quem joga no gol sabe por onde começar quando vê “Goleiros” no menu, mesmo que nunca tenha ouvido falar em Luvas PRO."),
        p("Na home, criei a seção “Escolha seu esporte”. Cada modalidade abre um vídeo curto com o produto em uso."),
      ], larga: [{ ...pc("ultragrip-esportes-desktop", 900, "Seção Escolha seu esporte da UltraGrip: goleiros, crossfit e pole se expandem um de cada vez"), demo: "esportes" }] },
      { type: "item", h3: "Luvas ou Luvas PRO?", blocks: [
        p("A escolha depende do material da luva. A UltraGrip indica a versão tradicional para látex sintético e a PRO para látex natural."),
        p("Deixei essa explicação nas perguntas frequentes da categoria. Quem já conhece a linha pode usar os atalhos com foto e adicionar o produto ao carrinho direto pela lista."),
      ], larga: [pc("ultragrip-plp-goleiros", 1440, "Página de categoria de goleiros da UltraGrip, com atalhos por produto, filtro, ordenação e grade de produtos", cel("ultragrip-m-goleiros", "Categoria de goleiros da UltraGrip no celular, com banner, atalhos por produto, filtro e grade"))] },
      { type: "item", h3: "O mesmo modelo no CrossFit", blocks: [
        p("No CrossFit, uma das dúvidas é se o gel substitui o magnésio. A resposta fica no mesmo lugar em que o goleiro encontra a explicação sobre o látex."),
        p("Usei **um único modelo para as cinco modalidades em destaque no menu**. Mudam o banner, os atalhos, os produtos e as perguntas. Se entrar um esporte novo, a estrutura já está pronta."),
      ], larga: [pc("ultragrip-plp-crossfit", 1440, "Página de categoria de crossfit da UltraGrip, com a mesma estrutura e conteúdo próprio do esporte", cel("ultragrip-m-crossfit", "Categoria de crossfit da UltraGrip no celular, com a mesma estrutura da página de goleiros"))] },
      { type: "item", h3: "O produto que aparece no vídeo", blocks: [
        p("Eu não queria que alguém precisasse pausar o vídeo de um atleta pra ler o rótulo do frasco. Coloquei o produto da cena logo abaixo do vídeo, com preço e botão de compra."),
      ], larga: [{ ...pc("ultragrip-videos-alta", 1040, "Seção Eles provaram e aprovaram, com vídeos de atletas e o produto usado em cada um"), demo: "atletas" }] },
      { type: "item", h3: "Comprar uma vez ou assinar", blocks: [
        p("A assinatura já estava no briefing. Decidi colocar essa opção ao lado da compra avulsa, na própria página do produto."),
        p("Se uma bisnaga dura três meses pra você, ali mesmo dá pra comparar o preço avulso com o da entrega trimestral. A assinatura tem 5% de desconto e também oferece entregas mensais ou semestrais."),
        p("Antes de confirmar, o atleta vê que pode pular uma entrega, adiantar a próxima ou cancelar. No celular, a barra de compra acompanha a opção escolhida."),
      ], larga: [pc("ultragrip-assinatura-alta", 1300, "Página de produto da UltraGrip com compra única e assinatura lado a lado, frequência de entrega e cálculo de frete", cel("ultragrip-m-assinatura", "Compra única e assinatura na página de produto da UltraGrip no celular, com frequência de entrega e desconto"))] },
    ] },
    { id: "resultado", title: "A loja no ar", blocks: [
      p("Consegui reaproveitar toda a estrutura da página de Goleiros na de CrossFit. O mesmo modelo serviu pras **cinco modalidades em destaque no menu**."),
      p("Hoje, a equipe da UltraGrip monta as próprias páginas de campanha sem precisar de um layout novo a cada lançamento."),
      larga(arte("ultragrip-arte-atletas", "Telas da loja UltraGrip no celular sobre foto de atletas: assinatura, redes sociais e escolha do esporte", "9%")),
    ] },
  ],
};

export const CIAO_COPY = {
  tags: ["E-commerce", "Shopify", "Migração", "Moda masculina"],
  h1: "CIAO for Men",
  tagline: "Na loja, dá pra provar a camisa e até pedir um ajuste na manga. E pelo celular, como escolher entre a M e a G?",
  intro: "Redesign e migração para a Shopify · Agência DISCO · 2026",
  overview: [["Papel", ["Product Designer", "UX/UI"]], ["Ferramentas", ["Figma", "Shopify"]]],
  period: "2026",
  periodLabel: "Ano",
  cover: recorte("ciao-arte-capa", "Página inicial da loja CIAO for Men no computador, com menu de categorias e foto de campanha", "49%"),
  sections: [
    { id: "cliente", title: "O cliente", blocks: [
      p("A CIAO for Men é uma marca de moda masculina de inspiração italiana, com lojas em Recife e em outras cidades do Nordeste. Cada loja tem um ateliê onde o cliente pode ajustar as peças gratuitamente, mesmo depois da compra."),
      larga(recorte("ciao-arte-home", "Página inicial da loja CIAO for Men em ângulo, com as coleções, o ateliê próprio e as fotos do dia a dia da marca", "22%")),
    ] },
    { id: "desafio", title: "O desafio", blocks: [
      p("O site da CIAO era lento, às vezes saía do ar e a equipe dependia de um desenvolvedor até pra trocar um banner."),
      p("A CIAO queria que o próprio time conseguisse publicar as próximas coleções na Shopify. Pra quem compra, usei as dúvidas que surgem no provador como ponto de partida para redesenhar a página de produto."),
    ] },
    { id: "responsabilidade", title: "Meu papel", semNumero: true, blocks: [
      p("Reorganizei o catálogo e desenhei as telas de desktop e celular, do menu à sacola. Também planejei a migração com foco em SEO, acompanhei o desenvolvimento e treinei a equipe da CIAO para atualizar a loja."),
      { type: "listas", items: [
        ["UX", ["Análise da marca, do público e da loja antiga", "Novo menu e organização das categorias", "Fluxo de compra, do produto ao carrinho", "Compre junto, sugestões, tabela de medidas e presente"]],
        ["UI", ["Todas as páginas, desktop e mobile", "Página de produto e fotos de look com compra direta", "Blocos editáveis para páginas e banners"]],
      ] },
    ] },
    { id: "abordagem", title: "Decisões de design", blocks: [
      { type: "item", h3: "Primeiro a peça, depois o tecido", blocks: [
        p("Comecei pelo menu. A CIAO vende camisas, calças e bermudas de linho, então organizei a navegação por tipo de peça e deixei “Linho” dentro das três categorias. Mantive a mesma ordem no computador e no celular."),
      ], images: [cel("ciao-menu", "Menu da loja CIAO no celular, com as categorias reorganizadas"), cel("ciao-colecao", "Coleção da CIAO no celular, com fotos, preços e cores de cada peça")] },
      { type: "item", h3: "Como comparar tantas camisas de linho?", blocks: [
        p("A categoria reúne mais de cem opções. Só a St. Tropez aparece em várias cores, com manga curta ou longa."),
        p("Deixei as fotos grandes e as cores visíveis na grade pra facilitar a comparação. No topo, os atalhos permitem ir de uma coleção a outra sem abrir o menu de novo."),
      ], larga: [pc("ciao-plp-linho", 1440, "Página de camisas de linho da CIAO, com atalhos por tipo, filtro e fotos grandes", cel("ciao-m-linho", "Camisas de linho da CIAO no celular, com fotos grandes, preço e cores em cada peça"))] },
      { type: "item", h3: "A diferença entre a M e a G", blocks: [
        p("Na St. Tropez de manga longa, a G é **2 cm mais comprida no corpo e na manga** que a M."),
        p("Coloquei a tabela de medidas junto dos tamanhos. Dá pra pegar uma camisa que você já tem em casa e comparar a manga, o ombro e o comprimento."),
        p("Ao lado das fotos ficam a composição do tecido, os cuidados com a lavagem e o prazo de entrega. Se ainda restar dúvida, o WhatsApp da loja está ali mesmo."),
      ], larga: [pc("ciao-pdp", 1330, "Página de produto da CIAO, com galeria, cores, tamanhos, tabela de medidas e prazo de entrega", cel("ciao-m-produto", "Página de produto da CIAO no celular, com cores, tamanhos, tabela de medidas e prazo de entrega"))] },
      { type: "item", h3: "Quando a ocasião vem antes da peça", blocks: [
        p("Às vezes você já tem um almoço marcado pro domingo e ainda não faz ideia do que vestir."),
        p("Por isso, organizei parte da home por ocasião. Dá pra escolher a camisa direto na foto do look. Na página do produto, o “Compre junto” sugere peças que combinam com ela."),
      ], larga: [pc("ciao-looks", 1440, "Página inicial da CIAO com looks por ocasião: casual, do trabalho ao happy hour e fim de semana", cel("ciao-m-looks", "Seção Escolha o look ideal para cada ocasião da CIAO no celular, com o look casual em destaque"))] },
      { type: "item", h3: "A sacola abre sobre a página", blocks: [
        p("Quem escolheu a camisa pode querer a calça da mesma foto. Por isso, desenhei uma sacola lateral. Dá pra conferir o frete, aplicar um cupom e pedir uma embalagem pra presente sem sair da página."),
      ], larga: [pc("ciao-carrinho-desktop", 900, "Sacola da CIAO no computador, com frete grátis, sugestões, cupom, entrega e sacola para presente", cel("ciao-m-sacola", "Sacola da CIAO no celular, com aviso de frete grátis, sugestões, cupom, entrega e sacola para presente"))] },
      { type: "item", h3: "Os links da loja antiga", blocks: [
        p("Quem salvou o link de uma camisa antes da mudança de plataforma precisava chegar à mesma peça depois da migração."),
        p("Planejei a transferência de produtos, pedidos, avaliações e páginas. Também mapeei os endereços antigos para redirecionar os links salvos e os resultados do Google às páginas correspondentes na Shopify."),
      ], larga: [recorte("ciao-arte-paginas", "Página de todos os produtos e rodapé da loja CIAO for Men", "8%")] },
      { type: "item", h3: "A página de presentes", blocks: [
        p("Desenhei blocos de banners e coleções que a equipe pode editar e combinar na Shopify. A página de presentes foi montada assim."),
      ], larga: [recorte("ciao-arte-presentes", "Página de presentes da CIAO for Men, montada com blocos editáveis", "46%"), { ...arte("ciao-arte-interface", "Conjunto de telas, ícones e tipografia usados na interface da loja CIAO"), width: 1624, height: 1038, recorte: "solto" }] },
    ] },
    { id: "resultado", title: "A loja no ar", blocks: [
      p("Entregamos a nova loja da CIAO na Shopify com **mais de 1.000 produtos**."),
      p("Antes, o time precisava de um desenvolvedor até pra trocar um banner. Hoje, consegue montar e publicar uma página inteira por conta própria."),
    ] },
  ],
};
