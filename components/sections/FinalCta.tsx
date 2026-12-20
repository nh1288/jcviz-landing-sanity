/**
 * Final CTA — closing call-to-action with the project-brief form.
 *
 * The "Send Project Brief" form (BriefForm, posts to /api/brief) replaces
 * the old mailto button. A Zalo button + phone line sit beside it as
 * secondary contact routes.
 */

import { BriefForm } from '@/components/ui/BriefForm';
import type { FinalCtaData } from '@/lib/types';

type FinalCtaProps = {
	data: FinalCtaData;
	zaloUrl?: string;
	phone?: string;
};

export function FinalCta({ data, zaloUrl, phone }: FinalCtaProps) {
	const h = data.headline;

	return (
		<section className="cta-final" id="contact">
			<div className="bg" aria-hidden="true"></div>
			<div className="content" data-reveal>
				{data.showBooking !== false && data.eyebrow ? (
					<div className="eyebrow">{data.eyebrow}</div>
				) : null}
				<h2>
					{h.partA}
					{h.accentA ? (
						<>
							{' '}
							<span className="gold it">{h.accentA}</span>
						</>
					) : null}
					{h.partB ? (
						<>
							<br />
							{h.partB}
						</>
					) : null}
					{h.accentB ? (
						<>
							{h.partB ? '' : <br />}{' '}
							<span className="gold it">{h.accentB}</span>
						</>
					) : null}
					{h.suffix ?? ''}
				</h2>
				{data.body ? <p>{data.body}</p> : null}

				<BriefForm />

				{zaloUrl || phone ? (
					<div className="final-contact">
						{zaloUrl ? (
							<a
								className="btn btn-ghost"
								href={zaloUrl}
								target="_blank"
								rel="noopener noreferrer"
							>
								Chat on Zalo <span className="arr">→</span>
							</a>
						) : null}
						{phone ? (
							<a className="btn-line" href={`tel:${phone.replace(/\s+/g, '')}`}>
								Call {phone}
							</a>
						) : null}
					</div>
				) : null}
			</div>
		</section>
	);
}
