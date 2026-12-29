export type DisciplineId = 'industrial-design' | 'graphic-design' | 'ux-ui';

export interface GalleryImage {
  src: string;
  alt: string;
  originalSrc?: string;
}

export interface ProjectImageAsset {
  originalPath: string;
  publicPath: string;
  alt: string;
  usage: 'detail-main' | 'detail-gallery' | 'discipline-card' | 'home-overview-card';
}

export interface ProjectCaseStudy {
  slug: string;
  sourceFile: string;
  discipline: DisciplineId;
  disciplineLabel: string;
  breadcrumbLabel: string;
  title: string;
  subtitle: string;
  client: string;
  date: string;
  cardTitle: string;
  cardNumber: string;
  cardKicker: string;
  cardSummary: string;
  coverImage: GalleryImage;
  gallery: GalleryImage[];
  imagesUsed: ProjectImageAsset[];
  narrative: string[];
  skills: string[];
  todos?: string[];
}

export interface DisciplineMeta {
  id: DisciplineId;
  sourceFile: string;
  kicker: string;
  heading: string;
  description: string;
  sectionId: string;
  projectSlugs: string[];
  todos?: string[];
}

export interface SkillShowcaseItem {
  title: string;
  subtitle: string;
  image: GalleryImage;
}

export interface SkillShowcase {
  id: string;
  sourceFile: string;
  title: string;
  subtitle: string;
  items: SkillShowcaseItem[];
}

export const BRAND_ASSETS = {
  logoUrl: '/logo.png',
  iconUrl: '/icon.png',
  iconVectorUrl: '/icon-vector.svg',
  resumeUrl: '/resume.pdf',
  heroBackgroundUrl: '/images/hero.png',
  portraitUrl: '/images/profile-picture.png',
  cadChairUrl: '/images/proyecformas-fichas-tecnicas.jpg',
  newprintHeroUrl: '/images/newprint-render-packaging-4-04.png',
};

export const CONTACT_INFO = {
  email: 'juancquinteroma@gmail.com',
  location: 'Ottawa, Canada',
  linkedin: 'https://www.linkedin.com/in/juan-quintero96/',
  instagram: 'https://www.instagram.com/jcquinteroom_ph/',
  behance: 'https://www.behance.net/juanCa96/',
};

export const HOME_CONTENT = {
  sourceFile: 'index.html',
  hero: {
    title: "Hello, I'm a Product Designer",
    subtitle: 'I create impactful solutions through product, visual, and UX design.',
    primaryCta: { label: 'Check my resume', href: '/resume.pdf' },
    secondaryCta: { label: 'Check my work', href: '#project-overview' },
  },
  quote: {
    text: '"Living in discovery is at all times preferable to living through assumptions"',
    author: 'The Creative Act',
  },
  skillsSectionTitle: 'Some of my skills',
  skillsCards: [
    {
      title: '3D Modeling and rendering',
      description:
        'I am proficient in modeling tools such as Rhinoceros, SolidWorks, Blender, and KeyShot, enabling me to work as a flexible and efficient designer',
      image: {
        src: '/images/skills/modeling-animation.gif',
        alt: '3d model Overview',
        originalSrc: 'images/skills/Modeling_animation.gif',
      },
      link: '/industrial-design',
      sourceLink: 'skill-3d-modeling.html',
    },
    {
      title: 'Graphic Design',
      description:
        'My experience working across Adobe tools such as Illustrator, Photoshop, InDesign, Lightroom, and Premiere enables me to deliver versatile and efficient design solutions.',
      image: {
        src: '/images/skills/graphic-design.gif',
        alt: 'Graphic design Overview',
        originalSrc: 'images/skills/graphic-design.gif',
      },
      link: '/graphic-design',
      sourceLink: 'skill-graphic-design.html',
    },
    {
      title: 'Digital Prototyping',
      description:
        'My UX design approach spans from research to prototyping (Figma) and implementation through iterative design processes',
      image: {
        src: '/images/skills/figma-prototyping.gif',
        alt: '3d model Overview',
        originalSrc: 'images/skills/figma-prototyping.gif',
      },
      link: '/ux-ui',
      sourceLink: 'ux-ui.html',
    },
    {
      title: 'Prototyping with 3D printing',
      description:
        'Experience with the use and imprementation of 3D printing for more accurrate results withing the product desing process.',
      image: {
        src: '/images/skills/3d-printing.png',
        alt: '3d model Overview',
        originalSrc: 'images/skills/3d-printing.png',
      },
      link: '/industrial-design',
      sourceLink: 'modeling showcase page.html',
    },
  ],
  overviewSlugs: ['newprint', 'proyecformas', 'cacao', 'barvaro'],
};

export const DISCIPLINES: Record<DisciplineId, DisciplineMeta> = {
  'industrial-design': {
    id: 'industrial-design',
    sourceFile: 'product-design.html',
    kicker: 'Industrial Design Portfolio',
    heading: 'Products',
    description: 'TODO: No discipline intro paragraph exists in product-design.html.',
    sectionId: 'products',
    projectSlugs: ['proyecformas', 'voronoi', 'newprint'],
  },
  'graphic-design': {
    id: 'graphic-design',
    sourceFile: 'graphic-design.html',
    kicker: 'Graphic Design Portfolio',
    heading: 'Graphic Design',
    description: 'TODO: No discipline intro paragraph exists in graphic-design.html.',
    sectionId: 'projects',
    projectSlugs: ['barvaro', 'cira', 'hachi', 'briarrun'],
  },
  'ux-ui': {
    id: 'ux-ui',
    sourceFile: 'ux-ui.html',
    kicker: 'UX/UI & Service Design Portfolio',
    heading: 'UX/UI',
    description: 'TODO: No discipline intro paragraph exists in ux-ui.html.',
    sectionId: 'projects',
    projectSlugs: ['cacao', 'mazda-casatoro', 'quilichao', 'ana-valentina'],
    todos: [
      'ana_valentina.html exists in the source folder as App design, but was not linked in ux-ui.html.',
    ],
  },
};

