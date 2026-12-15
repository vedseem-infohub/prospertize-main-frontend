import { getSeoConfig } from "./seo";

export interface BreadcrumbEntry {
  name: string;
  path?: string;
}

export interface WebPageSchemaInput {
  path: string;
  name: string;
  description: string;
  pageType?:
    | "WebPage"
    | "CollectionPage"
    | "AboutPage"
    | "ContactPage"
    | "ProfilePage";
  breadcrumbs: BreadcrumbEntry[];
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  mainEntityId?: string;
  service?: {
    name: string;
    description: string;
  };
}

export interface ArticleSchemaInput {
  path: string;
  title: string;
  description: string;
  date: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  categories?: Array<{ label: string; href: string }>;
}

const OFFICIAL_LINKEDIN_URL = "https://www.linkedin.com/in/fnb-strategy-leader/";

function toAbsoluteUrl(siteUrl: string, path: string): string {
  if (!path || path === "/") return `${siteUrl}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized}`;
}

function toIsoDate(rawDate: string): string | undefined {
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().split("T")[0];
}

function buildBreadcrumbNode(
  siteUrl: string,
  pageUrl: string,
  entries: BreadcrumbEntry[]
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumblist`,
    itemListElement: entries.map((entry, idx) => {
      const itemUrl = entry.path ? toAbsoluteUrl(siteUrl, entry.path) : undefined;
      return {
        "@type": "ListItem",
        position: idx + 1,
        name: entry.name,
        ...(itemUrl ? { item: itemUrl } : {}),
      };
    }),
  };
}

/**
 * Global Schema.org graph linking ProsPertize business info, logo,
 * founders, official links, and website entity.
 */
export function buildSiteStructuredData(): Record<string, unknown> {
  const { siteUrl } = getSeoConfig();
  const orgId = `${siteUrl}/#organization`;
  const logoId = `${siteUrl}/#organizationLogo`;
  const websiteId = `${siteUrl}/#website`;
  const anasId = `${siteUrl}/mohammad-anas/#person`;
  const prabhakarId = `${siteUrl}/prabhakar/#person`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: "ProsPertize",
        alternateName:
          "Restaurant Operating Advisory & Franchise Systems | ProsPertize",
        description:
          "ProsPertize is a principal-led restaurant operating advisory firm working alongside founders, franchisors and independent franchisees to strengthen operating judgment, systems and execution.",
        url: `${siteUrl}/`,
        email: "care@prospertize.com",
        telephone: "+919899877866",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+919899877866",
          email: "care@prospertize.com",
          contactType: "customer service",
          url: `${siteUrl}/contact-us`,
        },
        logo: {
          "@type": "ImageObject",
          "@id": logoId,
          url: `${siteUrl}/logo.png`,
          width: 190,
          height: 87,
          caption: "ProsPertize Logo",
        },
        image: { "@id": logoId },
        founder: [{ "@id": anasId }, { "@id": prabhakarId }],
        sameAs: [OFFICIAL_LINKEDIN_URL],
      },
      {
        "@type": "Person",
        "@id": anasId,
        name: "Mohammad Anas",
        jobTitle: "Co-Founder & Strategic Advisor",
        description:
          "Mohammad Anas brings three decades of experience across frontline QSR operations, multi-unit leadership, restaurant launches, performance improvement and operating-system development. He works directly with founders and senior teams to connect operating judgment with practical execution.",
        url: `${siteUrl}/mohammad-anas`,
        image: {
          "@type": "ImageObject",
          url: `${siteUrl}/mohammad-anas.jpg`,
          width: 600,
          height: 600,
        },
        worksFor: { "@id": orgId },
        sameAs: [OFFICIAL_LINKEDIN_URL],
      },
      {
        "@type": "Person",
        "@id": prabhakarId,
        name: "Prabhakar",
        jobTitle: "Co-Founder & Operational Advisor",
        description:
          "Prabhakar brings an operating perspective across QSR, multiplex and high-volume service environments, connecting guest flow, commercial priorities, facilities and day-to-day execution.",
        url: `${siteUrl}/prabhakar`,
        image: {
          "@type": "ImageObject",
          url: `${siteUrl}/prabhakar.jpg`,
          width: 600,
          height: 600,
        },
        worksFor: { "@id": orgId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${siteUrl}/`,
        name: "ProsPertize",
        alternateName:
          "Restaurant Operating Advisory & Franchise Systems | ProsPertize",
        description:
          "ProsPertize works alongside restaurant founders, franchisors and independent franchisees to strengthen operating systems, execution and restaurant performance.",
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
    ],
  };
}

/** Builds WebPage + BreadcrumbList (and optional Service) JSON-LD linked to #website and #organization. */
export function buildWebPageSchema({
  path,
  name,
  description,
  pageType = "WebPage",
  breadcrumbs,
  image,
  imageWidth,
  imageHeight,
  mainEntityId,
  service,
}: WebPageSchemaInput): Record<string, unknown> {
  const { siteUrl } = getSeoConfig();
  const pageUrl = toAbsoluteUrl(siteUrl, path);
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const breadcrumbId = `${pageUrl}#breadcrumblist`;
  const serviceId = service ? `${pageUrl}#service` : undefined;
  const resolvedMainEntityId = mainEntityId
    ? mainEntityId.startsWith("http")
      ? mainEntityId
      : `${siteUrl}${mainEntityId}`
    : serviceId;

  const imageId = image ? `${pageUrl}#primaryimage` : undefined;
  const graph: Array<Record<string, unknown>> = [
    buildBreadcrumbNode(siteUrl, pageUrl, breadcrumbs),
    {
      "@type": pageType,
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name,
      description,
      inLanguage: "en",
      isPartOf: { "@id": websiteId },
      about: { "@id": orgId },
      breadcrumb: { "@id": breadcrumbId },
      ...(image && imageId
        ? {
            image: {
              "@type": "ImageObject",
              "@id": imageId,
              url: toAbsoluteUrl(siteUrl, image),
              ...(imageWidth ? { width: imageWidth } : {}),
              ...(imageHeight ? { height: imageHeight } : {}),
            },
            primaryImageOfPage: { "@id": imageId },
          }
        : {}),
      ...(resolvedMainEntityId
        ? { mainEntity: { "@id": resolvedMainEntityId } }
        : {}),
    },
  ];

  if (service && serviceId) {
    graph.push({
      "@type": "Service",
      "@id": serviceId,
      name: service.name,
      description: service.description,
      url: pageUrl,
      provider: { "@id": orgId },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** Builds Article + WebPage + BreadcrumbList JSON-LD with author, publisher, and category relationships. */
export function buildArticleSchema({
  path,
  title,
  description,
  date,
  image,
  imageWidth,
  imageHeight,
  categories = [],
}: ArticleSchemaInput): Record<string, unknown> {
  const { siteUrl } = getSeoConfig();
  const pageUrl = toAbsoluteUrl(siteUrl, path);
  const orgId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const webpageId = `${pageUrl}#webpage`;
  const articleId = `${pageUrl}#article`;
  const imageId = `${pageUrl}#mainImage`;
  const isoDate = toIsoDate(date);

  const internalCategory = categories.find((c) => c.href.startsWith("/"));
  const breadcrumbs: BreadcrumbEntry[] = [
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
    ...(internalCategory
      ? [{ name: internalCategory.label, path: internalCategory.href }]
      : []),
    { name: title, path },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbNode(siteUrl, pageUrl, breadcrumbs),
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        breadcrumb: { "@id": `${pageUrl}#breadcrumblist` },
        mainEntity: { "@id": articleId },
        image: {
          "@type": "ImageObject",
          "@id": imageId,
          url: toAbsoluteUrl(siteUrl, image),
          ...(imageWidth ? { width: imageWidth } : {}),
          ...(imageHeight ? { height: imageHeight } : {}),
        },
        primaryImageOfPage: { "@id": imageId },
        ...(isoDate ? { datePublished: isoDate } : {}),
      },
      {
        "@type": "Article",
        "@id": articleId,
        headline: title,
        description,
        url: pageUrl,
        inLanguage: "en",
        ...(isoDate ? { datePublished: isoDate } : {}),
        image: { "@id": imageId },
        author: { "@id": orgId },
        publisher: { "@id": orgId },
        isPartOf: { "@id": webpageId },
        mainEntityOfPage: { "@id": webpageId },
        ...(categories.length > 0
          ? { articleSection: categories.map((c) => c.label) }
          : {}),
      },
    ],
  };
}
