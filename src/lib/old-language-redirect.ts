import type { APIRoute } from 'astro';

/**
 * The site was bilingual under /id/ and /en/ until 2026-12-14 and is now Indonesian only at the root.
 * An old address, with or without its trailing slash, answers with a permanent redirect to the same page.
 */
export const redirectToRoot: APIRoute = ({ params, redirect }) => redirect(params.path ? `/${params.path}/` : '/', 301);
