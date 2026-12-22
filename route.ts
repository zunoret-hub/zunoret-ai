import { NextResponse } from 'next/server';
// Draft-only listing endpoint. Publishing must be added after Shopify OAuth,
// product validation, supplier verification and explicit merchant approval.
export async function POST(req: Request) {
  const data = await req.json().catch(() => null);
  if (!data?.title || !data?.description) return NextResponse.json({ error: 'Title and description are required.' }, { status: 400 });
  return NextResponse.json({ status: 'draft_prepared', listing: data, publishEnabled: false, message: 'Draft prepared. Connect Shopify OAuth before creating or publishing products.' });
}
