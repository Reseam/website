import { matchingRequests } from '#lib/request-list.ts';
import { apps, requests } from '#lib/server/api.ts';
import { showcase } from '#lib/server/showcase.ts';
import type { RequestStatus } from '#lib/types.ts';

const SHOWN = 5;

export async function load() {
	const [all, names, steps] = await Promise.all([requests(), apps(), showcase()]);
	const top = (status: RequestStatus) => {
		const matching = matchingRequests(all, '', status, 'top');
		return {
			count: matching.length,
			top: matching.slice(0, SHOWN).map(({ id, app, title, votes }) => ({ id, app, title, votes })),
		};
	};
	const open = top('open');
	const shipped = top('shipped');
	const shown = new Set([
		...[...open.top, ...shipped.top].map((request) => request.app),
		...steps.map((app) => app.id),
	]);
	return {
		open,
		shipped,
		showcase: steps,
		apps: Object.fromEntries(Object.entries(names).filter(([app]) => shown.has(app))),
	};
}
