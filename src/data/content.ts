import nathaliaPhoto from '../assets/profile/nathalia.jpeg';

import cetaphilLogo from '../assets/logos/cetaphil.png';
import restylaneLogo from '../assets/logos/restylane.png';
import novoNordiskLogo from '../assets/logos/novo-nordisk.svg';
import dialecticaLogo from '../assets/logos/dialectica.png';
import delphiLogo from '../assets/logos/delphi.png';

import generacionCetaImg from '../assets/projects/generacion-ceta.jpeg';
import restylaneGoldImg from '../assets/projects/restylane-gold-pioneer.jpeg';
import farmatodoImg from '../assets/projects/farmatodo-cetaphil.jpeg';
import blogImg from '../assets/projects/blog-market-intelligence.jpeg';
import dialogueImg from '../assets/projects/the-dialogue.jpeg';
import delphiImg from '../assets/projects/delphi.jpeg';

export type Bi = { es: string; en: string };
export type Accent = 'red' | 'green' | 'ink' | 'gold';

export const profile = {
  name: 'Nathalia Reyes',
  role: { es: 'Estrategia de Marketing y Contenido', en: 'Marketing & Content Strategy' } as Bi,
  location: { es: 'Bogotá, Colombia', en: 'Bogotá, Colombia' } as Bi,
  email: 'nathalia.reyes1001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nathalia-reyes-echeverry-990722235',
  photo: nathaliaPhoto,
};

export const nav = {
  about: { es: 'Sobre mí', en: 'About' } as Bi,
  experience: { es: 'Experiencia', en: 'Experience' } as Bi,
  work: { es: 'Trabajo', en: 'Work' } as Bi,
  contact: { es: 'Contacto', en: 'Contact' } as Bi,
};

export const about = {
  kicker: { es: 'Sobre mí', en: 'About me' } as Bi,
  heading: { es: 'Estratega de marketing con instinto creativo y mirada en los datos.', en: 'A marketing strategist with creative instinct and an eye on the data.' } as Bi,
  paragraphs: [
    {
      es: 'He trabajado en marcas de consumo masivo y en proyectos B2B para equipos globales, y en ambos me interesa lo mismo: entender el problema y los datos antes de proponer una solución creativa que se traduzca en crecimiento real.',
      en: "I've worked across consumer brands and B2B projects for global teams, and in both I care about the same thing: understanding the problem and the data before proposing a creative solution that translates into real growth.",
    },
    {
      es: 'Produzco estrategia de marketing y contenido para audiencias internacionales, coordinando flujos de trabajo organizados entre marca, cumplimiento y equipos de negocio. Mido lo que funciona y ajusto con datos, sin perder de vista que detrás de cada campaña hay una idea creativa que merece cuidado. Me muevo entre la estrategia y la ejecución, y disfruto más las preguntas difíciles que las respuestas fáciles. Fuera del trabajo leo, voy mucho al cine, viajo cuando puedo y me gustan las conversaciones que terminan en algún lado inesperado.',
      en: "I produce marketing and content strategy for international audiences, coordinating organized workflows across brand, compliance, and business teams. I measure what works and adjust with data, without losing sight of the creative idea behind every campaign. I move between strategy and execution, and I enjoy hard questions more than easy answers. Outside of work I read, go to the movies often, travel when I can, and enjoy conversations that end up somewhere unexpected.",
    },
  ] as Bi[],
  focus: [
    { es: 'Estrategia de Marketing', en: 'Marketing Strategy' },
    { es: 'Marketing Basado en Datos', en: 'Data-Driven Marketing' },
    { es: 'Marketing de Marca', en: 'Brand Marketing' },
    { es: 'Copywriting', en: 'Copywriting' },
    { es: 'Thought Leadership', en: 'Thought Leadership' },
    { es: 'B2C / B2B', en: 'B2C / B2B' },
  ] as Bi[],
  stats: [
    { value: '27.9K', label: { es: 'Suscriptores — The Dialogue Newsletter', en: 'Subscribers — The Dialogue Newsletter' } as Bi },
    { value: '45.3K', label: { es: 'Lecturas acumuladas del newsletter', en: 'Cumulative newsletter reads' } as Bi },
    { value: '19K+', label: { es: 'Impresiones mensuales — Delphi LinkedIn', en: 'Monthly impressions — Delphi LinkedIn' } as Bi },
    { value: '3+', label: { es: 'Años coordinando marketing B2B global', en: 'Years coordinating global B2B marketing' } as Bi },
  ],
  tags: [
    { label: { es: '27.9K suscriptores', en: '27.9K subscribers' } as Bi, pos: 'top-left' },
    { label: { es: '3+ años en B2B', en: '3+ years in B2B' } as Bi, pos: 'top-right' },
    { label: { es: '29.3% open rate', en: '29.3% open rate' } as Bi, pos: 'mid-left' },
    { label: { es: 'Récord: 8,481 lecturas', en: 'Record: 8,481 reads' } as Bi, pos: 'bottom-right' },
    { label: { es: 'Inglés C2 · Francés A2', en: 'English C2 · French A2' } as Bi, pos: 'bottom-left' },
  ] as { label: Bi; pos: string }[],
} as const;

export const clients = [
  { name: 'Cetaphil', logo: cetaphilLogo },
  { name: 'Restylane', logo: restylaneLogo },
  { name: 'Novo Nordisk', logo: novoNordiskLogo },
  { name: 'Dialectica', logo: dialecticaLogo },
  { name: 'Delphi', logo: delphiLogo },
];

export type ExperienceRole = {
  title: Bi;
  period: Bi;
  bullets: Bi[];
};

export type ExperienceEntry = {
  company: string;
  companyNote?: Bi;
  period: Bi;
  roles: ExperienceRole[];
};

