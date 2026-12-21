import { groupByApp } from '#lib/catalog.ts';
import { patches } from '#lib/server/api.ts';
import type { ShowcaseApp } from '#lib/types.ts';

/** Patches that show what Reseam can do, for the home page. One that leaves the bundle drops out. */
const HIGHLIGHTS: Record<string, string[]> = {
	'com.google.android.youtube': [
		'youtube.ads.hideAds',
		'youtube.layout.sponsorBlock',
		'youtube.video.removeBackgroundPlaybackRestrictions',
		'youtube.layout.returnYouTubeDislike',
		'youtube.interaction.downloadShorts',
	],
	'com.instagram.android': [
		'instagram.ads.hideAds',
		'instagram.media.download.downloadMedia',
		'instagram.privacy.ghostMode',
		'instagram.metaai.hideMetaAi',
		'instagram.feed.homePostLimit',
	],
	'com.zhiliaoapp.musically': [
		'tiktok.ads.hideAds',
		'tiktok.download.downloads',
		'tiktok.feed.filterFeed',
		'tiktok.interaction.alwaysShowSeekBar',
		'tiktok.interaction.hideLiveButton',
	],
	'com.twitter.android': [
		'x.ads.hideAds',
		'x.media.downloadVideos',
		'x.grok.grok',
		'x.home.defaultToFollowing',
		'x.timeline.hideAiMediaPosts',
	],
	'com.reddit.frontpage': [
		'reddit.ads.hideFeedAds',
		'reddit.ads.hideCommentAds',
		'reddit.account.browseWithoutAccount',
		'reddit.privacy.blockAnalytics',
		'reddit.feed.hideRecommendedPosts',
	],
	'com.discord': [
		'discord.appearance.customThemes',
		'discord.chat.keepDeletedMessages',
		'discord.chat.translateMessages',
		'discord.privacy.hideTypingIndicator',
		'discord.layout.hideQuests',
	],
	'com.google.android.apps.youtube.music': [
		'youtubemusic.ads.videoAds',
		'youtubemusic.playback.backgroundPlayback',
		'youtubemusic.downloads.downloadSongsAsTheyPlay',
		'youtubemusic.playback.audioOnlyPlayback',
		'youtubemusic.playback.sponsorBlock',
	],
	'com.facebook.katana': [
		'facebook.ads.hideAds',
		'facebook.download.downloadMedia',
		'facebook.media.backgroundPlayback',
		'facebook.feed.hideSuggestions',
		'facebook.metaai.hideMetaAi',
	],
};

export async function showcase(): Promise<ShowcaseApp[]> {
	const groups = groupByApp((await patches()).release.patches ?? []);
	return Object.entries(HIGHLIGHTS).flatMap(([id, highlights]) => {
		const all = groups.get(id);
		if (!all) return [];
		const names = highlights.flatMap(
			(key) => all.find((patch) => patch.id === `app.reseam.patches.${key}`)?.text.name ?? []
		);
		return { id, count: all.length, patches: names };
	});
}
