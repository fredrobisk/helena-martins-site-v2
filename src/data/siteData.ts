import { ServiceGroup, PortfolioItem, ExperienceFeature, LocationAddress } from '../types';
import heroImg from '../assets/images/maria_helena_hero_1785139867048.jpg';
import aboutImg from '../assets/images/regenerated_image_1785140680684.jpg';

const SALON_ADDRESS: LocationAddress = {
  street: "Rua Silva Jardim, 620",
  cityState: "Caçapava do Sul – RS",
  fullAddress: "Rua Silva Jardim, 620, Caçapava do Sul - RS",
  mapsEmbedUrl: "https://www.google.com/maps?q=Rua+Silva+Jardim,+620,+Ca%C3%A7apava+do+Sul+-+RS&output=embed",
  mapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Silva+Jardim,+620,+Ca%C3%A7apava+do+Sul+-+RS",
};

export const SITE_INFO = {
  name: "Helena Martins",
  title: "Cabelo & Maquiagem",
  experienceYears: 20,
  city: "Caçapava do Sul",
  state: "RS",
  locationName: "Caçapava do Sul",
  locationSummary: "Rua Silva Jardim, 620 • Caçapava do Sul – RS",
  address: SALON_ADDRESS,
  street: SALON_ADDRESS.street,
  cityState: SALON_ADDRESS.cityState,
  fullAddress: SALON_ADDRESS.fullAddress,
  mapsEmbedUrl: SALON_ADDRESS.mapsEmbedUrl,
  mapsDirectionsUrl: SALON_ADDRESS.mapsDirectionsUrl,
  phoneRaw: "555599623650",
  whatsappUrl: "https://wa.me/555599623650?text=Ol%C3%A1%2C%20Helena%20Martins%21%20Vi%20seu%20site%20e%20gostaria%20de%20consultar%20um%20hor%C3%A1rio.",
  instagramHandle: "@helena_cabeloemake",
  instagramUrl: "https://www.instagram.com/helena_cabeloemake/",
};

