import type { APIRoute } from "astro";

// Every page in this folder is listed, except the 404 page and "_" (unpublished) files.
const pages = Object.keys(import.meta.glob(["./**/*.{astro,mdx}", "!./**/_*", "!./404.astro"]));

export const GET: APIRoute = ({ site }) => {
	const urls = pages
		.map((file) => file.replace(/^\.\//, "").replace(/\.(astro|mdx)$/, "").replace(/(^|\/)index$/, ""))
		.map((path) => new URL(path ? `${path}/` : "", site).href)
		.sort()
		.map((url) => `\t<url><loc>${url}</loc></url>`)
		.join("\n");

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { "Content-Type": "application/xml" } },
	);
};
