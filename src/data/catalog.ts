export type Project = {
  slug: string;
  name: string;
  tag: string;
  blurb: string;
  image: string;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    slug: "odonto-prime",
    name: "Odonto Prime",
    tag: "Odontologia",
    blurb:
      "Clínica odontológica premium com agendamento por avaliação, depoimentos e planejamento digital de sorriso.",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc",
    imageAlt: "Paciente sorrindo após tratamento odontológico",
  },
  {
    slug: "advogado",
    name: "Nascimento & Cia",
    tag: "Advocacia",
    blurb:
      "Escritório de advocacia de alta demanda com portfólio de áreas de atuação e atendimento humanizado.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
    imageAlt: "Escritório de advocacia com símbolo da justiça",
  },
  {
    slug: "imobiliaria",
    name: "Terra Prime",
    tag: "Imobiliária",
    blurb:
      "Imobiliária de lançamentos e alto padrão com financiamento facilitado e atendimento regional.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
    imageAlt: "Chaves de um imóvel entregues ao novo proprietário",
  },
  {
    slug: "academia",
    name: "Forja Fitness",
    tag: "Academia & Fitness",
    blurb:
      "Academia de treino funcional com planos flexíveis, avaliação gratuita e resultados reais.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
    imageAlt: "Equipamentos de musculação em academia moderna",
  },
  {
    slug: "clinica",
    name: "Clínica Vita",
    tag: "Clínica médica",
    blurb:
      "Clínica médica multiespecialidade com agendamento online, check-ups e atendimento humanizado.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d",
    imageAlt: "Recepção moderna de clínica médica",
  },
  {
    slug: "estetica",
    name: "Lumi Estética",
    tag: "Estética & Beleza",
    blurb:
      "Clínica de estética e spa premium com avaliação gratuita, tratamentos faciais e day spa.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881",
    imageAlt: "Ambiente moderno e acolhedor de um spa de estética",
  },
  {
    slug: "pet",
    name: "Amigo Animal",
    tag: "Pet & Veterinária",
    blurb:
      "Pet shop e clínica veterinária completa com emergência 24h, banho e tosa e plano de saúde pet.",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b",
    imageAlt: "Cachorros felizes brincando juntos",
  },
  {
    slug: "construtora",
    name: "Alvorecer",
    tag: "Construção",
    blurb:
      "Construtora de alto padrão com 20 anos e 120+ obras, garantia de obra e financiamento facilitado.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5",
    imageAlt: "Equipe de construção civil em obra de alto padrão",
  },
];

export type LiveProject = Project & { href: string };

export const liveProjects: LiveProject[] = [
  {
    slug: "recanto-das-oliveiras",
    name: "Recanto das Oliveiras",
    tag: "Residencial geriátrico",
    blurb:
      "Residencial com cuidado humanizado, equipe de saúde dedicada e ambiente familiar, com visitas abertas sem agendamento.",
    image: "/solutions/recantodasoliveiras.webp",
    imageAlt: "Site do Residencial Recanto das Oliveiras",
    href: "https://sites.cuidadosmeus.com.br/recantodasoliveiras/",
  },
  {
    slug: "afmt",
    name: "AFMT",
    tag: "Associação",
    blurb:
      "Site da Associação dos Funcionários Municipais de Tramandaí, com cartão convênio para associados.",
    image: "/solutions/afmt.webp",
    imageAlt: "Site da AFMT, Associação dos Funcionários Municipais de Tramandaí",
    href: "https://afmt.com.br/",
  },
  {
    slug: "afumi",
    name: "AFUMI",
    tag: "Associação",
    blurb: "Site da Associação dos Funcionários Municipais de Imbé.",
    image: "/solutions/afumi.webp",
    imageAlt: "Site da AFUMI, Associação dos Funcionários Municipais de Imbé",
    href: "https://afumi.com.br/",
  },
  {
    slug: "associamed",
    name: "ASSOCIAMED",
    tag: "Associação",
    blurb: "Site da Associação dos Funcionários da Unimed Porto Alegre.",
    image: "/solutions/associamed.webp",
    imageAlt: "Site da ASSOCIAMED, Associação dos Funcionários da Unimed Porto Alegre",
    href: "https://associamed.com.br/",
  },
];

export type Solution =Project & { href: string };

