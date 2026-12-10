import { defineConfig } from 'oxfmt';

export default defineConfig({
	singleQuote: true,
	useTabs: true,
	printWidth: 100,
	ignorePatterns: [
		'dist/**',
		'.astro/**',
		'node_modules/**',
		'bun.lock',
		'tools/oxlint/anti-slop/**',
	],
});
