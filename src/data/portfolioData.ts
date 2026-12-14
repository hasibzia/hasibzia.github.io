import writeOwnStoryImg from '../assets/images/write_own_story_film_1794399736139.jpg';
import hasibPortraitImg from '../assets/images/hasib_zia_portrait_1794397910246.jpg';

const BASE = import.meta.env.BASE_URL;

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  image: string;
  imagePosition?: string;
  youtubeId?: string;
  summary: string;
  description: string;
  highlights: string[];
  liveUrl?: string;
  liveLabel?: string;
  notionUrl?: string;
  accentColor: string;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  outlet: string;
  date: string;
  summary: string;
  url: string;
}

export interface Publication {
  id: string;
  title: string;
  subtitle: string;
  venue: string;
  year: string;
  disciplineLabel?: string;
  summary: string;
  notionUrl?: string;
  canvaUrl?: string;
  fileUrl?: string;
  slidesUrl?: string;
  accessLabel?: string;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  subtitle?: string;
  status: 'Reading' | 'Finished';
  coverImage: string;
}

export const PERSONAL_INFO = {
  name: "Hasib Zia",
  role: "3x National Champion",
  location: "Limerick, Ireland",
  bio: "",
  email: "mirhasibullah.zia@gmail.com",
  speakingVideoId: "GvxdOPbgXNg",
  socials: {
    linkedin: "https://www.linkedin.com/in/mirhasibullahzia/",
    github: "https://github.com/hasibzia",
    notionResearch: "https://mirhasibullahzia.notion.site/The-Dependency-Trap-How-Ireland-s-Reliance-on-Multinationals-Deepens-Economic-Imbalances-1927b9d6466e8063bfa9cf89a2cbb501"
  }
};

export const PROJECTS: Project[] = [
  {
    id: "dependency-trap",
    title: "The Dependency Trap",
    subtitle: "How Ireland's Reliance on Multinationals Deepens Economic Imbalances",
    category: "Economics",
    year: "2025",
    role: "Lead Researcher",
    image: `${BASE}assets/aistudio/HASIB_4cfac66d.png`,
    imagePosition: "object-[50%_15%]",
    summary: "Senior Young Economist of the Year overall national winning research examining multinational corporation tax concentration and regional economic disparities in Ireland.",
    description: "An empirical investigation analysing the double edged nature of multinational investment in Ireland. Explores how extreme tax reliance on a small cluster of global firms creates revenue vulnerability alongside regional imbalances.",
    highlights: [
      "All Island Senior Young Economist of the Year Overall Winner 2025",
      "Analysed corporation tax concentration and foreign direct investment flows",
      "Presented at the Young Economist of the Year National Awards"
    ],
    liveUrl: "https://canva.link/xm501l95a9weg52",
    liveLabel: "Canva Deck",
    notionUrl: "https://mirhasibullahzia.notion.site/The-Dependency-Trap-How-Ireland-s-Reliance-on-Multinationals-Deepens-Economic-Imbalances-1927b9d6466e8063bfa9cf89a2cbb501",
    accentColor: "#1E4EE0"
  },
  {
    id: "best-use-of-irish-data",
    title: "Best Use of Irish Data",
    subtitle: "Central Statistics Office National Special Award",
    category: "Economics & Data",
    year: "2025",
    role: "Lead Researcher",
    image: `${BASE}assets/aistudio/896841763_1625165539410925_1180019562938261349_n_4c1bd788.jpg`,
    imagePosition: "object-[50%_48%]",
    summary: "Conferred by the Central Statistics Office Ireland for rigorous and transparent application of Irish open datasets to evaluate multinational concentration and regional economic imbalance.",
    description: "National special recognition awarded at the Central Statistics Office Awards Ceremony 2025 for leveraging official Irish economic, tax, and regional datasets in empirical public policy research.",
    highlights: [
      "Central Statistics Office Award for Best Use of Data 2025",
      "Recognised at the CSO Awards Ceremony 2025",
      "Built on open national economic and foreign direct investment data"
    ],
    liveUrl: "https://www.cso.ie/en/interactivezone/competitionsandawards/csoawardsceremony/csoawardsceremony2025/",
    liveLabel: "CSO Ceremony",
    notionUrl: "https://mirhasibullahzia.notion.site/The-Dependency-Trap-How-Ireland-s-Reliance-on-Multinationals-Deepens-Economic-Imbalances-1927b9d6466e8063bfa9cf89a2cbb501",
    accentColor: "#111116"
  },
  {
    id: "write-your-own-story",
    title: "Write Your Own Story",
    subtitle: "Short Film on Youth Mental Health and Digital Isolation",
    category: "Film",
    year: "2025",
    role: "Director and Screenwriter",
    image: writeOwnStoryImg,
    youtubeId: "dXlV3DuKn_k",
    summary: "Award nominated short film exploring adolescent isolation and the emotional impact of social media screen culture on young people in Ireland.",
    description: "A student led short film examining real world connection versus online isolation. Nominated by the Fresh Film Festival due to my passion for creativity and communications, and featured on Southeast Radio.",
    highlights: [
      "Nominated by the Fresh Film Festival 2025",
      "Featured on Southeast Radio",
      "Focuses on youth mental health and authentic connection"
    ],
    liveUrl: "https://www.youtube.com/watch?v=dXlV3DuKn_k",
    liveLabel: "Watch on YouTube",
    accentColor: "#FF5D3A"
  },
  {
    id: "public-speaking-champion",
    title: "National Public Speaking Champion",
    subtitle: "Banning Social Media for Under 16s Across Ireland",
    category: "Public Speaking",
    year: "2024",
    role: "National Winner",
    image: hasibPortraitImg,
    youtubeId: "GvxdOPbgXNg",
    summary: "National public speaking champion on banning social media for under 16s in the whole country out of 2000 participants in the Europe Direct competition.",
    description: "Winning national address presented at Europe Direct Ireland examining digital regulation, algorithmic influence, and protecting teenage wellbeing across Ireland.",
    highlights: [
      "First place out of 2000 participants nationwide",
      "Profiled by the Irish Independent",
      "Delivered live before national adjudicators"
    ],
    liveUrl: "https://www.independent.ie/county/wexford/wexford-district/likes-lies-and-legal-limits-how-this-student-won-national-title-for-speech-on-social-medias-influence-on-teenagers/a/122691349.html",
    liveLabel: "Irish Independent Profile",
    accentColor: "#111116"
  }
];

