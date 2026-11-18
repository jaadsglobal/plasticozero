// Preserve the original shared-image URL after moving the neutral root layout.
import Image from '../(neutral)/opengraph-image';
export const dynamic = 'force-static';
export function GET() { return Image(); }
