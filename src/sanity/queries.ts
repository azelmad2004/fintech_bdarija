import { groq } from "next-sanity";

/**
 * Only articles with status == "published", OR scheduled articles whose publishedAt <= now().
 * Drafts are NEVER returned unless the server explicitly enables Draft Mode preview.
 */
export const PUBLIC_ARTICLE_FILTER = `
  _type == "article" &&
  defined(slug.current) &&
  (
    status == "published" ||
    (status == "scheduled" && defined(publishedAt) && publishedAt <= now())
  )
`;

export const ARTICLE_CARD_FIELDS = `
  _id,
  title,
  "slug": slug.current,
  subtitle,
  excerpt,
  coverImage {
    ...,
    asset->{
      _id,
      url
    }
  },
  imageAlt,
  "language": coalesce(language, "ar-MA"),
  publishedAt,
  updatedAt,
  status,
  featured,
  breakingNews,
  trending,
  editorsPick,
  isExplainer,
  "readingTime": coalesce(readingTime, round(length(pt::text(body)) / 850) + 1),
  category->{
    _id,
    name,
    nameAr,
    "slug": slug.current,
    description,
    order
  },
  author->{
    _id,
    name,
    "slug": slug.current,
    position,
    bio,
    featuredAuthor,
    profilePhoto {
      ...,
      asset->{
        _id,
        url
      }
    },
    "profilePhotoAlt": profilePhoto.alt,
    socialLinks
  },
  tags[]->{
    _id,
    name,
    "slug": slug.current
  }
`;

export const ARTICLE_DETAIL_FIELDS = `
  ${ARTICLE_CARD_FIELDS},
  body[]{
    ...,
    _type == "image" => {
      ...,
      asset->{
        _id,
        url
      }
    }
  },
  sourceReferences,
  seoTitle,
  seoDescription,
  socialImage {
    ...,
    asset->{
      _id,
      url
    }
  }
`;

export const SITE_SETTINGS_QUERY = groq`
  *[_type == "siteSettings"][0] {
    websiteName,
    websiteNameAr,
    tagline,
    websiteDescription,
    logo { ..., asset->{ _id, url } },
    favicon { ..., asset->{ _id, url } },
    headerAnnouncement,
    socialLinks,
    contactEmail,
    newsletterInfo,
    footerContent,
    homepageSeo {
      title,
      description,
      ogImage { ..., asset->{ _id, url } }
    }
  }
`;

export const ALL_CATEGORIES_QUERY = groq`
  *[_type == "category" && defined(slug.current)] | order(coalesce(order, 999) asc, name asc) {
    _id,
    name,
    nameAr,
    "slug": slug.current,
    description,
    coverImage { ..., asset->{ _id, url } },
    "coverImageAlt": coverImage.alt,
    order,
    seoTitle,
    seoDescription,
    "articleCount": count(*[${PUBLIC_ARTICLE_FILTER} && references(^._id)])
  }
`;

export const CATEGORY_BY_SLUG_QUERY = groq`
  *[_type == "category" && slug.current == $slug][0] {
    _id,
    name,
    nameAr,
    "slug": slug.current,
    description,
    coverImage { ..., asset->{ _id, url } },
    "coverImageAlt": coverImage.alt,
    order,
    seoTitle,
    seoDescription,
    "articleCount": count(*[${PUBLIC_ARTICLE_FILTER} && references(^._id)])
  }
`;

export const LATEST_ARTICLES_QUERY = groq`
  *[${PUBLIC_ARTICLE_FILTER}] | order(publishedAt desc)[0...$limit] {
    ${ARTICLE_CARD_FIELDS}
  }
`;

export const FEATURED_ARTICLES_QUERY = groq`
  *[${PUBLIC_ARTICLE_FILTER} && featured == true] | order(publishedAt desc)[0...$limit] {
    ${ARTICLE_CARD_FIELDS}
  }
`;

export const TRENDING_ARTICLES_QUERY = groq`
  *[${PUBLIC_ARTICLE_FILTER} && trending == true] | order(publishedAt desc)[0...$limit] {
    ${ARTICLE_CARD_FIELDS}
  }
`;

export const BREAKING_ARTICLES_QUERY = groq`
  *[${PUBLIC_ARTICLE_FILTER} && breakingNews == true] | order(publishedAt desc)[0...$limit] {
    ${ARTICLE_CARD_FIELDS}
  }
`;

export const EDITORS_PICK_ARTICLES_QUERY = groq`
  *[${PUBLIC_ARTICLE_FILTER} && editorsPick == true] | order(publishedAt desc)[0...$limit] {
    ${ARTICLE_CARD_FIELDS}
  }
`;

export const EXPLAINER_ARTICLES_QUERY = groq`
  *[${PUBLIC_ARTICLE_FILTER} && isExplainer == true] | order(publishedAt desc)[0...$limit] {
    ${ARTICLE_CARD_FIELDS}
  }
`;

export const ARTICLE_BY_SLUG_PUBLIC_QUERY = groq`
  *[${PUBLIC_ARTICLE_FILTER} && slug.current == $slug][0] {
    ${ARTICLE_DETAIL_FIELDS}
  }
`;

export const ARTICLE_BY_SLUG_PREVIEW_QUERY = groq`
  *[_type == "article" && slug.current == $slug][0] {
    ${ARTICLE_DETAIL_FIELDS}
  }
`;

