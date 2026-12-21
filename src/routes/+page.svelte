<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Forgejo from '#lib/components/brand/Forgejo.svelte';
	import GitHub from '#lib/components/brand/GitHub.svelte';
	import Community from '#lib/components/home/Community.svelte';
	import HeroDemo from '#lib/components/home/HeroDemo.svelte';
	import Requests from '#lib/components/home/Requests.svelte';
	import Steps from '#lib/components/home/Steps.svelte';
	import Support from '#lib/components/home/Support.svelte';
	import Team from '#lib/components/home/Team.svelte';
	import PageMeta from '#lib/components/layout/PageMeta.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { MIRROR_URL, SOURCE_URL } from '#lib/site.ts';

	let { data } = $props();

	const sources = [
		{ name: 'Forgejo', href: SOURCE_URL, icon: Forgejo },
		{ name: 'GitHub', href: MIRROR_URL, icon: GitHub },
	];
</script>

<PageMeta title={m.home_meta_title()} description={m.home_lead()} />

<section
	class="container-page grid items-center gap-12 py-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:pt-14 lg:pb-14"
>
	<div class="text-center lg:text-start">
		<h1 class="text-display-small lg:text-display-large">{m.home_title()}</h1>
		<p
			class="mx-auto mt-5 mb-12 max-w-xs text-body-large text-on-surface-variant lg:mx-0 lg:max-w-100"
		>
			{m.home_lead()}
		</p>
		<div class="flex flex-wrap justify-center gap-3 lg:justify-start">
			<Button href={localizeHref('/download/')} size="lg" class="max-sm:flex-1"
				>{m.action_download()} <ArrowRight size={18} class="rtl:-scale-x-100" /></Button
			>
			<Button href={localizeHref('/patch/')} size="lg" variant="outline" class="max-sm:flex-1"
				>{m.nav_patch_online()}</Button
			>
		</div>
		<p
			class="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-body-medium text-on-surface-variant lg:justify-start"
		>
			{m.home_open_source()}
			{#each sources as source (source.href)}
				<a
					href={source.href}
					class="inline-flex items-center gap-1.5 text-on-surface underline decoration-outline-variant underline-offset-4 transition-colors hover:decoration-primary"
					><source.icon size={16} /> {source.name}</a
				>
			{/each}
		</p>
	</div>
	<div class="lg:order-last lg:col-span-2">
		<Community />
	</div>
	<HeroDemo />
</section>

<Steps showcase={data.showcase} apps={data.apps} />

<Requests open={data.open} shipped={data.shipped} apps={data.apps} />

<Team />

<div class="container-page pt-14 pb-20">
	<Support />
</div>
