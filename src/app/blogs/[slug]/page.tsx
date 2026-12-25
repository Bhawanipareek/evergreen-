import { BLOG_POSTS } from "@/data/sitePages";
import BlogArticleClient from "./BlogArticleClient";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BlogArticleClient slug={slug} />;
}
