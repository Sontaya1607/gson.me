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
			name: 'Google Sans',
			cssVariable: '--font-google-sans',
		},
		{
			provider: fontProviders.fontsource(),
			name: 'Google Sans Code',
			cssVariable: '--font-google-sans-code',
		},
	],
});
