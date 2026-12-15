import { Post, posts } from "#site/content";
import { notFound } from "next/navigation";
import { MDXContent } from "../../../components/mdx-content";

export function generateStaticParams() {
  return posts.map((p: Post) => ({ slug: p.slug }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p: Post) => p.slug === slug);
  if (!post) notFound();
  return (
    <article className="prose dark:prose-invert mx-auto max-w-2xl p-10">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="text-gray-500">{new Date(post.date).toDateString()}</p>
      <MDXContent code={post.body} />
    </article>
  );
}
