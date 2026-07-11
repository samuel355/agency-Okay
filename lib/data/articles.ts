import { prisma } from "@/lib/db/client";

export async function getPublishedArticles(options?: { category?: string; take?: number }) {
  return prisma.article.findMany({
    where: {
      status: "PUBLISHED",
      category: options?.category
    },
    orderBy: { publishedAt: "desc" },
    take: options?.take
  });
}

export async function getArticleCategories() {
  const articles = await prisma.article.findMany({
    where: { status: "PUBLISHED" },
    select: { category: true },
    distinct: ["category"]
  });
  return articles.map((article) => article.category);
}

export async function getArticleBySlug(slug: string) {
  return prisma.article.findUnique({ where: { slug } });
}

export async function getRelatedArticles(category: string, excludeSlug: string) {
  return prisma.article.findMany({
    where: { category, status: "PUBLISHED", slug: { not: excludeSlug } },
    orderBy: { publishedAt: "desc" },
    take: 3
  });
}

export async function getArticleSlugs() {
  const articles = await prisma.article.findMany({ where: { status: "PUBLISHED" }, select: { slug: true } });
  return articles.map((article) => article.slug);
}
