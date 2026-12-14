import { expect, getSitemapPaths, test } from "./fixtures";

test("llms.txt lists the docs", async ({ request }) => {
	const response = await request.get("/llms.txt");

	expect(response.ok()).toBe(true);
	expect(await response.text()).toContain("/docs/setup/installation");
});

test("llms-full.txt contains the page contents", async ({ request }) => {
	const response = await request.get("/llms-full.txt");

	expect(response.ok()).toBe(true);
	expect(await response.text()).toContain("# Installation (/docs/setup/installation)");
});

test("exports an API operation with its parameters and response schema", async ({ request }) => {
	const path = "/docs/api-reference/applications/deploy-application";
	const response = await request.get(`/llms.mdx${path}/content.md`);

	expect(response.ok()).toBe(true);
	const markdown = await response.text();
	expect(markdown).toContain(`# Deploy an application (${path})`);
	expect(markdown).toContain("POST /applications/{id}/deploy");
	expect(markdown).toContain(
		"Deploys the current Compose file and any selected additional files again.",
	);
	expect(markdown).toContain('"in": "path"');
	expect(markdown).toContain('"#/components/schemas/MessageOutputBody": {');
	expect(markdown).not.toContain("<OpenAPIPage");

	const full = await request.get("/llms-full.txt");
	expect(await full.text()).toContain(markdown);
});

test("every docs page has a markdown version", async ({ request }) => {
	const docsPaths = (await getSitemapPaths(request)).filter((path) => path.startsWith("/docs"));

	for (const path of docsPaths) {
		const response = await request.get(`/llms.mdx${path}/content.md`);
		expect.soft(response.status(), path).toBe(200);
	}
});

test("sitemap lists the home page and docs", async ({ request }) => {
	const paths = await getSitemapPaths(request);

	expect(paths).toContain("/");
	expect(paths).toContain("/docs");
	expect(paths).toContain("/docs/setup/installation");
});
