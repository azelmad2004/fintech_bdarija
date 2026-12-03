import { type SchemaTypeDefinition } from "sanity";
import { articleType } from "./article";
import { authorType } from "./author";
import { categoryType } from "./category";
import { tagType } from "./tag";
import { siteSettingsType } from "./siteSettings";
import { newsletterSubscriberType } from "./newsletterSubscriber";
import { companySchema } from "./company";
import { marketReportSchema } from "./marketReport";
import { interviewSchema } from "./interview";
import { newsletterSchema } from "./newsletter";
import { featuredStorySchema } from "./featuredStory";
import { carouselPostSchema } from "./carouselPost";
import { courseCategorySchema } from "./courseCategory";
import { courseSchema } from "./course";
import { courseModuleSchema } from "./courseModule";
import { lessonSchema } from "./lesson";

export const schemaTypes: SchemaTypeDefinition[] = [
  articleType,
  carouselPostSchema,
  courseCategorySchema,
  courseSchema,
  courseModuleSchema,
  lessonSchema,
  categoryType,
  authorType,
  tagType,
  companySchema,
  marketReportSchema,
  interviewSchema,
  newsletterSchema,
  featuredStorySchema,
  siteSettingsType,
  newsletterSubscriberType,
];
