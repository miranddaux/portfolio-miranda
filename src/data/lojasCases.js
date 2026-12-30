// Cases de loja online feitos na Agência DISCO. Fontes: textos-cases.md (30/12/2026), o case UltraGrip revisado pelo Thiago
// no Notion (03/11/2026) e o portfólio thiagomiranda-design.vercel.app. Não inventar números, clientes nem resultados.
// Nunca publicar faturamento, meta, valor, contatos ou nomes. Telas e vídeos das lojas públicas em 30/12/2026; as "arte" são do Thiago.
// Números de "numeros": prazos, escopo e pendências vêm do Thiago (Notion e textos-cases.md); produtos, menu, cliques e informações
// foram contados nas lojas públicas em 30/12/2026. Venda, conversão, faturamento e ROI só entram com dado liberado pelo cliente.
const cel = (nome, alt) => ({ src: `/assets/cases/${nome}.webp`, width: 860, height: 1864, alt });
const pc = (nome, height, alt) => ({ src: `/assets/cases/${nome}.webp`, width: 1440, height, alt });
const arte = (nome, alt) => ({ src: `/assets/cases/${nome}.webp`, width: 1680, height: 900, alt });
// Arte com fundo transparente. "sangria": o aparelho sai pela borda da imagem, então ela encosta na borda do quadro.
const recorte = (nome, alt) => ({ ...arte(nome, alt), recorte: "sangria" });
const video = (nome, alt) => ({ src: `/assets/cases/${nome}.webp`, video: `/assets/cases/video/${nome}.mp4`, width: 480, height: 856, alt });
const p = (text) => ({ type: "p", text });
const larga = (...images) => ({ type: "larga", images });
const numeros = (...items) => ({ type: "numeros", items });

export const ULTRAGRIP_URL = "https://www.ultragrip.com.br/";
export const CIAO_URL = "https://ciaoformen.com/";

