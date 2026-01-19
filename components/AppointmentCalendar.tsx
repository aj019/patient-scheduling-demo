'use client';

import { Appointment } from '@/types';
import { X } from 'lucide-react';

interface AppointmentCalendarProps {
  appointments: Appointment[];
  onCancel: (appointmentId: string) => void;
}

export default function AppointmentCalendar({ appointments, onCancel }: AppointmentCalendarProps) {
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const scheduledAppointments = appointments.filter(a => a.status === 'scheduled');
  const filledAppointments = appointments.filter(a => a.status === 'filled');

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Today's Appointments</h2>
          <p className="text-sm text-gray-500 mt-1">{today}</p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
            {scheduledAppointments.length} Scheduled
          </span>
          {filledAppointments.length > 0 && (
            <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">
              {filledAppointments.length} Filled
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {appointments
          .sort((a, b) => a.time.localeCompare(b.time))
          .map((appointment) => (
            <div
              key={appointment.id}
              className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                appointment.status === 'scheduled'
                  ? 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                  : appointment.status === 'filled'
                  ? 'border-green-200 bg-green-50'
                  : 'border-red-200 bg-red-50 opacity-60'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="text-lg font-mono font-semibold text-gray-700">
                  {appointment.time}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{appointment.patientName}</div>
                  {appointment.status === 'filled' && (
                    <div className="text-xs text-green-600 mt-1 font-medium">
                      ✓ Auto-filled from waitlist
                    </div>
                  )}
                  {appointment.status === 'cancelled' && (
                    <div className="text-xs text-red-600 mt-1">Cancelled</div>
                  )}
                </div>
              </div>
              {appointment.status === 'scheduled' && (
                <button
                  onClick={() => onCancel(appointment.id)}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              )}
            </div>
          ))}
      </div>

      {appointments.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No appointments scheduled for today
        </div>
      )}
    </div>
  );
}

