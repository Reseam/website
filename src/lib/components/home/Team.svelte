<script lang="ts">
	import Globe from '@lucide/svelte/icons/globe';
	import GitHub from '#lib/components/brand/GitHub.svelte';
	import IconLink from '#lib/components/layout/IconLink.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { TEAM } from '#lib/team.ts';
</script>

<section aria-labelledby="team" class="container-page">
	<div class="py-14">
		<header class="mb-12 text-center">
			<h2 id="team" class="text-headline-medium sm:text-display-small">{m.home_team_title()}</h2>
			<p class="mt-2 text-body-large text-on-surface-variant">{m.home_made_by()}</p>
		</header>
		<ul class="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-5">
			{#each TEAM as member (member.name)}
				<li class="flex flex-col items-center text-center">
					<img
						src={member.avatar}
						alt=""
						width="64"
						height="64"
						loading="lazy"
						class="size-16 rounded-full"
					/>
					<h3 class="mt-4 text-title-medium">{member.name}</h3>
					{#if member.bio}
						<p lang="en" class="mt-1 text-body-medium text-on-surface-variant">
							<bdi>{member.bio}</bdi>
						</p>
					{/if}
					<div class="mt-1 flex">
						<IconLink
							label={m.home_team_profile({ name: member.name, host: 'GitHub' })}
							icon={GitHub}
							href={`https://github.com/${member.github}`}
						/>
						{#if member.website}
							<IconLink
								label={m.home_team_website({ name: member.name })}
								icon={Globe}
								href={member.website}
							/>
						{/if}
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>
