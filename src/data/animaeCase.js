// COPY OFICIAL do case ANIMAE (revisão de 30/12/2026, ANIMAE_Case_Thiago_Miranda.md). Texto, não mexer sem pedido do Thiago.
// Marcação inline: **negrito**.
export const ANIMAE_WEB_URL = "https://animae-plus-main.vercel.app/";

const IMG = {
  home: { src: "/assets/cases/animae-home.webp", width: 860, height: 1864, alt: "Home do ANIMAE com anime em destaque, botões Adicionar e Onde assistir, e amigos online" },
  hub: { src: "/assets/cases/animae-hub.webp", width: 860, height: 1864, alt: "Página de um anime no ANIMAE com onde assistir, botão de adicionar à lista e progresso de episódios" },
  lista: { src: "/assets/cases/animae-lista.webp", width: 860, height: 1864, alt: "Minha Lista com filtros de acompanhamento e progresso dos episódios" },
  feedAmigos: { src: "/assets/cases/animae-feed-amigos.webp", width: 860, height: 1864, alt: "Feed de amigos do ANIMAE com atividade de conclusão de um anime, reações e comentários" },
  feedComunidade: { src: "/assets/cases/animae-feed-comunidade.webp", width: 860, height: 1864, alt: "Feed da comunidade do ANIMAE com debate aberto e ranking de animes da semana" },
  perfil: { src: "/assets/cases/animae-perfil-xp.webp", width: 860, height: 1864, alt: "Perfil do ANIMAE com nível, XP, sequência de dias e conquistas" },
  quiz: { src: "/assets/cases/animae-quiz-draco.webp", width: 860, height: 1864, alt: "Quiz do Draco com pergunta, barra de tempo, vidas e quatro opções de resposta" },
  onb: { src: "/assets/cases/animae-flow-onb-1.webp", width: 860, height: 1864, alt: "Onboarding 1: Seu universo otaku do seu jeito", caption: "Universo otaku" },
  login: { src: "/assets/cases/animae-login.webp", width: 860, height: 1864, alt: "Login com e-mail, senha, Criar conta, Entrar no fandom e login social", caption: "Login" },
  generos: { src: "/assets/cases/animae-generos.webp", width: 860, height: 1864, alt: "Cadastro: O que você curte, com gêneros para escolher", caption: "Gêneros" },
  streaming: { src: "/assets/cases/animae-flow-streaming.webp", width: 860, height: 1864, alt: "Cadastro: Onde você assiste, com lista de serviços de streaming", caption: "Onde assiste" },
};

