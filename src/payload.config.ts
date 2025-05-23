// storage-adapter-import-placeholder
import { postgresAdapter } from '@payloadcms/db-postgres'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'

import { en } from '@payloadcms/translations/languages/en'
import { ru } from '@payloadcms/translations/languages/ru'
import { lv } from '@payloadcms/translations/languages/lv'

import sharp from 'sharp' // sharp-import
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { stripePlugin } from '@payloadcms/plugin-stripe'

import { Categories } from './collections/Categories'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import Users from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { plugins } from './plugins'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'
import { ecommercePlugin } from './plugins/ecommerce'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
	admin: {
		components: {
			// The `BeforeLogin` component renders a message that you see while logging into your admin panel.
			// Feel free to delete this at any time. Simply remove the line below and the import `BeforeLogin` statement on line 15.
			beforeLogin: ['@/components/BeforeLogin'],
			// The `BeforeDashboard` component renders the 'welcome' block that you see after logging into your admin panel.
			// Feel free to delete this at any time. Simply remove the line below and the import `BeforeDashboard` statement on line 15.
			beforeDashboard: ['@/components/BeforeDashboard'],
		},
		importMap: {
			baseDir: path.resolve(dirname),
		},
		user: Users.slug,
		livePreview: {
			breakpoints: [
				{
					label: 'Mobile',
					name: 'mobile',
					width: 375,
					height: 667,
				},
				{
					label: 'Tablet',
					name: 'tablet',
					width: 768,
					height: 1024,
				},
				{
					label: 'Desktop',
					name: 'desktop',
					width: 1440,
					height: 900,
				},
			],
		},
	},
	// This config helps us configure global or default features that the other editors can inherit
	editor: defaultLexical,

	// database-adapter-config-start
	// db: mongooseAdapter({
	// 	url: process.env.POSTGRES_URL,
	// }),

	db: postgresAdapter({
		// Postgres-specific arguments go here.
		// `pool` is required.
		pool: {
			connectionString: process.env.POSTGRES_URL,
		},
	}),

	// i18n
	i18n: {
		fallbackLanguage: 'en',
		supportedLanguages: { en, ru, lv },
	},

	localization: {
		locales: ['en', 'ru', 'lv'], // required
		defaultLocale: 'en', // required
		// filterAvailableLocales: async ({ req, locales }) => {
		// 	if (getTenantFromCookie(req.headers, 'text')) {
		// 		const fullTenant = await req.payload.findByID({
		// 			id: getTenantFromCookie(req.headers, 'text') as string,
		// 			collection: 'tenants',
		// 			req,
		// 		})
		// 		if (fullTenant && fullTenant.supportedLocales?.length) {
		// 			return locales.filter((locale) => {
		// 				return fullTenant.supportedLocales?.includes(locale.code as 'en' | 'es')
		// 			})
		// 		}
		// 	}
		// 	return locales
		// },
	},

	// database-adapter-config-end
	collections: [Pages, Posts, Media, Categories, Users],
	cors: [getServerSideURL()].filter(Boolean),
	globals: [Header, Footer],
	plugins: [
		...plugins,
		vercelBlobStorage({
			enabled: true, // Optional, defaults to true
			// Specify which collections should use Vercel Blob
			collections: {
				media: true,
			},
			// Token provided by Vercel once Blob storage is added to your Vercel project
			token: process.env.BLOB_READ_WRITE_TOKEN,
		}),
		stripePlugin({
			stripeSecretKey: (() => {
				if (!process.env.STRIPE_SECRET_KEY) {
					throw new Error('STRIPE_SECRET_KEY is not defined');
				}
				return process.env.STRIPE_SECRET_KEY;
			})(),
		}),
		ecommercePlugin(),
		// storage-adapter-placeholder
	],
	secret: process.env.PAYLOAD_SECRET,
	sharp,
	typescript: {
		outputFile: path.resolve(dirname, 'payload-types.ts'),
	},
	jobs: {
		access: {
			run: ({ req }: { req: PayloadRequest }): boolean => {
				// Allow logged in users to execute this endpoint (default)
				if (req.user) return true

				// If there is no logged in user, then check
				// for the Vercel Cron secret to be present as an
				// Authorization header:
				const authHeader = req.headers.get('authorization')
				return authHeader === `Bearer ${process.env.CRON_SECRET}`
			},
		},
		tasks: [],
	},
})