// High-resolution real photography
export const HERO_IMAGE = heroImg;
export const ABOUT_IMAGE = aboutImg;

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "cabelo",
    eyebrow: "01 • Cuidado Capilar",
    title: "Cabelo",
    description: "Serviços pensados para respeitar o estilo, a rotina e a saúde dos fios de cada cliente, buscando sempre resultados naturais, bonitos e fáceis de manter no dia a dia.",
    items: ["Cortes", "Coloração", "Escova", "Progressiva", "Mechas"],
    highlightTitle: "Orientação sincera",
    highlightText: "Avaliação cuidadosa e conselhos honestos para valorizar a sua beleza, respeitando o seu gosto e a saúde do seu cabelo.",
    ctaText: "Agendar horário para cabelo",
    whatsappMessage: "Olá, Helena Martins! Vi seu site e gostaria de agendar um horário para cabelo.",
    videoUrl: "/servicos/helena-fazendo-cabelo3.0.mp4",
    altText: "Vídeo de serviços de cabelo realizados por Helena Martins"
  },
  {
    id: "maquiagem",
    eyebrow: "02 • Realce da Beleza",
    title: "Maquiagem",
    description: "Maquiagens personalizadas, desde produções leves e naturais até propostas mais marcantes, com preparação de pele caprichada e acabamento confortável para durar todo o evento.",
    items: ["Maquiagem social", "Maquiagem para noivas", "Produções para festas e eventos"],
    highlightTitle: "Cuidado com cada detalhe",
    highlightText: "Capricho e dedicação em todas as etapas — da preparação da pele ao toque final — para você se sentir segura e à vontade.",
    ctaText: "Consultar maquiagem",
    whatsappMessage: "Olá, Helena Martins! Vi seu site e gostaria de consultar horários e detalhes para maquiagem.",
    videoUrl: "/servicos/helena-fazendo-maquigem3.0.mp4",
    altText: "Vídeo de maquiagem personalizada realizada por Helena Martins"
  },
  {
    id: "penteados-ocasioes",
    eyebrow: "03 • Momentos Inesquecíveis",
    title: "Penteados e ocasiões especiais",
    description: "Produções completas para tornar cada ocasião ainda mais especial, unindo técnica, durabilidade e um atendimento calmo para você aproveitar o seu momento sem preocupações.",
    items: ["Penteados", "Produção para noivas", "Madrinhas", "Formandas", "Debutantes", "Ensaios", "Festas e eventos"],
    highlightTitle: "Pontualidade e acolhimento",
    highlightText: "Atendimento caloroso, organizado e compromisso rigoroso com o seu horário em dias importantes.",
    ctaText: "Consultar para meu evento",
    whatsappMessage: "Olá, Helena Martins! Vi seu site e gostaria de consultar disponibilidade para penteado e produção para o meu evento.",
    videoUrl: "/servicos/helena-producao3.0.mp4",
    altText: "Vídeo de penteados e produções para ocasiões especiais por Helena Martins"
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: "p1",
    category: "Maquiagem",
    categoryLabel: "Maquiagem",
    imageUrl: "/portfolio/maquiagem-01.jpg",
    altText: "Maquiagem social com acabamento iluminado e olhos esfumados por Helena Martins"
  },
  {
    id: "p2",
    category: "Cabelo & Penteados",
    categoryLabel: "Cabelo & Penteados",
    imageUrl: "/portfolio/cabelo-01.jpg",
    altText: "Penteado elaborado com acabamento elegante e fios bem definidos"
  },
  {
    id: "p3",
    category: "Produções completas",
    categoryLabel: "Produções completas",
    imageUrl: "/portfolio/producao-01.jpg",
    altText: "Produção completa de cabelo e maquiagem para ocasião especial"
  },
  {
    id: "p4",
    category: "Maquiagem",
    categoryLabel: "Maquiagem",
    imageUrl: "/portfolio/maquiagem-02.jpg",
    altText: "Maquiagem elegante em tons neutros realçando a beleza natural"
  },
  {
    id: "p5",
    category: "Cabelo & Penteados",
    categoryLabel: "Cabelo & Penteados",
    imageUrl: "/portfolio/cabelo-02.jpg",
    altText: "Cabelo estilizado com ondas suaves e brilho natural"
  },
  {
    id: "p6",
    category: "Produções completas",
    categoryLabel: "Produções completas",
    imageUrl: "/portfolio/producao-02.jpg",
    altText: "Produção completa de maquiagem e penteado para festa e eventos"
  },
  {
    id: "p7",
    category: "Maquiagem",
    categoryLabel: "Maquiagem",
    imageUrl: "/portfolio/maquiagem-03.jpg",
    altText: "Maquiagem personalizada com pele uniforme e destaque no olhar"
  },
  {
    id: "p8",
    category: "Cabelo & Penteados",
    categoryLabel: "Cabelo & Penteados",
    imageUrl: "/portfolio/cabelo-03.jpg",
    altText: "Penteado clássico com volume equilibrado e fixação delicada"
  },
  {
    id: "p9",
    category: "Produções completas",
    categoryLabel: "Produções completas",
    imageUrl: "/portfolio/producao-03.jpg",
    altText: "Visual completo com penteado e maquiagem harmonizados para evento"
  },
  {
    id: "p10",
    category: "Maquiagem",
    categoryLabel: "Maquiagem",
    imageUrl: "/portfolio/maquiagem-04.jpg",
    altText: "Maquiagem sofisticada com esfumado delicado e longa duração"
  },
  {
    id: "p11",
    category: "Cabelo & Penteados",
    categoryLabel: "Cabelo & Penteados",
    imageUrl: "/portfolio/cabelo-04.jpg",
    altText: "Finalização de cabelo e penteado com movimento leve e natural"
  },
  {
    id: "p12",
    category: "Produções completas",
    categoryLabel: "Produções completas",
    imageUrl: "/portfolio/producao-04.jpg",
    altText: "Produção completa de beleza preparada para celebração especial"
  },
  {
    id: "p13",
    category: "Maquiagem",
    categoryLabel: "Maquiagem",
    imageUrl: "/portfolio/maquiagem-05.jpg",
    altText: "Maquiagem marcante e harmônica assinada por Helena Martins"
  },
  {
    id: "p14",
    category: "Cabelo & Penteados",
    categoryLabel: "Cabelo & Penteados",
    imageUrl: "/portfolio/cabelo-05.jpg",
    altText: "Penteado estruturado e cuidadoso para festas e cerimônias"
  },
  {
    id: "p15",
    category: "Produções completas",
    categoryLabel: "Produções completas",
    imageUrl: "/portfolio/producao-05.jpg",
    altText: "Produção completa combinando cabelo e maquiagem sob medida"
  }
];

export const EXPERIENCE_FEATURES: ExperienceFeature[] = [
  {
    id: "f1",
    title: "Carisma e acolhimento",
    description: "Atendimento caloroso e humano para que você se sinta à vontade desde o primeiro contato."
  },
  {
    id: "f2",
    title: "Pontualidade",
    description: "Compromisso com o seu tempo e organização em cada agendamento."
  },
  {
    id: "f3",
    title: "Orientação sincera",
    description: "Conselhos honestos para valorizar a sua beleza respeitando o seu gosto e personalidade."
  },
  {
    id: "f4",
    title: "Cuidado com cada detalhe",
    description: "Capricho e dedicação em todas as etapas, da preparação ao toque final."
  }
];
