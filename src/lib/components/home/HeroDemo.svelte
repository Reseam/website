<script lang="ts">
	import EyeOff from '@lucide/svelte/icons/eye-off';
	import Headphones from '@lucide/svelte/icons/headphones';
	import MegaphoneOff from '@lucide/svelte/icons/megaphone-off';
	import Moon from '@lucide/svelte/icons/moon';
	import { Label } from 'bits-ui';
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import Switch from '#lib/components/ui/Switch.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import DemoApp from './DemoApp.svelte';

	const patches = $state([
		{ id: 'ads', label: m.steps_toggle_ads, icon: MegaphoneOff, on: false },
		{ id: 'dark', label: m.steps_toggle_dark, icon: Moon, on: false },
		{ id: 'play', label: m.steps_toggle_background, icon: Headphones, on: false },
		{ id: 'tracking', label: m.steps_toggle_tracking, icon: EyeOff, on: false },
	]);
	const on = (id: string) => patches.find((patch) => patch.id === id)!.on;
	const app = $derived({ ads: !on('ads'), player: on('play'), trackers: !on('tracking') });

	let playing = $state(true);

	onMount(() => {
		if (prefersReducedMotion.current) {
			playing = false;
			for (const patch of patches) patch.on = true;
			return;
		}
		let step = 0;
		const timer = setInterval(() => {
			if (!playing) return clearInterval(timer);
			step = (step + 1) % (patches.length + 2);
			patches.forEach((patch, index) => (patch.on = step > index));
		}, 2200);
		return () => clearInterval(timer);
	});
</script>

<div
	class="flex flex-col items-center justify-center gap-6 select-none sm:flex-row lg:gap-0 xl:gap-8"
>
	<div
		aria-hidden="true"
		class="relative h-120 w-68 shrink-0 overflow-hidden rounded-xxl border-6 border-phone-dark-line bg-phone-dark ring-1 ring-outline-variant"
	>
		<DemoApp dark={false} {...app} />
		<div class={['sweep absolute inset-0', on('dark') && 'swept']}>
			<DemoApp dark {...app} />
		</div>
		<div class={['sweep edge absolute inset-0 bg-primary', on('dark') && 'swept']}></div>
		<span class="absolute inset-x-0 top-2.5 mx-auto size-3 rounded-full bg-surface-container-lowest"
		></span>
	</div>

	<div
		class="z-10 w-full max-w-80 rounded-xl border border-outline-variant bg-surface-container-low p-5 shadow-elevation-3 sm:w-68 lg:-ms-8 xl:ms-0 xl:w-80"
	>
		<p class="text-title-medium">{m.demo_apply()}</p>
		<p class="text-body-medium text-on-surface-variant">
			{m.patcher_selected({ count: patches.filter((patch) => patch.on).length })}
		</p>
		<ul class="mt-4 grid gap-1">
			{#each patches as patch (patch.id)}
				<li class="flex min-h-13 items-center gap-3">
					<span
						class={[
							'grid size-9 shrink-0 place-items-center rounded-md transition-colors duration-300',
							patch.on
								? 'bg-primary-container text-primary'
								: 'bg-surface-container-high text-on-surface-variant',
						]}><patch.icon size={18} /></span
					>
					<Label.Root for="demo-{patch.id}" class="flex-1 cursor-pointer text-label-large"
						>{patch.label()}</Label.Root
					>
					<Switch
						id="demo-{patch.id}"
						bind:checked={patch.on}
						onCheckedChange={() => (playing = false)}
					/>
				</li>
			{/each}
		</ul>
		<p
			class={[
				'mt-2 text-center text-body-small text-on-surface-variant transition-opacity duration-300',
				!playing && 'opacity-0',
			]}
		>
			{m.demo_try()}
		</p>
	</div>
</div>

<style>
	@property --seam {
		syntax: '<percentage>';
		inherits: false;
		initial-value: -16%;
	}

	/* The new look sweeps in along a jagged seam, like the one between the logo's two pieces. */
	.sweep {
		--seam: -16%;
		transition: --seam 900ms var(--ease-emphasized);
		clip-path: polygon(
			-20% 0,
			var(--seam) 0,
			calc(var(--seam) + 12%) 22%,
			calc(var(--seam) - 4%) 40%,
			calc(var(--seam) + 14%) 62%,
			calc(var(--seam) + 2%) 80%,
			calc(var(--seam) + 10%) 100%,
			-20% 100%
		);
	}
	.swept {
		--seam: 106%;
	}
	.edge {
		clip-path: polygon(
			var(--seam) 0,
			calc(var(--seam) + 12%) 22%,
			calc(var(--seam) - 4%) 40%,
			calc(var(--seam) + 14%) 62%,
			calc(var(--seam) + 2%) 80%,
			calc(var(--seam) + 10%) 100%,
			calc(var(--seam) + 8%) 100%,
			calc(var(--seam) + 0%) 80%,
			calc(var(--seam) + 12%) 62%,
			calc(var(--seam) - 6%) 40%,
			calc(var(--seam) + 10%) 22%,
			calc(var(--seam) - 2%) 0
		);
	}
</style>