export const ARTICLES_BY_CATEGORY_QUERY = groq`
  *[${PUBLIC_ARTICLE_FILTER} && category->slug.current == $categorySlug] | order(publishedAt desc)[0...$limit] {
    ${ARTICLE_CARD_FIELDS}
  }
`;

export const RELATED_ARTICLES_QUERY = groq`
  *[
    ${PUBLIC_ARTICLE_FILTER} &&
    slug.current != $slug &&
    (category->slug.current == $categorySlug || count((tags[]->slug.current)[@ in $tagSlugs]) > 0)
  ] | order(publishedAt desc)[0...$limit] {
    ${ARTICLE_CARD_FIELDS}
  }
`;

export const ADJACENT_ARTICLES_QUERY = groq`{
  "previous": *[${PUBLIC_ARTICLE_FILTER} && publishedAt < $publishedAt] | order(publishedAt desc)[0] {
    title,
    "slug": slug.current,
    category->{ name, nameAr, "slug": slug.current }
  },
  "next": *[${PUBLIC_ARTICLE_FILTER} && publishedAt > $publishedAt] | order(publishedAt asc)[0] {
    title,
    "slug": slug.current,
    category->{ name, nameAr, "slug": slug.current }
  }
}`;

export const ALL_AUTHORS_QUERY = groq`
  *[_type == "author" && defined(slug.current)] | order(featuredAuthor desc, name asc) {
    _id,
    name,
    "slug": slug.current,
    position,
    bio,
    featuredAuthor,
    profilePhoto { ..., asset->{ _id, url } },
    "profilePhotoAlt": profilePhoto.alt,
    socialLinks,
    "articleCount": count(*[${PUBLIC_ARTICLE_FILTER} && references(^._id)])
  }
`;

export const AUTHOR_BY_SLUG_QUERY = groq`
  *[_type == "author" && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    position,
    bio,
    featuredAuthor,
    profilePhoto { ..., asset->{ _id, url } },
    "profilePhotoAlt": profilePhoto.alt,
    socialLinks,
    "articles": *[${PUBLIC_ARTICLE_FILTER} && references(^._id)] | order(publishedAt desc) {
      ${ARTICLE_CARD_FIELDS}
    }
  }
`;

export const SEARCH_ARTICLES_QUERY = groq`
  *[
    ${PUBLIC_ARTICLE_FILTER} &&
    (
      title match $term ||
      subtitle match $term ||
      excerpt match $term ||
      pt::text(body) match $term ||
      category->name match $term ||
      category->nameAr match $term ||
      count((tags[]->name)[@ match $term]) > 0
    )
  ] | order(publishedAt desc)[0...$limit] {
    ${ARTICLE_CARD_FIELDS}
  }
`;

export const SITEMAP_DATA_QUERY = groq`{
  "articles": *[${PUBLIC_ARTICLE_FILTER}] | order(publishedAt desc) {
    "slug": slug.current,
    publishedAt,
    updatedAt
  },
  "categories": *[_type == "category" && defined(slug.current)] {
    "slug": slug.current
  },
  "authors": *[_type == "author" && defined(slug.current)] {
    "slug": slug.current
  }
}`;

export const CAROUSEL_POSTS_QUERY = `
  *[_type == "carouselPost" && status == "published"] | order(publishedAt desc) [0...$limit] {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    caption,
    category,
    coverImage,
    "slideCount": count(slides),
    author->{name, "slug": slug.current},
    tags,
    publishedAt,
    status,
    featured
  }
`;

export const CAROUSEL_POST_BY_SLUG_QUERY = `
  *[_type == "carouselPost" && slug.current == $slug && status == "published"][0] {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    caption,
    category,
    coverImage,
    slides[]{
      _key,
      image,
      title,
      description
    },
    "slideCount": count(slides),
    author->{name, "slug": slug.current},
    tags,
    publishedAt,
    status,
    featured
  }
`;

export const ACADEMY_CATEGORIES_QUERY = `
  *[_type == "courseCategory"] | order(order asc, title asc) {
    _id,
    title,
    titleAr,
    "slug": slug.current,
    description
  }
`;

export const ACADEMY_COURSES_QUERY = `
  *[_type == "course" && status == "published"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    coverImage,
    category->{_id, title, titleAr, "slug": slug.current},
    difficulty,
    estimatedDuration,
    featured,
    "moduleCount": count(modules),
    "lessonCount": count(modules[]->lessons[])
  }
`;

export const ACADEMY_COURSE_BY_SLUG_QUERY = `
  *[_type == "course" && slug.current == $slug && status == "published"][0] {
    _id,
    title,
    "slug": slug.current,
    shortDescription,
    detailedDescription,
    coverImage,
    category->{_id, title, titleAr, "slug": slug.current},
    difficulty,
    estimatedDuration,
    learningObjectives,
    prerequisites,
    instructor->{name, "slug": slug.current},
    featured,
    modules[]->{
      _id,
      title,
      description,
      order,
      lessons[]->{
        _id,
        title,
        "slug": slug.current,
        description,
        durationMinutes,
        order,
        status
      }
    }
  }
`;

export const ACADEMY_LESSON_BY_SLUG_QUERY = `
  *[_type == "lesson" && slug.current == $slug && status == "published"][0] {
    _id,
    title,
    "slug": slug.current,
    description,
    durationMinutes,
    order,
    status,
    contentBlocks
  }
`;