export const ULTRAGRIP_COPY = {
  tags: ["E-commerce", "Shopify", "Assinatura", "CRO"],
  h1: "Ultragrip",
  tagline: "Redesign da loja: o atleta compra pelo esporte que pratica e assina na página do produto.",
  intro: "Projeto desenvolvido na Agência DISCO.",
  overview: [["Papel", ["Product Designer", "UX/UI Design"]], ["Ferramentas", ["Figma", "Shopify"]]],
  period: "2026",
  periodLabel: "Ano",
  cover: arte("ultragrip-arte-capa", "Página inicial da loja Ultragrip em um notebook, sobre fundo azul"),
  sections: [
    { id: "cliente", title: "O cliente", blocks: [
      p("A Ultragrip fabrica géis e sprays que absorvem o suor e melhoram a aderência das mãos e das luvas. Goleiro usa, quem faz crossfit usa, quem joga padel também. São mais de 15 modalidades."),
      p("A marca já vendia pela Shopify e planejava crescer no online. Chegou à DISCO para refazer a loja."),
      larga(arte("ultragrip-arte-produto", "Goleiro aplicando o spray da Ultragrip na luva, ao lado do cartão do produto com opção de assinar")),
    ] },
    { id: "desafio", title: "Desafio", blocks: [
      p("A loja antiga era difícil de navegar, mostrava mal os produtos e dava trabalho a cada lançamento."),
      p("Tinha também uma questão de UX que me interessou desde o começo. Um goleiro e uma atleta de pole dance compram da mesma marca por motivos bem diferentes, e os dois precisam se reconhecer na loja."),
      p("Eu não queria criar uma página diferente para cada modalidade, porque a marca teria que manter todas elas. Então a pergunta do projeto virou esta: **como atender mais de 15 esportes com uma estrutura só?**"),
    ] },
    { id: "responsabilidade", title: "Minha responsabilidade", semNumero: true, blocks: [
      p("Fiz os wireframes, o layout no Figma, o handoff e tomei as decisões de UX. O desenvolvimento foi do time da DISCO, e acompanhei as telas até a loja ir ao ar."),
      { type: "listas", items: [
        ["UX", ["Análise da marca, do público e dos concorrentes", "Navegação e categorias por esporte", "Wireframes de todas as páginas", "Fluxo de compra, da página inicial ao carrinho", "Assinatura: escolher, mudar e cancelar"]],
        ["UI", ["Todas as páginas, desktop e mobile", "Página de produto com vídeos e avaliações", "Carrinho com barra de frete grátis", "Componentes para campanhas e lançamentos", "Handoff e acompanhamento até o go-live"]],
      ] },
    ] },
    { id: "abordagem", title: "Abordagem", blocks: [
      { type: "item", h3: "Compra por esporte", blocks: [
        p("O atleta sabe o que pratica, mas nem sempre sabe o nome do produto. Por isso o menu começa pelas modalidades."),
        p("Na página inicial, a seção “Escolha seu esporte” abre uma modalidade por vez, com vídeo do produto em uso. Quem não clica em nada vê todas passarem."),
      ], larga: [{ ...pc("ultragrip-esportes-desktop", 900, "Seção Escolha seu esporte da Ultragrip: goleiros, crossfit e pole se expandem um de cada vez"), demo: "esportes" }] },
      { type: "item", h3: "Subfiltros por tipo de produto", blocks: [
        p("Só para goleiros existem gel para luva, versão PRO, limpador e neutralizador de odor. Os nomes se parecem, e cada um serve para uma coisa."),
        p("Coloquei os subfiltros logo abaixo do banner, com a foto de cada produto. Depois vêm o filtro completo, a ordenação e a grade. Os cartões já têm os botões de assinar e de adicionar ao carrinho, então quem conhece o produto compra dali mesmo."),
      ], larga: [pc("ultragrip-plp-goleiros", 1440, "Página de categoria de goleiros da Ultragrip, com subfiltros por produto, filtro, ordenação e grade de produtos")] },
      { type: "item", h3: "Um modelo de página para cinco esportes", blocks: [
        p("Crossfit e goleiros usam a mesma página. O banner, os subfiltros, os produtos e as perguntas frequentes mudam conforme o esporte. A estrutura e os componentes são os mesmos."),
        p("Abri mão de páginas sob medida. Em troca, a marca tem um modelo pronto para quando entrar uma modalidade nova."),
      ], larga: [pc("ultragrip-plp-crossfit", 1440, "Página de categoria de crossfit da Ultragrip, com a mesma estrutura e conteúdo próprio do esporte")] },
      { type: "item", h3: "Assinatura ao lado da compra única", blocks: [
        p("A assinatura já vinha no briefing. O que eu precisava resolver era onde ela apareceria. Preferi a própria página do produto, junto da compra única, a uma página separada."),
        p("O cliente compara os dois preços, escolhe a frequência e lê que pode cancelar quando quiser, tudo antes de decidir. A regra do frete grátis é a mesma ali e no carrinho, para ninguém descobrir outra condição na hora de pagar."),
      ], larga: [pc("ultragrip-assinatura-alta", 1300, "Página de produto da Ultragrip com compra única e assinatura lado a lado, frequência de entrega e cálculo de frete")] },
      { type: "item", h3: "Vídeos de atletas com o produto à mão", blocks: [
        p("Nesse nicho, as pessoas confiam quando um atleta diz que usa a marca. Propus trazer esses vídeos para a página inicial, em um formato parecido com o de stories."),
        p("Eles começam sem som e rodam na própria página, sem abrir pop-up. Embaixo de cada vídeo fica o produto da cena, com preço e botão de compra."),
      ], larga: [{ ...pc("ultragrip-videos-alta", 1040, "Seção Eles provaram e aprovaram, com vídeos de atletas e o produto usado em cada um"), demo: "atletas" }] },
      { type: "item", h3: "Frete grátis à vista no carrinho", blocks: [
        p("Uma barra mostra quanto falta para o frete grátis, e logo abaixo aparecem sugestões de produtos para completar o pedido."),
      ], larga: [arte("ultragrip-arte-carrinho", "Carrinho da Ultragrip no celular e no computador, com a barra de frete grátis")] },
      { type: "item", h3: "Componentes para lançar sem redesenhar", blocks: [
        p("Para tirar o retrabalho dos lançamentos, entreguei componentes que o time da marca combina sozinho: galeria com vídeo, tabela comparativa, kits, combos, blocos de campanha e blog."),
      ], larga: [arte("ultragrip-arte-atletas", "Telas da loja Ultragrip no celular sobre foto de atletas: assinatura, redes sociais e escolha do esporte")] },
    ] },
    { id: "resultado", title: "Resultado", blocks: [
      p("A loja está no ar desde setembro de 2026, com o escopo inteiro entregue e validado pela DISCO e pelo cliente."),
      numeros(["90 dias", "de projeto até a loja no ar"], ["100% do escopo", "entregue e validado pelo cliente"], ["0 pendências", "depois do lançamento"], ["+15 modalidades", "atendidas por uma loja só"], ["2 cliques", "da página inicial ao produto do seu esporte"], ["5% de desconto", "na assinatura, a aposta em receita recorrente"]),
      p("Hoje o time da Ultragrip monta as páginas de campanha sem precisar de um projeto novo a cada lançamento."),
    ] },
  ],
};

