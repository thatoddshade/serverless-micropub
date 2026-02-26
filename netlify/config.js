import Micropub from '@benjifs/micropub'
import GitHubStore from '@benjifs/github-store'

const {
	ME,
	TOKEN_ENDPOINT,
	GITHUB_TOKEN,
	GITHUB_USER,
	GITHUB_REPO,
} = process.env

const store = new GitHubStore({
	token: GITHUB_TOKEN,
	user: GITHUB_USER,
	repo: GITHUB_REPO,
})

export const micropub = new Micropub({
	store,
	me: ME,
	tokenEndpoint: TOKEN_ENDPOINT,
	contentDir: 'static/test',
	mediaDir: 'static/media',
	// https://micropub.spec.indieweb.org/#configuration
	config: {
		// 'media-endpoint': 'https://micropub.example.com/media',
		// 'syndicate-to': [
		// 	{ uid: 'https://fed.brid.gy/', name: 'w/ Bridgy Fed', checked: true },
		// ],
		// 'post-types': [
		// 	{ type: 'note', name: 'Note' },
		// 	{ type: 'photo', name: 'Photo' },
		// 	{ type: 'reply', name: 'Reply' },
		// 	{ type: 'bookmark', name: 'Bookmark' },
		// 	{ type: 'like', name: 'Like' },
		// 	{ type: 'article', name: 'Article' },
		// 	{ type: 'rsvp', name: 'RSVP' },
		// 	{ type: 'repost', name: 'Repost' },
		// 	{ type: 'watch', name: 'Watch' },
		// 	{ type: 'read', name: 'Read' },
		// 	{ type: 'listen', name: 'Listen' },
		// 	{ type: 'game', name: 'Game' },
		// ],
	},
	formatSlug: (type, filename) => {
		const typeToSlug = {
			like: 'like-',
			bookmark: 'bookmark-',
			rsvp: 'rsvp-',
			article: '',
			watch: 'watch-',
			read: 'read-',
			listen: 'listen-',
			play: 'play-'
		}
		return `test/${typeToSlug[type] || ''}${filename}`
	},
})
