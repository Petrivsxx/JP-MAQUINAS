export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  category: string;
  image?: string;
  imageAlt?: string;
  featured: boolean;
  accent: 'primary' | 'secondary';
  layoutSpan?: 'wide' | 'narrow';
}

export const BUSINESS = {
  brandShort: 'JP Máquinas',
  name: 'JP MÁQUINAS DE LAVAR E LAVA E SECA',
  tagline: 'Especialistas em lavadoras e lava e seca.',
  city: 'Londrina - PR',
  neighborhood: 'Agari',
  address: 'R. João Pessoa, 101 - Agari, Londrina - PR, 86020-220',
  phoneDisplay: '(43) 99838-8090',
  phoneRaw: '5543998388090',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+Jo%C3%A3o+Pessoa%2C+101+-+Agari%2C+Londrina+-+PR%2C+86020-220',
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_washer_dryer_bench_1797683152202.jpg',
  alt: 'Máquina lava e seca frontal em inox sobre bancada técnica escura com ferramentas de precisão e multímetro',
} as const;

export const ABOUT_IMAGE = {
  src: '/src/assets/images/workshop_machines_interior_1797683616081.jpg',
  alt: 'Interior da oficina técnica com duas máquinas lava e seca em inox alinhadas ao lado da bancada de ferramentas e multímetro',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'placa-inverter',
    index: '01.',
    title: 'Reparo de placa inverter',
    summary: 'Diagnóstico em bancada para recuperar placas que não ligam ou travam no ciclo.',
    category: 'Eletrônica',
    image: '/src/assets/images/board_inverter_stilllife_1797683614772.jpg',
    imageAlt: 'Placa eletrônica inverter de máquina de lavar sobre manta antiestática ao lado de pontas de multímetro e osciloscópio',
    featured: true,
    accent: 'primary',
    layoutSpan: 'wide',
  },
  {
    id: 'rolamentos-eixo',
    index: '02.',
    title: 'Rolamentos, retentores e eixo',
    summary: 'Substituição completa para eliminar ruídos fortes e folga no tambor na centrifugação.',
    category: 'Mecânica',
    image: '/src/assets/images/service_drum_bearing_1797683153738.jpg',
    imageAlt: 'Tambor de inox, rolamento de aço, retentor de borracha e eixo tripé em bancada escura',
    featured: true,
    accent: 'secondary',
    layoutSpan: 'narrow',
  },
  {
    id: 'drenagem-bomba',
    index: '03.',
    title: 'Eletrobomba e drenagem',
    summary: 'Troca da bomba, mangueiras e desobstrução quando a lavadora não esgota a água.',
    category: 'Hidráulica',
    image: '/src/assets/images/pump_drain_stilllife_1797683615165.jpg',
    imageAlt: 'Painel traseiro aberto de máquina lava e seca exibindo eletrobomba de drenagem, mangueiras, válvulas solenoides e chave catraca',
    featured: true,
    accent: 'secondary',
    layoutSpan: 'narrow',
  },
  {
    id: 'duto-secagem',
    index: '04.',
    title: 'Higienização e duto de secagem',
    summary: 'Desmontagem e limpeza técnica do condensador para restaurar a secagem eficiente.',
    category: 'Secagem',
    image: '/src/assets/images/duct_condenser_stilllife_1797683614922.jpg',
    imageAlt: 'Duto condensador de alumínio de máquina lava e seca limpo sobre bancada metálica com escova e chaves de precisão',
    featured: true,
    accent: 'primary',
    layoutSpan: 'wide',
  },
  {
    id: 'resistencia-sensores',
    index: '05.',
    title: 'Resistência e sensores térmicos',
    summary: 'Correção de falhas de aquecimento e erros de temperatura no ciclo de secagem.',
    category: 'Térmica',
    featured: false,
    accent: 'primary',
  },
  {
    id: 'valvula-entrada',
    index: '06.',
    title: 'Válvulas de entrada de água',
    summary: 'Substituição de solenoides para evitar enchimento lento, vazamento ou transbordo.',
    category: 'Hidráulica',
    featured: false,
    accent: 'secondary',
  },
  {
    id: 'gaxeta-trava-porta',
    index: '07.',
    title: 'Gaxeta e trava de porta',
    summary: 'Troca da borracha frontal e micro-switch para vedação total e travamento seguro.',
    category: 'Vedação',
    featured: false,
    accent: 'primary',
  },
  {
    id: 'manutencao-preventiva',
    index: '08.',
    title: 'Revisão preventiva e calibração',
    summary: 'Nivelamento, teste de amortecedores e checagem geral para ampliar a vida útil.',
    category: 'Prevenção',
    featured: false,
    accent: 'secondary',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    value: 'Londrina',
    label: 'Atendimento local no Agari e região',
  },
  {
    value: '08',
    label: 'Frentes de reparo especializado',
  },
  {
    value: 'Inverter',
    label: 'Foco em lavadoras e lava e seca',
  },
  {
    value: 'Direto',
    label: 'Orçamento e suporte pelo WhatsApp',
  },
] as const;

export const EQUIPMENT_OPTIONS = [
  'Lava e Seca',
  'Máquina de Lavar Frontal',
  'Máquina de Lavar Superior',
  'Outro equipamento',
] as const;
