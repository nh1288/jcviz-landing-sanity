/**
 * Feature Project — full-width project-opener / cover spread.
 *
 * Full-bleed cinematic section: top labels, a large serif headline
 * bottom-left, client/scope/year/location meta bottom-right. A CMS image
 * fills the background when set; otherwise the architectural massing
 * placeholder (.fp-bg) shows. CMS-backed -> server component.
 */

import { Fragment } from 'react';

import { SanityImage } from '@/components/ui/SanityImage';
import type { FeatureProjectData } from '@/lib/types';

type FeatureProjectProps = {
	data: FeatureProjectData;
};

/**
 * Render the headline with line breaks, wrapping the first occurrence of
 * `accent` (if present) in gold italic.
 */
function renderHeadline(headline: string, accent?: string) {
	const lines = headline.split('\n');
	return lines.map((line, i) => {
		let content: React.ReactNode = line;
		if (accent && line.includes(accent)) {
			const [before, ...rest] = line.split(accent);
			content = (
				<>
					{before}
					<span className="gold it">{accent}</span>
					{rest.join(accent)}
				</>
			);
		}
		return (
			<Fragment key={i}>
				{content}
				{i < lines.length - 1 ? <br /> : null}
			</Fragment>
		);
	});
}

export function FeatureProject({ data }: FeatureProjectProps) {
	if (data.visible === false) return null;

	const meta: Array<[string, string | undefined]> = [
		['Client', data.client],
		['Scope', data.scope],
		['Year', data.year],
		['Location', data.location],
	];
	const rows = meta.filter(([, v]) => Boolean(v));

	return (
		<section className="feature-project" id="feature-project" data-reveal>
			<div className="fp-bg" aria-hidden="true" />
			<SanityImage image={data.image} className="fp-img" sizes="100vw" />
			{data.image?.src ? <div className="fp-scrim" aria-hidden="true" /> : null}

			<div className="fp-inner">
				<div className="fp-top">
					{data.label ? <span className="fp-label">{data.label}</span> : null}
					{data.reelLabel ? (
						<span className="fp-reel">{data.reelLabel}</span>
					) : null}
				</div>

				<div className="fp-body">
					<h2 className="fp-headline display">
						{renderHeadline(data.headline, data.accent)}
					</h2>

					{rows.length > 0 ? (
						<dl className="fp-meta">
							{rows.map(([label, value]) => (
								<div className="fp-meta-row" key={label}>
									<dt>{label}</dt>
									<dd>{value}</dd>
								</div>
							))}
						</dl>
					) : null}
				</div>
			</div>
		</section>
	);
}
