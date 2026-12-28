// Conteúdo do site — fonte única. Textos conforme "INCONA - Planejamento Reestruturação Site".
// Fotos da loja e logo, servidos pelo próprio site (antes vinham do incona.com.br)
const IMG = '/assets/loja';

const site = {
  name: 'Incona Materiais para Construção',
  shortName: 'Incona',
  baseUrl: 'https://inconamateriais.com',
  publicUrl: 'https://inconamateriais.com', // endereço atual; usado para imagens de compartilhamento e dados do Google
  tagline: 'Do alicerce ao acabamento, sempre ao seu lado.',
  logo: `${IMG}/logoincona.webp`,
  address: {
    street: 'Rod. Bunjiro Nakao, km 49,970',
    city: 'Cotia',
    state: 'SP',
    full: 'Rod. Bunjiro Nakao, km 49,970 – Cotia – SP',
  },
  geo: { lat: -23.633516, lng: -47.055277 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=-23.633516,-47.055277',
  mapsEmbed: 'https://maps.google.com/maps?q=-23.633516,-47.055277&hl=pt-br&z=15&output=embed',
  whatsapp: { label: '(11) 93334-4615', number: '5511933344615' },
  hours: [
    { days: 'Segunda a sexta', time: '07:00 às 17:30' },
    { days: 'Sábado', time: '07:00 às 13:00' },
  ],
  instagram: 'https://www.instagram.com/inconamateriais/',
  facebook: 'https://www.facebook.com/pages/Incona-Materiais-Para-Construcao/1644761845543895',
  gtmId: '', // preencher com o ID do Google Tag Manager (ex.: GTM-XXXXXXX)
};

const photos = {
  // Foto atual da fachada (enviada pela Incona), servida pelo próprio site
  fachadaHero: { src: 'assets/fotos/fachada-incona.jpg', w: 1600, h: 900, alt: 'Fachada da loja Incona na Rodovia Bunjiro Nakao, em Cotia, com materiais de construção expostos na frente' },
  // Vídeo da fachada (enviado pela Incona em 12/11), usado no topo da Home
  fachadaVideo: { src: 'assets/fotos/fachada-video-hd.mp4', poster: 'assets/fotos/fachada-video-hd-poster.jpg', w: 1664, h: 928 },
  fachada: { src: `${IMG}/slider1.webp`, alt: 'Fachada da loja Incona na Rodovia Bunjiro Nakao, em Cotia' },
  fachada2: { src: `${IMG}/slider2.webp`, alt: 'Loja Incona Materiais para Construção em Cotia' },
  blocos: { src: `${IMG}/slider3.webp`, alt: 'Paletes de blocos de concreto fabricados pela Concretblocos' },
  entrega: { src: `${IMG}/slider4.webp`, alt: 'Caminhões de entrega da Incona em Cotia e região' },
  interior: { src: `${IMG}/slider5.webp`, alt: 'Prateleiras com materiais hidráulicos e elétricos dentro da loja Incona' },
  tijolos: { src: `${IMG}/slider6.webp`, alt: 'Tijolos cerâmicos em paletes na Incona' },
};

// Fotos e vídeos da loja (enviados pela Incona em 19/11), por subdivisão de categoria
const P = 'assets/fotos/produtos/';
const foto = (nome, alt) => ({ src: `${P}${nome}.jpg`, alt, w: 900, h: 1200 });
// Imagens dos itens enviadas pela agência (Drive, 01/12) e fotos reais da loja
const item = (nome, alt) => ({ src: `assets/fotos/itens/${nome}.webp`, alt, w: 1200, h: 675 });
const loja = (nome, alt, w = 600, h = 450) => ({ src: `assets/loja/${nome}.webp`, alt, w, h });
const video = (nome, alt, w, h) => ({ video: `${P}${nome}.mp4`, poster: `${P}${nome}.jpg`, alt, w, h });

// Ordem do menu definida no planejamento.
const categories = [
  {
    slug: 'ferramentas', color: '#e6f1f7', ink: '#00416b', object: 'obj-ferramentas',
    // Marcas confirmadas pelo planejamento e pelas fotos da loja
    brands: ['Tramontina', 'Vonder', 'Makita', 'Famastil', 'Cortag', 'Pacetta'],
    menu: 'Ferramentas',
    icon: 'tool',
    title: 'Ferramentas e EPIs em Cotia | Incona',
    description: 'Ferramentas manuais e elétricas, EPIs e acessórios para obra em Cotia. Tramontina, Vonder, Makita, Cortag e mais. Consulte a Incona pelo WhatsApp.',
    summary: 'Ferramentas manuais e elétricas, EPIs e acessórios para construção, instalação e manutenção.',
    h1: 'Ferramentas e EPIs',
    intro: [
      'Da manutenção do dia a dia às etapas mais pesadas da obra, a ferramenta certa faz diferença no trabalho.',
      'Na Incona você encontra ferramentas manuais e elétricas, equipamentos de proteção e acessórios para diferentes serviços de construção, instalação e reforma.',
      'Precisa de ajuda para encontrar um item? Fale com nossa equipe e consulte as opções disponíveis.',
    ],
    sections: [
      { h2: 'Ferramentas Manuais', media: [foto('pas-tramontina', 'Pás Tramontina com cabo de madeira expostas na Incona'), foto('chaves-combinadas-tramontina', 'Chaves combinadas Tramontina Master na Incona'), foto('chaves-de-fenda', 'Chaves de fenda e Phillips na Incona'), foto('chaves-de-fenda-tramontina', 'Chaves de fenda Tramontina com cabo amarelo na Incona')], lead: 'Para preparar, cortar, quebrar, assentar ou fazer ajustes na obra, encontre ferramentas manuais para diferentes tipos de serviço.', text: 'Entre os itens da linha estão Pá Tramontina, enxada Famastil, machado Tramontina, martelo e colher Paceta.', items: ['Pá Tramontina', 'Enxada Famastil', 'Machado Tramontina', 'Martelo', 'Colher Paceta'] },
      { h2: 'Ferramentas Elétricas', media: [item('ferr-eletricas', 'Parafusadeira a bateria em uso')], lead: 'Mais agilidade para trabalhos que exigem força, precisão ou produtividade.', text: 'Na linha de ferramentas elétricas, a Incona trabalha com opções como Compressor Vonder, lixadeira girafa, martelete Makita e parafusadeira Vonder.', items: ['Compressor Vonder', 'Lixadeira girafa', 'Martelete Makita', 'Parafusadeira Vonder'] },
      { h2: 'EPIs', media: [item('ferr-epis', 'Capacete, colete, protetor auricular, óculos, luvas, máscara e botinas')], lead: 'Proteção também faz parte de um trabalho bem-feito.', text: 'Encontre itens para auxiliar na segurança durante a obra e diferentes atividades, como óculos de proteção, luva multitato, cinta lombar, capa de chuva e botinas.', items: ['Óculos de proteção', 'Luva multitato', 'Cinta lombar', 'Capa de chuva', 'Botinas'] },
      { h2: 'Acessórios', media: [item('ferr-itens', 'Discos de corte, lixas, brocas, serra copo e jogo de bits')], lead: 'A ferramenta precisa do acessório certo para entregar o resultado esperado.', text: 'Consulte opções como disco para porcelanato Cortag, broca SDS Makita, serra copo, disco para ferro e disco de serra.', items: ['Disco para porcelanato Cortag', 'Broca SDS Makita', 'Serra copo', 'Disco para ferro', 'Disco de serra'] },
    ],
    closing: { title: 'Procurando uma ferramenta ou acessório específico?', text: 'Envie o nome, sua lista ou uma foto pelo WhatsApp. Nossa equipe verifica as opções disponíveis para você.', cta: 'Consultar pelo WhatsApp' },
    whatsMsg: 'Olá! Vim pelo site e gostaria de consultar ferramentas/EPIs.',
  },
  {
    slug: 'jardinagem', color: '#0e6f95', ink: '#ffffff', object: 'obj-jardinagem',
    // Marcas confirmadas pelo planejamento e pelas fotos da loja
    brands: ['Tramontina', 'Vulcan'],
    menu: 'Jardinagem',
    icon: 'leaf',
    title: 'Jardinagem e Piscina em Cotia | Incona',
    description: 'Ferramentas para jardinagem, produtos para piscina e acessórios para áreas externas em Cotia. Consulte as opções com a equipe da Incona.',
    summary: 'Ferramentas, produtos para piscina e acessórios para cuidar das áreas externas.',
    h1: 'Produtos para jardinagem e piscina',
    intro: [
      'Cuidar das áreas externas fica mais fácil com os produtos certos.',
      'Na Incona você encontra ferramentas para jardinagem, produtos para manutenção da piscina e acessórios para diferentes cuidados com quintais, jardins e áreas externas.',
    ],
    sections: [
      { h2: 'Ferramentas para Jardinagem', media: [item('jard-ferramentas', 'Regador, enxada, ancinho, tesoura de poda, pá e luvas de jardinagem')], lead: 'Da manutenção do gramado à poda das plantas, encontre ferramentas para os cuidados do dia a dia com o jardim.', text: 'A linha inclui vassoura para grama Tramontina, aparador Vulcan e tesoura de poda.', items: ['Vassoura para grama Tramontina', 'Aparador Vulcan', 'Tesoura de poda'] },
      { h2: 'Piscina', media: [item('jard-piscina', 'Aspirador, escova, peneira, clorador flutuante e produtos para piscina')], lead: 'Água limpa e piscina bem cuidada exigem manutenção frequente.', text: 'Consulte produtos e acessórios como cloro, clarificante, algicida, aspirador e escova para ajudar nos diferentes cuidados com a piscina.', items: ['Cloro', 'Clarificante', 'Algicida', 'Aspirador', 'Escova'] },
      { h2: 'Acessórios', media: [item('jard-acessorios', 'Mangueira com enrolador, esguicho, aspersor, vassoura de grama e conectores')], lead: 'Complete os cuidados com jardim e áreas externas com acessórios que ajudam na limpeza, irrigação e manutenção.', text: 'Entre os itens estão mangueira, esguicho jet, lâmina para roçadeira, pulverizador e vasos.', items: ['Mangueira', 'Esguicho jet', 'Lâmina para roçadeira', 'Pulverizador', 'Vasos'] },
    ],
    closing: { title: 'Está procurando um produto para o jardim ou para a piscina?', text: 'Fale com a equipe da Incona pelo WhatsApp e consulte as opções disponíveis.', cta: 'Falar com a Incona' },
    whatsMsg: 'Olá! Vim pelo site e gostaria de consultar produtos de jardinagem/piscina.',
  },
  {
    slug: 'utilidades-domesticas', color: '#00416b', ink: '#ffffff', object: 'obj-utilidades-domesticas',
    menu: 'Utilidades Domésticas',
    icon: 'home',
    title: 'Utilidades Domésticas em Cotia | Incona',
    description: 'Churrasco, cozinha, limpeza e telas em Cotia. Utilidades domésticas para o dia a dia na Incona. Consulte nossa equipe pelo WhatsApp.',
    summary: 'Produtos para churrasco, cozinha, limpeza e diferentes necessidades da casa.',
    h1: 'Utilidades domésticas',
    intro: [
      'A Incona não está presente só durante a obra.',
      'Aqui você também encontra produtos para a casa, churrasco, limpeza e outras necessidades do dia a dia.',
      'Conheça algumas das linhas disponíveis e consulte nossa equipe para encontrar o que precisa.',
    ],
    sections: [
      { h2: 'Churrasco', media: [item('util-churrasco', 'Churrasqueira de tijolos, grelha, espetos, faca, tábua e carvão')], lead: 'Para preparar o espaço e aproveitar os momentos ao redor da churrasqueira.', text: 'Encontre churrasqueiras externas e portáteis, jogos de facas e grelhas para diferentes necessidades.', items: ['Churrasqueiras externas', 'Churrasqueiras portáteis', 'Jogos de facas', 'Grelhas'] },
      { h2: 'Lar', media: [item('util-lar', 'Panelas, utensílios de cozinha, potes, garrafa térmica e escorredor')], lead: 'Produtos úteis para completar a cozinha e facilitar a rotina dentro de casa.', text: 'A linha inclui itens como jogo de copos, conjunto de panelas, chaleira elétrica e torradeira.', items: ['Jogo de copos', 'Conjunto de panelas', 'Chaleira elétrica', 'Torradeira'] },
      { h2: 'Produtos de Limpeza', media: [item('util-limpeza', 'Balde, mop, vassoura, panos, esponjas e produtos de limpeza')], lead: 'Da limpeza pesada à manutenção da casa, encontre produtos e acessórios para diferentes superfícies e tarefas.', text: 'Entre as opções estão limpa-pedras, alvejantes, água sanitária e mop.', items: ['Limpa-pedras', 'Alvejantes', 'Água sanitária', 'Mop'] },
      { h2: 'Telas', media: [item('util-telas', 'Rolos de tela de arame, tela soldada e alambrado')], lead: 'Para cercamento, proteção e diferentes aplicações em casa, jardim ou área externa.', text: 'A Incona trabalha com opções como tela viveiro, tela de alambrado e tela de proteção.', items: ['Tela viveiro', 'Tela de alambrado', 'Tela de proteção'] },
    ],
    closing: { title: 'Não encontrou o item que procura?', text: 'Envie uma mensagem para nossa equipe. Nem todos os produtos disponíveis na loja aparecem no site.', cta: 'Consultar pelo WhatsApp' },
    whatsMsg: 'Olá! Vim pelo site e gostaria de consultar utilidades domésticas.',
  },
  {
    slug: 'pintura', color: '#e6f1f7', ink: '#00416b', object: 'obj-pintura',
    // Marcas confirmadas pelo planejamento e pelas fotos da loja
    brands: ['Coral', 'Eucatex', 'Vedacit', 'Viapol'],
    menu: 'Pintura',
    icon: 'brush',
    title: 'Tintas e Materiais para Pintura em Cotia | Incona',
    description: 'Tintas, massas, seladores, impermeabilizantes, colas e acessórios para pintura em Cotia. Envie sua lista para a Incona pelo WhatsApp.',
    summary: 'Tintas, complementos, impermeabilizantes, colas e ferramentas para pintura.',
    h1: 'Tintas e materiais para pintura',
    intro: [
      'Uma boa pintura começa antes da primeira demão.',
      'Na Incona você encontra tintas, massas, seladores, impermeabilizantes, colas e acessórios para preparar, proteger, pintar e finalizar diferentes superfícies.',
      'Da preparação ao acabamento, nossa equipe pode ajudar você a encontrar os produtos para cada etapa.',
    ],
    sections: [
      { h2: 'Tintas', media: [video('video-tintas', 'Vídeo das tintas Eucatex e Coral nas prateleiras da Incona', 576, 1024)], lead: 'Para renovar ambientes, proteger superfícies e dar acabamento à obra.', text: 'Entre as linhas informadas pela Incona estão Peg Pinte, RendeMuito, Emborrachada, Tinta Piso e esmalte.', items: ['Peg Pinte', 'RendeMuito', 'Emborrachada', 'Tinta Piso', 'Esmalte'] },
      { h2: 'Complementos', media: [item('pint-complementos', 'Massa, desempenadeira, espátulas, rolos, lixas, fita crepe e lona')], lead: 'Preparar bem a superfície é parte essencial do resultado da pintura.', text: 'Encontre opções como massa acrílica, massa corrida, resina, selador e massa para madeira para diferentes etapas de preparação e acabamento.', items: ['Massa acrílica', 'Massa corrida', 'Resina', 'Selador', 'Massa para madeira'] },
      { h2: 'Colas e Diversos', media: [item('pint-colas', 'Colas, selantes, silicone, espuma expansiva, fitas e aplicador')], lead: 'Para fixação, vedação e diferentes necessidades da obra ou manutenção.', text: 'A linha reúne itens como PU 40, cola para madeira, fitas de embalagem, silicone e espuma.', items: ['PU 40', 'Cola para madeira', 'Fitas de embalagem', 'Silicone', 'Espuma'] },
      { h2: 'Impermeabilizantes', media: [item('pint-impermeabilizantes', 'Manta asfáltica, baldes de impermeabilizante, rolo e trincha')], lead: 'A proteção contra umidade começa pela escolha do produto adequado para cada aplicação.', text: 'Consulte produtos das linhas Viaplus, Vedalage, Vedacit, Bianco, Neutrol, Viafix e Contra Umidade.', items: ['Viaplus', 'Vedalage', 'Vedacit', 'Bianco', 'Neutrol', 'Viafix', 'Contra Umidade'] },
      { h2: 'Acessórios e Ferramentas para Pintura', media: [video('video-pinceis', 'Vídeo dos pincéis expostos na Incona', 1024, 576)], lead: 'Além da tinta, os acessórios ajudam a preparar, misturar, transportar e aplicar o produto.', text: 'Encontre itens como kit de pintura, misturador de tinta, rolo extra e caçamba.', items: ['Kit de pintura', 'Misturador de tinta', 'Rolo extra', 'Caçamba'] },
    ],
    closing: { title: 'Vai pintar, renovar ou impermeabilizar?', text: 'Envie sua lista pelo WhatsApp e consulte nossa equipe sobre os produtos disponíveis.', cta: 'Enviar minha lista' },
    whatsMsg: 'Olá! Vim pelo site e gostaria de enviar minha lista de pintura.',
  },
  {
    slug: 'eletrica', color: '#0e6f95', ink: '#ffffff', object: 'obj-eletrica',
    // Marcas confirmadas pelo planejamento e pelas fotos da loja
    brands: ['Tramontina', 'Sil', 'Lorenzetti', 'Zagonel'],
    menu: 'Elétrica',
    icon: 'bolt',
    title: 'Materiais Elétricos em Cotia | Incona',
    description: 'Cabos, conduítes, disjuntores, interruptores, conduletes, refletores e luminárias em Cotia. Monte sua lista de materiais elétricos com a Incona.',
    summary: 'Cabos, disjuntores, interruptores, conduletes, luminárias e outros materiais elétricos.',
    h1: 'Materiais elétricos e iluminação',
    intro: [
      'Da infraestrutura elétrica aos detalhes de iluminação, encontre materiais para diferentes etapas da instalação.',
      'Na Incona você encontra cabos, conduítes, disjuntores, interruptores, conduletes, refletores, painéis e luminárias para obras, reformas e manutenção.',
    ],
    sections: [
      { h2: 'Materiais Elétricos em Geral', media: [item('elet-gerais', 'Cabos, quadro de disjuntores, conduítes, fita isolante, conectores e alicate')], lead: 'Para montar ou dar manutenção à infraestrutura elétrica da obra.', text: 'A linha informada pela Incona inclui Padrão Enel, conduite, cabos e disjuntores.', items: ['Padrão Enel', 'Conduíte', 'Cabos', 'Disjuntores'] },
      { h2: 'Interruptores', media: [item('elet-interruptores', 'Interruptores e tomadas em branco, preto, cinza e dourado')], lead: 'Os detalhes da instalação elétrica também fazem parte do acabamento do ambiente.', text: 'Consulte opções das linhas Aria e Liz, além de conduletes, conforme a linha comercializada pela Incona.', items: ['Linha Aria', 'Linha Liz', 'Conduletes'] },
      { h2: 'Luminárias', media: [item('elet-luminarias', 'Pendentes, plafons, spots, arandela e lâmpadas LED')], lead: 'Iluminação funcional ou de acabamento para diferentes espaços da casa e da obra.', text: 'Entre as opções estão Sciaza, refletores, painéis e slim.', items: ['Sciaza', 'Refletores', 'Painéis', 'Slim'] },
    ],
    closing: { title: 'Precisa montar sua lista de materiais elétricos?', text: 'Envie os itens pelo WhatsApp e fale diretamente com a equipe da Incona.', cta: 'Consultar materiais elétricos' },
    whatsMsg: 'Olá! Vim pelo site e gostaria de consultar materiais elétricos.',
  },
  {
    slug: 'acabamento', color: '#00416b', ink: '#ffffff', object: 'obj-acabamento',
    // Marcas confirmadas pelo planejamento e pelas fotos da loja
    brands: ['Roca', 'Celite', 'Logasa', 'Incepa', 'Rorato', 'Crismetal', 'MGM', 'Cozimax', 'Astra', 'Proex', 'Jap', 'Epex', 'Meu Rodapé'],
    menu: 'Acabamento',
    icon: 'tiles',
    title: 'Pisos, Louças e Acabamento em Cotia | Incona',
    description: 'Pisos, porcelanatos, esquadrias, gabinetes, pias, louças, cubas, tanques e decorativos em Cotia. Roca, Celite, Logasa e mais na Incona.',
    summary: 'Pisos, esquadrias, gabinetes, pias, louças, cubas, tanques e elementos decorativos.',
    h1: 'Pisos, louças e acabamento',
    intro: [
      'Chegou a hora de transformar a obra em casa?',
      'Na Incona você também encontra produtos para as etapas de acabamento: pisos, esquadrias, gabinetes, pias, louças, cubas, tanques e elementos decorativos.',
      'Se você começou a obra com a gente, pode continuar até os últimos detalhes.',
    ],
    sections: [
      { h2: 'Pisos', media: [video('video-pisos-madeira', 'Vídeo dos pisos amadeirados expostos na Incona', 1024, 576), video('video-porcelanatos', 'Vídeo dos porcelanatos expostos na Incona', 1024, 576), foto('porcelanatos-expositor', 'Expositor de pisos e porcelanatos na Incona'), foto('porcelanatos-madeira-marmore', 'Porcelanatos amadeirados e marmorizados na Incona'), foto('porcelanatos-marmorizados', 'Porcelanatos marmorizados polidos na Incona')], lead: 'Para áreas internas, externas e diferentes estilos de projeto.', text: 'A Incona trabalha com opções de modelos internos, externos, porcelanatos e grês. Consulte nossa equipe para conhecer os produtos disponíveis e encontrar alternativas para o seu ambiente.', items: ['Pisos internos', 'Pisos externos', 'Porcelanatos', 'Grês'] },
      { h2: 'Esquadrias', media: [video('video-esquadrias', 'Vídeo das esquadrias e portas expostas na Incona', 464, 832)], lead: 'Esquadrias fazem parte da funcionalidade e também do acabamento da construção.', text: 'A linha informada pela Incona inclui Proex branca, Proex alumínio, Jap preta, Jap branca e madeira.', items: ['Proex branca', 'Proex alumínio', 'Jap preta', 'Jap branca', 'Madeira'] },
      { h2: 'Gabinetes e Pias', media: [foto('gabinetes-e-cubas', 'Gabinetes de banheiro com cubas expostos na Incona')], lead: 'Praticidade e acabamento para banheiro e cozinha.', text: 'Consulte opções das linhas e marcas informadas pela Incona, entre elas Rorato, Crismetal, MGM, MGM Cozinha e Cozimax, além de soluções para banheiro.', items: ['Rorato', 'Crismetal', 'MGM', 'MGM Cozinha', 'Cozimax'] },
      { h2: 'Louças', media: [foto('loucas-roca', 'Bacia, caixa acoplada e cubas Roca expostas na Incona')], lead: 'Escolha louças para completar os ambientes com funcionalidade e acabamento.', text: 'A Incona trabalha com produtos das marcas Roca, Logasa e Celite.', items: ['Roca', 'Logasa', 'Celite'] },
      { h2: 'Cubas e Diversos', media: [foto('cuba-de-apoio-preta', 'Cuba de apoio preta sobre bancada na Incona')], lead: 'Peças que ajudam a completar o projeto e fazem diferença no resultado final do ambiente.', text: 'Entre os itens informados estão cuba de apoio Incepa e nicho injetado.', items: ['Cuba de apoio Incepa', 'Nicho injetado'] },
      { h2: 'Tanques', lead: 'Soluções para lavanderias, áreas de serviço e outras necessidades da casa.', text: 'Consulte opções de tanques de cimento, Astra e Rorato.', items: ['Tanques de cimento', 'Astra', 'Rorato'] },
      { h2: 'Decorativos', lead: 'Os últimos detalhes ajudam a dar personalidade e acabamento aos espaços.', text: 'A linha inclui elementos vazados cerâmicos, rodateto Epex e Meu Rodapé.', items: ['Elementos vazados cerâmicos', 'Rodateto Epex', 'Meu Rodapé'] },
    ],
    closing: { title: 'Sua obra chegou no acabamento? Continue com a Incona.', text: 'Envie sua lista, foto do ambiente ou os produtos que está procurando e fale com nossa equipe pelo WhatsApp.', cta: 'Falar sobre acabamento' },
    whatsMsg: 'Olá! Vim pelo site e gostaria de falar sobre acabamento.',
  },
  {
    slug: 'hidraulica', color: '#00416b', ink: '#ffffff', object: 'obj-hidraulica',
    // Marcas confirmadas pelo planejamento e pelas fotos da loja
    brands: ['Tigre', 'Krona', 'Estrela'],
    menu: 'Hidráulica',
    icon: 'drop',
    title: 'Materiais Hidráulicos em Cotia | Incona',
    description: 'Tubos e conexões Tigre e Krona, grelhas, sifões, ralos, válvulas, calhas e caixas de passagem em Cotia. Envie sua lista para a Incona.',
    summary: 'Tubos, conexões, grelhas, sifões, ralos, válvulas, calhas e caixas de passagem.',
    h1: 'Materiais hidráulicos',
    intro: [
      'Instalação, reforma ou manutenção: encontre materiais hidráulicos para diferentes necessidades da obra.',
      'Na Incona você encontra grelhas, sifões, ralos, válvulas, calhas, tubos, conexões e caixas de passagem.',
    ],
    sections: [
      { h2: 'Grelhas', media: [item('hidr-grelhas', 'Grelhas e ralos lineares de inox e alumínio')], lead: 'Para captação e escoamento em diferentes áreas da construção.', text: 'Consulte opções de grelhas coletoras, de alumínio e de ferro.', items: ['Grelhas coletoras', 'Grelhas de alumínio', 'Grelhas de ferro'] },
      { h2: 'Acessórios Hidráulicos', media: [item('hidr-acessorios', 'Registros, sifões, flexíveis, válvulas, veda-rosca e conexões')], lead: 'Peças pequenas podem fazer uma grande diferença no funcionamento da instalação.', text: 'Encontre itens como sifão, ralos lineares e válvulas de retenção.', items: ['Sifão', 'Ralos lineares', 'Válvulas de retenção'] },
      { h2: 'Calhas', media: [item('hidr-calhas', 'Calhas, condutores e conexões em PVC e metal')], lead: 'Soluções para condução de água e proteção da construção.', text: 'A linha inclui calhas galvanizadas e em PVC.', items: ['Calhas galvanizadas', 'Calhas em PVC'] },
      { h2: 'Tubos e Conexões', media: [item('hidr-tubos', 'Tubos e conexões de PVC soldável e esgoto')], lead: 'Produtos para diferentes pontos da instalação hidráulica.', text: 'A Incona trabalha com tubos e conexões Tigre e Krona.', items: ['Tigre', 'Krona'] },
      { h2: 'Caixas de Passagem', media: [item('hidr-caixas', 'Caixas de passagem, de inspeção e de gordura em concreto e plástico')], lead: 'Para organização e acesso aos sistemas da construção.', text: 'Consulte opções de cimento, Estrela, Tigre e Krona.', items: ['Cimento', 'Estrela', 'Tigre', 'Krona'] },
    ],
    closing: { title: 'Está montando ou reformando a instalação hidráulica?', text: 'Envie sua lista para a Incona e consulte nossa equipe sobre os produtos disponíveis.', cta: 'Enviar lista pelo WhatsApp' },
    whatsMsg: 'Olá! Vim pelo site e gostaria de enviar minha lista de materiais hidráulicos.',
  },
  {
    slug: 'basico', color: '#4a555d', ink: '#ffffff', object: 'obj-basico',
    // Marcas confirmadas pelo planejamento e pelas fotos da loja
    brands: ['Concretblocos', 'Infibra'],
    menu: 'Básico',
    icon: 'brick',
    title: 'Materiais para Construção em Cotia | Incona',
    description: 'Blocos, tijolos, cimento, argamassa, areia, pedra, madeira, telhas, ferragens e artefatos de cimento em Cotia. Peça seu orçamento na Incona.',
    summary: 'Artefatos de cimento, blocos, tijolos, sacaria, material a granel, madeira, telhas e ferragem.',
    h1: 'Materiais básicos para construção',
    intro: [
      'Toda obra precisa de uma boa base.',
      'Na Incona você encontra materiais para começar, estruturar e dar continuidade à construção: artefatos de cimento, blocos, tijolos, sacaria, materiais a granel, madeira, telhas e ferragens.',
      'É a linha que acompanha a obra desde as primeiras etapas, com a praticidade de continuar comprando na Incona quando chegar a hora do acabamento.',
    ],
    sections: [
      { h2: 'Artefatos de Cimento', lead: 'Produtos para infraestrutura, áreas externas e diferentes etapas da construção.', text: 'A linha informada pela Incona inclui tubos para poço, tubos pluviais, piso intertravado, paviés, guias e pedra para jardim.', items: ['Tubos para poço', 'Tubos pluviais', 'Piso intertravado', 'Paviés', 'Guias', 'Pedra para jardim'] },
      { h2: 'Blocos e Tijolos', media: [loja('slider3', 'Paletes de blocos de concreto na Incona', 750, 516), loja('basico2', 'Tijolos cerâmicos em paletes na Incona')], lead: 'Materiais para levantar, dividir e estruturar diferentes tipos de construção.', text: 'Consulte opções de cerâmicos, cimento, estruturais e tijolo aparente. Os blocos comercializados pela Incona são fabricados pela Concretblocos, empresa do mesmo grupo.', items: ['Cerâmicos', 'Cimento', 'Estruturais', 'Tijolo aparente'] },
      { h2: 'Sacaria', media: [loja('basico6', 'Sacos de cimento e argamassa empilhados na Incona')], lead: 'Materiais presentes em diferentes etapas, da preparação ao assentamento e acabamento da obra.', text: 'A linha inclui argamassa, cimento, graute e massa pronta.', items: ['Argamassa', 'Cimento', 'Graute', 'Massa pronta'] },
      { h2: 'Material a Granel', media: [loja('basico5', 'Areia e pedra a granel na Incona')], lead: 'Para preparar bases, concretos, assentamentos e outras etapas da construção.', text: 'Consulte areia, pedra, pedrisco e pó de pedra.', items: ['Areia', 'Pedra', 'Pedrisco', 'Pó de pedra'] },
      { h2: 'Madeira Pinus', lead: 'Madeira para diferentes aplicações provisórias e permanentes durante a obra.', text: 'A linha informada inclui tábuas, sarrafos e pontaletes.', items: ['Tábuas', 'Sarrafos', 'Pontaletes'] },
      { h2: 'Madeira para Telhado', lead: 'Produtos para compor diferentes partes da estrutura do telhado.', text: 'Consulte caibros, vigas e pranchas.', items: ['Caibros', 'Vigas', 'Pranchas'] },
      { h2: 'Telhas', media: [loja('basico3', 'Telhas onduladas de fibrocimento na Incona')], lead: 'Opções para cobertura e diferentes necessidades da construção.', text: 'A linha inclui Infibra, translúcidas e cerâmicas.', items: ['Infibra', 'Translúcidas', 'Cerâmicas'] },
      { h2: 'Ferragem', media: [loja('basico1', 'Colunas e armações de ferro na Incona')], lead: 'Elementos utilizados em diferentes etapas estruturais da obra.', text: 'Consulte opções de colunas e sapatas.', items: ['Colunas', 'Sapatas'] },
    ],
    closing: { title: 'Começando uma obra ou precisa repor material?', text: 'Envie sua lista pelo WhatsApp. A equipe da Incona ajuda você a consultar os itens necessários para a próxima etapa.', cta: 'Pedir orçamento' },
    whatsMsg: 'Olá! Vim pelo site e gostaria de pedir um orçamento de materiais básicos.',
    // Galeria abaixo dos itens: mais produtos, o pátio de origem e as entregas
    gallery: [
      { src: `${IMG}/basico4.webp`, alt: 'Paletes de tijolos cerâmicos no pátio da Incona' },
      { src: `${IMG}/slider6.webp`, alt: 'Tijolos cerâmicos empilhados na Incona' },
      { src: `${IMG}/slider3.webp`, alt: 'Blocos de concreto fabricados pela Concretblocos' },
      { src: '/assets/sobre/1-artefatos.webp', alt: 'Pátio da antiga Incona Artefatos com blocos de concreto' },
      { src: `${IMG}/slider4.webp`, alt: 'Caminhões de entrega da Incona em Cotia e região' },
      { src: `${IMG}/slider5.webp`, alt: 'Prateleiras dentro da loja Incona' },
    ],
  },
];

// Logos oficiais (assets/marcas) e cor de cada marca. `bg` = fundo do card quando o logo pede (ex.: logo branco).
const brands = [
  { name: 'Tramontina', logo: 'tramontina.svg', w: 500, h: 75, color: '#0000b7', line: 'Ferramentas e utilidades' },
  { name: 'Vonder', logo: 'vonder.png', w: 180, h: 57, color: '#ffba1c', bg: '#ffba1c', line: 'Ferramentas elétricas' },
  { name: 'Makita', logo: 'makita.svg', w: 815, h: 287, color: '#ec1b24', line: 'Ferramentas elétricas' },
  { name: 'Cortag', logo: 'cortag.svg', w: 247, h: 77, color: '#c40c2e', line: 'Acessórios e corte' },
  { name: 'Tigre', logo: 'tigre.png', w: 129, h: 38, color: '#2e3192', line: 'Tubos e conexões' },
  { name: 'Krona', logo: 'krona.png', w: 674, h: 190, color: '#e01a22', line: 'Tubos e conexões' },
  { name: 'Roca', logo: 'roca.svg', w: 141, h: 72, color: '#211e1e', line: 'Louças e metais' },
  { name: 'Celite', logo: 'celite.svg', w: 128, h: 45, color: '#00675a', line: 'Louças sanitárias' },
  { name: 'Logasa', white: true, logo: 'logasa.png', w: 145, h: 45, color: '#f2971c', bg: '#f2971c', line: 'Louças e tanques' },
  { name: 'Famastil', logo: 'famastil.svg', w: 170, h: 30, color: '#ea5a26', line: 'Ferramentas manuais' },
  { name: 'Vedacit', logo: 'vedacit.svg', w: 129, h: 30, color: '#ffb919', bg: '#ffb919', line: 'Impermeabilizantes' },
  { name: 'Incepa', logo: 'incepa.jpg', w: 500, h: 500, color: '#0072bc', bg: '#0072bc', line: 'Cubas e louças' },
];

const home = {
  title: 'Material de Construção em Cotia | Incona',
  description: 'Materiais para construção e reforma em Cotia, do alicerce ao acabamento. Encontre variedade e atendimento próximo na Incona. Fale com nossa equipe.',
};

const about = {
  slug: 'sobre-nos',
  title: 'Sobre a Incona | Materiais para Construção em Cotia',
  description: 'Há quase 20 anos a Incona faz parte de obras e reformas de Cotia e região. Conheça nossa história e o atendimento que faz cliente ter nome.',
};

const contact = {
  slug: 'fale-conosco',
  title: 'Contato Incona | Materiais para Construção em Cotia',
  description: 'Peça um orçamento, consulte produtos ou envie sua lista de materiais para a Incona pelo WhatsApp. Loja na Rod. Bunjiro Nakao, em Cotia.',
};

// Redirecionamentos 301 das URLs antigas (no servidor). No GitHub Pages viram páginas com refresh + canonical.
const redirects = {
  'artefatos-de-cimento': 'basico',
  esquadrias: 'acabamento',
  decoracao: 'acabamento',
  madeira: 'basico',
  ferragens: 'basico',
  'pisos-e-revestimentos': 'acabamento',
  tintas: 'pintura',
};

// Logos das demais marcas citadas nas categorias (sites oficiais dos fabricantes); só aparecem nas páginas de categoria
const catBrandLogos = [
  { name: 'Astra', logo: 'astra.svg', w: 110, h: 48, color: '#b00000' },
  { name: 'Concretblocos', logo: 'concretblocos.webp', w: 286, h: 143, color: '#005080' },
  { name: 'Coral', logo: 'coral.webp', w: 214, h: 105, color: '#102060' },
  { name: 'Cozimax', logo: 'cozimax.svg', w: 164, h: 31, color: '#d01020' },
  { name: 'Crismetal', logo: 'crismetal.webp', w: 300, h: 60, color: '#1d1d1b', bg: '#1d1d1b' },
  { name: 'Epex', logo: 'epex.webp', w: 108, h: 42, color: '#f07030' },
  { name: 'Estrela', logo: 'estrela.webp', w: 400, h: 133, color: '#009040' },
  { name: 'Eucatex', logo: 'eucatex.svg', w: 134, h: 30, color: '#0090b0' },
  { name: 'Infibra', logo: 'infibra.svg', w: 377, h: 122, color: '#e03030' },
  { name: 'Jap', logo: 'jap.webp', w: 116, h: 68, color: '#0080d0' },
  { name: 'Lorenzetti', logo: 'lorenzetti.webp', w: 400, h: 56, color: '#d00030' },
  { name: 'Meu Rodapé', logo: 'meurodape.webp', w: 400, h: 139, color: '#40b030' },
  { name: 'MGM', logo: 'mgm.webp', w: 266, h: 110, color: '#b09070' },
  { name: 'Pacetta', logo: 'pacetta.webp', w: 400, h: 123, color: '#002070' },
  { name: 'Proex', logo: 'proex.webp', w: 400, h: 134, color: '#e05010' },
  { name: 'Rorato', logo: 'rorato.webp', w: 194, h: 125, color: '#e0b000' },
  { name: 'Sil', logo: 'sil.webp', w: 214, h: 74, color: '#005090' },
  { name: 'Viapol', logo: 'viapol.webp', w: 400, h: 199, color: '#103080' },
  { name: 'Vulcan', logo: 'vulcan.webp', w: 190, h: 64, color: '#c03030' },
  { name: 'Zagonel', logo: 'zagonel.svg', w: 149, h: 44, color: '#1f1f1f', bg: '#1f1f1f' },
];

module.exports = { site, photos, categories, brands, home, about, contact, redirects, catBrandLogos };