export const ANIMAE_COPY = {
  h1: "ANIMAE — Aplicativo social de anime",
  tags: ["Aplicativo social", "Mobile", "Web", "Produto próprio"],
  tagline: "Eu queria um lugar pra acompanhar meus animes e trocar teorias com os amigos. Minha primeira ideia foi criar um streaming.",
  intro: "O ANIMAE é um projeto solo. Cuidei das decisões de produto, da pesquisa, da identidade visual e do Design System. Desenhei as interfaces no Figma e desenvolvi o app com apoio de IA.",
  ctaWeb: "Explorar versão web",
  ctaPrototype: "Ver protótipo no Figma",
  overview: [
    ["Função", ["Product Designer", "UX/UI Design", "Desenvolvimento"]],
    ["Ferramentas", ["Figma", "Illustrator", "React Native", "Expo", "Supabase", "Vercel", "APIs AniList e Jikan"]],
  ],
  period: "out/2025 — atual",
  status: "Versão web publicada e versão Android preparada para teste fechado.",
  sections: [
    {
      id: "visao-geral", title: "Visão geral",
      blocks: [
        { type: "h3", text: "Uma experiência que continua depois do episódio" },
        { type: "p", text: "Tem episódio que acaba e dá vontade de perguntar pra um amigo se ele também reparou naquele detalhe." },
        { type: "p", text: "No ANIMAE, dá pra registrar até onde você assistiu, ver o que seus amigos estão acompanhando e comentar as avaliações deles. Se alguém indicar outra série no meio da conversa, você pode guardar o título em “Quero ver”." },
        { type: "trio", label: "Home, Minha Lista e Perfil do ANIMAE", images: [{ ...IMG.home, demo: "home" }, { ...IMG.lista, demo: "lista" }, { ...IMG.perfil, demo: "perfil" }] },
      ],
    },
    {
      id: "problema", title: "O problema e a mudança de direção",
      blocks: [
        { type: "h3", text: "O que manter do ANIMAE sem o player?" },
        { type: "p", text: "O projeto começou como ANIMAE+. Eu já tinha desenhado o catálogo, o player e o **CinéRoom**, uma sala pra assistir a animes com os amigos." },
        { type: "p", text: "Quando fui entender o que custaria licenciar e manter o catálogo, percebi que não conseguiria sustentar o streaming sozinho. Abrir mão do streaming também significava cortar o CinéRoom, um dos destaques da primeira versão." },
        { type: "p", text: "**Se cada um assistisse na plataforma que já usava, o que a gente ainda poderia fazer junto?**" },
        { type: "p", text: "Foi aí que comecei a explorar como a lista de animes de uma pessoa poderia puxar uma conversa com outra." },
      ],
    },
    {
      id: "pesquisa", title: "Pesquisa e descoberta",
      blocks: [
        { type: "h3", text: "O que outros fãs diziam sobre os apps que usavam" },
        { type: "p", text: "Nas avaliações de outros apps de anime, encontrei queixas sobre telas carregadas e poucas opções de personalização. Alguns fãs também sentiam falta de uma ligação entre a lista pessoal e as conversas da comunidade." },
        { type: "p", text: "Pensei em quem acabou de marcar o último episódio de uma série. Se o anime já está ali na tela, por que pedir que a pessoa procure por ele de novo pra escrever uma avaliação?" },
        { type: "facts", items: [
          ["Método", "Pesquisa de mesa com avaliações e relatos públicos."],
          ["Hipótese", "Oferecer a opção de avaliar um anime na própria lista pode incentivar a primeira publicação."],
          ["Limitação", "Ainda não fiz entrevistas nem testes de usabilidade com fãs."],
        ] },
      ],
    },
    {
      id: "decisoes", title: "Decisões de produto",
      blocks: [
        { type: "decision", n: "01", h3: "Onde assistir", blocks: [
          { type: "p", text: "Mantive a página de cada anime e dei destaque a “Onde assistir”. Quando há um serviço disponível, o link leva direto pra plataforma." },
          { type: "p", text: "Uma dúvida que ainda tenho é se, depois de assistir em outro lugar, a pessoa vai lembrar de voltar ao ANIMAE pra marcar o episódio." },
        ] },
        { type: "decision", n: "02", h3: "Explorar antes de criar uma conta", blocks: [
          { type: "p", text: "Deixei a home, a busca e as páginas dos animes abertas a visitantes. A conta só é necessária pra ações como salvar um título na lista ou participar do feed." },
          { type: "p", text: "Com isso, abri mão de personalizar o catálogo na primeira visita." },
        ] },
        { type: "decision", n: "03", h3: "O mesmo episódio só vale XP uma vez", blocks: [
          { type: "p", text: "Ao registrar um episódio, a pessoa ganha XP e tem a opção de desfazer a marcação." },
          { type: "p", text: "O servidor guarda até onde cada perfil já pontuou em cada anime. Se eu desmarcar o episódio 14 e marcar de novo, o progresso muda e os pontos só entram uma vez." },
        ] },
        { type: "decision", n: "04", h3: "O que fazer no app antes de seguir alguém?", blocks: [
          { type: "p", text: "Criei o **Quiz do Draco** pra quem chega ao ANIMAE e ainda não conhece ninguém por lá. As perguntas vêm do catálogo e dá pra jogar sozinho." },
          { type: "p", text: "Quero descobrir se o quiz é um motivo pra voltar enquanto a comunidade ainda está começando." },
        ] },
      ],
    },
    {
      id: "ux-ui-ds", title: "UX/UI, prototipação e Design System",
      blocks: [
        { type: "h3", text: "Do Figma ao aplicativo funcional" },
        { type: "p", text: "Depois dos fluxos e wireframes, organizei as variáveis e os componentes no Figma. Na hora de implementar, selecionei o que entraria na primeira versão do app." },
        { type: "p", text: "O laranja do botão principal também identifica a aba selecionada no feed. Os dois usam o mesmo **token de cor**. Se eu mudar o tom, consigo atualizar os dois em um só lugar." },
        { type: "p", text: "O tema do app e o Tailwind leem as cores, os tamanhos de texto, os espaçamentos e os raios de borda do mesmo arquivo." },
        { type: "p", text: "Usei React Native e Expo no aplicativo, Supabase no back-end e Vercel para a versão web." },
        { type: "h3", text: "Jornada principal do usuário" },
        { type: "journey", items: ["Descobrir um anime", "Adicionar à lista", "Registrar os episódios assistidos", "Publicar uma avaliação e conversar com outros fãs"] },
      ],
    },
    {
      id: "solucao", title: "A solução: como o ANIMAE funciona",
      blocks: [
        { type: "item", h3: "Descoberta de animes", images: [IMG.home, IMG.hub], blocks: [
          { type: "p", text: "Na home, o banner apresenta os destaques do catálogo. Dá pra abrir a página do anime ou, com a conta criada, adicionar o título à lista." },
          { type: "p", text: "Comecei usando a API da AniList e depois acrescentei a Jikan pra complementar as informações do catálogo." },
        ] },
        { type: "item", h3: "Minha Lista", images: [{ ...IMG.lista, demo: "lista" }], blocks: [
          { type: "p", text: "Separei os animes em três grupos." },
          { type: "ul", items: ["Assistindo", "Quero ver", "Concluídos"] },
          { type: "p", text: "Deixei o último episódio assistido e a próxima ação no mesmo card. Se você parou no episódio 14, o botão já diz “Marcar EP 15”." },
          { type: "p", text: "Quando você marca o último episódio, o anime passa pra “Concluídos”. Se foi sem querer, dá pra desfazer ali mesmo." },
        ] },
        { type: "item", h3: "Da lista pra conversa", images: [{ ...IMG.feedAmigos, demo: "feed" }, { ...IMG.feedComunidade, demo: "comunidade" }], blocks: [
          { type: "p", text: "Em “Concluídos”, coloquei a opção “Avaliar” no menu de cada anime. A tela já abre com o título selecionado. Você dá uma nota e, se quiser, escreve o que achou. Também dá pra sinalizar que o texto contém spoiler." },
          { type: "p", text: "No feed, separei as conversas em duas abas. Em “Amigos”, você acompanha as avaliações de quem segue. Em “Comunidade”, pode participar de debates com outros fãs." },
        ] },
        { type: "item", h3: "Perfil, XP e Quiz do Draco", images: [IMG.perfil, IMG.quiz], blocks: [
          { type: "p", text: "O perfil mostra o histórico de animes e uma estimativa das horas assistidas. Ali também ficam o nível, o XP, a sequência de dias e as conquistas." },
          { type: "p", text: "No Quiz do Draco, cada partida tem dez perguntas, 15 segundos por pergunta e três vidas. Cada acerto vale 2 XP. O Draco reage tanto aos acertos quanto aos erros." },
        ] },
        { type: "flow", h3: "Onboarding e cadastro", label: "Fluxo de entrada", images: [IMG.onb, IMG.login, IMG.generos, IMG.streaming], blocks: [
          { type: "p", text: "Dividi o cadastro em etapas. Além dos dados da conta, a pessoa escolhe os gêneros de que gosta e as plataformas em que assiste a animes." },
          { type: "p", text: "Mas e se, depois de escolher tudo isso, a pessoa descobrir que o e-mail já está em uso?" },
          { type: "p", text: "Nesse caso, o app volta ao campo de e-mail e mantém as outras respostas. Depois da correção, o botão já diz “Criar conta”. Dá pra finalizar ali mesmo." },
        ] },
      ],
    },
    {
      id: "status", title: "Status atual e validação",
      blocks: [
        { type: "h3", text: "O que quero testar com outros fãs" },
        { type: "p", text: "Publiquei a versão web e preparei uma versão Android para teste fechado." },
        { type: "p", text: "Quero começar os testes de usabilidade com uma tarefa simples. A pessoa acabou de assistir ao último episódio de uma série e quer registrar isso no ANIMAE." },
        { type: "p", text: "Ela encontra a opção de avaliar sem que eu mostre onde fica? E, quando encontra, tem vontade de publicar alguma coisa?" },
        { type: "h3", text: "Métricas que pretendo acompanhar" },
        { type: "kpis", items: [
          ["Ativação", "Percentual de novos usuários que adicionam um anime à lista nas primeiras 24 horas após o cadastro."],
          ["Retenção D7", "Percentual de novos usuários que voltam ao app no sétimo dia após o cadastro."],
          ["Participação", "Entre os fãs que marcam um anime como concluído pela primeira vez, quantos avaliam esse título nas 24 horas seguintes?"],
        ] },
      ],
    },
    {
      id: "aprendizados", title: "Aprendizados",
      blocks: [
        { type: "h3", text: "O que ficou do CinéRoom" },
        { type: "p", text: "Quando desenhei o CinéRoom, imaginei todo mundo dando play no mesmo episódio, na mesma hora." },
        { type: "p", text: "Hoje, um amigo pode terminar uma série na terça e escrever o que achou. Se eu só terminar no sábado, ainda posso abrir a avaliação dele e puxar assunto sobre o final." },
        { type: "p", text: "**Era essa conversa que eu queria ter desde o começo.**" },
      ],
    },
  ],
};

export const heroTrio = [
  { ...IMG.home, alt: "Tela inicial do ANIMAE com destaque, botão de adicionar e amigos online" },
  IMG.lista,
  IMG.perfil,
];
