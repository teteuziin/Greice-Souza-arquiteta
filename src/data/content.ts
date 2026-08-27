export interface ProjectItem {
  id: string;
  title: string;
  location?: string;
  headline?: string;
  description: string;
  complement?: string;
  images: {
    url: string;
    alt: string;
    caption?: string;
    aspect?: 'wide' | 'tall' | 'square';
  }[];
}

export const BRAND_INFO = {
  name: 'Greice Souza',
  fullName: 'Greice Souza | Arquitetura de Interiores',
  descriptor: 'Arquitetura • Interiores • Produção',
  tagline: 'Casas sofisticadas com alma e intenção.',
  supportText: 'Arquitetura, interiores e produção conduzidos da concepção à curadoria final.',
  closingStatement: 'Seu espaço pode contar a sua história.',
  closingDescription: 'Vamos conversar sobre um projeto pensado para refletir a forma como você vive.',
  location: 'Campinas, SP',
  phone: '+55 19 98248-4037',
  whatsappUrl: 'https://wa.me/5519982484037?text=Ol%C3%A1%2C%20Greice.%20Gostaria%20de%20conversar%20sobre%20o%20meu%20projeto.',
  instagramHandle: '@greicesouza_interiores',
  instagramUrl: 'https://www.instagram.com/greicesouza_interiores?igsi=ZDNlZDc0MzIxNw==',
  ctaLabel: 'Falar sobre meu projeto',
};

export const HERO_DATA = {
  eyebrow: 'ARQUITETURA • INTERIORES • PRODUÇÃO',
  headline: 'Casas sofisticadas com alma e intenção.',
  text: 'Arquitetura, interiores e produção conduzidos da concepção à curadoria final.',
  ctaPrimary: 'Falar sobre meu projeto',
  ctaSecondary: 'Ver projetos ↓',
  image: '/residencia-aj-sala-estar.png',
  imageAlt: 'Residência A|J — Sala de Estar por Greice Souza',
};

export const PROJECTS_DATA = {
  eyebrow: 'PORTFÓLIO',
  title: 'Projetos Selecionados',
  intro: 'Uma seleção de espaços onde materialidade, proporção e detalhes constroem atmosferas únicas.',
  projects: [
    {
      id: 'residencia-araucaria',
      title: 'Residência Araucária',
      location: 'Haras Patente — Jaguariúna, SP',
      description: 'Um morar contemporâneo, elegante e atemporal, construído a partir da harmonia entre materiais, mobiliário e detalhes.',
      complement: 'Materiais naturais e uma curadoria cuidadosa criam uma atmosfera acolhedora e sofisticada.',
      images: [
        {
          url: '/residencia-araucaria-estar.png',
          alt: 'Residência Araucária — Living e Estar',
          caption: 'Living integrado',
          aspect: 'wide' as const,
        },
        {
          url: '/residencia-araucaria-jantar.jpg',
          alt: 'Residência Araucária — Sala de Jantar',
          caption: 'Sala de jantar',
          aspect: 'tall' as const,
        },
      ],
    },
    {
      id: 'residencia-aj',
      title: 'Residência A|J',
      location: 'Campinas, SP',
      description: 'Neste projeto, a madeira assume protagonismo não apenas como material, mas como linguagem.',
      complement: 'Ela envolve, aquece e cria uma atmosfera que convida a permanecer.',
      images: [
        {
          url: '/residencia-aj-sala-estar.png',
          alt: 'Residência A|J — Sala de Estar e painel em madeira',
          caption: 'Living contemporâneo',
          aspect: 'wide' as const,
        },
      ],
    },
    {
      id: 'residencia-mr',
      title: 'Residência M|R',
      location: 'Aura — Campinas, SP',
      description: 'Um quarto pensado como refúgio: minimalista, sofisticado e envolvente.',
      complement: 'Força e leveza coexistem em equilíbrio.',
      images: [
        {
          url: '/residencia-mr-quarto-frontal.jpg',
          alt: 'Residência M|R — Suíte Master vista frontal',
          caption: 'Suíte Master',
          aspect: 'wide' as const,
        },
        {
          url: '/residencia-mr-quarto-lateral.jpg',
          alt: 'Residência M|R — Detalhes da cabeceira e iluminação',
          caption: 'Detalhes e iluminação',
          aspect: 'tall' as const,
        },
      ],
    },
  ],
};

export const ATUACAO_DATA = {
  eyebrow: 'ATUAÇÃO',
  title: 'Arquitetura, interiores e produção.',
  pillars: [
    {
      number: '01',
      title: 'Arquitetura',
      description: 'Espaços concebidos a partir de proporção, funcionalidade e uma leitura cuidadosa da forma de viver.',
    },
    {
      number: '02',
      title: 'Interiores',
      description: 'Materiais, texturas e elementos escolhidos para construir ambientes coerentes, sofisticados e pessoais.',
    },
    {
      number: '03',
      title: 'Produção',
      description: 'Mobiliário, objetos, arte e detalhes completam a atmosfera e a identidade de cada espaço.',
    },
  ],
};

export const SOBRE_DATA = {
  eyebrow: 'GREICE SOUZA',
  headline: 'Interiores conduzidos com intenção e repertório.',
  portraitUrl: '/greice-souza-retrato.jpg',
  portraitAlt: 'Greice Souza',
  paragraphs: [
    'Cada projeto parte de um olhar atento para o espaço, para quem o habita e para as escolhas que dão identidade a uma casa.',
    'Da concepção à produção final, arquitetura, interiores e curadoria se encontram em uma linguagem coerente, sofisticada e atemporal.',
  ],
  thought: 'Sofisticação também está no silêncio visual, na escolha dos materiais e na precisão dos detalhes.',
};
