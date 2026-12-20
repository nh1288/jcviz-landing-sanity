'use client';

/**
 * Project-brief form — posts to /api/brief (email delivery).
 *
 * Anti-spam: a hidden honeypot field plus a mount timestamp the server
 * uses for a minimum-fill-time check. Required fields are validated both
 * natively and on the server, which returns a clear message on failure.
 */

import { useRef, useState } from 'react';

const PROJECT_TYPES = [
	'Masterplan & Urban',
	'Mixed-use Development',
	'Villa / Low-rise',
	'Apartment / High-rise',
	'Resort / Hospitality',
	'Landscape & Amenity',
	'Marketing & Campaign',
	'Other',
];

type Status = 'idle' | 'sending' | 'success' | 'error';

export function BriefForm() {
	const [status, setStatus] = useState<Status>('idle');
	const [message, setMessage] = useState('');
	const mountedAt = useRef<number>(Date.now());

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (status === 'sending') return;
		setStatus('sending');
		setMessage('');

		const form = e.currentTarget;
		const fd = new FormData(form);
		const payload = {
			name: String(fd.get('name') ?? ''),
			company: String(fd.get('company') ?? ''),
			email: String(fd.get('email') ?? ''),
			phone: String(fd.get('phone') ?? ''),
			projectType: String(fd.get('projectType') ?? ''),
			deadline: String(fd.get('deadline') ?? ''),
			fileLink: String(fd.get('fileLink') ?? ''),
			notes: String(fd.get('notes') ?? ''),
			website: String(fd.get('website') ?? ''),
			_ts: mountedAt.current,
		};

		try {
			const res = await fetch('/api/brief', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(payload),
			});
			const data = (await res.json().catch(() => ({}))) as {
				ok?: boolean;
				error?: string;
			};
			if (res.ok && data.ok) {
				setStatus('success');
				form.reset();
			} else {
				setStatus('error');
				setMessage(data.error ?? 'Something went wrong. Please try again.');
			}
		} catch {
			setStatus('error');
			setMessage('Network error. Please try again or email studio@jcviz.vn.');
		}
	}

	if (status === 'success') {
		return (
			<div className="brief-done" role="status">
				<span className="eyebrow gold-text">— Received</span>
				<p>
					Thank you — your brief is on its way to the studio. We respond within
					48 hours.
				</p>
			</div>
		);
	}

	return (
		<form className="brief-form" onSubmit={onSubmit} noValidate>
			{/* honeypot — visually hidden, off the tab order */}
			<div className="brief-hp" aria-hidden="true">
				<label>
					Website
					<input type="text" name="website" tabIndex={-1} autoComplete="off" />
				</label>
			</div>

			<div className="brief-grid">
				<label className="field">
					<span>Name *</span>
					<input type="text" name="name" required autoComplete="name" />
				</label>
				<label className="field">
					<span>Company</span>
					<input type="text" name="company" autoComplete="organization" />
				</label>
				<label className="field">
					<span>Email *</span>
					<input type="email" name="email" required autoComplete="email" />
				</label>
				<label className="field">
					<span>Phone *</span>
					<input type="tel" name="phone" required autoComplete="tel" />
				</label>
				<label className="field">
					<span>Project type *</span>
					<select name="projectType" required defaultValue="">
						<option value="" disabled>
							Select…
						</option>
						{PROJECT_TYPES.map((t) => (
							<option key={t} value={t}>
								{t}
							</option>
						))}
					</select>
				</label>
				<label className="field">
					<span>Deadline</span>
					<input type="text" name="deadline" placeholder="e.g. Q2 launch, 6 weeks" />
				</label>
				<label className="field field-wide">
					<span>File link (brief, plans, references)</span>
					<input type="url" name="fileLink" placeholder="https://…" />
				</label>
				<label className="field field-wide">
					<span>Notes</span>
					<textarea name="notes" rows={4} />
				</label>
			</div>

			{status === 'error' && message ? (
				<p className="brief-error" role="alert">
					{message}
				</p>
			) : null}

			<button
				type="submit"
				className="btn btn-gold"
				disabled={status === 'sending'}
			>
				{status === 'sending' ? 'Sending…' : 'Send Project Brief'}
				<span className="arr">→</span>
			</button>
		</form>
	);
}