export const AWARDS: Award[] = [
  {
    id: "award-1",
    title: "Senior Young Economist of the Year",
    organization: "Young Economist of the Year Ireland",
    year: "2025",
    description: "Won for researching the economic and social implications of MNCs in Ireland."
  },
  {
    id: "award-2",
    title: "Best Use of Data Award",
    organization: "Central Statistics Office Ireland",
    year: "2025",
    description: "Conferred by the Central Statistics Office for research into corporation tax concentration and regional economic disparity."
  },
  {
    id: "award-3",
    title: "National Public Speaking Champion",
    organization: "Europe Direct Ireland",
    year: "2024",
    description: "National public speaking champion on banning social media for under 16s in the whole country out of 2000 participants."
  },
  {
    id: "award-4",
    title: "Fresh Film Festival Nomination",
    organization: "Fresh Film Festival",
    year: "2025",
    description: "Nominated by the Fresh Film Festival due to my passion for creativity and communications."
  }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "news-1",
    title: "CSO Awards Ceremony 2025: Special Award for Best Use of Data",
    outlet: "Central Statistics Office (CSO)",
    date: "May 2025",
    summary: "Official recognition from the Central Statistics Office conferring the national Best Use of Data award to Wexford CBS student Mir Hasibullah Zia.",
    url: "https://www.cso.ie/en/interactivezone/competitionsandawards/csoawardsceremony/csoawardsceremony2025/"
  },
  {
    id: "news-2",
    title: "Young Economist of the Year: Wexford student wins for FDI research",
    outlet: "Silicon Republic",
    date: "May 2025",
    summary: "Silicon Republic feature on Hasib Zia winning the all island Senior title for his analysis of Ireland's reliance on multinational investment.",
    url: "https://www.siliconrepublic.com/innovation/young-economist-of-the-year-wexford-fdi-research-ucd-atu-student-competition"
  },
  {
    id: "news-3",
    title: "Likes, lies and legal limits: How this student won national title for speech on social media",
    outlet: "Irish Independent",
    date: "2024",
    summary: "Irish Independent in depth profile covering Hasib Zia's national public speaking victory in the Europe Direct competition.",
    url: "https://www.independent.ie/county/wexford/wexford-district/likes-lies-and-legal-limits-how-this-student-won-national-title-for-speech-on-social-medias-influence-on-teenagers/a/122691349.html"
  },
  {
    id: "news-4",
    title: "Wexford students nominated for national film award for Write Your Own Story",
    outlet: "Southeast Radio",
    date: "2025",
    summary: "Broadcast and news feature on the student short film exploring teen isolation and digital disconnection.",
    url: "https://www.southeastradio.ie/news/wexford/wexford-students-nominated-for-national-film-award/"
  },
  {
    id: "news-5",
    title: "Interview: Wexford student wins Young Economist of the Year competition",
    outlet: "Wexford Weekly",
    date: "May 14, 2025",
    summary: "Interview with Hasib Zia detailing the research methodologies, economic data, and guidance under Tony Bennett at Wexford CBS.",
    url: "https://wexfordweekly.com/2025/05/14/interview-wexford-student-wins-young-economist-of-the-year-competition/wexford-news/"
  },
  {
    id: "news-6",
    title: "Wexford student wins Young Economist of the Year 2025 for project on Ireland's reliance on multinationals",
    outlet: "Irish Independent",
    date: "May 2025",
    summary: "Comprehensive Irish Independent report on the overall national senior victory at the Young Economist of the Year awards.",
    url: "https://www.independent.ie/county/wexford/wexford-district/wexford-student-wins-young-economist-of-the-year-2025-for-project-on-irelands-reliance-on-multinationals/a/132286543.html"
  }
];

