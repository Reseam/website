import { groupByApp, packagesOf } from '#lib/catalog.ts';
import { apps, patches, requests } from '#lib/server/api.ts';

export async function load() {
	const [list, release, names] = await Promise.all([requests(), patches(), apps()]);
	return {
		requests: list,
		packages: packagesOf(groupByApp(release.release.patches ?? [])),
		apps: names,
	};
}
