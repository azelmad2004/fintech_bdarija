export type MarketFeedMode = "live" | "delayed" | "unavailable";

export interface MarketFeedMetadata {
  mode: MarketFeedMode;
  sourceName: string;
  sourceUrl: string;
  lastUpdated: string | null;
  delayMinutes: number | null;
  marketStatus: "open" | "closed" | "unknown";
  noticeAr: string;
  noticeEn: string;
}

export interface MarketIndexData {
  id: string;
  code: "MASI" | "MASI 20" | "MASI ESG" | "MASI Mid & Small Cap";
  nameAr: string;
  nameFr: string;
  value: number | null;
  change: number | null;
  changePercent: number | null;
  volumeMad: number | null;
  status: MarketFeedMode;
  sourceUrl: string;
}

export interface ListedCompanyDirectoryItem {
  slug: string;
  ticker: string;
  name: string;
  nameAr: string;
  sector: string;
  sectorAr: string;
  isin?: string;
  latestPrice: number | null;
  changePercent: number | null;
  marketCapMad: number | null;
  officialUrl: string;
  exchangeUrl: string;
  overviewAr: string;
  overviewFr: string;
}

export interface SectorInfo {
  slug: string;
  name: string;
  nameAr: string;
  descriptionAr: string;
  companiesCount: number;
}

export const BOURSE_OFFICIAL_URL = "https://www.casablanca-bourse.com";

export const MARKET_FEED_METADATA: MarketFeedMetadata = {
  mode: "unavailable",
  sourceName: "Bourse de Casablanca (Official Feed)",
  sourceUrl: BOURSE_OFFICIAL_URL,
  lastUpdated: null,
  delayMinutes: null,
  marketStatus: "unknown",
  noticeAr:
    "بيانات السوق المباشرة غير متوفرة حالياً لعدم ربط واجهة برمجة تطبيقات رسمية مرخصة لبورصة الدار البيضاء. لا يتم عرض أي أسعار أو تغيرات مصطنعة.",
  noticeEn:
    "Live market feed is currently unavailable because no licensed Bourse de Casablanca API is connected. No synthetic prices or movements are displayed.",
};

export const CASABLANCA_INDICES: MarketIndexData[] = [
  {
    id: "masi",
    code: "MASI",
    nameAr: "مؤشر مازي العام",
    nameFr: "Moroccan All Shares Index",
    value: null,
    change: null,
    changePercent: null,
    volumeMad: null,
    status: "unavailable",
    sourceUrl: `${BOURSE_OFFICIAL_URL}/fr/live-market/indices/MASI`,
  },
  {
    id: "masi-20",
    code: "MASI 20",
    nameAr: "مؤشر مازي 20",
    nameFr: "MASI 20 (20 valeurs les plus liquides)",
    value: null,
    change: null,
    changePercent: null,
    volumeMad: null,
    status: "unavailable",
    sourceUrl: `${BOURSE_OFFICIAL_URL}/fr/live-market/indices/MASI20`,
  },
  {
    id: "masi-esg",
    code: "MASI ESG",
    nameAr: "مؤشر مازي للاستدامة",
    nameFr: "MASI ESG",
    value: null,
    change: null,
    changePercent: null,
    volumeMad: null,
    status: "unavailable",
    sourceUrl: `${BOURSE_OFFICIAL_URL}/fr/live-market/indices/MASIESG`,
  },
  {
    id: "masi-mid-small",
    code: "MASI Mid & Small Cap",
    nameAr: "مؤشر المقاولات المتوسطة والصغرى",
    nameFr: "MASI Mid & Small Cap",
    value: null,
    change: null,
    changePercent: null,
    volumeMad: null,
    status: "unavailable",
    sourceUrl: `${BOURSE_OFFICIAL_URL}/fr/live-market/indices/MASIMID`,
  },
];

export const CASABLANCA_SECTORS: SectorInfo[] = [
  {
    slug: "banks",
    name: "Banks",
    nameAr: "الأبناك",
    descriptionAr: "المؤسسات البنكية الكبرى المدرجة في بورصة الدار البيضاء.",
    companiesCount: 4,
  },
  {
    slug: "telecoms",
    name: "Telecommunications",
    nameAr: "الاتصالات",
    descriptionAr: "شركات الاتصالات والبنية التحتية الرقمية.",
    companiesCount: 1,
  },
  {
    slug: "technology",
    name: "Software & IT Services",
    nameAr: "التكنولوجيا والبرمجيات",
    descriptionAr: "شركات التكنولوجيا المالية، الأداء الإلكتروني والخدمات الرقمية.",
    companiesCount: 1,
  },
  {
    slug: "energy",
    name: "Utilities & Energy",
    nameAr: "الطاقة والكهرباء",
    descriptionAr: "إنتاج وتوزيع الكهرباء والطاقة.",
    companiesCount: 1,
  },
  {
    slug: "retail",
    name: "Food & Retail",
    nameAr: "التوزيع والتجارة",
    descriptionAr: "سلاسل التوزيع الكبرى والتجارة الحديثة.",
    companiesCount: 1,
  },
  {
    slug: "transport",
    name: "Transport & Logistics",
    nameAr: "النقل واللوجستيك",
    descriptionAr: "تسيير الموانئ والخدمات اللوجستية.",
    companiesCount: 1,
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    nameAr: "الصحة",
    descriptionAr: "المصحات الخاصة والخدمات الصحية.",
    companiesCount: 1,
  },
  {
    slug: "materials",
    name: "Construction & Materials",
    nameAr: "البناء ومواد البناء",
    descriptionAr: "صناعة الإسمنت ومواد البناء.",
    companiesCount: 1,
  },
];