export const SKILL_SHOWCASES: SkillShowcase[] = [
  {
    id: 'skill-3d-modeling',
    sourceFile: 'skill-3d-modeling.html',
    title: '3D Modeling & Rendering',
    subtitle: 'From concept to photorealistic visualization',
    items: [
      {
        title: 'Parametric Product development',
        subtitle: 'SolidWorks',
        image: {
          src: '/images/skills/solidworks-3dmodel.png',
          alt: 'Project 1',
          originalSrc: 'images/skills/solidworks-3dmodel.png',
        },
      },
      {
        title: 'Furniture Concept',
        subtitle: 'Rhinoceros',
        image: {
          src: '/images/skills/hero-modeling-section.png',
          alt: 'Pharma 3D space modeling',
          originalSrc: 'images/skills/hero-modeling-section.png',
        },
      },
      {
        title: 'Product Visualization',
        subtitle: 'Blender',
        image: {
          src: '/images/skills/blender-model.png',
          alt: 'chair 3d modeling',
          originalSrc: 'images/skills/blender-model.png',
        },
      },
      {
        title: 'Material Study',
        subtitle: 'Keyshot',
        image: {
          src: '/images/skills/keyshot-render.png',
          alt: 'Furniture render',
          originalSrc: 'images/skills/keyshot-render.png',
        },
      },
    ],
  },
  {
    id: 'skill-graphic-design',
    sourceFile: 'skill-graphic-design.html',
    title: 'Graphic Design',
    subtitle: 'Branding, appealing documentation and communication.',
    items: [
      {
        title: 'Branding',
        subtitle: 'Illustrator / Photoshop',
        image: {
          src: '/images/skills/mamaspot-logo.png',
          alt: 'Logo design mockup',
          originalSrc: 'images/skills/mamaspot-logo.png',
        },
      },
      {
        title: 'Branding',
        subtitle: 'Illustrator / Photoshop',
        image: {
          src: '/images/skills/barvaro-mockup.png',
          alt: 'Logo design mockup',
          originalSrc: 'images/skills/barvaro-mockup.png',
        },
      },
      {
        title: 'Branding',
        subtitle: 'Illustrator / Photoshop',
        image: {
          src: '/images/skills/alfajoy.png',
          alt: 'Logo concept mockup',
          originalSrc: 'images/skills/alfajoy.png',
        },
      },
      {
        title: 'Branding',
        subtitle: 'Illustrator / Photoshop',
        image: {
          src: '/images/skills/cacao-branding.png',
          alt: 'Logo concept mockup',
          originalSrc: 'images/skills/cacao-branding.png',
        },
      },
      {
        title: 'Branding',
        subtitle: 'Illustrator / Photoshop',
        image: {
          src: '/images/skills/bussiness-card.png',
          alt: 'Logo concept mockup',
          originalSrc: 'images/skills/bussiness-card.png',
        },
      },
    ],
  },
];

export const ABOUT_CONTENT = {
  sourceFile: 'about.html',
  heading: 'About Me',
  portrait: {
    src: '/images/profile-picture.png',
    alt: 'Portrait of Juan Quintero',
    originalSrc: 'images/profile picture.png',
  },
  bio: "Im a multidisciplinary UX/UI designer with 4+ years of experience applying design, prototyping, service design and visual communication across digital and physical products. With strong skills in Adobe Creative Suite, Figma, Microsoft suite and 3D visualization tools.",
  contactHeading: "Let’s work together",
  contactIntro:
    "If you’re interested in collaborating, have a project idea, or just want to connect, feel free to reach out to me directly or use the form below.",
  todos: [
    'Client list, work experience timeline, and education dates are not in about.html (see resume.pdf if needed).',
  ],
};

export const ABOUT_SKILLS = {
  digital: [
    'Illustrator',
    'InDesign',
    'SolidWorks',
    'Photoshop',
    'Lightroom',
    'Keyshot',
    'Premiere',
    'Rhinoceros',
    'Figma',
    'HubSpot',
    'Miro',
    'Microsoft Suite',
    'HTML / CSS',
  ],
  soft: [
    {
      title: 'Empathy',
      icon: 'favorite',
      iconSrc: '/images/empathy-icon.png',
      originalIconSrc: 'images/empathy icon.png',
      description: 'Human-first research and stakeholder listening.',
    },
    {
      title: 'Adaptability',
      icon: 'autorenew',
      iconSrc: '/images/adaptability-icon.png',
      originalIconSrc: 'images/adaptability icon.png',
      description: 'Fluid across industrial CAD, print, and UX sprints.',
    },
    {
      title: 'Teamwork',
      icon: 'groups',
      iconSrc: '/images/teamwork-icon.png',
      originalIconSrc: 'images/teamwork icon.png',
      description: 'Collaborative handoff with engineering & sales.',
    },
  ],
  languages: [
    {
      name: 'English',
      level: 'Advanced',
      badgeClass: 'bg-brandNavy text-white',
    },
    {
      name: 'Spanish',
      level: 'Native',
      badgeClass: 'bg-brandOrange text-brandNavy',
    },
    {
      name: 'French',
      level: 'Basic',
      badgeClass: 'bg-white border border-brandNavy/30 text-brandNavy',
    },
  ],
};

