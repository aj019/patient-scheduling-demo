'use client';

import { useEffect, useState } from 'react';
import { Appointment, WaitlistEntry, Metrics, OutreachState, Patient } from '@/types';
import AppointmentCalendar from '@/components/AppointmentCalendar';
import DynamicWaitlist from '@/components/DynamicWaitlist';
import PatientProfileModal from '@/components/PatientProfileModal';
import AIOutreach from '@/components/AIOutreach';
import StaffDashboard from '@/components/StaffDashboard';
import ImpactMetrics from '@/components/ImpactMetrics';

export default function Home() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>([]);
  const [metrics, setMetrics] = useState<Metrics>({
    slotsSavedToday: 0,
    revenueRecovered: 0,
    averageTimeToFill: 0,
    activeFills: 0,
  });
  const [outreachState, setOutreachState] = useState<OutreachState>({ status: 'idle' });
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch initial data
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 1000); // Poll every second for real-time updates
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [apptsRes, waitlistRes, metricsRes, outreachRes] = await Promise.all([
        fetch('/api/appointments'),
        fetch('/api/waitlist'),
        fetch('/api/metrics'),
        fetch('/api/outreach'),
      ]);

      const [apptsData, waitlistData, metricsData, outreachData] = await Promise.all([
        apptsRes.json(),
        waitlistRes.json(),
        metricsRes.json(),
        outreachRes.json(),
      ]);

      setAppointments(apptsData.appointments || []);
      setWaitlist(waitlistData.waitlist || []);
      setMetrics(metricsData.metrics || metrics);
      setOutreachState(outreachData.outreachState || { status: 'idle' });
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleCancelAppointment = async (appointmentId: string) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'cancel', appointmentId }),
      });

      if (response.ok) {
        const data = await response.json();
        setAppointments(data.appointments || appointments);
        setWaitlist(data.waitlist || []);
        setMetrics((prev) => ({ ...prev, activeFills: prev.activeFills + 1 }));
        
        // Start polling more frequently during active outreach
        setTimeout(fetchData, 500);
      }
    } catch (error) {
      console.error('Error cancelling appointment:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePatientClick = async (patientId: string) => {
    try {
      const response = await fetch(`/api/patients/${patientId}`);
      if (response.ok) {
        const data = await response.json();
        setSelectedPatient(data.patient);
      }
    } catch (error) {
      console.error('Error fetching patient:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Legion Health</h1>
              <p className="text-sm text-gray-600 mt-1">AI-Powered Dynamic Waitlist Demo</p>
            </div>
            <div className="text-sm text-gray-500">
              Demo Mode
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Impact Metrics - Top */}
        <div className="mb-8">
          <ImpactMetrics metrics={metrics} />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left Column - Appointments & Waitlist */}
          <div className="lg:col-span-2 space-y-6">
            <AppointmentCalendar
              appointments={appointments}
              onCancel={handleCancelAppointment}
            />
            <DynamicWaitlist
              waitlist={waitlist}
              onPatientClick={handlePatientClick}
            />
          </div>

          {/* Right Column - Dashboard & Outreach */}
          <div className="space-y-6">
            <StaffDashboard metrics={metrics} />
            <AIOutreach outreachState={outreachState} />
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-blue-900 mb-1">How to use this demo</h3>
              <p className="text-sm text-blue-800">
                Click "Cancel" on any scheduled appointment to trigger the AI-powered waitlist workflow.
                Watch as the system automatically ranks patients, contacts the top candidate, and fills
                the slot in real-time. The entire process completes in under one minute.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Patient Profile Modal */}
      {selectedPatient && (
        <PatientProfileModal
          patient={selectedPatient}
          onClose={() => setSelectedPatient(null)}
        />
      )}

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
              <span className="text-gray-900 font-medium">Processing cancellation...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

