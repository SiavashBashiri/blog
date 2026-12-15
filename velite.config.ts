import { defineConfig, defineCollection, s } from "velite";
import rehypePrettyCode from "rehype-pretty-code";

const posts = defineCollection({
  name: "Post",
  pattern: "posts/**/*.mdx",
  schema: s.object({
    title: s.string(),
    date: s.isodate(),
    description: s.string(),
    tags: s.array(s.string()).default([]),
    slug: s.path().transform((p) => p.replace("posts/", "")),
    body: s.mdx(),
  }),
});

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    clean: true,
  },
  collections: { posts },
  mdx: { rehypePlugins: [[rehypePrettyCode, { theme: "github-dark" }]] },
});
