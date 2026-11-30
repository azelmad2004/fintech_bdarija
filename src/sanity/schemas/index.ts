import { type SchemaTypeDefinition } from "sanity";
import { articleType } from "./article";
import { authorType } from "./author";
import { categoryType } from "./category";
import { tagType } from "./tag";
import { siteSettingsType } from "./siteSettings";
import { newsletterSubscriberType } from "./newsletterSubscriber";

export const schemaTypes: SchemaTypeDefinition[] = [
  articleType,
  categoryType,
  authorType,
  tagType,
  siteSettingsType,
  newsletterSubscriberType,
];
