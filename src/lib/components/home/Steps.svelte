<script lang="ts">
	import Check from '@lucide/svelte/icons/check';
	import { fly } from 'svelte/transition';
	import AppIcon from '#lib/components/patches/AppIcon.svelte';
	import { appNames } from '#lib/apps.svelte.ts';
	import Button from '#lib/components/ui/Button.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import type { AppInfo, ShowcaseApp } from '#lib/types.ts';

	let { showcase, apps }: { showcase: ShowcaseApp[]; apps: Record<string, AppInfo> } = $props();

	const names = appNames(
		() => apps,
		() => showcase.map((app) => app.id)
	);
	const label = (id: string) => names.value[id]?.name ?? id;

	let picked = $state(0);
	const app = $derived(showcase[picked]);
</script>

{#snippet caption(step: number, title: string, text: string)}
	<div>
		<span class="text-label-medium text-primary">{m.steps_step({ step })}</span>
		<h3 class="mt-1.5 text-title-large">{title}</h3>
		<p class="mt-1.5 text-body-large text-on-surface-variant">{text}</p>
	</div>
{/snippet}

<section aria-labelledby="how" class="container-page py-14">
	<h2 id="how" class="mb-10 text-headline-medium sm:text-display-small">{m.steps_title()}</h2>
	<ol
		class="grid gap-x-5 gap-y-10 *:grid *:grid-cols-1 *:content-start *:gap-5 sm:max-lg:*:grid-cols-2 sm:max-lg:*:items-center sm:max-lg:*:gap-8 lg:grid-cols-3"
	>
		<li>
			<div
				role="group"
				aria-label={m.steps_pick_title()}
				class="grid h-72 grid-cols-4 place-content-center place-items-center gap-y-6 rounded-xl border border-outline-variant bg-surface-container-low px-4"
			>
				{#each showcase as option, index (option.id)}
					<button
						type="button"
						aria-pressed={picked === index}
						aria-label={label(option.id)}
						onclick={() => (picked = index)}
						class="group relative rounded-lg transition-[scale,opacity] duration-300 ease-spring hover:scale-110 aria-[pressed=false]:opacity-55 aria-[pressed=false]:hover:opacity-100 aria-pressed:scale-115"
					>
						<AppIcon icon={names.value[option.id]?.icon} size={56} shape="rounded-lg" />
						{#if picked === index}
							<span
								class="absolute -end-1.5 -bottom-1.5 grid size-6 place-items-center rounded-full bg-primary text-on-primary ring-3 ring-surface-container-low"
								><Check size={14} strokeWidth={3.5} /></span
							>
						{/if}
					</button>
				{/each}
			</div>
			{@render caption(1, m.steps_pick_title(), m.steps_pick_text())}
		</li>
		<li>
			<div
				class="flex h-72 flex-col rounded-xl border border-outline-variant bg-surface-container-low px-6 py-5"
			>
				<p class="flex items-center gap-3 border-b border-outline-variant pb-4 text-title-medium">
					<AppIcon icon={names.value[app.id]?.icon} size={28} shape="rounded-sm" />
					<span class="flex-1 truncate">{label(app.id)}</span>
					<span class="text-body-medium text-on-surface-variant"
						>{m.patcher_patch_count({ count: app.count })}</span
					>
				</p>
				{#key app.id}
					<ul class="grid flex-1 content-evenly pt-2">
						{#each app.patches as patch, index (patch)}
							<li
								in:fly={{ y: 10, duration: 300, delay: index * 60 }}
								class="flex items-center gap-3 text-body-large"
							>
								<span
									class="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-on-primary"
									><Check size={12} strokeWidth={3.5} /></span
								>
								<span class="truncate">{patch}</span>
							</li>
						{/each}
					</ul>
				{/key}
			</div>
			{@render caption(2, m.steps_patches_title(), m.steps_patches_text())}
		</li>
		<li>
			<div
				class="grid h-72 place-content-center justify-items-center gap-1 rounded-xl border border-outline-variant bg-surface-container-low px-6 text-center"
			>
				{#key app.id}
					<span class="relative mb-4 size-22">
						{#each ['start', 'end'] as half (half)}
							<span
								class={['absolute inset-0', half, half === 'start' ? 'seam-start' : 'seam-end']}
							>
								<AppIcon icon={names.value[app.id]?.icon} size={88} shape="rounded-lg-increased" />
							</span>
						{/each}
						<span class="whole absolute inset-0">
							<AppIcon icon={names.value[app.id]?.icon} size={88} shape="rounded-lg-increased" />
						</span>
					</span>
				{/key}
				<p class="text-title-medium">{m.patcher_ready({ app: label(app.id) })}</p>
				<Button href={localizeHref('/download/')} class="mt-4">{m.action_get_manager()}</Button>
			</div>
			{@render caption(3, m.steps_install_title(), m.steps_install_text())}
		</li>
	</ol>
</section>

<style>
	.start,
	.end {
		animation: join 700ms var(--ease-spring) backwards;
	}
	.start {
		--from: -1.75rem 0.5rem;
		--tilt: -14deg;
	}
	.end {
		--from: 1.75rem -0.5rem;
		--tilt: 14deg;
	}
	/* The icon in one piece covers the hairline the two halves leave. */
	.whole {
		animation: show 100ms 600ms backwards;
	}
	@keyframes show {
		from {
			opacity: 0;
		}
	}
	@keyframes join {
		from {
			translate: var(--from);
			rotate: var(--tilt);
		}
	}
</style>
