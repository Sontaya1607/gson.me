import { defaultLocale, locales, type Locale, ui } from './ui';

export { defaultLocale, locales, type Locale };

export function isLocale(value: string | undefined): value is Locale {
	return value === 'en' || value === 'th';
}

export function getLangFromUrl(url: URL): Locale {
	const [, maybeLang] = url.pathname.split('/');

	return isLocale(maybeLang) ? maybeLang : defaultLocale;
}

export function useTranslations(lang: Locale) {
	return ui[lang];
}

export function getLocalizedPath(pathname: string, targetLang: Locale): string {
	const segments = pathname.split('/').filter(Boolean);

	if (segments.length > 0 && isLocale(segments[0])) {
		segments[0] = targetLang;

		return `/${segments.join('/')}`;
	}

	return segments.length > 0 ? `/${targetLang}/${segments.join('/')}` : `/${targetLang}/`;
}
