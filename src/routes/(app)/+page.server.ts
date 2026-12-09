import { getFileEntries } from '#lib/server/utils.js';
import { resolve } from '$app/paths';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const files = await getFileEntries([
		{
			name: 'birthday',
			type: 'directory',
			href: resolve('/(app)/birthday'),
		},
		{
			name: 'anniversary',
			type: 'directory',
			href: resolve('/(app)/anniversary'),
		},
	]);

	return {
		files,
	};
};
