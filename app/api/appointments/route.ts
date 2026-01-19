import { NextResponse } from 'next/server';
import { dataStore } from '@/lib/data';

export async function GET() {
  const appointments = dataStore.getAppointments();
  return NextResponse.json({ appointments });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { action, appointmentId } = body;

  if (action === 'cancel' && appointmentId) {
    try {
      const result = dataStore.cancelAppointment(appointmentId);
      const appointments = dataStore.getAppointments();
      return NextResponse.json({ ...result, appointments });
    } catch (error: any) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }

  return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
}

