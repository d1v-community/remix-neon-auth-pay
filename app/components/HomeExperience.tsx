import { Link } from "@remix-run/react";
import { SITE_CONFIG } from "~/constants/site";
import { getSiteThemeClasses } from "~/constants/site-theme";
import type { AppHeaderUser } from "~/components/AppHeader";
import type { TemplateSnapshot } from "~/services/template-data.server";

const INDUSTRY_IMAGES: Record<string, { src: string; alt: string }> = {
  ai: {
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85",
    alt: "A person working at a computer",
  },
  business: {
    src: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=85",
    alt: "A team planning work together",
  },
  commerce: {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85",
    alt: "Analytics displayed on a screen",
  },
  creator: {
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=85",
    alt: "Friends gathered in conversation",
  },
  education: {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=85",
    alt: "Students collaborating around a desk",
  },
  local: {
    src: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1600&q=85",
    alt: "A calm healthcare consultation room",
  },
};

function getPreviewRows(snapshot?: TemplateSnapshot | null) {
  return (snapshot?.sections ?? []).slice(0, 3).map((section) => ({
    label: section.title,
    value: `${section.total} ${section.totalLabel}`,
    detail: section.items[0]?.title ?? section.key,
  }));
}

export function HomeExperience({
  snapshot,
  user,
}: {
  snapshot?: TemplateSnapshot | null;
  user?: AppHeaderUser;
}) {
  const theme = getSiteThemeClasses(SITE_CONFIG.theme.family);
  const image = INDUSTRY_IMAGES[SITE_CONFIG.theme.family] ?? INDUSTRY_IMAGES.business;
  const previewRows = getPreviewRows(snapshot);
  const benefits = SITE_CONFIG.templateSurface.bullets.slice(0, 3);
  const status = user ? "Member workspace" : "Product overview";

  return (
    <div data-template={SITE_CONFIG.templateSurface.templateId} className={theme.heroShell}>
      <section className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl lg:grid-cols-2">
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${theme.subEyebrow}`}>
            {SITE_CONFIG.home.badge}
          </p>
          <h1 className={`mt-5 max-w-xl text-4xl font-semibold leading-tight sm:text-5xl ${theme.emphasis}`}>
            {SITE_CONFIG.home.headline}
          </h1>
          <p className={`mt-5 max-w-lg text-base leading-7 ${theme.body}`}>
            {SITE_CONFIG.home.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={SITE_CONFIG.home.primaryCtaHref} className={`inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition ${theme.primaryButton}`}>
              {SITE_CONFIG.home.primaryCtaLabel}
            </Link>
            <Link to={SITE_CONFIG.home.secondaryCtaHref} className={`inline-flex items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition ${theme.secondaryButton}`}>
              {SITE_CONFIG.home.secondaryCtaLabel}
            </Link>
          </div>
          <p className={`mt-10 text-sm ${theme.body}`}>{SITE_CONFIG.siteDescription}</p>
        </div>

        <div className="relative min-h-[23rem] lg:min-h-0">
          <img src={image.src} alt={image.alt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-x-5 bottom-5 border border-white/60 bg-white/90 p-5 text-slate-900 backdrop-blur-sm dark:border-white/20 dark:bg-slate-950/85 dark:text-white sm:inset-x-8 sm:bottom-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-60">{status}</p>
            <p className="mt-2 text-lg font-semibold">{SITE_CONFIG.templateSurface.headline}</p>
            <p className="mt-2 text-sm leading-6 opacity-75">{SITE_CONFIG.templateSurface.description}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-current/10">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
          <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${theme.subEyebrow}`}>What it gives you</p>
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {benefits.map((benefit, index) => (
              <article key={benefit} className="border-t border-current/20 pt-4">
                <p className={`text-sm font-semibold ${theme.subEyebrow}`}>0{index + 1}</p>
                <p className={`mt-4 text-lg font-semibold leading-7 ${theme.emphasis}`}>{benefit}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {previewRows.length ? (
        <section className="border-t border-current/10 bg-white/45 dark:bg-black/10">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:px-10">
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${theme.subEyebrow}`}>Inside the product</p>
              <h2 className={`mt-4 text-3xl font-semibold ${theme.emphasis}`}>{snapshot?.title ?? SITE_CONFIG.templateSurface.headline}</h2>
              <p className={`mt-4 max-w-md text-sm leading-6 ${theme.body}`}>{snapshot?.description ?? SITE_CONFIG.templateSurface.description}</p>
            </div>
            <div className="divide-y divide-current/15 border-y border-current/15">
              {previewRows.map((row) => (
                <div key={row.label} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className={`font-semibold ${theme.emphasis}`}>{row.label}</p>
                    <p className={`mt-1 text-sm ${theme.body}`}>{row.detail}</p>
                  </div>
                  <p className={`text-sm font-semibold ${theme.subEyebrow}`}>{row.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
