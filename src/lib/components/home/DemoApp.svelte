<script lang="ts">
	import BatteryFull from '@lucide/svelte/icons/battery-full';
	import CirclePlus from '@lucide/svelte/icons/circle-plus';
	import CircleUserRound from '@lucide/svelte/icons/circle-user-round';
	import Clapperboard from '@lucide/svelte/icons/clapperboard';
	import EllipsisVertical from '@lucide/svelte/icons/ellipsis-vertical';
	import Eye from '@lucide/svelte/icons/eye';
	import Flame from '@lucide/svelte/icons/flame';
	import House from '@lucide/svelte/icons/house';
	import Pause from '@lucide/svelte/icons/pause';
	import Search from '@lucide/svelte/icons/search';
	import ShoppingBag from '@lucide/svelte/icons/shopping-bag';
	import ShieldCheck from '@lucide/svelte/icons/shield-check';
	import Wifi from '@lucide/svelte/icons/wifi';
	import { cubicOut } from 'svelte/easing';
	import { fly, slide } from 'svelte/transition';
	import { m } from '#lib/paraglide/messages.js';
	import Scene from './Scene.svelte';

	let { dark, ads, player, trackers }: Record<'dark' | 'ads' | 'player' | 'trackers', boolean> =
		$props();

	const videos = [
		{ kind: 'dusk', handle: '@juno', views: '2.1M', length: '12:04', avatar: 'bg-app-violet' },
		{ kind: 'sea', handle: '@mika', views: '840K', length: '8:37', avatar: 'bg-app-blue' },
	] as const;
</script>

<div
	class={[
		'flex size-full flex-col',
		dark ? 'bg-surface-container-lowest text-phone-light' : 'bg-phone-light text-phone-dark',
	]}
>
	<div class="flex h-8 shrink-0 items-center justify-between px-5 text-label-small" dir="ltr">
		12:30
		<span class="flex items-center gap-1"><Wifi size={12} /><BatteryFull size={14} /></span>
	</div>
	<div class="flex h-11 shrink-0 items-center gap-2.5 px-3">
		<span class="grid size-7 place-items-center rounded-sm bg-app-violet text-white">
			<Clapperboard size={16} />
		</span>
		<span
			class={[
				'ms-auto flex items-center gap-1 rounded-full px-2 py-1 text-label-small tabular-nums transition-colors duration-500',
				trackers ? 'bg-error text-on-error' : 'bg-primary text-on-primary',
			]}
		>
			{#if trackers}<Eye size={12} /> 23{:else}<ShieldCheck size={12} /> 0{/if}
		</span>
		<Search size={18} />
	</div>
	<div class="min-h-0 flex-1 overflow-hidden">
		{#if ads}
			<div transition:slide={{ duration: 450, easing: cubicOut }}>
				<div class="flex h-28 items-center gap-3 bg-warning px-4 text-on-warning">
					<div class="grid flex-1 gap-0.5">
						<span class="text-label-small">{m.demo_sponsored()}</span>
						<span class="text-display-small" dir="ltr">-70%</span>
					</div>
					<ShoppingBag size={44} strokeWidth={1.75} />
				</div>
			</div>
		{/if}
		{#each videos as video (video.kind)}
			<div class="relative">
				<Scene kind={video.kind} class="aspect-video w-full" />
				<span
					class="absolute end-2 bottom-2 rounded-xs bg-scrim px-1.5 py-0.5 text-label-small text-white"
					>{video.length}</span
				>
			</div>
			<div class="flex items-center gap-2.5 px-3 pt-2.5 pb-4">
				<span class="size-8 shrink-0 rounded-full {video.avatar}"></span>
				<span class="grid flex-1">
					<span class="w-fit text-label-large" dir="ltr">{video.handle}</span>
					<span class="flex items-center gap-1 text-body-small opacity-60"
						><Eye size={12} /> {video.views}</span
					>
				</span>
				<EllipsisVertical size={16} class="opacity-60" />
			</div>
		{/each}
	</div>
	{#if player}
		<div
			in:fly={{ y: 24, duration: 450, easing: cubicOut }}
			out:fly={{ y: 24, duration: 250 }}
			class="absolute inset-x-2 bottom-14 overflow-hidden rounded-md bg-primary text-on-primary"
		>
			<div class="flex items-center gap-2.5 p-2">
				<Scene kind="dusk" class="h-9 w-14 rounded-sm" />
				<span class="me-auto text-label-large" dir="ltr">@juno</span>
				<span class="bars flex h-4 items-end gap-0.5">
					{#each { length: 4 }, bar (bar)}
						<span
							class="h-full w-0.75 rounded-full bg-on-primary"
							style:animation-delay="{bar * -210}ms"
						></span>
					{/each}
				</span>
				<Pause size={18} fill="currentColor" class="mx-1" />
			</div>
		</div>
	{/if}
	<div class="flex h-12 shrink-0 items-center justify-around px-2">
		<House size={20} fill="currentColor" />
		<Flame size={20} class="opacity-60" />
		<CirclePlus size={22} class="opacity-60" />
		<CircleUserRound size={20} class="opacity-60" />
	</div>
</div>

<style>
	.bars span {
		transform-origin: bottom;
		animation: bounce 0.8s ease-in-out infinite alternate;
	}
	@keyframes bounce {
		from {
			scale: 1 0.25;
		}
		to {
			scale: 1 1;
		}
	}
</style>
