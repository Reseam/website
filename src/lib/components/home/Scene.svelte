<script lang="ts">
	let { kind, class: className }: { kind: 'dusk' | 'sea'; class?: string } = $props();

	const id = $props.id();
</script>

<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" class={['block', className]}>
	<defs>
		<linearGradient {id} x1="0" y1="0" x2="0" y2="1">
			{#if kind === 'dusk'}
				<stop offset="0" stop-color="var(--color-app-violet)" />
				<stop offset="0.6" stop-color="var(--color-error)" />
				<stop offset="1" stop-color="var(--color-warning)" />
			{:else}
				<stop offset="0" stop-color="var(--color-app-blue)" />
				<stop offset="1" stop-color="var(--color-tertiary)" />
			{/if}
		</linearGradient>
	</defs>
	<rect width="160" height="90" fill="url(#{id})" />
	{#if kind === 'dusk'}
		<circle cx="108" cy="46" r="15" fill="var(--color-on-warning-container)" />
		<path
			d="M0 66 28 38l16 14 24-30 26 32 14-12 52 38v10H0Z"
			fill="var(--color-app-violet)"
			fill-opacity="0.75"
		/>
		<path d="M0 78 34 58l22 14 34-22 30 24 40-14v30H0Z" fill="var(--color-phone-dark)" />
	{:else}
		<circle cx="44" cy="30" r="11" fill="var(--color-white)" />
		<path
			d="M0 54q20-8 40 0t40 0 40 0 40 0v36H0Z"
			fill="var(--color-app-blue)"
			fill-opacity="0.7"
		/>
		<path d="M0 68q20-8 40 0t40 0 40 0 40 0v22H0Z" fill="var(--color-tertiary-container)" />
		<path d="M96 56V26l24 30Zm-4 0V34L78 56Zm-18 4h48l-7 9H82Z" fill="var(--color-white)" />
	{/if}
</svg>
