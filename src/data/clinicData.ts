export interface TreatmentItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  focusPoints: string[];
  image?: string;
  imageAlt?: string;
  featuredArtwork?: boolean;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  credentials: string[];
  note: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export const CLINIC_INFO = {
  name: 'INOVSaúde',
  tagline: 'Medicina Dentária · Viana do Castelo',
  sourceWebsite: 'https://inovsaude.pt/Odonto/',
  phonePrimary: '+351 258 050 741',
  phonePrimaryHref: 'tel:+351258050741',
  phoneSecondary: '+351 911 584 754',
  phoneSecondaryHref: 'tel:+351911584754',
  email: 'geral@inovsaude.pt',
  emailHref: 'mailto:geral@inovsaude.pt',
  addressLine1: 'R. António Machado Vilas Boas 100',
  addressLine2: '4900-503 Viana do Castelo',
  country: 'Portugal',
  fullAddress: 'R. António Machado Vilas Boas 100, 4900-503 Viana do Castelo, Portugal',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+Ant%C3%B3nio+Machado+Vilas+Boas+100,+4900-503+Viana+do+Castelo,+Portugal',
  hoursNote: 'Segunda a sexta-feira · 09h30 – 19h00 (confirme disponibilidade diretamente com a clínica)',
  heroImage: '/src/assets/images/hero_clinica_realista_1798533911190.jpg',
  heroImageAlt:
    'Fotografia ilustrativa de um consultório dentário moderno e luminoso em tons brancos, carvalho claro e bege',
} as const;

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Equipa', href: '#equipa' },
  { label: 'Contactos', href: '#contactos' },
] as const;

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'implantologia',
    index: '01',
    title: 'Implantologia',
    category: 'Reabilitação Oral',
    description:
      'Reposição de dentes ausentes com soluções fixas planeadas para recuperar conforto mastigatório, estabilidade e naturalidade do sorriso.',
    focusPoints: ['Avaliação clínica individual', 'Reabilitação funcional'],
    image: '/src/assets/images/tratamento_implantologia_realista_1798533910774.jpg',
    imageAlt:
      'Fotografia ilustrativa de modelo de implante dentário e planeamento clínico sobre secretária de madeira clara',
  },
  {
    id: 'estetica-do-sorriso',
    index: '02',
    title: 'Estética do sorriso',
    category: 'Estética Dentária',
    description:
      'Cuidados orientados para a harmonia e aparência natural dos dentes, respeitando as características e expectativas de cada paciente.',
    focusPoints: ['Avaliação estética personalizada', 'Abordagem conservadora'],
    image: '/src/assets/images/tratamento_estetica_realista_1798533910825.jpg',
    imageAlt:
      'Fotografia ilustrativa de retrato natural com sorriso saudável em ambiente luminoso',
  },
  {
    id: 'odontopediatria',
    index: '03',
    title: 'Odontopediatria',
    category: 'Saúde Oral Infantil',
    description:
      'Acompanhamento dedicado a crianças e jovens num ambiente calmo, promovendo prevenção e bons hábitos de saúde oral desde cedo.',
    focusPoints: ['Prevenção infantil', 'Aderente ao Cheque-Dentista'],
    image: '/src/assets/images/tratamento_odontopediatria_realista_1798533912394.jpg',
    imageAlt:
      'Fotografia ilustrativa de sala de espera familiar tranquila de clínica dentária contemporânea',
  },
  {
    id: 'endodontia',
    index: '04',
    title: 'Endodontia',
    category: 'Conservação Dentária',
    description:
      'Cuidado dos canais radiculares com foco na preservação do dente natural sempre que clinicamente indicado.',
    focusPoints: ['Preservação dentária', 'Acompanhamento clínico'],
    image: '/src/assets/images/tratamento_endodontia_realista_1798533912077.jpg',
    imageAlt:
      'Fotografia ilustrativa de instrumentos esterilizados e equipamento ótico em consultório dentário',
  },
  {
    id: 'periodontologia',
    index: '05',
    title: 'Periodontologia',
    category: 'Saúde das Gengivas',
    description:
      'Prevenção, diagnóstico e tratamento dos tecidos de suporte dos dentes para promover uma saúde oral duradoura.',
    focusPoints: ['Prevenção periodontal', 'Orientação de higiene oral'],
    image: '/src/assets/images/tratamento_periodontologia_realista_1798533911863.jpg',
    imageAlt:
      'Fotografia ilustrativa de consultório dentário moderno de higiene e profilaxia oral',
  },
  {
    id: 'harmonizacao-facial',
    index: '06',
    title: 'Harmonização facial',
    category: 'Estética Orofacial',
    description:
      'Procedimentos orofaciais pensados para o equilíbrio natural das proporções do rosto, em articulação com a medicina dentária.',
    focusPoints: ['Avaliação individual', 'Naturalidade e equilíbrio'],
    featuredArtwork: true,
  },
];

// Apenas nomes, cargos e qualificações publicamente confirmados sem ambiguidade em inovsaude.pt/Odonto
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'izadora-balinha',
    initials: 'IB',
    name: 'Dra. Izadora Balinha',
    role: 'CEO · Médica Dentista',
    credentials: [
      'Licenciada em Odontologia pela Universidade Estadual de Feira de Santana (Brasil)',
      'Mestrado Integrado em Medicina Dentária pela Universidade Fernando Pessoa (Portugal)',
    ],
    note: 'Acompanhamento clínico centrado na escuta, clareza de informação e cuidado personalizado.',
  },
  {
    id: 'paloma-hermida',
    initials: 'PH',
    name: 'Paloma Hermida Martins',
    role: 'COO · Assistente Dentária',
    credentials: [
      'Gestão operacional da clínica',
      'Assistência dentária em consultório',
    ],
    note: 'Assegura a coordenação diária da clínica e o acolhimento próximo de cada paciente.',
  },
  {
    id: 'vanessa-oliveira',
    initials: 'VO',
    name: 'Vanessa Oliveira',
    role: 'Assistente Dentária',
    credentials: [
      'Apoio clínico em consultório',
      'Atendimento e acompanhamento ao paciente',
    ],
    note: 'Colabora no apoio aos tratamentos e na organização da experiência dos pacientes.',
  },
];

export const WHY_CHOOSE_US: PillarItem[] = [
  {
    index: '01',
    title: 'Atendimento personalizado',
    description:
      'Cada consulta é conduzida com tempo para ouvir, avaliar e explicar opções de forma simples e transparente, respeitando o ritmo de cada pessoa.',
  },
  {
    index: '02',
    title: 'Equipa multidisciplinar',
    description:
      'Profissionais com percurso complementar entre Portugal e o Brasil que trabalham em conjunto para acompanhar diferentes áreas da saúde oral.',
  },
  {
    index: '03',
    title: 'Ambiente confortável',
    description:
      'Um espaço sereno e organizado em Viana do Castelo, pensado para tornar a visita ao dentista mais calma para adultos e crianças.',
  },
  {
    index: '04',
    title: 'Atenção à saúde e bem-estar',
    description:
      'O foco vai além da estética imediata: priorizamos a prevenção, a função oral e o cuidado contínuo para a confiança e bem-estar de cada paciente.',
  },
];

export const TREATMENT_OPTIONS = [
  'Consulta de avaliação',
  ...TREATMENTS.map((item) => item.title),
  'Cheque-Dentista',
  'Outro assunto',
] as const;
