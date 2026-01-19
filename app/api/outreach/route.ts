import { NextResponse } from 'next/server';
import { dataStore } from '@/lib/data';

export async function GET() {
  const outreachState = dataStore.getOutreachState();
  return NextResponse.json({ outreachState });
}

