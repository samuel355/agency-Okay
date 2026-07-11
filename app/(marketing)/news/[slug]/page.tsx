import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Calendar, User } from "lucide-react";
import { getArticleBySlug, getArticleSlugs, getRelatedArticles } from "@/lib/data/articles";
import { Container, Section } from "@/components/ui/Container";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.seoTitle ?? article.title,
    description: article.seoDescription ?? article.excerpt,
    alternates: { canonical: `/news/${article.slug}` },
    openGraph: { images: [article.coverImage] }
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article || article.status !== "PUBLISHED") notFound();

  const related = await getRelatedArticles(article.category, article.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage,
    datePublished: article.publishedAt?.toISOString(),
    author: { "@type": "Person", name: article.authorName }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Section className="!pt-36">
        <Container className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-muted">
            <Link href="/news" className="hover:text-brand-600">Insights</Link>
            <span>/</span>
            <span className="text-navy-950">{article.title}</span>
          </nav>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600">{article.category}</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-navy-950 md:text-4xl">{article.title}</h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-slate-muted">
            <span className="flex items-center gap-1.5">
              <User size={15} /> {article.authorName}
            </span>
            {article.publishedAt ? (
              <span className="flex items-center gap-1.5">
                <Calendar size={15} /> {formatDate(article.publishedAt)}
              </span>
            ) : null}
          </div>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl">
            <Image src={article.coverImage} alt={article.title} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
          </div>

          <div className="prose prose-slate mt-8 max-w-none">
            {article.content.split("\n\n").map((paragraph, index) => (
              <p key={index} className="mb-5 leading-relaxed text-slate-muted">
                {paragraph}
              </p>
            ))}
          </div>

          {article.tags.length > 0 ? (
            <div className="mt-8 flex flex-wrap gap-2 border-t border-ice-100 pt-6">
              {article.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-ice-100 px-3 py-1.5 text-xs font-semibold text-brand-700">
                  #{tag}
                </span>
              ))}
            </div>
          ) : null}
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section className="bg-ice-50/60">
          <Container>
            <h2 className="mb-6 font-serif text-2xl font-semibold text-navy-950">Related Articles</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/news/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-ice-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,76,129,0.12)]"
                >
                  <div className="relative aspect-[16/10]">
                    <Image src={item.coverImage} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <h3 className="line-clamp-2 font-semibold text-navy-950">{item.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
