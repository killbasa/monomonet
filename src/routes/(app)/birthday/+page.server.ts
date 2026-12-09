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
			name: 'birthday_2024.html',
			type: 'file',
			path: 'src/routes/(standalone)/bday2024/+page.svelte',
			href: resolve('/(standalone)/bday2024'),
		},
	]);

	return {
		files,
	};
};
