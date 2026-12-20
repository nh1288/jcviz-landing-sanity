/**
 * Project-brief form handler — POST /api/brief.
 *
 * Validates the submission, applies lightweight anti-spam (honeypot +
 * minimum fill time + per-instance rate limit), and emails the studio via
 * Resend. No secret ever reaches the client; keys live in env only.
 *
 * Briefs are delivered by email only (no Sanity write) — intentional, so
 * no write token is needed on Vercel. If RESEND_API_KEY is unset the route
 * returns 503 and the form shows a clear error; the public site is fine.
 */

import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export const runtime = 'nodejs';

type BriefPayload = {
	name?: string;
	company?: string;
	email?: string;
	phone?: string;
	projectType?: string;
	deadline?: string;
	fileLink?: string;
	notes?: string;
	website?: string; // honeypot — must stay empty
	_ts?: number; // client mount time, for min-fill-time check
};

// Per-instance rate limit. On serverless this is best-effort (resets per
// cold start / differs per lambda) — paired with honeypot + min-fill-time,
// enough for a low-traffic marketing form without a Redis dependency.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2500;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
	const now = Date.now();
	const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
	recent.push(now);
	hits.set(ip, recent);
	return recent.length > MAX_PER_WINDOW;
}

function isEmail(v: string): boolean {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function esc(v: string): string {
	return v
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

export async function POST(request: Request) {
	let body: BriefPayload;
	try {
		body = (await request.json()) as BriefPayload;
	} catch {
		return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
	}

	// Honeypot: real users never fill this.
	if (body.website) {
		return NextResponse.json({ ok: true }); // silently accept, drop
	}

	// Minimum fill time — bots submit instantly.
	if (typeof body._ts === 'number' && Date.now() - body._ts < MIN_FILL_MS) {
		return NextResponse.json({ ok: true }); // silently drop
	}

	const name = (body.name ?? '').trim();
	const email = (body.email ?? '').trim();
	const phone = (body.phone ?? '').trim();
	const projectType = (body.projectType ?? '').trim();

	const missing: string[] = [];
	if (!name) missing.push('name');
	if (!email || !isEmail(email)) missing.push('email');
	if (!phone) missing.push('phone');
	if (!projectType) missing.push('projectType');
	if (missing.length > 0) {
		return NextResponse.json(
			{ ok: false, error: 'Please fill in all required fields.', missing },
			{ status: 422 },
		);
	}

	const ip =
		request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
	if (rateLimited(ip)) {
		return NextResponse.json(
			{ ok: false, error: 'Too many submissions. Please try again later.' },
			{ status: 429 },
		);
	}

	const apiKey = process.env.RESEND_API_KEY;
	const to = process.env.STUDIO_NOTIFY_EMAIL;
	if (!apiKey || !to) {
		return NextResponse.json(
			{ ok: false, error: 'The form is not configured yet. Please email studio@jcviz.vn.' },
			{ status: 503 },
		);
	}

	const company = (body.company ?? '').trim();
	const deadline = (body.deadline ?? '').trim();
	const fileLink = (body.fileLink ?? '').trim();
	const notes = (body.notes ?? '').trim();

	const lines = [
		`Name: ${name}`,
		company ? `Company: ${company}` : null,
		`Email: ${email}`,
		`Phone: ${phone}`,
		`Project type: ${projectType}`,
		deadline ? `Deadline: ${deadline}` : null,
		fileLink ? `File link: ${fileLink}` : null,
		notes ? `\nNotes:\n${notes}` : null,
	].filter(Boolean);

	try {
		const resend = new Resend(apiKey);
		const { error } = await resend.emails.send({
			from: process.env.BRIEF_FROM_EMAIL || 'JCVIZ Website <onboarding@resend.dev>',
			to,
			replyTo: email,
			subject: `New project brief — ${name}${company ? ` (${company})` : ''}`,
			text: lines.join('\n'),
			html: `<h2>New project brief</h2><pre style="font-family:inherit;white-space:pre-wrap">${esc(
				lines.join('\n'),
			)}</pre>`,
		});
		if (error) {
			console.error('[brief] Resend error:', error);
			return NextResponse.json(
				{ ok: false, error: 'Could not send right now. Please try again or email studio@jcviz.vn.' },
				{ status: 502 },
			);
		}
	} catch (err) {
		console.error('[brief] send failed:', err);
		return NextResponse.json(
			{ ok: false, error: 'Could not send right now. Please try again or email studio@jcviz.vn.' },
			{ status: 502 },
		);
	}

	return NextResponse.json({ ok: true });
}
