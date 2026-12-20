import { cloudflareTest } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

// wrangler.jsonc declares API_KEY in secrets.required. The vitest plugin warns
// unless that name is present in .dev.vars or the environment. Tests inject the
// same non-secret value through the miniflare binding below.
process.env.API_KEY ??= 'dev-local-key';

export default defineConfig({
	plugins: [
		cloudflareTest({
			wrangler: { configPath: './wrangler.jsonc' },
			miniflare: {
				bindings: {
					API_KEY: 'dev-local-key',
				},
			},
		}),
	],
	test: {
		setupFiles: ['./test/setup.ts'],
	},
});
