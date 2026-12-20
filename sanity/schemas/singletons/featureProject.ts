/**
 * Feature Project — the full-bleed cover spread between the manifesto and
 * the services grid. Singleton: labels, a serif headline with one optional
 * gold accent phrase, client/scope/year/location meta, and a full-bleed
 * image (falls back to the architectural massing placeholder when empty).
 */

import { defineField, defineType } from 'sanity';

export const featureProject = defineType({
	name: 'featureProject',
	title: 'Feature Project',
	type: 'document',
	groups: [
		{ name: 'content', title: 'Content', default: true },
		{ name: 'meta', title: 'Meta' },
	],
	fields: [
		defineField({
			name: 'visible',
			title: 'Visible on site',
			type: 'boolean',
			description: 'Turn the whole Feature Project section on or off.',
			initialValue: true,
			group: 'content',
		}),
		defineField({
			name: 'label',
			title: 'Top-left label',
			type: 'string',
			description: 'e.g. "Feature Project / 001".',
			group: 'content',
		}),
		defineField({
			name: 'reelLabel',
			title: 'Top-right label',
			type: 'string',
			description: 'e.g. "Real Estate Visual Reel · 2026".',
			group: 'content',
		}),
		defineField({
			name: 'headline',
			title: 'Headline',
			type: 'text',
			rows: 4,
			description: 'Large serif headline. Use line breaks to control wrapping.',
			validation: (Rule) => Rule.required(),
			group: 'content',
		}),
		defineField({
			name: 'accent',
			title: 'Gold accent phrase',
			type: 'string',
			description:
				'Optional. A phrase that appears in the headline will render in gold italic (first occurrence).',
			group: 'content',
		}),
		defineField({
			name: 'image',
			title: 'Background image',
			type: 'imageWithAlt',
			description:
				'Full-bleed image behind the headline. Leave empty to keep the massing placeholder.',
			group: 'content',
		}),
		defineField({ name: 'client', title: 'Client', type: 'string', group: 'meta' }),
		defineField({ name: 'scope', title: 'Scope', type: 'string', group: 'meta' }),
		defineField({ name: 'year', title: 'Year', type: 'string', group: 'meta' }),
		defineField({ name: 'location', title: 'Location', type: 'string', group: 'meta' }),
	],
	preview: {
		prepare: () => ({ title: 'Feature Project' }),
	},
});
