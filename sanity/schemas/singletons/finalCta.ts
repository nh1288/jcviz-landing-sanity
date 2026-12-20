/**
 * Final CTA section — closing call-to-action at the bottom of the landing.
 */

import { defineField, defineType } from 'sanity';

export const finalCta = defineType({
	name: 'finalCta',
	title: 'Final CTA Section',
	type: 'document',
	groups: [
		{ name: 'content', title: 'Content', default: true },
		{ name: 'buttons', title: 'Buttons' },
	],
	fields: [
		defineField({
			name: 'showBooking',
			title: 'Show booking label',
			type: 'boolean',
			description: 'Toggle the "Now booking" eyebrow on or off.',
			initialValue: true,
			group: 'content',
		}),
		defineField({
			name: 'eyebrow',
			title: 'Booking label',
			type: 'string',
			description: 'e.g. "— Now booking". Shown above the headline when "Show booking label" is on.',
			group: 'content',
		}),
		defineField({
			name: 'headline',
			title: 'Headline',
			type: 'headlineWithAccent',
			validation: (Rule) => Rule.required(),
			group: 'content',
		}),
		defineField({
			name: 'body',
			title: 'Body paragraph',
			type: 'text',
			rows: 4,
			group: 'content',
		}),
		defineField({
			name: 'primaryCta',
			title: 'Primary CTA (gold)',
			type: 'cta',
			group: 'buttons',
		}),
		defineField({
			name: 'secondaryCta',
			title: 'Secondary CTA (ghost)',
			type: 'cta',
			group: 'buttons',
		}),
	],
	preview: {
		prepare: () => ({ title: 'Final CTA Section' }),
	},
});
