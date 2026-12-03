import type { StructureResolver } from "sanity/structure";

const SINGLETON_TYPES = new Set(["siteSettings"]);

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Fintech Bdarija — غرفة التحرير")
    .items([
      S.listItem()
        .title("Site Settings / إعدادات الموقع")
        .id("siteSettings")
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Fintech Bdarija Settings"),
        ),
      S.divider(),
      S.listItem()
        .title("Social Media Posts")
        .schemaType("carouselPost")
        .child(S.documentTypeList("carouselPost").title("Carousel Posts | منشور متعدد الصور")),
      S.listItem()
        .title("FINTECH ACADEMY")
        .child(
          S.list()
            .title("Fintech Academy")
            .items([
              S.listItem()
                .title("Courses / الدورات")
                .schemaType("course")
                .child(S.documentTypeList("course").title("Courses")),
              S.listItem()
                .title("Modules / الوحدات")
                .schemaType("courseModule")
                .child(S.documentTypeList("courseModule").title("Modules")),
              S.listItem()
                .title("Lessons / الدروس")
                .schemaType("lesson")
                .child(S.documentTypeList("lesson").title("Lessons")),
              S.listItem()
                .title("Course Categories / التصنيفات")
                .schemaType("courseCategory")
                .child(S.documentTypeList("courseCategory").title("Course Categories")),
            ]),
        ),
      S.listItem()
        .title("Articles / المقالات")
        .child(
          S.list()
            .title("Editorial Pipeline")
            .items([
              S.listItem()
                .title("All Articles")
                .schemaType("article")
                .child(S.documentTypeList("article").title("All Articles")),
              S.listItem()
                .title("Published / منشورة")
                .schemaType("article")
                .child(
                  S.documentList()
                    .title("Published Articles")
                    .filter('_type == "article" && status == "published"'),
                ),
              S.listItem()
                .title("Drafts / مسودات")
                .schemaType("article")
                .child(
                  S.documentList()
                    .title("Drafts")
                    .filter('_type == "article" && status == "draft"'),
                ),
              S.listItem()
                .title("Scheduled / مجدولة")
                .schemaType("article")
                .child(
                  S.documentList()
                    .title("Scheduled Articles")
                    .filter('_type == "article" && status == "scheduled"'),
                ),
              S.divider(),
              S.listItem()
                .title("Featured & Breaking")
                .schemaType("article")
                .child(
                  S.documentList()
                    .title("Featured & Breaking Stories")
                    .filter(
                      '_type == "article" && (featured == true || breakingNews == true)',
                    ),
                ),
            ]),
        ),
      S.listItem()
        .title("Categories / التصنيفات")
        .schemaType("category")
        .child(
          S.documentTypeList("category")
            .title("Content Categories")
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.listItem()
        .title("Authors / الكتّاب")
        .schemaType("author")
        .child(S.documentTypeList("author").title("Editorial Authors")),
      S.listItem()
        .title("Tags / الوسوم")
        .schemaType("tag")
        .child(S.documentTypeList("tag").title("Tags")),
      S.divider(),
      S.listItem()
        .title("Newsletter Subscribers (Private)")
        .schemaType("newsletterSubscriber")
        .child(
          S.documentTypeList("newsletterSubscriber").title(
            "Subscribers (Server-Managed)",
          ),
        ),
      ...S.documentTypeListItems().filter(
        (item) =>
          ![
            "article",
            "carouselPost",
            "course",
            "courseModule",
            "lesson",
            "courseCategory",
            "category",
            "author",
            "tag",
            "newsletterSubscriber",
            ...SINGLETON_TYPES,
          ].includes(item.getId() || ""),
      ),
    ]);
