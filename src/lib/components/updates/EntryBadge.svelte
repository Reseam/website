<script lang="ts">
	import LevelBadge from '#lib/components/announcements/LevelBadge.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import type { UpdateEntry } from '#lib/updates.ts';

	let { entry }: { entry: UpdateEntry } = $props();
</script>

{#if entry.kind === 'news'}
	<LevelBadge level={entry.announcement.level} />
{:else if entry.prerelease}
	<Badge tone="warning">{m.updates_prerelease()}</Badge>
{/if}
