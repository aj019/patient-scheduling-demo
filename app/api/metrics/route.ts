import { NextResponse } from 'next/server';
import { dataStore } from '@/lib/data';

export async function GET() {
  const metrics = dataStore.getMetrics();
  return NextResponse.json({ metrics });
}

