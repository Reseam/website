<script lang="ts">
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import { m } from '#lib/paraglide/messages.js';
	import { SOCIALS } from '#lib/site.ts';

	const [discord, ...others] = SOCIALS;
</script>

<nav
	aria-label={m.home_community_label()}
	class="grid grid-cols-3 gap-3 lg:grid-cols-[minmax(0,2.4fr)_repeat(3,minmax(0,1fr))] lg:gap-5"
>
	<a
		href={discord.href}
		class="group col-span-3 flex items-center gap-4 rounded-xl bg-discord p-5 text-white transition-[filter] hover:brightness-110 sm:gap-6 sm:px-8 sm:py-7 lg:col-span-1"
	>
		<span class="shrink-0"><discord.icon size={48} /></span>
		<span class="grid min-w-0 flex-1 gap-0.5 text-start">
			<span class="text-title-large">{m.home_discord_title()}</span>
			<span class="text-body-large">{m.home_discord_text()}</span>
		</span>
		<ArrowRight
			size={24}
			class="shrink-0 transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
		/>
	</a>
	{#each others as social (social.href)}
		<a
			href={social.href}
			class="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-outline-variant bg-surface-container-low p-5 transition-colors hover:bg-surface-container hover:text-primary"
		>
			<social.icon size={32} />
			<span class="text-title-medium">{social.name}</span>
		</a>
	{/each}
</nav>