export const PROJECTS: ProjectCaseStudy[] = [
  // INDUSTRIAL DESIGN (product-design.html)
  {
    slug: 'proyecformas',
    sourceFile: 'proyecformas.html',
    discipline: 'industrial-design',
    disciplineLabel: 'Industrial Design',
    breadcrumbLabel: 'Products / Proyecformas',
    title: 'Proyecformas - Furniture Design',
    subtitle: 'Product development and communication',
    client: 'Proyecformas',
    date: 'TODO',
    cardTitle: 'Proyecformas',
    cardNumber: '01 · Industrial Design',
    cardKicker: 'Furniture · CAD Production',
    cardSummary: 'Product development and communication',
    coverImage: {
      src: '/images/proyecformas-fichas-tecnicas.jpg',
      alt: 'data sheets',
      originalSrc: 'images/Proyecformas_fichas_tecnicas.jpg',
    },
    gallery: [
      {
        src: '/images/proyecformas-fichas-tecnicas.jpg',
        alt: 'data sheets',
        originalSrc: 'images/Proyecformas_fichas_tecnicas.jpg',
      },
      {
        src: '/images/proyecformas-render1.jpg',
        alt: 'concept render',
        originalSrc: 'images/Proyecformas_render1.jpg',
      },
      {
        src: '/images/proyecformas-render-2.png',
        alt: 'render',
        originalSrc: 'images/proyecformas render 2.png',
      },
      {
        src: '/images/proyecformas-render-3.png',
        alt: 'context render',
        originalSrc: 'images/proyecformas render 3.png',
      },
      {
        src: '/images/proyecformas-prototipo.jpg',
        alt: 'prototype',
        originalSrc: 'images/Proyecformas_prototipo.jpg',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'images/Proyecformas_fichas_tecnicas.jpg',
        publicPath: '/images/proyecformas-fichas-tecnicas.jpg',
        alt: 'data sheets',
        usage: 'detail-main',
      },
      {
        originalPath: 'images/Proyecformas_fichas_tecnicas.jpg',
        publicPath: '/images/proyecformas-fichas-tecnicas.jpg',
        alt: 'data sheets',
        usage: 'discipline-card',
      },
      {
        originalPath: 'images/Proyecformas_fichas_tecnicas.jpg',
        publicPath: '/images/proyecformas-fichas-tecnicas.jpg',
        alt: 'data sheets',
        usage: 'home-overview-card',
      },
      {
        originalPath: 'images/Proyecformas_render1.jpg',
        publicPath: '/images/proyecformas-render1.jpg',
        alt: 'concept render',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/proyecformas render 2.png',
        publicPath: '/images/proyecformas-render-2.png',
        alt: 'render',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/proyecformas render 3.png',
        publicPath: '/images/proyecformas-render-3.png',
        alt: 'context render',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Proyecformas_prototipo.jpg',
        publicPath: '/images/proyecformas-prototipo.jpg',
        alt: 'prototype',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'I developed designs to meet customer furniture needs through on-site visits and created new products for the company’s portfolio.',
      'Additionally, I managed web page proposals, prepared presentations for the sales team featuring 3D models of spaces, photographed products, created technical sheets, produced blueprints, and fulfilled other design requirements for the commercial department.',
    ],
    skills: [
      'Illustrator',
      'Rhinoceros',
      'Inventor',
      'Conceptualization',
      'Indesign',
      'Keyshot',
      'Product Presentation',
    ],
    todos: ['Add project date if available.'],
  },
  {
    slug: 'voronoi',
    sourceFile: 'voronoi.html',
    discipline: 'industrial-design',
    disciplineLabel: 'Industrial Design',
    breadcrumbLabel: 'Products / Voronoi',
    title: 'Voronoi',
    subtitle: 'Product service system (PSS)',
    client: 'TODO',
    date: 'TODO',
    cardTitle: 'Voronoi - Furniture + 3D Printing',
    cardNumber: '02 · Industrial Design',
    cardKicker: 'Product service system (PSS)',
    cardSummary: 'Product service system (PSS)',
    coverImage: {
      src: '/images/voronoi-render-1.jpg',
      alt: 'furniture render',
      originalSrc: 'images/Voronoi render 1.jpg',
    },
    gallery: [
      {
        src: '/images/voronoi-render-1.jpg',
        alt: 'furniture render',
        originalSrc: 'images/Voronoi render 1.jpg',
      },
      {
        src: '/images/voronoi-render-2.jpg',
        alt: 'prototype',
        originalSrc: 'images/Voronoi render 2.jpg',
      },
      {
        src: '/images/voronoi-render-3.jpg',
        alt: 'render',
        originalSrc: 'images/Voronoi render 3.jpg',
      },
      {
        src: '/images/voronoi-moodboard.jpg',
        alt: 'moodboard',
        originalSrc: 'images/Voronoi moodboard.jpg',
      },
      {
        src: '/images/voronoi-service-system.jpg',
        alt: 'diagram of service',
        originalSrc: 'images/Voronoi service system.jpg',
      },
      {
        src: '/images/voronoi-business-model.jpg',
        alt: 'diagram of business model',
        originalSrc: 'images/Voronoi business model.jpg',
      },
      {
        src: '/images/voronoi-user-persona.jpg',
        alt: 'User persona',
        originalSrc: 'images/Voronoi user persona.jpg',
      },
      {
        src: '/images/voronoi-value-chain.jpg',
        alt: 'value chain',
        originalSrc: 'images/Voronoi value chain.jpg',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'images/Voronoi render 1.jpg',
        publicPath: '/images/voronoi-render-1.jpg',
        alt: 'furniture render',
        usage: 'detail-main',
      },
      {
        originalPath: 'images/Voronoi render 1.jpg',
        publicPath: '/images/voronoi-render-1.jpg',
        alt: 'furniture render',
        usage: 'discipline-card',
      },
      {
        originalPath: 'images/Voronoi render 2.jpg',
        publicPath: '/images/voronoi-render-2.jpg',
        alt: 'prototype',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Voronoi render 3.jpg',
        publicPath: '/images/voronoi-render-3.jpg',
        alt: 'render',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Voronoi moodboard.jpg',
        publicPath: '/images/voronoi-moodboard.jpg',
        alt: 'moodboard',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Voronoi service system.jpg',
        publicPath: '/images/voronoi-service-system.jpg',
        alt: 'diagram of service',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Voronoi business model.jpg',
        publicPath: '/images/voronoi-business-model.jpg',
        alt: 'diagram of business model',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Voronoi user persona.jpg',
        publicPath: '/images/voronoi-user-persona.jpg',
        alt: 'User persona',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Voronoi value chain.jpg',
        publicPath: '/images/voronoi-value-chain.jpg',
        alt: 'value chain',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'This project aims to deliver high-quality furniture products enhanced by additive manufacturing. The goal was to offer both aesthetic value and functional services, such as product updates and the replacement of individual parts—ultimately extending the product’s lifecycle.',
      'The design-driven research and planning process led to the development of a viable business model, including a system of key partners and resources. Leveraging available technologies, I created a furniture line based on the Voronoi structure to standardize the visual identity and composition of the collection.',
    ],
    skills: [
      'Illustrator',
      'Rhinoceros',
      'PSS',
      'Conceptualization',
      'Indesign',
      'Keyshot',
      'Product Presentation',
      '3D Printing',
    ],
    todos: ['Add client/context and project date if available.'],
  },
  {
    slug: 'newprint',
    sourceFile: 'newprint.html',
    discipline: 'industrial-design',
    disciplineLabel: 'Industrial Design',
    breadcrumbLabel: 'Products / Packaging at Newprint',
    title: 'Packaging Design - Newprint',
    subtitle: 'Structural design and prepress',
    client: 'Newprint',
    date: 'TODO',
    cardTitle: 'Packaging at Newprint',
    cardNumber: '03 · Industrial Design',
    cardKicker: 'Packaging · Sustainability',
    cardSummary: 'Structural design and prepress',
    coverImage: {
      src: '/images/newprint-render-packaging-03.png',
      alt: 'Packaging render',
      originalSrc: 'images/newprint render packaging-03.png',
    },
    gallery: [
      {
        src: '/images/newprint-render-packaging-03.png',
        alt: 'Packaging render',
        originalSrc: 'images/newprint render packaging-03.png',
      },
      {
        src: '/images/newprint-render-1-02.png',
        alt: 'render packaging',
        originalSrc: 'images/newprint render 1-02.png',
      },
      {
        src: '/images/newprint-render-1-01.png',
        alt: 'render syringe packaging',
        originalSrc: 'images/newprint render 1-01.png',
      },
      {
        src: '/images/newprint-render-packaging-4-04.png',
        alt: 'render compound',
        originalSrc: 'images/newprint render packaging-4-04.png',
      },
      {
        src: '/images/newprint-true-energy-render.png',
        alt: 'render beauty packaging',
        originalSrc: 'images/newprint_true_energy_render.png',
      },
      {
        src: '/images/newprint-shaka-render.png',
        alt: 'food packaging render',
        originalSrc: 'images/newprint_shaka_render.png',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'images/newprint render packaging-03.png',
        publicPath: '/images/newprint-render-packaging-03.png',
        alt: 'Packaging render',
        usage: 'detail-main',
      },
      {
        originalPath: 'images/newprint render packaging-03.png',
        publicPath: '/images/newprint-render-packaging-03.png',
        alt: 'Packaging render',
        usage: 'discipline-card',
      },
      {
        originalPath: 'images/newprint render packaging-4-04.png',
        publicPath: '/images/newprint-render-packaging-4-04.png',
        alt: 'render compound',
        usage: 'home-overview-card',
      },
      {
        originalPath: 'images/newprint render 1-02.png',
        publicPath: '/images/newprint-render-1-02.png',
        alt: 'render packaging',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/newprint render 1-01.png',
        publicPath: '/images/newprint-render-1-01.png',
        alt: 'render syringe packaging',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/newprint render packaging-4-04.png',
        publicPath: '/images/newprint-render-packaging-4-04.png',
        alt: 'render compound',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/newprint_true_energy_render.png',
        publicPath: '/images/newprint-true-energy-render.png',
        alt: 'render beauty packaging',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/newprint_shaka_render.png',
        publicPath: '/images/newprint-shaka-render.png',
        alt: 'food packaging render',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'As Structural Designer, I worked on a wide variety of projects, developing tailored packaging solutions for diverse industries such as food, beauty, and pharmaceuticals. Creating custom packaging for each product required a high level of attention to detail and creativity to deliver functional, innovative, and production-feasible designs.(Prototyping with Kongsberg XE-10)',
      'My responsibilities ranged from detailed structural design to ordering the necessary tools and materials, while maintaining constant communication with clients. Additionally, I contributed directly to production processes, including printing plate production, assisting with digital printing, and coordinating shipping.',
    ],
    skills: [
      'Artios CAD',
      'Illustrator',
      'Photoshop',
      'EPMS',
      'Shipstation',
      'Keyshot',
      'Kongsberg prototyping',
      'Email communication',
    ],
    todos: ['Add project date if available.'],
  },

  // GRAPHIC DESIGN (graphic-design.html)
  {
    slug: 'barvaro',
    sourceFile: 'barvaro.html',
    discipline: 'graphic-design',
    disciplineLabel: 'Graphic Design',
    breadcrumbLabel: 'Graphic Design / Barvaro',
    title: 'Barvaro',
    subtitle: 'Colombian Coffee Brand and Packaging Design',
    client: 'Barvaro',
    date: 'TODO',
    cardTitle: 'Barvaro',
    cardNumber: '01 · Graphic Design',
    cardKicker: 'Graphic Design · Branding',
    cardSummary: 'Colombian Coffee Brand and Packaging Design',
    coverImage: {
      src: '/images/menu-mockup.png',
      alt: 'Barvaro menu mockup',
      originalSrc: 'images/Menu Mockup.png',
    },
    gallery: [
      {
        src: '/images/barvaro-coaster-mockup.png',
        alt: 'Main Barvaro image',
        originalSrc: 'images/barvaro_Coaster_Mockup.png',
      },
      {
        src: '/images/barvaro-fachada-mockup.png',
        alt: 'fachada',
        originalSrc: 'images/barvaro_fachada_mockup.png',
      },
      {
        src: '/images/barvaro-typography-aplication.png',
        alt: 'typhography',
        originalSrc: 'images/barvaro_typography_aplication.png',
      },
      {
        src: '/images/baarvaro-logo-variants.png',
        alt: 'logo variants',
        originalSrc: 'images/baarvaro_logo Variants.png',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'images/barvaro_Coaster_Mockup.png',
        publicPath: '/images/barvaro-coaster-mockup.png',
        alt: 'Main Barvaro image',
        usage: 'detail-main',
      },
      {
        originalPath: 'images/Menu Mockup.png',
        publicPath: '/images/menu-mockup.png',
        alt: 'Barvaro menu mockup',
        usage: 'discipline-card',
      },
      {
        originalPath: 'images/barvaro_thumbnail.png',
        publicPath: '/images/barvaro-thumbnail.png',
        alt: 'Barvaro thumbnail',
        usage: 'home-overview-card',
      },
      {
        originalPath: 'images/barvaro_fachada_mockup.png',
        publicPath: '/images/barvaro-fachada-mockup.png',
        alt: 'fachada',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/barvaro_typography_aplication.png',
        publicPath: '/images/barvaro-typography-aplication.png',
        alt: 'typhography',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/baarvaro_logo Variants.png',
        publicPath: '/images/baarvaro-logo-variants.png',
        alt: 'logo variants',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'Barvaro is a Bogota Coffee/ Beer garden. My work was centered on the brand identity and packaging concept. From the design perspective, we aim to have a clean and modern color palet playing with the clear wood finishing of the phisical space.',
      'The design emphasizes authenticity and uses as main tools the photography and typography as the visual keys of the brand. It balances bold typography with clean layouts and uses warm, earthy colors inspired by the beer garden spaces.',
      'My rol here went from conceptualizing to the execution of the idea having as a final result a brand guideline of the brand, the menu and the packaging dieline.',
    ],
    skills: [
      'Brand Design',
      'Packaging Design',
      'Illustrator',
      'Photoshop',
      'Mockup Rendering',
      'Conceptualization',
    ],
    todos: ['Add project date if available.'],
  },
  {
    slug: 'cira',
    sourceFile: 'cira.html',
    discipline: 'graphic-design',
    disciplineLabel: 'Graphic Design',
    breadcrumbLabel: 'Graphic Design / CIRA',
    title: 'CIRA - Graphic Design support',
    subtitle: 'Stationary and social media posts',
    client: 'Canadian Internet Registration Authority (CIRA)',
    date: 'TODO',
    cardTitle: 'CIRA',
    cardNumber: '02 · Graphic Design',
    cardKicker: 'Stationary and social media posts',
    cardSummary: 'Stationary and social media posts',
    coverImage: {
      src: '/images/cira-mockup.png',
      alt: 'report mockup',
      originalSrc: 'images/Cira Mockup.png',
    },
    gallery: [
      {
        src: '/images/cira-fackbooks-mockup.png',
        alt: 'Factbook mockup',
        originalSrc: 'images/Cira Fackbooks Mockup.png',
      },
      {
        src: '/images/cira-fackbooks-general.png',
        alt: 'Factbook general',
        originalSrc: 'images/Cira Fackbooks general.png',
      },
      {
        src: '/images/cira-mockup.png',
        alt: 'report mockup',
        originalSrc: 'images/Cira Mockup.png',
      },
      {
        src: '/images/cira-powerpoint-mockup.png',
        alt: 'powerpoint presentation',
        originalSrc: 'images/Cira powerpoint mockup.png',
      },
      {
        src: '/images/cira-digital-flyer-01.png',
        alt: 'Digital Flyer',
        originalSrc: 'images/Cira_digital_flyer-01.png',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'images/Cira Fackbooks Mockup.png',
        publicPath: '/images/cira-fackbooks-mockup.png',
        alt: 'Factbook',
        usage: 'detail-main',
      },
      {
        originalPath: 'images/Cira Mockup.png',
        publicPath: '/images/cira-mockup.png',
        alt: 'report mockup',
        usage: 'discipline-card',
      },
      {
        originalPath: 'images/Cira Fackbooks general.png',
        publicPath: '/images/cira-fackbooks-general.png',
        alt: 'Factbook general',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Cira powerpoint mockup.png',
        publicPath: '/images/cira-powerpoint-mockup.png',
        alt: 'powerpoint presentation',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Cira_digital_flyer-01.png',
        publicPath: '/images/cira-digital-flyer-01.png',
        alt: 'Digital Flyer',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'I have created web reports, internal presentations, printable material and social media posts for the Canadian Internet Registration Authority (CIRA), following their brand guidelines and managing multiple projects simultaneously.',
    ],
    skills: [
      'Powerpoint',
      'Illustrator',
      'File management',
      'Indesign',
      'Hubspot',
      'CANVA',
    ],
    todos: [
      'In cira.html, <h1> was "Stationary and social media posts" and the subtitle was "CIRA - Graphic Design support".',
      'Add project date if available.',
    ],
  },
  {
    slug: 'hachi',
    sourceFile: 'hachi.html',
    discipline: 'graphic-design',
    disciplineLabel: 'Graphic Design',
    breadcrumbLabel: 'Graphic Design / HACHI',
    title: 'HACHI - Pet shop',
    subtitle: 'Brand identity',
    client: 'HACHI',
    date: 'TODO',
    cardTitle: 'HACHI',
    cardNumber: '03 · Graphic Design',
    cardKicker: 'Brand identity',
    cardSummary: 'Brand identity',
    coverImage: {
      src: '/images/hachi-mockup.jpg',
      alt: 'totebag mockup',
      originalSrc: 'images/hachi_mockup.jpg',
    },
    gallery: [
      {
        src: '/images/hachi-mockup.jpg',
        alt: 'totebag mockup',
        originalSrc: 'images/hachi_mockup.jpg',
      },
      {
        src: '/images/hachi-tarjeta-presentacion.jpg',
        alt: 'bussines card',
        originalSrc: 'images/hachi_tarjeta_presentacion.jpg',
      },
      {
        src: '/images/hachi-mockup-camiseta-frontal.jpg',
        alt: 'Logo aplication',
        originalSrc: 'images/hachi_Mockup_Camiseta_Frontal.jpg',
      },
      {
        src: '/images/hachi-color-variant.jpg',
        alt: 'logo and colors',
        originalSrc: 'images/hachi _color_variant.jpg',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'images/hachi_mockup.jpg',
        publicPath: '/images/hachi-mockup.jpg',
        alt: 'totebag mockup',
        usage: 'detail-main',
      },
      {
        originalPath: 'images/hachi_mockup.jpg',
        publicPath: '/images/hachi-mockup.jpg',
        alt: 'totebag mockup',
        usage: 'discipline-card',
      },
      {
        originalPath: 'images/hachi_tarjeta_presentacion.jpg',
        publicPath: '/images/hachi-tarjeta-presentacion.jpg',
        alt: 'bussines card',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/hachi_Mockup_Camiseta_Frontal.jpg',
        publicPath: '/images/hachi-mockup-camiseta-frontal.jpg',
        alt: 'Logo aplication',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/hachi _color_variant.jpg',
        publicPath: '/images/hachi-color-variant.jpg',
        alt: 'logo and colors',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'My rol was create the branding identity for a pet shop online.',
      'In this proyect I can stand out the use of diferent colors and minimal shapes to create the brand lenguage.',
    ],
    skills: ['Illustrator', 'photoshop', 'Conceptualization'],
    todos: ['Add project date if available.'],
  },
  {
    slug: 'briarrun',
    sourceFile: 'BriarRun Guideline',
    discipline: 'graphic-design',
    disciplineLabel: 'Graphic Design',
    breadcrumbLabel: 'Graphic Design / BriarRun',
    title: 'BriarRun',
    subtitle: 'Service Design Agency',
    client: 'BriarRun',
    date: 'TODO',
    cardTitle: 'BriarRun',
    cardNumber: '04 · Graphic Design',
    cardKicker: 'Graphic Design · Brand Identity',
    cardSummary: 'Service Design Agency · Brand Identity',
    coverImage: {
      src: '/images/briarrun-print-card-mockup.png',
      alt: 'BriarRun printed service design process card mockup',
      originalSrc: 'BriarRun Guideline/BriarRun Guideline-14.png',
    },
    gallery: [
      {
        src: '/images/briarrun-print-card-mockup.png',
        alt: 'BriarRun printed service design process card mockup',
        originalSrc: 'BriarRun Guideline/BriarRun Guideline-14.png',
      },
      {
        src: '/images/briarrun-letterhead-mockup.png',
        alt: 'BriarRun corporate letterhead and stationery mockup',
        originalSrc: 'BriarRun Guideline/BriarRun Guideline_Letterhead.png',
      },
      {
        src: '/images/briarrun-linkedin-mockup.png',
        alt: 'BriarRun digital brand application on LinkedIn profile',
        originalSrc: 'BriarRun Guideline/BriarRun Guideline_Linkedin.png',
      },
      {
        src: '/images/briarrun-figures-imagery.png',
        alt: 'BriarRun organic graphic figures and photography direction',
        originalSrc: 'BriarRun Guideline/BriarRun Guideline_Figures + imagery.png',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'BriarRun Guideline/BriarRun Guideline-14.png',
        publicPath: '/images/briarrun-print-card-mockup.png',
        alt: 'BriarRun printed service design process card mockup',
        usage: 'detail-main',
      },
      {
        originalPath: 'BriarRun Guideline/BriarRun Guideline-14.png',
        publicPath: '/images/briarrun-print-card-mockup.png',
        alt: 'BriarRun printed service design process card mockup',
        usage: 'discipline-card',
      },
      {
        originalPath: 'BriarRun Guideline/BriarRun Guideline-14.png',
        publicPath: '/images/briarrun-print-card-mockup.png',
        alt: 'BriarRun printed service design process card mockup',
        usage: 'home-overview-card',
      },
      {
        originalPath: 'BriarRun Guideline/BriarRun Guideline_Letterhead.png',
        publicPath: '/images/briarrun-letterhead-mockup.png',
        alt: 'BriarRun corporate letterhead and stationery mockup',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'BriarRun Guideline/BriarRun Guideline_Linkedin.png',
        publicPath: '/images/briarrun-linkedin-mockup.png',
        alt: 'BriarRun digital brand application on LinkedIn profile',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'BriarRun Guideline/BriarRun Guideline_Figures + imagery.png',
        publicPath: '/images/briarrun-figures-imagery.png',
        alt: 'BriarRun organic graphic figures and photography direction',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'BriarRun is a Service Design Agency built around a rational, rigorous, yet approachable brand voice. The visual identity translates clarity and intentionality to create strong and reliable communication.',
      'The visual system pairs a custom rabbit emblem and dual-typeface (communicating adaptability) along with a vibrant four-color palette and organic shapes applied across stationery, conference materials, and digital platforms.',
    ],
    skills: [
      'Brand Design',
      'Illustrator',
      'Photoshop',
      'Logo Design',
      'Typography',
      'Brand Guidelines',
    ],
    todos: ['Add project date if available.'],
  },

  // UX / UI & SERVICE DESIGN (ux-ui.html + ana_valentina.html)
  {
    slug: 'cacao',
    sourceFile: 'cacao.html',
    discipline: 'ux-ui',
    disciplineLabel: 'UX/UI',
    breadcrumbLabel: 'UX/UI / Cacao Web Design',
    title: 'Cacao Web Design',
    subtitle: 'User experience and interface',
    client: 'TODO',
    date: 'TODO',
    cardTitle: 'UX/UI: CACAO',
    cardNumber: '01 · UX/UI',
    cardKicker: 'UX Design · prototyping',
    cardSummary: 'User experience and interface',
    coverImage: {
      src: '/images/cacao-home-mockup.png',
      alt: 'home mockup',
      originalSrc: 'images/cacao home mockup.png',
    },
    gallery: [
      {
        src: '/images/cacao-home-mockup.png',
        alt: 'home mockup',
        originalSrc: 'images/cacao home mockup.png',
      },
      {
        src: '/images/cacao-color.jpg',
        alt: 'color',
        originalSrc: 'images/cacao_color.jpg',
      },
      {
        src: '/images/cacao-moodboard.jpg',
        alt: 'moodboard',
        originalSrc: 'images/cacao_moodboard.jpg',
      },
      {
        src: '/images/cacao-sitemap.jpg',
        alt: 'site map',
        originalSrc: 'images/cacao_sitemap.jpg',
      },
      {
        src: '/images/cacao-wireframes.jpg',
        alt: 'wireframes',
        originalSrc: 'images/cacao_wireframes.jpg',
      },
      {
        src: '/images/cacao-persona.jpg',
        alt: 'persona',
        originalSrc: 'images/cacao_persona.jpg',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'images/cacao home mockup.png',
        publicPath: '/images/cacao-home-mockup.png',
        alt: 'home mockup',
        usage: 'detail-main',
      },
      {
        originalPath: 'images/cacao home mockup.png',
        publicPath: '/images/cacao-home-mockup.png',
        alt: 'home mockup',
        usage: 'discipline-card',
      },
      {
        originalPath: 'images/cacao home mockup.png',
        publicPath: '/images/cacao-home-mockup.png',
        alt: 'home mockup',
        usage: 'home-overview-card',
      },
      {
        originalPath: 'images/cacao_color.jpg',
        publicPath: '/images/cacao-color.jpg',
        alt: 'color',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/cacao_moodboard.jpg',
        publicPath: '/images/cacao-moodboard.jpg',
        alt: 'moodboard',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/cacao_sitemap.jpg',
        publicPath: '/images/cacao-sitemap.jpg',
        alt: 'site map',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/cacao_wireframes.jpg',
        publicPath: '/images/cacao-wireframes.jpg',
        alt: 'wireframes',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/cacao_persona.jpg',
        publicPath: '/images/cacao-persona.jpg',
        alt: 'persona',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'My work on this project focused on the research and planning stages for the creation of the website. I used research and conceptual tools such as user persona, target audience definition, empathy maps, and an analysis of the current competitive market.',
      'Starting from the site map, I gained clarity on how the low-fidelity wireframes should be structured, allowing me to move forward to the final prototype phase. This project helped me refine my skills in prototyping (Figma) and usability testing prior to code development.',
    ],
    skills: [
      'Figma',
      'Reseach',
      'testing',
      'Conceptualization',
      'Prototyping',
      'Branding',
    ],
    todos: ['Add client name and project date if available.'],
  },
  {
    slug: 'mazda-casatoro',
    sourceFile: 'mazda.html',
    discipline: 'ux-ui',
    disciplineLabel: 'UX/UI',
    breadcrumbLabel: 'UX/UI / Mazda CasaToro',
    title: 'Mazda CasaToro Dealearships',
    subtitle: 'User experience research',
    client: 'Mazda CasaToro',
    date: 'TODO',
    cardTitle: 'UX AND SERVICE DESIGN: MAZDA CASATORO',
    cardNumber: '02 · UX/UI',
    cardKicker: 'User experience research',
    cardSummary: 'User experience research',
    coverImage: {
      src: '/images/mazda-cover-mockup.png',
      alt: 'Mazda CasaToro cover mockup',
      originalSrc: 'images/mazda_cover_mockup.png',
    },
    gallery: [
      {
        src: '/images/mazda-slide-1.jpg',
        alt: 'CONTEXT',
        originalSrc: 'images/Mazda slide 1.JPG',
      },
      {
        src: '/images/mazda-slide-2.jpg',
        alt: 'OBSERVATION',
        originalSrc: 'images/Mazda slide 2.JPG',
      },
      {
        src: '/images/mazda-slide-3.jpg',
        alt: 'JOURNEY MAP',
        originalSrc: 'images/Mazda slide 3.JPG',
      },
      {
        src: '/images/mazda-slide-4.jpg',
        alt: 'SISTEM MAP',
        originalSrc: 'images/Mazda slide 4.JPG',
      },
      {
        src: '/images/mazda-slide-5.jpg',
        alt: 'wireframes',
        originalSrc: 'images/Mazda slide 5.JPG',
      },
      {
        src: '/images/mazda-slide-6.jpg',
        alt: 'CATEGORIZE',
        originalSrc: 'images/Mazda slide 6.JPG',
      },
      {
        src: '/images/mazda-slide-7.jpg',
        alt: 'PRIORITIZATION',
        originalSrc: 'images/Mazda slide 7.JPG',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'images/Mazda slide 1.JPG',
        publicPath: '/images/mazda-slide-1.jpg',
        alt: 'CONTEXT',
        usage: 'detail-main',
      },
      {
        originalPath: 'images/mazda_cover_mockup.png',
        publicPath: '/images/mazda-cover-mockup.png',
        alt: 'Mazda CasaToro cover mockup',
        usage: 'discipline-card',
      },
      {
        originalPath: 'images/Mazda slide 2.JPG',
        publicPath: '/images/mazda-slide-2.jpg',
        alt: 'OBSERVATION',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Mazda slide 3.JPG',
        publicPath: '/images/mazda-slide-3.jpg',
        alt: 'JOURNEY MAP',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Mazda slide 4.JPG',
        publicPath: '/images/mazda-slide-4.jpg',
        alt: 'SISTEM MAP',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Mazda slide 5.JPG',
        publicPath: '/images/mazda-slide-5.jpg',
        alt: 'wireframes',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Mazda slide 6.JPG',
        publicPath: '/images/mazda-slide-6.jpg',
        alt: 'CATEGORIZE',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Mazda slide 7.JPG',
        publicPath: '/images/mazda-slide-7.jpg',
        alt: 'PRIORITIZATION',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'Applied Design Thinking to improve customer experience at Mazda dealerships focused on the post purchase service to identify key points to acomplish improvements in the experience.',
      'Conducted user interviews and field observations to identify all the service experience and generate an action plan. We used tools such user journey maps, Interviews, empathy maps and reports.',
    ],
    skills: [
      'Observation',
      'Reseach',
      'testing',
      'Conceptualization',
      'Communication',
      'CX',
    ],
    todos: ['Add project date if available.'],
  },
  {
    slug: 'quilichao',
    sourceFile: 'quilichao.html',
    discipline: 'ux-ui',
    disciplineLabel: 'UX/UI',
    breadcrumbLabel: 'UX/UI / Quilichao Service Design',
    title: 'Quilichao Service Design',
    subtitle: 'User experience and service design',
    client: 'TODO',
    date: 'TODO',
    cardTitle: 'SERVICE DESIGN: QUILICHAO',
    cardNumber: '03 · UX/UI',
    cardKicker: 'User experience and service design',
    cardSummary: 'User experience and service design',
    coverImage: {
      src: '/images/quilichao-youtube.jpg',
      alt: 'home mockup',
      originalSrc: 'images/QuilichaoYoutube.jpg',
    },
    gallery: [
      {
        src: '/images/quilichao-youtube.jpg',
        alt: 'home mockup',
        originalSrc: 'images/QuilichaoYoutube.jpg',
      },
      {
        src: '/images/quilichao-instagram.jpg',
        alt: 'color',
        originalSrc: 'images/QuilichaoInstagram.jpg',
      },
      {
        src: '/images/quilichao-mural.jpg',
        alt: 'moodboard',
        originalSrc: 'images/Quilichao Mural.jpg',
      },
      {
        src: '/images/quilichao-mural-2.jpg',
        alt: 'site map',
        originalSrc: 'images/Quilichao Mural 2.jpg',
      },
      {
        src: '/images/quilichao-empaque.png',
        alt: 'wireframes',
        originalSrc: 'images/Quilichao empaque.png',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'images/QuilichaoYoutube.jpg',
        publicPath: '/images/quilichao-youtube.jpg',
        alt: 'home mockup',
        usage: 'detail-main',
      },
      {
        originalPath: 'images/QuilichaoYoutube.jpg',
        publicPath: '/images/quilichao-youtube.jpg',
        alt: 'home mockup',
        usage: 'discipline-card',
      },
      {
        originalPath: 'images/QuilichaoInstagram.jpg',
        publicPath: '/images/quilichao-instagram.jpg',
        alt: 'color',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Quilichao Mural.jpg',
        publicPath: '/images/quilichao-mural.jpg',
        alt: 'moodboard',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Quilichao Mural 2.jpg',
        publicPath: '/images/quilichao-mural-2.jpg',
        alt: 'site map',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Quilichao empaque.png',
        publicPath: '/images/quilichao-empaque.png',
        alt: 'wireframes',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'This project explores the design of a restaurant’s brand and service experience through a case study conducted in Bogotá. The objective was to articulate and strengthen the brand’s core values—culinary tradition and cultural diversity—across the entire customer journey.',
      'Using service design and UX methodologies, including visual communication frameworks and a service blueprint, the project mapped key touchpoints, interactions, and support processes. This analysis informed strategic opportunities to improve brand consistency and optimize both frontstage customer interactions and backstage operational experiences.',
    ],
    skills: [
      'Service Blueprint',
      'Reseach',
      'User experience',
      'Conceptualization',
      'Emphaty map',
      'Branding',
    ],
    todos: ['Add restaurant/client name and project date if available.'],
  },
  {
    slug: 'ana-valentina',
    sourceFile: 'ana_valentina.html',
    discipline: 'ux-ui',
    disciplineLabel: 'UX/UI',
    breadcrumbLabel: 'UX/UI / Ana Valentina Fundation',
    title: 'Ana Valentina Fundation',
    subtitle: 'App design',
    client: 'Ana Valentina Fundation',
    date: 'TODO',
    cardTitle: 'Ana Valentina Fundation',
    cardNumber: '04 · UX/UI',
    cardKicker: 'App design',
    cardSummary: 'TODO: Source ana_valentina.html duplicates Mazda copy and slides.',
    coverImage: {
      src: '/images/mazda-slide-1.jpg',
      alt: 'CONTEXT',
      originalSrc: 'images/Mazda slide 1.JPG',
    },
    gallery: [
      {
        src: '/images/mazda-slide-1.jpg',
        alt: 'CONTEXT',
        originalSrc: 'images/Mazda slide 1.JPG',
      },
      {
        src: '/images/mazda-slide-2.jpg',
        alt: 'OBSERVATION',
        originalSrc: 'images/Mazda slide 2.JPG',
      },
      {
        src: '/images/mazda-slide-3.jpg',
        alt: 'JOURNEY MAP',
        originalSrc: 'images/Mazda slide 3.JPG',
      },
      {
        src: '/images/mazda-slide-4.jpg',
        alt: 'SISTEM MAP',
        originalSrc: 'images/Mazda slide 4.JPG',
      },
      {
        src: '/images/mazda-slide-5.jpg',
        alt: 'wireframes',
        originalSrc: 'images/Mazda slide 5.JPG',
      },
      {
        src: '/images/mazda-slide-6.jpg',
        alt: 'CATEGORIZE',
        originalSrc: 'images/Mazda slide 6.JPG',
      },
      {
        src: '/images/mazda-slide-7.jpg',
        alt: 'PRIORITIZATION',
        originalSrc: 'images/Mazda slide 7.JPG',
      },
    ],
    imagesUsed: [
      {
        originalPath: 'images/Mazda slide 1.JPG',
        publicPath: '/images/mazda-slide-1.jpg',
        alt: 'CONTEXT',
        usage: 'detail-main',
      },
      {
        originalPath: 'images/Mazda slide 2.JPG',
        publicPath: '/images/mazda-slide-2.jpg',
        alt: 'OBSERVATION',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Mazda slide 3.JPG',
        publicPath: '/images/mazda-slide-3.jpg',
        alt: 'JOURNEY MAP',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Mazda slide 4.JPG',
        publicPath: '/images/mazda-slide-4.jpg',
        alt: 'SISTEM MAP',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Mazda slide 5.JPG',
        publicPath: '/images/mazda-slide-5.jpg',
        alt: 'wireframes',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Mazda slide 6.JPG',
        publicPath: '/images/mazda-slide-6.jpg',
        alt: 'CATEGORIZE',
        usage: 'detail-gallery',
      },
      {
        originalPath: 'images/Mazda slide 7.JPG',
        publicPath: '/images/mazda-slide-7.jpg',
        alt: 'PRIORITIZATION',
        usage: 'detail-gallery',
      },
    ],
    narrative: [
      'Applied Design Thinking to improve customer experience at Mazda dealerships focused on the post purchase service to identify key points to acomplish improvements in the experience.',
      'Conducted user interviews and field observations to identify all the service experience and generate an action plan. We used tools such user journey maps, Interviews, empathy maps and reports.',
    ],
    skills: [
      'Observation',
      'Reseach',
      'testing',
      'Conceptualization',
      'Communication',
      'CX',
    ],
    todos: [
      'TODO: Replace duplicated Mazda narrative, skills, and Mazda slide 1-7 images in ana_valentina.html with real Ana Valentina Foundation App design content and assets.',
      'TODO: Confirm discipline link placement (ana_valentina.html was not linked in ux-ui.html).',
      'TODO: Add project date if available.',
    ],
  },
];

export function getProjectsByDiscipline(discipline: DisciplineId) {
  return PROJECTS.filter((p) => p.discipline === discipline);
}

export function getProjectBySlug(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
