import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'monomonet',
		compatibilityDate: '2025-10-03',
		compatibilityFlags: ['nodejs_compat'],
		workersDev: false,
		previewUrls: false,
		observability: {
			enabled: false,
		},
		domains: ['monomonet.com'],
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