export const CIAO_COPY = {
  tags: ["E-commerce", "Shopify", "Migração", "Moda"],
  h1: "CIAO for Men",
  tagline: "Migração e redesign da loja de uma marca de moda masculina, em 100 dias.",
  intro: "Projeto desenvolvido na Agência DISCO.",
  overview: [["Papel", ["Product Designer", "UX/UI Design"]], ["Ferramentas", ["Figma", "Shopify"]]],
  period: "2026",
  periodLabel: "Ano",
  cover: recorte("ciao-arte-capa", "Página inicial da loja CIAO for Men no computador, com menu de categorias e foto de campanha"),
  sections: [
    { id: "cliente", title: "O cliente", blocks: [
      p("A CIAO for Men faz moda masculina com inspiração no design italiano, em linho italiano e algodão pima. Tem lojas físicas em Recife, com atelier próprio para ajustar as peças, e vende também pelo site."),
      p("Na loja física, o cliente toca no tecido, prova e conversa com um vendedor. No site, a foto, a medida e o texto precisam dar conta disso."),
      larga({ ...arte("ciao-loja-fisica", "Fachada de uma loja física da CIAO for Men, com arco iluminado, balcão central e manequins vestidos"), width: 1680, height: 946 }),
    ] },
    { id: "desafio", title: "Desafio", blocks: [
      p("A loja antiga era lenta, saía do ar e dependia de programador para qualquer mudança. A CIAO queria uma loja à altura da marca, que o próprio time conseguisse cuidar."),
      p("E era uma migração. Produtos, pedidos, avaliações e páginas precisavam chegar à loja nova **sem custar a posição da marca no Google.**"),
    ] },
    { id: "responsabilidade", title: "Minha responsabilidade", semNumero: true, blocks: [
      p("Cuidei do projeto do começo ao fim: UX, UI, planejamento da migração e treinamento do time."),
      { type: "listas", items: [
        ["UX", ["Análise da marca, do público e da loja antiga", "Novo menu e organização das categorias", "Fluxo de compra, do produto ao carrinho", "Compre junto, sugestões, tabela de medidas e presente", "Planejamento da migração com foco em SEO"]],
        ["UI", ["Todas as páginas, desktop e mobile", "Página de produto e fotos de look com compra direta", "Blocos editáveis para páginas e banners", "Treinamento do time da CIAO", "Acompanhamento das telas até o go-live"]],
      ] },
    ] },
    { id: "abordagem", title: "Abordagem", blocks: [
      { type: "item", h3: "O menu veio primeiro", blocks: [
        p("Comecei pelo menu. Reorganizei as categorias por tipo de peça, como camisas, polos e bermudas, para o cliente achar o que procura em poucos toques."),
        p("A ordem é a mesma no computador e no celular."),
      ], images: [cel("ciao-menu", "Menu da loja CIAO no celular, com as categorias reorganizadas"), cel("ciao-colecao", "Coleção da CIAO no celular, com fotos, preços e cores de cada peça")] },
      { type: "item", h3: "Mais de 150 camisas de linho em uma página", blocks: [
        p("É muita camisa parecida para rolar até o fim. No topo da categoria ficam atalhos para casual, linho, novidades e outlet, e o filtro completo vem logo abaixo."),
        p("As fotos ocupam quase toda a grade. Em linho, o cliente quer ver a textura e o caimento antes de abrir o produto."),
      ], larga: [pc("ciao-plp-linho", 1440, "Página de camisas de linho da CIAO, com atalhos por tipo, filtro e fotos grandes")] },
      { type: "item", h3: "As perguntas que um vendedor responderia", blocks: [
        p("Cor, tamanho, tabela de medidas, prazo de entrega, composição e cuidados ficam ao lado das fotos, perto do botão de compra. Se ainda sobrar dúvida, o atendimento pelo WhatsApp está na mesma coluna."),
        p("O compre junto e as sugestões mostram peças que combinam, para quem quer sair com o look inteiro."),
      ], larga: [pc("ciao-pdp", 1330, "Página de produto da CIAO, com galeria, cores, tamanhos, tabela de medidas e prazo de entrega"), recorte("ciao-arte-produto", "Página de produto da CIAO no computador e no celular")] },
      { type: "item", h3: "Looks por ocasião", blocks: [
        p("A página inicial divide a coleção em casual, do trabalho ao happy hour e fim de semana. Ajuda quem já sabe aonde vai e ainda não decidiu o que vestir."),
        p("Nas fotos de look, dá para comprar a peça direto da imagem."),
      ], larga: [pc("ciao-looks", 1440, "Página inicial da CIAO com looks por ocasião: casual, do trabalho ao happy hour e fim de semana")] },
      { type: "item", h3: "Campanhas em vídeo", blocks: [
        p("A CIAO tem campanhas filmadas, e o vídeo mostra como o linho cai no corpo e se mexe com o vento. Reservei espaço para esse material na página inicial, sempre sem som."),
      ], videos: [{ ...video("ciao-campanha", "Campanha da CIAO: homem de camisa de linho marrom em frente ao mar"), width: 838, height: 480 }, video("ciao-video-mar", "Vídeo da CIAO: camisa listrada de linho usada em um veleiro"), video("ciao-video-linho", "Vídeo da CIAO: detalhes de uma camisa de linho marrom no litoral"), video("ciao-video-cidade", "Vídeo da CIAO: homem de blazer em um café")] },
      { type: "item", h3: "Sacola lateral", blocks: [
        p("Frete grátis, cupom, entrega e embalagem para presente ficam na sacola, que abre por cima da página. O cliente confere o pedido e continua comprando de onde parou."),
      ], larga: [pc("ciao-carrinho-desktop", 900, "Sacola da CIAO no computador, com frete grátis, sugestões, cupom, entrega e sacola para presente")] },
      { type: "item", h3: "Migração com os endereços redirecionados", blocks: [
        p("Planejei a mudança de produtos, pedidos, avaliações e páginas, com cada endereço antigo apontando para o novo. Assim, um link salvo ou um resultado do Google abre a página certa na loja nova."),
      ], larga: [recorte("ciao-arte-paginas", "Página de todos os produtos e rodapé da loja CIAO for Men")] },
      { type: "item", h3: "Páginas que o time edita", blocks: [
        p("Desenhei as páginas em blocos de banner, coleção e campanha. A página de presentes, por exemplo, foi montada assim."),
        p("No final, treinei o time da CIAO para usar os blocos e manter a identidade da marca."),
      ], larga: [recorte("ciao-arte-presentes", "Página de presentes da CIAO for Men, montada com blocos editáveis"), { ...arte("ciao-arte-interface", "Conjunto de telas, ícones e tipografia usados na interface da loja CIAO"), width: 1624, height: 1038, recorte: "solto" }] },
    ] },
    { id: "resultado", title: "Resultado", blocks: [
      p("A nova loja está no ar, mais rápida e estável do que a anterior."),
      numeros(["100 dias", "do início do projeto à entrega"], ["+1.000 produtos", "no catálogo da nova loja"], ["0 programador", "para trocar banner, coleção ou página"], ["2 cliques", "da página inicial até a peça"], ["12 caminhos", "no menu, iguais em todas as telas"], ["6 respostas", "sobre a peça ao lado das fotos"]),
      p("O time da CIAO atualiza banners, coleções e páginas por conta própria."),
    ] },
  ],
};