export const solutions: Solution[] = [
  {
    slug: "tagarela",
    name: "Tagarela",
    tag: "Comunicação acessível",
    blurb:
      "Comunicação por pictogramas com voz, acessível no celular e com plano gratuito, para incluir quem precisa se expressar de outras formas.",
    image: "/solutions/tagarela.webp",
    imageAlt: "Página do Tagarela, aplicativo de comunicação por pictogramas",
    href: "https://sites.cuidadosmeus.com.br/tagarela/landing",
  },
  {
    slug: "vitrinou",
    name: "Vitrinou!",
    tag: "Loja virtual",
    blurb:
      "Vitrine online com catálogo, preços e estoque para o cliente escolher os produtos e seguir direto para o WhatsApp da loja.",
    image: "/solutions/vitrinou.webp",
    imageAlt: "Página da Vitrinou! mostrando a criação de uma loja online",
    href: "https://sites.cuidadosmeus.com.br/store/",
  },
  {
    slug: "pousou",
    name: "Pousou",
    tag: "Página de vendas",
    blurb:
      "Página de vendas profissional com formulário, WhatsApp e painel de leads para negócios locais, com editor por blocos e teste grátis por 7 dias.",
    image: "/solutions/pousou.webp",
    imageAlt: "Página do Pousou: sua página no ar e captando contatos",
    href: "https://sites.cuidadosmeus.com.br/custommylanding/",
  },
  {
    slug: "mural-da-saudade",
    name: "Mural da Saudade",
    tag: "Livro de condolências digital",
    blurb:
      "Livro de condolências digital para capelas: visitantes escaneiam um QR code, escrevem uma mensagem e ela aparece na TV do velório, com moderação da família.",
    image: "/solutions/mural-da-saudade.png",
    imageAlt: "Página do Mural da Saudade apresentando o livro de condolências digital para capelas",
    href: "https://sites.cuidadosmeus.com.br/messatialenita",
  },
  {
    slug: "casas-de-repouso",
    name: "Sites para casas de repouso",
    tag: "Site para ILPIs",
    blurb:
      "Site pronto para casas de repouso e ILPIs, com WhatsApp e painel fácil de atualizar, para a família encontrar a casa no Google e entrar em contato. Teste grátis por 7 dias.",
    image: "/solutions/casas-de-repouso.webp",
    imageAlt: "Casal de idosos sentado em um banco à beira de um lago, imagem do site para casas de repouso",
    href: "https://sites.cuidadosmeus.com.br/ilpis/",
  },
  {
    slug: "spro360",
    name: "SPro360",
    tag: "Gestão para saúde",
    blurb:
      "Sistema de gestão para clínicas, com agenda, prontuário eletrônico, relatórios e faturamento em uma plataforma.",
    image: "/solutions/spro360.webp",
    imageAlt: "Página de acesso do SPro360 com resumo da plataforma de gestão em saúde",
    href: "https://app.sistemaspro360.com/",
  },
  {
    slug: "imob-system",
    name: "Imob System",
    tag: "Sistema imobiliário",
    blurb:
      "Site imobiliário com marca própria e painel para organizar os contatos de pessoas interessadas em imóveis.",
    image: "/solutions/imob-system.webp",
    imageAlt: "Página do Imob System para corretores de imóveis",
    href: "https://sites.cuidadosmeus.com.br/imobiliaria_landing/",
  },
];

export const convertscaleContact = {
  whatsappNumber: "5551991289103",
  siteUrl: "https://convert-scale-sigma.vercel.app/",
  email: "contato@convertlab.com.br",
};

export const requestProjectUrl = `https://wa.me/${convertscaleContact.whatsappNumber}?text=${encodeURIComponent(
  "Olá! Quero solicitar um projeto com a ConvertScale.",
)}`;

export const catalogServices = [
  "Odontologia",
  "Advocacia",
  "Imobiliária",
  "Academia & Fitness",
  "Clínica médica",
  "Estética & Beleza",
  "Pet & Veterinária",
  "Construção",
  "Outro segmento",
];

export const catalogSteps = [
  {
    number: "1",
    title: "Você responde um briefing",
    description:
      "Preenche o formulário rápido com os dados do seu negócio, objetivo e referências. Leva menos de 5 minutos.",
  },
  {
    number: "2",
    title: "Nós desenvolvemos",
    description:
      "Nosso time cria a landing com design, copy e estratégia de conversão sob medida para o seu público.",
  },
  {
    number: "3",
    title: "Você aprova",
    description:
      "Revisa cada seção e pede ajustes. O processo é transparente e sem burocracia até você ficar satisfeito.",
  },
  {
    number: "4",
    title: "Publicamos",
    description:
      "Subimos sua página no ar com domínio, hospedagem e rastreamento. Pronto para vender — em até 24 horas.",
  },
];

export const catalogFaqs = [
  {
    question: "Quanto custa uma landing page?",
    answer:
      "O valor depende do segmento e das seções necessárias. Ao enviar o formulário, você recebe um orçamento fechado e organizado, sem taxas escondidas e com tudo explicado por escrito.",
  },
  {
    question: "A entrega em 24 horas é real?",
    answer:
      "Sim. Projetos padrão (uma página completa, com texto, imagens e formulário) são publicados em até 24 horas após a aprovação do briefing. Projetos maiores têm prazo combinado na proposta.",
  },
  {
    question: "O que preciso fornecer?",
    answer:
      "Apenas o que você já sabe do seu negócio: nome, empresa, objetivo, serviço, cores de referência e links. A partir disso, nós escrevemos os textos e montamos tudo para você.",
  },
  {
    question: "E se eu não gostar do resultado?",
    answer:
      "Você aprova cada etapa antes da publicação. Se algo não estiver no caminho certo, ajustamos até que esteja. A publicação só acontece quando você diz que sim.",
  },
  {
    question: "A página fica pronta para vender de verdade?",
    answer:
      "Sim. Incluímos formulário de captação, botões de WhatsApp, integração com seu Instagram e rastreamento de visitas para você acompanhar a conversão desde o primeiro dia.",
  },
  {
    question: "Como faço para começar?",
    answer:
      "Clique em Solicitar Projeto e preencha o formulário. Em poucos minutos você recebe tudo organizado e, em seguida, um orçamento sob medida para o seu negócio.",
  },
];