export const CASABLANCA_COMPANIES: ListedCompanyDirectoryItem[] = [
  {
    slug: "attijariwafa-bank",
    ticker: "ATW",
    name: "Attijariwafa Bank",
    nameAr: "التجاري وفا بنك",
    sector: "Banks",
    sectorAr: "الأبناك",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.attijariwafabank.com",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/attijariwafa-bank`,
    overviewAr: "أكبر مجموعة بنكية ومالية في المغرب وإفريقيا، مدرجة في بورصة الدار البيضاء.",
    overviewFr: "Premier groupe bancaire et financier au Maroc.",
  },
  {
    slug: "banque-centrale-populaire",
    ticker: "BCP",
    name: "Banque Centrale Populaire",
    nameAr: "البنك الشعبي المركزي",
    sector: "Banks",
    sectorAr: "الأبناك",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.groupebcp.com",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/bcp`,
    overviewAr: "مجموعة بنكية مغربية رائدة في تمويل المقاولات والأفراد والخدمات الرقمية.",
    overviewFr: "Groupe bancaire coopératif majeur au Maroc.",
  },
  {
    slug: "bank-of-africa",
    ticker: "BOA",
    name: "Bank of Africa",
    nameAr: "بنك أوف أفريكا",
    sector: "Banks",
    sectorAr: "الأبناك",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.bankofafrica.ma",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/bank-of-africa`,
    overviewAr: "مجموعة بنكية دولية ذات حضور قوي في إفريقيا وأوروبا.",
    overviewFr: "Groupe bancaire panafricain coté à Casablanca.",
  },
  {
    slug: "cih-bank",
    ticker: "CIH",
    name: "CIH Bank",
    nameAr: "بنك القرض العقاري والسياحي",
    sector: "Banks",
    sectorAr: "الأبناك",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.cihbank.ma",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/cih-bank`,
    overviewAr: "بنك مغربي معروف بتوجهه الرقمي وخدماته الموجهة للشباب والمقاولات.",
    overviewFr: "Banque marocaine reconnue pour sa transformation digitale.",
  },
  {
    slug: "hps",
    ticker: "HPS",
    name: "HPS (Hightech Payment Systems)",
    nameAr: "إتش بي إس للأنظمة البنكية",
    sector: "Software & IT Services",
    sectorAr: "التكنولوجيا والبرمجيات",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.hps-worldwide.com",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/hps`,
    overviewAr: "شركة تكنولوجيا مالية مغربية رائدة عالمياً في حلول الأداء الإلكتروني (PowerCARD).",
    overviewFr: "Leader mondial des solutions de paiement électronique basé au Maroc.",
  },
  {
    slug: "maroc-telecom",
    ticker: "IAM",
    name: "Itissalat Al-Maghrib (Maroc Telecom)",
    nameAr: "اتصالات المغرب",
    sector: "Telecommunications",
    sectorAr: "الاتصالات",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.iam.ma",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/itissalat-al-maghrib`,
    overviewAr: "الفاعل التاريخي في قطاع الاتصالات بالمغرب وإفريقيا.",
    overviewFr: "Opérateur historique des télécommunications au Maroc.",
  },
  {
    slug: "taqa-morocco",
    ticker: "TQM",
    name: "Taqa Morocco",
    nameAr: "طاقة المغرب",
    sector: "Utilities & Energy",
    sectorAr: "الطاقة والكهرباء",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.taqamorocco.ma",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/taqa-morocco`,
    overviewAr: "أكبر منتج خاص للكهرباء في المغرب.",
    overviewFr: "Premier producteur indépendant d'électricité au Maroc.",
  },
  {
    slug: "label-vie",
    ticker: "LBV",
    name: "Label'Vie",
    nameAr: "لابيل في",
    sector: "Food & Retail",
    sectorAr: "التوزيع والتجارة",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.labelvie.ma",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/label-vie`,
    overviewAr: "مجموعة رائدة في التوزيع العصري بالمغرب (Carrefour, Atacadao).",
    overviewFr: "Acteur majeur de la grande distribution au Maroc.",
  },
  {
    slug: "marsa-maroc",
    ticker: "MSA",
    name: "Marsa Maroc",
    nameAr: "مرسى المغرب",
    sector: "Transport & Logistics",
    sectorAr: "النقل واللوجستيك",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.marsamaroc.co.ma",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/marsa-maroc`,
    overviewAr: "الفاعل الرئيسي في استغلال وتسيير المحطات المينائية بالمغرب.",
    overviewFr: "Opérateur portuaire national au Maroc.",
  },
  {
    slug: "akdital",
    ticker: "AKT",
    name: "Akdital",
    nameAr: "أكديطال",
    sector: "Healthcare",
    sectorAr: "الصحة",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.akdital.ma",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/akdital`,
    overviewAr: "أكبر شبكة مصحات خاصة في المغرب، مدرجة في بورصة الدار البيضاء.",
    overviewFr: "Premier groupe de santé privé coté à la Bourse de Casablanca.",
  },
  {
    slug: "lafargeholcim-maroc",
    ticker: "LHM",
    name: "LafargeHolcim Maroc",
    nameAr: "لافارج هولسيم المغرب",
    sector: "Construction & Materials",
    sectorAr: "البناء ومواد البناء",
    latestPrice: null,
    changePercent: null,
    marketCapMad: null,
    officialUrl: "https://www.lafargeholcim.ma",
    exchangeUrl: `${BOURSE_OFFICIAL_URL}/fr/emetteurs/lafargeholcim-maroc`,
    overviewAr: "رائد صناعة الإسمنت ومواد البناء في المغرب.",
    overviewFr: "Leader des matériaux de construction au Maroc.",
  },
];

export function getCompanyBySlug(slug: string): ListedCompanyDirectoryItem | undefined {
  return CASABLANCA_COMPANIES.find((c) => c.slug === slug);
}
