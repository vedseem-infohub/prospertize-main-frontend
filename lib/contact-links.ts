export const STAGE_OPTIONS = [
  "Concept / pre-opening",
  "Single operating outlet",
  "Multi-unit operator",
  "Franchisor / preparing to franchise",
  "Independent franchisee",
  "Other",
] as const;

export const SUPPORT_OPTIONS = [
  "Restaurant operating advisory",
  "Franchisor operating systems",
  "Independent franchisee support",
  "Not sure yet",
] as const;

export type StageOption = (typeof STAGE_OPTIONS)[number];
export type SupportOption = (typeof SUPPORT_OPTIONS)[number];

const STAGE_ALIASES: Record<string, StageOption> = {
  franchisor: "Franchisor / preparing to franchise",
  franchisee: "Independent franchisee",
  "independent-franchisee": "Independent franchisee",
};

const SUPPORT_ALIASES: Record<string, SupportOption> = {
  advisory: "Restaurant operating advisory",
  "restaurant-operating-advisory": "Restaurant operating advisory",
  franchisor: "Franchisor operating systems",
  "franchisor-operating-systems": "Franchisor operating systems",
  franchisee: "Independent franchisee support",
  "independent-franchisee-support": "Independent franchisee support",
};

export function resolveStageParam(raw: string | null): StageOption | "" {
  const value = raw?.trim();
  if (!value) return "";
  const lower = value.toLowerCase();
  const exact = STAGE_OPTIONS.find((opt) => opt.toLowerCase() === lower);
  if (exact) return exact;
  return STAGE_ALIASES[lower] ?? "";
}

export function resolveSupportParam(raw: string | null): SupportOption | "" {
  const value = raw?.trim();
  if (!value) return "";
  const lower = value.toLowerCase();
  const exact = SUPPORT_OPTIONS.find((opt) => opt.toLowerCase() === lower);
  if (exact) return exact;
  return SUPPORT_ALIASES[lower] ?? "";
}

export interface ContactLinkOptions {
  stage?: StageOption;
  support?: SupportOption;
  service?: string;
}

/** Builds a /contact-us URL that pre-populates ContactForm without guessing stage. */
export function buildContactHref({
  stage,
  support,
  service,
}: ContactLinkOptions): string {
  const params = new URLSearchParams();
  if (stage) params.set("stage", stage);
  if (support) params.set("support", support);
  if (service?.trim()) params.set("service", service.trim());
  const query = params.toString();
  return query ? `/contact-us?${query}` : "/contact-us";
}
