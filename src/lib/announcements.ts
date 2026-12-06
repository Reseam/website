import type { Announcement } from '#lib/types.ts';
import { getLocale } from '#lib/paraglide/runtime.js';

export function localized(announcement: Announcement): Announcement {
	const translation = announcement.translations.find(({ locale }) => locale === getLocale());
	return translation
		? { ...announcement, title: translation.title, content: translation.content }
		: announcement;
}

export function newest(announcements: Announcement[]) {
	const first = announcements.toSorted((a, b) => b.created_at.localeCompare(a.created_at))[0];
	return first ? localized(first) : null;
}
