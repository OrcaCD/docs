import { defineDocs } from "fumadocs-mdx/macro";

// Kept apart from `source.ts` because the browser runs the whole module that
// `docsClient` is imported from, and `source.ts` pulls in server-only OpenAPI code.
export const docs = defineDocs({
	dir: "content/docs",
	docs: {
		lastModified: true,
		postprocess: {
			includeProcessedMarkdown: { output: "function" },
		},
	},
});

export const docsClient = docs.client();
