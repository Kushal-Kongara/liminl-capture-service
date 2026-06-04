const KNOWN_COMPANIES: Record<string, string> = {
  nvidia: "nvidia.com",
  stripe: "stripe.com",
  google: "google.com",
  alphabet: "google.com",
  meta: "meta.com",
  facebook: "meta.com",
  apple: "apple.com",
  amazon: "amazon.com",
  microsoft: "microsoft.com",
  openai: "openai.com",
  linkedin: "linkedin.com",
  twitter: "x.com",
  x: "x.com",
  netflix: "netflix.com",
  uber: "uber.com",
  airbnb: "airbnb.com",
  salesforce: "salesforce.com",
  adobe: "adobe.com",
  oracle: "oracle.com",
  ibm: "ibm.com",
  intel: "intel.com",
  amd: "amd.com",
  tesla: "tesla.com",
  spacex: "spacex.com",
  coinbase: "coinbase.com",
  shopify: "shopify.com",
  slack: "slack.com",
  notion: "notion.so",
  figma: "figma.com",
  vercel: "vercel.com",
};

function normalizeKey(name: string): string {
  return name.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}

function normalizeLabel(label: string): string {
  return label.trim().toLowerCase();
}

export function companyNameToDomain(label: string): string | null {
  const key = normalizeKey(label);
  if (KNOWN_COMPANIES[key]) return KNOWN_COMPANIES[key];

  const cleaned = label.trim().toLowerCase();
  if (!cleaned || cleaned === "user") return null;

  const slug = cleaned.replace(/[^a-z0-9]/g, "");
  if (slug.length < 2) return null;

  return `${slug}.com`;
}

/** Google favicon first (more reliable), then Clearbit. */
export function resolveLogoSources(label: string): [string, string] | null {
  const domain = companyNameToDomain(label);
  if (!domain) return null;
  return [
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
    `https://logo.clearbit.com/${domain}`,
  ];
}

/** @deprecated Use resolveLogoSources */
export function getCompanyLogoUrl(label: string): string | null {
  return resolveLogoSources(label)?.[0] ?? null;
}

/** @deprecated Use resolveLogoSources */
export function getCompanyLogoFallbackUrl(label: string): string | null {
  return resolveLogoSources(label)?.[1] ?? null;
}

export function getCompanyInitials(label: string): string {
  return label
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 2) || "?";
}

/** Short label for inside the circle when logo fails (company name, not initials). */
export function getCompanyFallbackText(label: string): string {
  const trimmed = label.trim();
  if (trimmed.length <= 10) return trimmed;
  return trimmed.slice(0, 9) + "…";
}

export function inferCompanyLabels(
  edges: Array<{ from: string; to: string; type: string }>
): Set<string> {
  const companies = new Set<string>();
  for (const edge of edges) {
    if (edge.type.toLowerCase().replace(/\s+/g, "_") === "works_at") {
      companies.add(normalizeLabel(edge.to));
    }
  }
  return companies;
}

export function buildCompanyLabelSet(
  edges: Array<{ from: string; to: string; type: string }>,
  extraLabels: string[] = []
): Set<string> {
  const set = inferCompanyLabels(edges);
  for (const label of extraLabels) {
    if (label.trim()) set.add(normalizeLabel(label));
  }
  return set;
}

export function isCompanyNode(
  type: string,
  label: string,
  companyLabels?: Set<string>
): boolean {
  if (type.toLowerCase() === "company") return true;
  const key = normalizeLabel(label);
  if (companyLabels?.has(key)) return true;
  if (normalizeKey(label) in KNOWN_COMPANIES) return true;
  return false;
}
