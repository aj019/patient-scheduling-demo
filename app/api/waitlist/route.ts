import { NextResponse } from 'next/server';
import { dataStore } from '@/lib/data';

export async function GET() {
  const waitlist = dataStore.getWaitlist();
  return NextResponse.json({ waitlist });
}

