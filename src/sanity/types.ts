export type ArticleStatus = "draft" | "scheduled" | "published";
export type ContentLanguage = "ar-MA" | "fr" | "en";

export interface SanityImageAsset {
  _type?: "image";
  asset?: {
    _ref?: string;
    _id?: string;
    url?: string;
  };
  alt?: string;
  caption?: string;
  credit?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface Category {
  _id: string;
  name: string;
  nameAr?: string;
  slug: string;
  description: string;
  coverImage?: SanityImageAsset | string;
  coverImageAlt?: string;
  order?: number;
  seoTitle?: string;
  seoDescription?: string;
  articleCount?: number;
}

export interface AuthorSocialLinks {
  twitter?: string;
  linkedin?: string;
  instagram?: string;
  github?: string;
  website?: string;
}

export interface Author {
  _id: string;
  name: string;
  slug: string;
  profilePhoto?: SanityImageAsset | string;
  profilePhotoAlt?: string;
  position: string;
  bio: string;
  socialLinks?: AuthorSocialLinks;
  featuredAuthor?: boolean;
  articleCount?: number;
}

export interface Tag {
  _id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface SourceReference {
  _key?: string;
  label: string;
  publisher?: string;
  url?: string;
}

export interface PortableTextBlockItem {
  _key: string;
  _type: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: Array<{
    _key: string;
    _type: "span";
    text: string;
    marks?: string[];
  }>;
  markDefs?: Array<{
    _key: string;
    _type: string;
    href?: string;
    openInNewTab?: boolean;
  }>;
  // Custom blocks
  asset?: SanityImageAsset["asset"];
  alt?: string;
  caption?: string;
  credit?: string;
  tone?: "burgundy" | "cream" | "quote";
  title?: string;
  text?: string;
  attribution?: string;
  filename?: string;
  language?: string;
  code?: string;
  headers?: string[];
  rows?: Array<{ _key?: string; cells?: string[] }>;
  url?: string;
}

export interface ArticleSummary {
  _id: string;
  title: string;
  slug: string;
  subtitle?: string;
  excerpt: string;
  coverImage?: SanityImageAsset | string;
  imageAlt?: string;
  category?: Category;
  author?: Author;
  tags?: Tag[];
  language: ContentLanguage;
  publishedAt: string;
  updatedAt?: string;
  status: ArticleStatus;
  featured?: boolean;
  breakingNews?: boolean;
  trending?: boolean;
  editorsPick?: boolean;
  isExplainer?: boolean;
  readingTime: number;
  isDemo?: boolean;
}

export interface ArticleDetail extends ArticleSummary {
  body: PortableTextBlockItem[];
  sourceReferences?: SourceReference[];
  seoTitle?: string;
  seoDescription?: string;
  socialImage?: SanityImageAsset | string;
}

export interface SiteSettings {
  websiteName: string;
  websiteNameAr?: string;
  tagline: string;
  websiteDescription: string;
  logo?: SanityImageAsset | string;
  favicon?: SanityImageAsset | string;
  headerAnnouncement?: {
    enabled?: boolean;
    label?: string;
    text?: string;
    linkUrl?: string;
    linkLabel?: string;
  };
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
    github?: string;
  };
  contactEmail?: string;
  newsletterInfo?: {
    badge?: string;
    title?: string;
    description?: string;
    ctaLabel?: string;
    privacyNote?: string;
  };
  footerContent?: {
    aboutText?: string;
    editorialNote?: string;
    copyrightText?: string;
  };
  homepageSeo?: {
    title?: string;
    description?: string;
    ogImage?: SanityImageAsset | string;
  };
}

export interface CarouselSlide {
  _key?: string;
  image: SanityImageAsset;
  title?: string;
  description?: string;
}

export interface CarouselPost {
  _id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  caption?: string;
  category: string;
  coverImage: SanityImageAsset;
  slides: CarouselSlide[];
  slideCount?: number;
  author?: {
    name: string;
    slug: string;
  };
  tags?: string[];
  publishedAt?: string;
  status?: "published" | "draft";
  featured?: boolean;
}

export interface PaginatedArticlesResult {
  articles: ArticleSummary[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface CourseCategory {
  _id: string;
  title: string;
  titleAr?: string;
  slug: string;
  description?: string;
}

export interface LessonSummary {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  durationMinutes?: number;
  order?: number;
  status?: "published" | "draft";
}

export interface LessonDetail extends LessonSummary {
  contentBlocks?: unknown[];
}

export interface CourseModule {
  _id: string;
  title: string;
  description?: string;
  order?: number;
  lessons: LessonSummary[];
}

export interface CourseSummary {
  _id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  coverImage?: SanityImageAsset;
  category?: CourseCategory;
  difficulty?: "Beginner" | "Intermediate" | "Advanced";
  estimatedDuration?: string;
  featured?: boolean;
  moduleCount?: number;
  lessonCount?: number;
}

export interface CourseDetail extends CourseSummary {
  detailedDescription?: string;
  learningObjectives?: string[];
  prerequisites?: string[];
  instructor?: {
    name: string;
    slug: string;
  };
  modules: CourseModule[];
}
