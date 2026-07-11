import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedArticles } from "@/lib/data/articles";
import { Container, Section } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Insights & News",
  description: "Market reports, guides, and news on real estate, land, and investment across Ghana.",
  alternates: { canonical: "/news" }
};

export default async function NewsPage() {
  const articles = await getPublishedArticles();

  return (
    <>
      <section className="relative flex min-h-[46vh] items-end overflow-hidden pb-14 pt-36">
        <Image
          src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1800&q=85"
          alt="Business analytics and market research"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-brand-700/55 to-sky-500/15" />
        <Container className="relative z-10">
          <Eyebrow className="border border-sky-400/30 bg-white/10 text-sky-300">Insights</Eyebrow>
          <h1 className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-white md:text-5xl">
            Market intelligence for confident decisions.
          </h1>
        </Container>
      </section>

      <Section>
        <Container>
          {articles.length === 0 ? (
            <EmptyState title="No articles published yet" description="Check back soon for market reports and guides." />
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/news/${article.slug}`}
                  className="group overflow-hidden rounded-3xl border border-ice-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(15,76,129,0.14)]"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={article.coverImage}
                      alt={article.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-wide text-brand-600">{article.category}</p>
                    <h2 className="mt-2 line-clamp-2 font-serif text-lg font-semibold text-navy-950">{article.title}</h2>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-muted">{article.excerpt}</p>
                    <p className="mt-3 text-xs text-slate-muted">{article.publishedAt ? formatDate(article.publishedAt) : null}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
