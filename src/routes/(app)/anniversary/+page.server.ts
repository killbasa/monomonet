import { getFileEntries } from '#lib/server/utils.js';
import { resolve } from '$app/paths';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const files = await getFileEntries([
		{
			name: '../',
			type: 'directory',
			href: resolve('/(app)'),
		},
		{
			name: 'radio.html',
			type: 'file',
			path: 'src/routes/(standalone)/radio/+page.svelte',
			href: resolve('/(standalone)/radio'),
		},
	]);

	return {
		files,
	};
};
