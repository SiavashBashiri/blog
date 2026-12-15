import { Post, posts } from "#site/content";

export default function BlogPage() {
  const sorted = [...posts].sort(
    (a: Post, b: Post) => +new Date(b.date) - +new Date(a.date),
  );
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Blog</h1>
      <ul className="space-y-6">
        {sorted.map((p: Post) => (
          <li key={p.slug}>
            <a
              href={`/blog/${p.slug}`}
              className="text-xl font-semibold hover:underline"
            >
              {p.title}
            </a>
            <p className="text-sm text-gray-500">
              {new Date(p.date).toDateString()} · {p.tags.join(", ")}
            </p>
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
