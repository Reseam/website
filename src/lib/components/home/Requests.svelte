<script lang="ts">
	import ChevronUp from '@lucide/svelte/icons/chevron-up';
	import CircleCheck from '@lucide/svelte/icons/circle-check';
	import AppIcon from '#lib/components/patches/AppIcon.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { appNames } from '#lib/apps.svelte.ts';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import type { AppInfo, PatchRequest } from '#lib/types.ts';

	type Requests = { count: number; top: Pick<PatchRequest, 'id' | 'app' | 'title' | 'votes'>[] };

	let {
		open,
		shipped,
		apps,
	}: { open: Requests; shipped: Requests; apps: Record<string, AppInfo> } = $props();

	const names = appNames(
		() => apps,
		() => [...open.top, ...shipped.top].flatMap((request) => request.app ?? [])
	);
	const lists = $derived([
		{ label: m.status_open(), icon: ChevronUp, requests: open },
		{ label: m.status_shipped(), icon: CircleCheck, requests: shipped },
	]);
</script>

<section
	aria-labelledby="requests"
	class="container-page grid items-center gap-10 py-14 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)]"
>
	<div>
		<h2 id="requests" class="text-headline-medium sm:text-display-small">
			{m.home_requests_title()}
		</h2>
		<p class="mt-2 mb-8 max-w-100 text-body-large text-on-surface-variant">
			{m.home_requests_subtitle()}
		</p>
		<div class="flex flex-wrap gap-3">
			<Button href={localizeHref('/patches/')} size="lg" variant="outline" class="max-sm:flex-1"
				>{m.action_browse_patches()}</Button
			>
			<Button href={localizeHref('/requests/')} size="lg" variant="outline" class="max-sm:flex-1"
				>{m.action_request_patch()}</Button
			>
		</div>
	</div>
	<div
		class="grid gap-px overflow-hidden rounded-xl border border-outline-variant bg-outline-variant md:grid-cols-2"
	>
		{#each lists as list (list.label)}
			<div class="min-w-0 bg-surface-container-low py-3">
				<h3 class="flex items-center gap-2 px-5 py-3 text-title-medium">
					<list.icon size={18} class="text-primary" />
					{list.label}
					<span class="ms-auto text-on-surface-variant tabular-nums">{list.requests.count}</span>
				</h3>
				<ul>
					{#each list.requests.top as request (request.id)}
						{@const app = request.app ? names.value[request.app] : undefined}
						<li>
							<a
								href={`${localizeHref('/requests/')}?id=${request.id}`}
								class="flex min-h-16 items-center gap-4 px-5 py-2 transition-colors hover:bg-surface-container focus-visible:-outline-offset-2"
							>
								<span
									class="w-8 shrink-0 text-center text-title-large text-primary tabular-nums"
									aria-label={m.requests_vote_count({ count: request.votes })}>{request.votes}</span
								>
								<span class="grid min-w-0 gap-0.5">
									<span class="line-clamp-2 text-label-large" dir="auto">{request.title}</span>
									{#if app}
										<span class="flex items-center gap-1.5 text-body-small text-on-surface-variant">
											<AppIcon icon={app.icon} size={14} />
											{app.name}
										</span>
									{/if}
								</span>
							</a>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>