export const experience = {
  kicker: { es: 'Experiencia', en: 'Experience' } as Bi,
  heading: { es: 'Trayectoria profesional', en: 'Professional journey' } as Bi,
  intro: {
    es: 'Coordinadora de marketing con más de 3 años apoyando campañas B2B, thought leadership y programas de marketing global en equipos internacionales.',
    en: 'Collaborative marketing coordinator with 3+ years supporting B2B campaigns, thought leadership, and global marketing programs across international teams.',
  } as Bi,
  entries: [
    {
      company: 'Dialectica',
      period: { es: 'Nov 2024 — Presente', en: 'Nov 2024 — Present' } as Bi,
      roles: [
        {
          title: { es: 'Content Marketing Specialist · Ascenso', en: 'Content Marketing Specialist · Promoted' } as Bi,
          period: { es: 'Jul 2025 — Presente', en: 'Jul 2025 — Present' } as Bi,
          bullets: [
            {
              es: 'Contribuyo a programas globales de thought leadership gestionando la producción end-to-end de blogs, newsletters y publicaciones con expertos, coordinando con expertos, cumplimiento y equipos de marca para entregar contenido pulido a tiempo.',
              en: 'Contribute to global marketing thought leadership programs by managing end-to-end production of marketing materials including blogs, newsletters, and expert-driven publications, collaborating with subject matter experts, compliance, and brand teams to deliver organized, polished content on schedule.',
            },
            {
              es: 'Apoyo el reconocimiento de marca de Delphi by Dialectica con campañas organizadas en redes sociales, alcanzando un 18% de engagement promedio y 58% de crecimiento de seguidores en un solo mes.',
              en: 'Support brand awareness through organized social media campaigns and outreach for Delphi by Dialectica, achieving an average 18% engagement rate and 58% follower growth in a single month through collaborative team efforts.',
            },
            {
              es: 'Lancé y escalé el newsletter "The Dialogue" desde cero hasta más de 25,600 suscriptores con 30% de open rate, gestionando toda la producción: copywriting, calendario editorial y reporte de resultados para audiencias globales.',
              en: 'Launched and scaled "The Dialogue" newsletter from zero to 25,600+ subscribers with a 30% open rate, managing all production stages including copywriting, editorial calendar, and performance reporting for global audiences.',
            },
            {
              es: 'Recopilo y sintetizo datos de desempeño de marketing entre canales, presentando insights organizados a stakeholders senior para apoyar decisiones estratégicas de negocio.',
              en: 'Gather and summarize marketing performance data across channels, presenting organized insights and measurable results to senior stakeholders to support strategic business marketing decisions.',
            },
            {
              es: 'Coordino el outreach con agencias de PR y desarrollo materiales para medios Tier 1 como Financial Times, Forbes y Business Reporter, manteniendo los proyectos organizados entre equipos y zonas horarias.',
              en: 'Coordinate PR agency outreach and develop marketing materials for Tier 1 media including Financial Times, Forbes, and Business Reporter, keeping projects organized and on schedule across teams and time zones.',
            },
            {
              es: 'Publiqué 21 artículos con enfoque SEO que generaron más de 289K impresiones en Google, apoyando business development y visibilidad global en industrias clave.',
              en: 'Published 21 SEO-driven articles generating 289K+ Google impressions, supporting business development, client outreach, and global marketing visibility across key industries.',
            },
          ],
        },
        {
          title: { es: 'Digital Content Jr Associate', en: 'Digital Content Jr Associate' } as Bi,
          period: { es: 'Nov 2024 — Jul 2025', en: 'Nov 2024 — Jul 2025' } as Bi,
          bullets: [
            {
              es: 'Gestioné campañas organizadas de email marketing con más de 5,000 suscriptores y 50%+ de open rate, coordinando flujos de trabajo entre stakeholders internos y externos.',
              en: 'Managed organized email marketing campaigns with 5,000+ subscribers and 50%+ open rates, coordinating collaborative workflows across internal and external stakeholders to ensure timely delivery of marketing materials.',
            },
            {
              es: 'Lideré la coordinación de outreach con más de 200 expertos senior de la industria, gestionando tiempos, aprobaciones y calidad en todos los entregables.',
              en: 'Led outreach coordination for 200+ senior industry experts, managing timelines, approvals, and quality across all deliverables in a collaborative, fast-paced global marketing environment.',
            },
            {
              es: 'Supervisé y mentoreé a 2 practicantes de marketing, revisando materiales escritos y gráficos para asegurar consistencia y calidad de marca.',
              en: 'Supervised and mentored 2 marketing interns, reviewing written and graphic marketing materials to ensure brand consistency and quality standards.',
            },
          ],
        },
      ],
    },
    {
      company: 'Franca Agency',
      period: { es: 'Jul 2023 — Nov 2024', en: 'Jul 2023 — Nov 2024' } as Bi,
      roles: [
        {
          title: { es: 'Copywriter & Brand Content Specialist', en: 'Copywriter & Brand Content Specialist' } as Bi,
          period: { es: 'Jul 2023 — Nov 2024', en: 'Jul 2023 — Nov 2024' } as Bi,
          bullets: [
            {
              es: 'Apoyé campañas de marketing integradas en canales pagos, ganados y propios para 7 cuentas simultáneas, incluyendo Cetaphil, Alastin, Galderma, GAIN y Novo Nordisk.',
              en: 'Supported integrated business marketing campaigns across paid, earned, and owned channels for 7 simultaneous client accounts including Cetaphil, Alastin, Galderma, GAIN, and Novo Nordisk, producing organized marketing materials across digital, social, and print formats.',
            },
            {
              es: 'Conceptualicé "Generación Ceta" para Cetaphil, una campaña global colaborativa desplegada en 3 mercados de LATAM, incluyendo una activación en Times Square.',
              en: 'Conceptualized "Generacion Ceta" for Cetaphil, a collaborative global marketing campaign deployed across 3 LATAM markets including a Times Square activation, driving measurable brand awareness and equity results.',
            },
            {
              es: 'Produje copywriting, contenido para redes sociales y calendarios editoriales, aumentando el engagement de audiencia en +30% en los portafolios de clientes.',
              en: 'Produced copywriting, social media content, and editorial calendars as organized marketing materials, increasing audience engagement by +30% across client portfolios through data-driven outreach strategies.',
            },
            {
              es: 'Fui el enlace directo con clientes en briefings y presentaciones, recogiendo requerimientos y comunicando la estrategia creativa.',
              en: 'Liaised directly with clients in briefings and presentations, gathering requirements and communicating creative strategy in a collaborative, service-minded approach.',
            },
          ],
        },
      ],
    },
  ] as ExperienceEntry[],
  education: [
    {
      degree: { es: 'Pregrado en Comunicación Social — Énfasis en Publicidad', en: 'Bachelor’s Degree in Social Communication – Emphasis in Advertising' } as Bi,
      school: 'Pontificia Universidad Javeriana',
      period: '2020–2024',
    },
    {
      degree: { es: 'Especialización en Gestión de Proyectos', en: 'Google Project Management Specialization' } as Bi,
      school: { es: 'Google vía Coursera', en: 'Google via Coursera' } as Bi,
      period: '2024–2025',
    },
    {
      degree: { es: 'Marketing Analytics and Measurement', en: 'Marketing Analytics and Measurement' } as Bi,
      school: { es: 'Google vía Coursera', en: 'Google via Coursera' } as Bi,
      period: '2025',
    },
  ],
  skillGroups: [
    {
      label: { es: 'Coordinación de Marketing', en: 'Marketing Coordination' } as Bi,
      items: ['B2B campaigns', 'Thought leadership', { es: 'Producción de contenido', en: 'Content production' }, { es: 'Soporte de eventos', en: 'Event support' }, { es: 'Campañas en redes sociales', en: 'Social media campaigns' }, { es: 'Email marketing', en: 'Email marketing' }, { es: 'Calendarios editoriales', en: 'Editorial calendars' }, { es: 'Reporte de resultados', en: 'Performance reporting' }],
    },
    {
      label: { es: 'Colaboración', en: 'Collaboration' } as Bi,
      items: [{ es: 'Coordinación multifuncional', en: 'Cross-functional coordination' }, { es: 'Gestión de stakeholders', en: 'Stakeholder management' }, { es: 'Coordinación de agencias', en: 'Agency coordination' }, { es: 'Gestión de proveedores', en: 'Vendor management' }, { es: 'Soporte a business development', en: 'Business development support' }],
    },
    {
      label: { es: 'Herramientas', en: 'Tools' } as Bi,
      items: ['Google Analytics', 'Mailchimp', 'Customer.io', 'Notion', 'Asana', 'Excel', 'Canva', 'Adobe Illustrator', 'Photoshop', 'Meta Business Suite', 'LinkedIn Ads'],
    },
    {
      label: { es: 'IA & Automatización', en: 'AI & Automation' } as Bi,
      items: ['Claude', 'ChatGPT', { es: 'Vibe coding', en: 'Vibe coding' }, { es: 'Prompt engineering', en: 'Prompt engineering' }, { es: 'Flujos de contenido asistidos por IA', en: 'AI-assisted content workflows' }],
    },
  ] as { label: Bi; items: (string | Bi)[] }[],
  languages: [
    { es: 'Español (Nativo)', en: 'Spanish (Native)' },
    { es: 'Inglés (Fluido — C2)', en: 'English (Fluent — C2)' },
    { es: 'Francés (A2)', en: 'French (A2)' },
  ] as Bi[],
};