export const RESEARCH_ITEMS: Publication[] = [
  {
    id: "res-1",
    title: "The Dependency Trap",
    subtitle: "How Ireland's Reliance on Multinationals Deepens Economic Imbalances",
    venue: "Young Economist of the Year Overall Winner",
    year: "2025",
    disciplineLabel: "Primary Economic Research",
    summary: "An investigation into Ireland's economic structure, examining how heavy corporation tax reliance on a small number of global multinationals creates national revenue vulnerability and widens regional disparity between urban hubs and rural areas.",
    notionUrl: "https://mirhasibullahzia.notion.site/The-Dependency-Trap-How-Ireland-s-Reliance-on-Multinationals-Deepens-Economic-Imbalances-1927b9d6466e8063bfa9cf89a2cbb501",
    canvaUrl: "https://canva.link/xm501l95a9weg52"
  },
  {
    id: "res-2",
    title: "Barriers to adoption of 3D printing for the manufacturing of biomedical devices",
    subtitle: "University of Limerick · Faculty of Science and Engineering",
    venue: "Department of Engineering · Group Four",
    year: "2026",
    disciplineLabel: "Biomedical Engineering Research",
    summary: "An investigation into the regulatory, ethical, biocompatibility, material defect, economic, and production scalability barriers shaping the adoption of 3D printing for biomedical metal devices and implants.",
    fileUrl: `${BASE}assets/aistudio/Barriers_to_adoption_of_3D_for_the_manufacturing_of_biomedical_devices_File_576958f2.pdf`,
    slidesUrl: `${BASE}assets/aistudio/Group_4_Barriers_to_Adoption_of_3d_printing_for_the_manufacture_of_medical_devices_21ed834a.pdf`,
    accessLabel: "Access"
  }
];

export const SHELF_BOOKS: BookItem[] = [
  {
    id: "book-1",
    title: "Reality Is Not What It Seems",
    subtitle: "The Journey to Quantum Gravity",
    author: "Carlo Rovelli",
    status: "Reading",
    coverImage: `${BASE}books/book_reality.jpg`
  },
  {
    id: "book-2",
    title: "End Times",
    subtitle: "Elites, Counter Elites and the Path of Political Disintegration",
    author: "Peter Turchin",
    status: "Reading",
    coverImage: `${BASE}books/book_end_times.jpg`
  },
  {
    id: "book-3",
    title: "Sive",
    author: "John B. Keane",
    status: "Finished",
    coverImage: `${BASE}books/book_sive.jpg`
  },
  {
    id: "book-4",
    title: "Notes from the Underground",
    author: "Fyodor Dostoevsky",
    status: "Finished",
    coverImage: `${BASE}books/book_notes.jpg`
  },
  {
    id: "book-5",
    title: "Small Things Like These",
    author: "Claire Keegan",
    status: "Finished",
    coverImage: `${BASE}books/book_small_things.jpg`
  },
  {
    id: "book-6",
    title: "The Dream of a Ridiculous Man",
    author: "Fyodor Dostoevsky",
    status: "Finished",
    coverImage: `${BASE}books/book_ridiculous_man.jpg`
  },
  {
    id: "book-7",
    title: "The Brain",
    subtitle: "Everything You Need to Know",
    author: "New Scientist",
    status: "Finished",
    coverImage: `${BASE}books/book_the_brain.jpg`
  },
  {
    id: "book-8",
    title: "The Stranger",
    author: "Albert Camus",
    status: "Finished",
    coverImage: `${BASE}books/book_the_stranger.jpg`
  }
];
