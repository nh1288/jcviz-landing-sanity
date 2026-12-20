/**
 * SanityImage — next/image wrapper for Sanity CMS images.
 *
 * Renders a cover-filling, optimized image (AVIF/WebP via next.config)
 * with an LQIP blur placeholder when the asset metadata provides one.
 * The Sanity CDN serves responsive sizes; pass an accurate `sizes` string
 * so the browser downloads the right resolution.
 *
 * When no image is set it renders `fallback` (the section's neutral CSS
 * placeholder), so an empty field never breaks the layout.
 *
 * Uses `fill`, so the parent element must be `position: relative` and
 * clip overflow — every call site here already is.
 */

import Image from 'next/image';

import type { ImageWithAlt } from '@/lib/types';

type SanityImageProps = {
	image?: ImageWithAlt;
	/** Responsive sizes hint, e.g. "(max-width:640px) 100vw, 50vw". */
	sizes?: string;
	/** Set for above-the-fold images (hero) to prioritize the LCP element. */
	priority?: boolean;
	/** Extra class on the <img>, used for z-index layering. */
	className?: string;
	/** Rendered when no image is uploaded yet. */
	fallback?: React.ReactNode;
};

export function SanityImage({
	image,
	sizes = '100vw',
	priority = false,
	className,
	fallback = null,
}: SanityImageProps) {
	if (!image?.src) return <>{fallback}</>;

	const blur = image.lqip
		? ({ placeholder: 'blur', blurDataURL: image.lqip } as const)
		: {};

	return (
		<Image
			src={image.src}
			alt={image.alt ?? ''}
			fill
			sizes={sizes}
			priority={priority}
			className={className}
			style={{ objectFit: 'cover' }}
			{...blur}
		/>
	);
}