export type IncludeRow = {
  label: Bi;
  accent: Accent;
  items: Bi[];
};

export type Project = {
  category: Bi;
  tag: Bi;
  title: string;
  summary: Bi;
  role?: Bi;
  meta: Bi;
  image?: ImageMetadata;
  metrics?: { value: string; label: Bi }[];
  detail?: Bi;
  detailTags?: Bi[];
  links?: { label: string; href: string }[];
  press?: { outlet: string; headline: string; href: string }[];
  highlights?: { badge: Bi; title: Bi; date: string; href: string; secondaryHref?: string; secondaryLabel?: Bi }[];
  archive?: { label: Bi; accent: Accent; entries: { label: string; date: string; href: string }[] };
  includes?: IncludeRow[];
};

export type WorkGroup = {
  id: string;
  title: Bi;
  description: Bi;
  accent: Accent;
  projects: Project[];
};

export const work: WorkGroup[] = [
  {
    id: 'brand-campaign',
    title: { es: 'Estrategia de Marca y Campañas', en: 'Brand & Campaign Strategy' },
    description: { es: 'Conceptualización de marca, campañas y activaciones', en: 'Brand concepting, campaigns, and activations' },
    accent: 'red',
    projects: [
      {
        category: { es: 'Galderma / Cetaphil', en: 'Galderma / Cetaphil' },
        tag: { es: 'Campaña 360°', en: '360° Campaign' },
        title: 'Generación Ceta',
        summary: {
          es: 'Generación Ceta fue una campaña 360° con el objetivo de posicionar a Cetaphil entre los consumidores de la Generación Z en Colombia, haciendo que la marca se viera más joven sin perder su credencial clínica. Requería material digital, de punto de venta y de pauta, con una activación adicional en Times Square y réplica en otros mercados de LATAM.',
          en: 'Generación Ceta was a 360° campaign aimed at positioning Cetaphil with Gen Z consumers in Colombia, making the brand feel younger without losing its clinical credibility. It called for digital, point-of-sale, and paid media assets, plus an activation in Times Square and replication across other LATAM markets.',
        },
        role: {
          es: 'Desarrollé el naming, el concepto y el copy de la campaña, participando en todas las etapas: investigación de mercado, conceptualización creativa y ejecución hasta el lanzamiento en 3 países. El resultado fue un incremento del 30% en el equity de marca en Colombia y un engagement digital muy alto gracias al mensaje y los embajadores de marca.',
          en: 'I developed the campaign\'s naming, concept, and copy, involved in every stage from market research to creative concepting and execution through launch across 3 countries. The result was a 30% brand equity lift in Colombia and exceptionally high digital engagement driven by the messaging and brand ambassadors.',
        },
        meta: { es: 'Retail + Digital + Eventos · 3 mercados LATAM', en: 'Retail + Digital + Events · 3 LATAM markets' },
        image: generacionCetaImg,
        metrics: [
          { value: '+30%', label: { es: 'Equity de marca Cetaphil en Colombia', en: 'Cetaphil brand equity lift in Colombia' } },
          { value: '3 países', label: { es: 'Campaña replicada en otros mercados de LATAM', en: 'Campaign replicated across other LATAM markets' } },
          { value: 'Times Square', label: { es: 'Activación icónica en Nueva York', en: 'Iconic activation in New York' } },
          { value: 'Gen Z', label: { es: 'Engagement digital récord vía embajadores de marca', en: 'Record digital engagement via brand ambassadors' } },
        ],
        includes: [
          {
            label: { es: 'Estrategia', en: 'Strategy' },
            accent: 'red',
            items: [
              { es: 'Naming de campaña', en: 'Campaign naming' },
              { es: 'Territorio de marca para audiencia joven', en: 'Brand territory for a younger audience' },
              { es: 'Arquitectura de mensaje clínico vs. lifestyle', en: 'Clinical vs. lifestyle message architecture' },
            ],
          },
          {
            label: { es: 'Contenido', en: 'Content' },
            accent: 'green',
            items: [
              { es: 'Copy para digital, OOH y retail', en: 'Copy for digital, OOH, and retail' },
              { es: 'Guiones para eventos con dermatólogos', en: 'Scripts for dermatologist events' },
              { es: 'Tono de voz "Generación Ceta"', en: '"Generación Ceta" tone of voice' },
            ],
          },
          {
            label: { es: 'Ejecución', en: 'Execution' },
            accent: 'ink',
            items: [
              { es: 'Activación en Times Square', en: 'Times Square activation' },
              { es: 'Activaciones en punto de venta en 3 países', en: 'Point-of-sale activations in 3 countries' },
              { es: 'Alineación con equipo médico/regulatorio', en: 'Alignment with medical/regulatory team' },
            ],
          },
          {
            label: { es: 'Resultados', en: 'Results' },
            accent: 'gold',
            items: [
              { es: '+30% de equity de marca Cetaphil en Colombia', en: '+30% Cetaphil brand equity lift in Colombia' },
              { es: 'Campaña replicada en otros países de LATAM', en: 'Campaign replicated in other LATAM countries' },
              { es: 'Engagement digital muy alto gracias al mensaje y los embajadores de marca', en: 'Very high digital engagement driven by the message and brand ambassadors' },
              { es: 'Cetaphil posicionada en el top of mind de la Generación Z', en: 'Cetaphil positioned top of mind with Gen Z' },
            ],
          },
        ],
      },
      {
        category: { es: 'Galderma / Restylane', en: 'Galderma / Restylane' },
        tag: { es: 'Campaña de Aniversario', en: 'Anniversary Campaign' },
        title: 'Restylane Gold Pioneer',
        summary: {
          es: 'Restylane Gold Pioneer fue la campaña por el aniversario de Restylane, con el objetivo de comunicar su posición como marca pionera en su categoría de tratamientos, con un tono elevado y de lujo. Se dirigía en simultáneo a médicos y pacientes, por lo que tuvo dos desarrollos distintos: piezas para campañas de visitación médica y contenido para las redes sociales curadas de la marca.',
          en: "Restylane Gold Pioneer was the campaign for Restylane's anniversary, aimed at communicating its position as the pioneering brand in its treatment category, with an elevated, luxury tone. It spoke simultaneously to physicians and patients, which meant two distinct developments: assets for medical visitation campaigns and content for the brand's curated social media.",
        },
        role: {
          es: 'Participé en la conceptualización de Gold Pioneer y en el desarrollo de ambas líneas de contenido: los materiales para las campañas de visitación médica y las piezas para las redes sociales de la marca, cuidando que el tono de lujo y exclusividad se mantuviera coherente en los dos frentes.',
          en: "I was involved in conceptualizing Gold Pioneer and in developing both content tracks: the materials for medical visitation campaigns and the pieces for the brand's social media, keeping the luxury, exclusive tone consistent across both.",
        },
        meta: { es: 'Aniversario de marca · Visitación médica + Redes sociales', en: 'Brand anniversary · Medical visitation + Social media' },
        image: restylaneGoldImg,
        includes: [
          {
            label: { es: 'Estrategia', en: 'Strategy' },
            accent: 'red',
            items: [
              { es: 'Territorio "Gold Pioneer" para el aniversario de marca', en: '"Gold Pioneer" territory for the brand anniversary' },
              { es: 'Tono elevado y de lujo para dos audiencias', en: 'Elevated, luxury tone for two audiences' },
              { es: 'Doble audiencia: médicos + pacientes', en: 'Dual audience: physicians + patients' },
            ],
          },
          {
            label: { es: 'Contenido', en: 'Content' },
            accent: 'green',
            items: [
              { es: 'Materiales para campañas de visitación médica', en: 'Assets for medical visitation campaigns' },
              { es: 'Piezas para redes sociales curadas de la marca', en: "Pieces for the brand's curated social media" },
              { es: 'Copy diferenciado para médicos y pacientes', en: 'Differentiated copy for physicians and patients' },
            ],
          },
        ],
      },
      {
        category: { es: 'Farmatodo × Cetaphil', en: 'Farmatodo × Cetaphil' },
        tag: { es: 'Landing Pages', en: 'Landing Pages' },
        title: 'Farmatodo × Cetaphil',
        summary: {
          es: 'Farmatodo × Cetaphil fue la activación retail de Generación Ceta dentro de la cadena de farmacias Farmatodo, con el objetivo de extender la campaña al punto de venta a través de una landing page y material físico en tienda.',
          en: 'Farmatodo × Cetaphil was the retail activation of Generación Ceta inside the Farmatodo pharmacy chain, aimed at extending the campaign to the point of sale through a landing page and in-store physical material.',
        },
        role: {
          es: 'Conceptualicé y escribí la landing page completa: copy, estructura de navegación y flujo de usuario. Lideré además el diseño del material de punto de venta: glorificadores, pendones y muebles de exhibición.',
          en: 'I conceptualized and wrote the full landing page: copy, navigation structure, and user flow. I also led the design of the point-of-sale material: shelf talkers, banners, and display fixtures.',
        },
        meta: { es: 'Copy · UX · Retail · Punto de venta', en: 'Copy · UX · Retail · Point of sale' },
        image: farmatodoImg,
        includes: [
          {
            label: { es: 'UX & Copy', en: 'UX & Copy' },
            accent: 'red',
            items: [
              { es: 'Estructura de navegación', en: 'Navigation structure' },
              { es: 'Flujo de usuario', en: 'User flow' },
              { es: 'Copy de landing completo', en: 'Full landing page copy' },
            ],
          },
          {
            label: { es: 'Retail', en: 'Retail' },
            accent: 'ink',
            items: [
              { es: 'Glorificadores', en: 'Shelf talkers' },
              { es: 'Pendones', en: 'Banners' },
              { es: 'Muebles de exhibición', en: 'Display fixtures' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'pr',
    title: { es: 'PR', en: 'PR' },
    description: {
      es: 'Relaciones con medios de negocio internacionales y posicionamiento del CEO como voz de referencia',
      en: 'Media relations with international business outlets and CEO thought-leadership positioning',
    },
    accent: 'red',
    projects: [
      {
        category: { es: 'Dialectica', en: 'Dialectica' },
        tag: { es: 'PR & Relaciones con Medios', en: 'PR & Media Relations' },
        title: 'Media Relations & Thought Leadership',
        summary: {
          es: 'La estrategia de PR de Dialectica busca posicionar a la marca y a su CEO como voces de referencia en medios de negocio Tier 1. Es un programa continuo de pitching, relación con periodistas y producción de contenido de opinión; los artículos abajo son solo dos ejemplos recientes de ese trabajo.',
          en: "Dialectica's PR strategy aims to position the brand and its CEO as reference voices in Tier 1 business media. It's an ongoing program of pitching, journalist relationships, and op-ed production — the articles below are just two recent examples of that work.",
        },
        role: {
          es: 'Gestiono las relaciones con medios de principio a fin: hago pitching a periodistas de Financial Times, Forbes y Business Reporter, coordino los artículos de opinión del CEO con legal y comunicaciones, y convierto el conocimiento de expertos internos en piezas de thought leadership publicables.',
          en: "I manage media relations end to end: I pitch journalists at Financial Times, Forbes, and Business Reporter, coordinate the CEO's op-eds with legal and comms, and turn in-house expert knowledge into publishable thought leadership pieces.",
        },
        meta: { es: 'Financial Times · Forbes · Business Reporter', en: 'Financial Times · Forbes · Business Reporter' },
        press: [
          { outlet: 'Forbes', headline: 'When AI Agrees With Itself, Leaders Lose Their Edge', href: 'https://www.forbes.com/sites/garydrenik/2026/09/10/when-ai-agrees-with-itself-leaders-lose-their-edge/' },
          { outlet: 'Business Reporter', headline: 'The Weaknesses of Traditional Research', href: 'https://www.business-reporter.co.uk/technology/the-weaknesses-of-traditional-research' },
        ],
        links: [
          { label: 'Ver post en LinkedIn (Forbes) ↗', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7506000908900761600' },
          { label: 'Supply Chain Risk: Strait of Hormuz', href: 'https://www.dialectica.io/blog/why-supply-chain-risk-management-is-shifting-toward-digital-safety-and-global-tracking' },
        ],
        includes: [
          {
            label: { es: 'Pitching', en: 'Pitching' },
            accent: 'red',
            items: [
              { es: 'Pitching a Financial Times, Forbes y Business Reporter', en: 'Pitching to Financial Times, Forbes, and Business Reporter' },
              { es: 'Construcción de relaciones con periodistas Tier 1', en: 'Building relationships with Tier 1 journalists' },
              { es: 'Identificación de ángulos noticiosos con criterio de negocio', en: 'Spotting newsworthy angles with a business lens' },
            ],
          },
          {
            label: { es: 'Producción', en: 'Production' },
            accent: 'ink',
            items: [
              { es: 'Coordinación de op-eds con el CEO', en: 'Op-ed coordination with the CEO' },
              { es: 'Piezas de thought leadership con expertos internos', en: 'Thought leadership pieces with in-house experts' },
              { es: 'Alineación con legal y comunicaciones', en: 'Alignment with legal and comms' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'community-brand',
    title: { es: 'Construcción de Comunidad y Marca', en: 'Community & Brand Building' },
    description: { es: 'Creación de marca, comunidades y audiencias propias desde cero', en: 'Building brand, community, and owned audiences from zero' },
    accent: 'green',
    projects: [
      {
        category: { es: 'Dialectica', en: 'Dialectica' },
        tag: { es: 'Brand Building · Comunidad', en: 'Brand Building · Community' },
        title: 'Delphi by Dialectica',
        summary: {
          es: 'Delphi by Dialectica es la marca con la que Dialectica se presenta ante su comunidad de líderes ejecutivos globales —board members, C-suite y senior leaders— con el objetivo de construir una comunidad exclusiva y de alto compromiso alrededor de thought leadership B2B.',
          en: 'Delphi by Dialectica is the brand Dialectica uses to face its community of global executive leaders — board members, C-suite, and senior leaders — aimed at building an exclusive, highly engaged community around B2B thought leadership.',
        },
        role: {
          es: 'Co-ideé y conceptualicé la marca junto a los equipos de producto y marketing, trabajando en la value proposition, la identidad y la estrategia de LinkedIn. Sigo apoyando el contenido de la comunidad, que alcanzó 18% de engagement promedio y 58% de crecimiento de seguidores en un solo mes.',
          en: 'I co-ideated and conceptualized the brand alongside the product and marketing teams, working on the value proposition, identity, and LinkedIn strategy. I continue supporting the community\'s content, which reached an 18% average engagement rate and 58% follower growth in a single month.',
        },
        meta: { es: 'Brand ideation · Comunidad · Crecimiento en LinkedIn', en: 'Brand ideation · Community · LinkedIn growth' },
        image: delphiImg,
        detail: {
          es: 'Agosto 2026 fue el mejor mes de la página desde su lanzamiento: impresiones, comentarios y reposts crecieron simultáneamente por primera vez. Los carruseles de resumen de eventos se consolidaron como el formato de mejor desempeño (47.37% de engagement promedio, más del doble que julio), y Business Development se afianzó como la audiencia dominante con 24.6% de los visitantes.',
          en: 'August 2026 was the page’s strongest month since launch: impressions, comments, and reposts grew simultaneously for the first time. Event-summary carousels became the top-performing format (47.37% average engagement, more than double July’s), and Business Development solidified as the dominant audience at 24.6% of visitors.',
        },
        detailTags: [
          { es: 'Ideación de marca', en: 'Brand ideation' },
          { es: 'Value proposition', en: 'Value proposition' },
          { es: 'Crecimiento de comunidad', en: 'Community growth' },
          { es: 'Estrategia de LinkedIn', en: 'LinkedIn strategy' },
          { es: 'Thought leadership', en: 'Thought leadership' },
          { es: 'Relación con expertos', en: 'Expert relations' },
        ],
        metrics: [
          { value: '19K+', label: { es: 'Impresiones en agosto · +56.9% vs. julio', en: 'August impressions · +56.9% vs. July' } },
          { value: '645', label: { es: 'Seguidores · +45.5% desde junio', en: 'Followers · +45.5% since June' } },
          { value: '47.37%', label: { es: 'Engagement promedio en carruseles de eventos', en: 'Average engagement on event carousels' } },
          { value: '+200%', label: { es: 'Crecimiento en comentarios mes a mes', en: 'Month-over-month comment growth' } },
        ],
        highlights: [
          {
            badge: { es: 'Mejor alcance', en: 'Best reach' },
            title: { es: 'Bienvenida a Scott Donahue', en: 'Scott Donahue welcome' },
            date: '28 Jul',
            href: 'https://www.linkedin.com/feed/update/urn:li:activity:7487880808641351680/',
          },
          {
            badge: { es: 'Mejores reacciones', en: 'Best reactions' },
            title: { es: 'Bienvenida a Susan Holliday', en: 'Susan Holliday welcome' },
            date: '13 Ago',
            href: 'https://www.linkedin.com/feed/update/urn:li:activity:7493652677461975041/',
          },
          {
            badge: { es: 'Más comentarios', en: 'Most comments' },
            title: { es: 'Bienvenida a Jazz Singh', en: 'Jazz Singh welcome' },
            date: '6 Ago',
            href: 'https://www.linkedin.com/feed/update/urn:li:activity:7491100823679217666/',
          },
          {
            badge: { es: 'Mejor bienvenida', en: 'Best welcome overall' },
            title: { es: 'Bienvenida a Qaiser Noor', en: 'Qaiser Noor welcome' },
            date: '16 Sep',
            href: 'https://www.linkedin.com/feed/update/urn:li:activity:7506013290008076288/',
          },
          {
            badge: { es: 'Más clics', en: 'Most clicks' },
            title: { es: 'Sesión: agentes autónomos y responsabilidad de IA', en: 'Autonomous agents & AI liability session' },
            date: '29 Sep',
            href: 'https://www.linkedin.com/feed/update/urn:li:activity:7510715202426990592/',
          },
          {
            badge: { es: 'Más clics', en: 'Most clicks' },
            title: { es: 'Spotlight: seguridad en carga de vehículos eléctricos', en: 'EV charging security spotlight' },
            date: '24 Sep',
            href: 'https://www.linkedin.com/feed/update/urn:li:activity:7508894260344229889/',
          },
          {
            badge: { es: 'Más clics', en: 'Most clicks' },
            title: { es: 'Spotlight: centros de datos espaciales', en: 'Space data centres spotlight' },
            date: '28 Sep',
            href: 'https://www.linkedin.com/feed/update/urn:li:activity:7510341386244812800/',
          },
          {
            badge: { es: 'Más clics', en: 'Most clicks' },
            title: { es: 'Sesión: sinergias en M&A', en: 'M&A synergy session' },
            date: '22 Sep',
            href: 'https://www.linkedin.com/feed/update/urn:li:activity:7508163578869514241/',
          },
        ],
        includes: [
          {
            label: { es: 'Marca', en: 'Brand' },
            accent: 'green',
            items: [
              { es: 'Value proposition de comunidad', en: 'Community value proposition' },
              { es: 'Identidad y tono de voz', en: 'Identity and tone of voice' },
              { es: 'Arquitectura de contenido por pilares', en: 'Pillar-based content architecture' },
            ],
          },
          {
            label: { es: 'Comunidad', en: 'Community' },
            accent: 'red',
            items: [
              { es: 'Estrategia de LinkedIn', en: 'LinkedIn strategy' },
              { es: 'Relación con expertos y miembros', en: 'Expert and member relations' },
              { es: 'Contenido generado por usuarios (UGC)', en: 'User-generated content (UGC)' },
            ],
          },
          {
            label: { es: 'Resultados', en: 'Results' },
            accent: 'ink',
            items: [
              { es: 'Mejor mes desde el lanzamiento (agosto 2026)', en: 'Best month since launch (August 2026)' },
              { es: 'Pico de 62.27% CTR en contenido de blueprint', en: 'Peak 62.27% CTR on blueprint content' },
              { es: 'Business Development como audiencia dominante (24.6%)', en: 'Business Development as the dominant audience (24.6%)' },
            ],
          },
        ],
      },
      {
        category: { es: 'Dialectica', en: 'Dialectica' },
        tag: { es: 'Newsletter · Co-fundadora', en: 'Newsletter · Co-founder' },
        title: 'The Dialogue',
        summary: {
          es: 'The Dialogue es el newsletter de Dialectica, creado con la convicción de que había espacio para un producto editorial que tomara en serio a su audiencia B2B. El objetivo era construir una plataforma de distribución propia, independiente del alcance orgánico de LinkedIn.',
          en: 'The Dialogue is Dialectica\'s newsletter, created on the conviction that there was room for an editorial product that took its B2B audience seriously. The goal was to build an owned distribution platform, independent of LinkedIn\'s organic reach.',
        },
        role: {
          es: 'Co-fundé el producto y lo escalé desde cero: definí el formato editorial, escribí cada edición y gestioné el copywriting, el calendario editorial, la distribución y el reporte de resultados.',
          en: 'I co-founded the product and scaled it from zero: I defined the editorial format, wrote every issue, and managed copywriting, the editorial calendar, distribution, and performance reporting.',
        },
        meta: { es: '27.9K suscriptores · 45.3K lecturas acumuladas', en: '27.9K subscribers · 45.3K cumulative reads' },
        image: dialogueImg,
        links: [{ label: 'Ver newsletter ↗', href: 'https://www.linkedin.com/newsletters/the-dialogue-by-dialectica-7440074747318648832/' }],
        metrics: [
          { value: '27.9K', label: { es: 'Suscriptores totales', en: 'Total subscribers' } },
          { value: '45.3K', label: { es: 'Lecturas totales acumuladas (13 ediciones)', en: 'Total cumulative reads (13 issues)' } },
          { value: '29.3%', label: { es: 'Tasa promedio de apertura (email)', en: 'Average open rate (email)' } },
          { value: '8,481', label: { es: 'Récord histórico de lecturas en una edición (agosto)', en: 'All-time high reads in one issue (August)' } },
        ],
        highlights: [
          {
            badge: { es: 'Edición destacada', en: 'Featured issue' },
            title: { es: 'Jonathan Valladares — IA agéntica: ¿un chatbot más inteligente tomando decisiones de C-suite?', en: 'Jonathan Valladares — Agentic AI: a smarter chatbot making C-suite decisions?' },
            date: '14 Oct',
            href: 'https://www.linkedin.com/feed/update/urn:li:activity:7516131988395716608/',
            secondaryHref: 'https://www.linkedin.com/pulse/agentic-ai-smarter-chatbot-c-suite-making-decisions-umoze/',
            secondaryLabel: { es: 'Leer el artículo completo ↗', en: 'Read the full article ↗' },
          },
          {
            badge: { es: 'Edición destacada', en: 'Featured issue' },
            title: { es: 'Rémi Goget — Por qué los proyectos de IA industrial se estancan antes de llegar a producción', en: 'Rémi Goget — Why industrial AI projects stall before the model ever reaches production' },
            date: '11 Ago',
            href: 'https://www.linkedin.com/feed/update/urn:li:activity:7492905185074147328/',
            secondaryHref: 'https://www.linkedin.com/pulse/why-industrial-ai-projects-stall-before-model-ever-nfaue/',
            secondaryLabel: { es: 'Leer el artículo completo ↗', en: 'Read the full article ↗' },
          },
        ],
        archive: {
          label: { es: 'Todas las ediciones', en: 'All issues' },
          accent: 'green',
          entries: [
            { label: 'Robert Flores (lanzamiento)', date: 'Mar', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7442933481258676224/' },
            { label: 'Ray Asuncion, governance', date: 'Abr', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7449803917355499520/' },
            { label: 'Germán Torres', date: 'May', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7460675640363646976/' },
            { label: "Joao d'Almeida", date: '9 Jun', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7470101146330800128/' },
            { label: 'Atanu Dasgupta', date: '23 Jun', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7475182140150874117/' },
            { label: 'Eric Charran', date: '14 Jul', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7482792289359204353/' },
            { label: 'Rémi Goget, Industrial AI', date: '11 Ago', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7492905185074147328/' },
            { label: 'Álvaro Viguera', date: '9 Sep', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7503455942093565952/' },
            { label: 'Ulisses Alem', date: '24 Sep', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7508888242243694592/' },
            { label: 'Jonathan Valladares', date: '14 Oct', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7516131988395716608/' },
            { label: 'Fabrice Le Parc', date: '28 Oct', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7521197872378212352/' },
            { label: 'Nicolas Passaquin', date: '11 Nov', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7526286408190345216/' },
            { label: 'Kimberly Johnston', date: '30 Nov', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7533168184162435072/' },
          ],
        },
        detail: {
          es: 'The Dialogue dejó de depender del feed orgánico de LinkedIn para convertirse en una plataforma de distribución propia: el canal de email escaló hasta 20,408 envíos por edición manteniendo una tasa de apertura constante de 28–30%. La audiencia se expandió más allá de las sedes internas (Grecia y Bogotá cayeron a menos de 2.2%), logrando penetración en hubs estratégicos de tecnología y estrategia corporativa en EE. UU., Europa y APAC.',
          en: 'The Dialogue moved past dependence on LinkedIn’s organic feed to become an owned distribution platform: the email channel scaled to 20,408 sends per issue while holding a steady 28–30% open rate. The audience expanded beyond internal offices (Greece and Bogotá fell below 2.2%), reaching strategic tech and corporate-strategy hubs across the US, Europe, and APAC.',
        },
        includes: [
          {
            label: { es: 'Fundación', en: 'Foundation' },
            accent: 'green',
            items: [
              { es: 'Co-fundación del producto', en: 'Product co-founding' },
              { es: 'Definición editorial y de formato', en: 'Editorial and format definition' },
              { es: 'Construcción de audiencia desde cero', en: 'Audience building from zero' },
            ],
          },
          {
            label: { es: 'Distribución', en: 'Distribution' },
            accent: 'red',
            items: [
              { es: 'Canal de email propio (20.4K envíos/edición)', en: 'Owned email channel (20.4K sends/issue)' },
              { es: 'Optimización de tasa de apertura', en: 'Open-rate optimization' },
              { es: 'Expansión demográfica global', en: 'Global demographic expansion' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'content-seo',
    title: { es: 'Estrategia de Contenido y SEO', en: 'Content Strategy & SEO' },
    description: { es: 'Contenido editorial y posicionamiento orgánico', en: 'Editorial content and organic search' },
    accent: 'ink',
    projects: [
      {
        category: { es: 'Dialectica', en: 'Dialectica' },
        tag: { es: 'Estrategia de Contenido · SEO', en: 'Content Strategy · SEO' },
        title: 'Blog & Market Intelligence',
        summary: {
          es: 'El blog de Dialectica funciona como su plataforma de market intelligence, con el objetivo de posicionar orgánicamente a la marca en más de 18 industrias y apoyar la generación de negocio a través de contenido con criterio SEO.',
          en: 'Dialectica\'s blog operates as its market intelligence platform, aimed at organically positioning the brand across 18+ industries and supporting business development through SEO-driven content.',
        },
        role: {
          es: 'Desarrollé la estrategia editorial: seleccioné los temas con criterio SEO, diseñé el calendario editorial y coordiné con expertos internos de cada industria para convertir su conocimiento en artículos. Publiqué 21 artículos y di seguimiento a las métricas de posicionamiento orgánico.',
          en: 'I developed the editorial strategy: selected topics with an SEO lens, designed the editorial calendar, and coordinated with in-house experts across industries to turn their knowledge into articles. I published 21 articles and tracked organic search performance.',
        },
        meta: { es: '21 artículos · 289K+ impresiones en Google', en: '21 articles · 289K+ Google impressions' },
        image: blogImg,
        links: [
          { label: 'The Private Credit Crisis Explained', href: 'https://www.dialectica.io/blog/the-private-credit-crisis-explained-why-a-3-trillion-shadow-market-is-facing-its-biggest-test' },
          { label: 'Enterprise AI Maturity in 2026', href: 'https://www.dialectica.io/blog/enterprise-ai-maturity-in-2026-how-leading-companies-are-moving-beyond-experimentation-to-systemic-value' },
          { label: 'EdTech Market Trends & Competitive Dynamics', href: 'https://www.dialectica.io/blog/edtech-market-trends-competitive-dynamics' },
          { label: 'Healthcare Software Market: Expert Report 2026', href: 'https://www.dialectica.io/blog/2026-expert-report-healthcare-software-market-size-trends-saas-dynamics' },
          { label: 'The Future of CRM: Hyper-personalization', href: 'https://www.dialectica.io/blog/the-future-of-customer-relationship-management-hyper-personalization-and-the-rise-of-vertical-crm' },
          { label: 'Why PropTech Platforms Are Cutting Software Sprawl', href: 'https://www.dialectica.io/blog/why-proptech-platforms-are-cutting-constructions-software-sprawl-and-whats-winning-in-2026' },
          { label: 'Carbon Accounting Software for Logistics 2026', href: 'https://www.dialectica.io/blog/what-is-carbon-accounting-software-and-why-do-logistics-companies-need-it-in-2026' },
        ],
        includes: [
          {
            label: { es: 'Estrategia', en: 'Strategy' },
            accent: 'ink',
            items: [
              { es: 'Selección de temas con criterio SEO', en: 'SEO-driven topic selection' },
              { es: 'Cobertura de 18+ industrias', en: 'Coverage across 18+ industries' },
              { es: 'Calendario editorial y priorización', en: 'Editorial calendar and prioritization' },
            ],
          },
          {
            label: { es: 'Producción', en: 'Production' },
            accent: 'green',
            items: [
              { es: 'Coordinación con expertos internos', en: 'Coordination with in-house experts' },
              { es: 'Edición y estructura de artículos', en: 'Article editing and structure' },
              { es: 'Seguimiento de posicionamiento orgánico', en: 'Organic search tracking' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'events',
    title: { es: 'Eventos y Activaciones', en: 'Events & Activations' },
    description: { es: 'Experiencias de marca, activaciones y producción en campo', en: 'Brand experiences, activations, and on-the-ground production' },
    accent: 'gold',
    projects: [
      {
        category: { es: 'Cetaphil / Galderma', en: 'Cetaphil / Galderma' },
        tag: { es: 'Eventos', en: 'Events' },
        title: 'Generación Dermo Expertos',
        summary: {
          es: 'Generación Dermo Expertos fue la serie de eventos con dermatólogos y especialistas que llevó la campaña Generación Ceta al terreno clínico, con el objetivo de reforzar la credencial médica de la marca frente a la comunidad de expertos en piel.',
          en: 'Generación Dermo Expertos was the series of events with dermatologists and specialists that brought the Generación Ceta campaign into the clinical space, aimed at reinforcing the brand\'s medical credibility with the skincare expert community.',
        },
        role: {
          es: 'Produje el contenido y los lineamientos creativos del evento: definí el concepto, escribí el copy para la activación en vivo y desarrollé las piezas visuales de soporte.',
          en: 'I produced the event\'s content and creative guidelines: defined the concept, wrote the copy for the live activation, and developed the supporting visual assets.',
        },
        meta: { es: 'Eventos · Activaciones · B2B Salud', en: 'Events · Activations · B2B Healthcare' },
        includes: [
          {
            label: { es: 'Producción', en: 'Production' },
            accent: 'gold',
            items: [
              { es: 'Concepto y lineamientos del evento', en: 'Event concept and guidelines' },
              { es: 'Copy para activación en vivo', en: 'Copy for the live activation' },
              { es: 'Piezas visuales de soporte', en: 'Supporting visual assets' },
            ],
          },
        ],
      },
    ],
  },
];

export const contact = {
  kicker: { es: 'Contacto', en: 'Contact' } as Bi,
  heading: { es: '¿Trabajamos juntos?', en: "Let's work together?" } as Bi,
  body: {
    es: 'Si tienes un proyecto de contenido, estrategia de marca o algo que todavía no tiene nombre, me interesa escuchar.',
    en: "If you have a content project, a brand strategy challenge, or something that doesn't have a name yet, I'd like to hear about it.",
  } as Bi,
  linkedinCta: { es: 'O escríbeme por LinkedIn ↗', en: 'Or message me on LinkedIn ↗' } as Bi,
  form: {
    question: { es: '¿Qué tipo de proyecto tienes en mente?', en: 'What kind of project do you have in mind?' } as Bi,
    name: { es: 'Tu nombre', en: 'Your name' } as Bi,
    email: { es: 'Tu email', en: 'Your email' } as Bi,
    message: { es: 'Cuéntame brevemente de qué se trata', en: 'Briefly tell me what it is about' } as Bi,
    send: { es: 'Enviar', en: 'Send' } as Bi,
  },
  projectTypes: [
    { es: 'Estrategia de marca', en: 'Brand strategy' },
    { es: 'Contenido & SEO', en: 'Content & SEO' },
    { es: 'Comunidad', en: 'Community' },
    { es: 'Todavía no tiene nombre', en: "Doesn't have a name yet" },
  ] as Bi[],
};

export const misc = {
  brandsHeading: { es: 'Marcas con las que he trabajado', en: "Brands I've worked with" } as Bi,
  projectsEyebrow: { es: 'Proyectos', en: 'Projects' } as Bi,
  seeDetails: { es: 'Ver detalles', en: 'See details' } as Bi,
  whatItIncluded: { es: 'Qué incluyó', en: 'What it included' } as Bi,
  recentCoverage: { es: 'Algunos ejemplos', en: 'A few examples' } as Bi,
  highlightsHeading: { es: 'Lo más destacado', en: 'Highlights' } as Bi,
  skillsHeading: { es: 'Habilidades y herramientas', en: 'Skills & tools' } as Bi,
  languagesHeading: { es: 'Idiomas', en: 'Languages' } as Bi,
  educationHeading: { es: 'Educación', en: 'Education' } as Bi,
};
