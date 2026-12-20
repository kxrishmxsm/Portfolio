export const site = {
  name: "Karishma S M",
  title: "Karishma S M | Software Engineer · AI & Agentic Systems",
  description: "Karishma S M builds AI applications, agentic workflows, and backend microservices. Explore her engineering portfolio, interactive prompt lab, and project case studies.",
  linkedIn: "https://www.linkedin.com/in/karishma-s-m-bbaa47243",
  resume: "/Karishma_SM_Resume_SDE_AI.pdf",
};

export function parseSiteUrl(configured?: string, vercel?: string): URL | undefined {
  const raw = configured?.trim() || (vercel ? `https://${vercel}` : undefined);
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) return undefined;
    return url;
  } catch {
    return undefined;
  }
}

export const siteUrl = parseSiteUrl(process.env.PORTFOLIO_SITE_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL);
