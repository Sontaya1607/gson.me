// @ts-check
import icon from 'astro-icon';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://gson.me',
	integrations: [icon()],
	i18n: {
		locales: ['en', 'th'],
		defaultLocale: 'en',
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: false,
		},
	},
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'IBM Plex Sans Thai',
			cssVariable: '--font-ibm-plex-sans-thai',
			weights: [400, 500, 600, 700],
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Google Sans Code',
			cssVariable: '--font-google-sans-code',
		},
	],
});
