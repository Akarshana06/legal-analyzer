import { NextResponse } from 'next/server';
import { handleLegalAnalysis } from '@/backend/main';

export async function POST(req: Request) {
  try {
    const { text } = await req.json();
    const result = await handleLegalAnalysis(text);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}