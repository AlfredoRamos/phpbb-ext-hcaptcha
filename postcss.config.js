import cssnano from 'cssnano';
import defaultPreset from 'cssnano/presets/default';
import autoprefixer from 'autoprefixer';

export default {
	plugins: [
		autoprefixer(),
		cssnano({
			preset: defaultPreset,
			options: {
				discardComments: { removeAll: true },
				normalizeString: { preferredQuote: 'single' },
			},
		}),
	],
};
