<script lang="ts">
	import Heart from '@lucide/svelte/icons/heart';
	import Button from '#lib/components/ui/Button.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	type Spark = { id: number; x: number; y: number; turn: number; size: number; duration: number };

	const BURST = 14;
	const between = (min: number, max: number) => min + Math.random() * (max - min);

	let joined = $state(false);
	let sparks = $state.raw<Spark[]>([]);
	let nextId = 0;

	function burst() {
		const added = Array.from({ length: BURST }, (_, index) => {
			const angle = ((index + Math.random()) / BURST) * 2 * Math.PI;
			const distance = between(140, 340);
			return {
				id: nextId++,
				x: Math.cos(angle) * distance,
				y: Math.sin(angle) * distance * 0.6 - 40,
				turn: between(-60, 60),
				size: between(14, 36),
				duration: between(900, 1700),
			};
		});
		sparks = [...sparks, ...added];
	}

	function joinInView(node: HTMLElement) {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				joined = true;
				observer.disconnect();
			},
			{ threshold: 0.7 }
		);
		observer.observe(node);
		return () => observer.disconnect();
	}
</script>

<section
	aria-labelledby="support"
	class="relative isolate flex min-h-96 flex-col items-start justify-end overflow-hidden rounded-xl bg-primary-container p-6 text-on-primary-container sm:min-h-80 sm:p-10"
	{@attach joinInView}
>
	<div
		aria-hidden="true"
		class="absolute end-8 top-8 -z-10 size-32 sm:end-[10%] sm:top-1/2 sm:size-56 sm:-translate-y-1/2"
	>
		{#each sparks as spark (spark.id)}
			<span
				class="spark absolute inset-0 grid place-items-center text-logo-patch"
				style:--x="{spark.x}px"
				style:--y="{spark.y}px"
				style:--turn="{spark.turn}deg"
				style:animation-duration="{spark.duration}ms"
				onanimationend={() => (sparks = sparks.filter(({ id }) => id !== spark.id))}
			>
				<Heart size={spark.size} fill="currentColor" strokeWidth={0} />
			</span>
		{/each}
		<button
			type="button"
			tabindex="-1"
			onclick={burst}
			class="relative size-full transition-[scale] duration-200 ease-spring active:scale-90"
		>
			<span
				class={['absolute inset-0', joined && 'animate-heartbeat']}
				style:animation-delay="900ms"
			>
				<Heart
					fill="currentColor"
					strokeWidth={0}
					class={[
						'seam-start absolute inset-0 size-full text-logo-original transition-transform duration-700 ease-spring',
						!joined && '-translate-x-8 translate-y-3 -rotate-12',
					]}
				/>
				<Heart
					fill="currentColor"
					strokeWidth={0}
					class={[
						'seam-end absolute inset-0 size-full text-logo-patch transition-transform duration-700 ease-spring',
						!joined && 'translate-x-8 -translate-y-3 rotate-12',
					]}
					ontransitionend={(event: TransitionEvent) => {
						if (event.propertyName === 'translate') burst();
					}}
				/>
			</span>
		</button>
	</div>
	<h2 id="support" class="text-headline-medium sm:text-display-small">{m.home_support_title()}</h2>
	<p class="mt-2 mb-8 max-w-100 text-body-large">{m.home_support_subtitle()}</p>
	<Button href={localizeHref('/donate/')} size="lg" class="group" onpointerenter={burst}>
		<Heart size={17} class="transition-transform duration-300 ease-spring group-hover:scale-125" />
		{m.action_donate()}
	</Button>
</section>

<style>
	.spark {
		animation: fly 1.2s cubic-bezier(0.1, 0.7, 0.3, 1) both;
	}
	@keyframes fly {
		from {
			translate: 0 0;
			scale: 0.4;
		}
		50% {
			opacity: 1;
		}
		to {
			translate: var(--x) var(--y);
			rotate: var(--turn);
			scale: 1;
			opacity: 0;
		}
	}
</style>
