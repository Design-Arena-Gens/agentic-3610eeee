import { NextRequest, NextResponse } from 'next/server';
import { searchLaws } from '../../../data/laws';

export const dynamic = 'force-static';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') ?? undefined;
  const category = searchParams.get('category') ?? undefined;
  const year = searchParams.get('year') ?? undefined;

  const results = searchLaws({ q, category, year });
  return NextResponse.json({ results });
}
