'use client';

import { useState } from 'react';
import { WaitlistEntry } from '@/types';
import { Sparkles, TrendingUp, Info } from 'lucide-react';
import WaitlistExplanationModal from './WaitlistExplanationModal';

interface DynamicWaitlistProps {
  waitlist: WaitlistEntry[];
  onPatientClick: (patientId: string) => void;
}

export default function DynamicWaitlist({ waitlist, onPatientClick }: DynamicWaitlistProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (waitlist.length === 0) {
    return (
      <>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary-600" />
            <h2 className="text-xl font-semibold text-gray-900">Dynamic Waitlist</h2>
            <button
              onClick={() => setIsModalOpen(true)}
              className="ml-auto p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
              title="Learn how the waitlist works"
            >
              <Info className="w-5 h-5" />
            </button>
          </div>
          <div className="text-center py-8 text-gray-500">
            <p>No active waitlist</p>
            <p className="text-sm mt-2">Cancel an appointment to generate a ranked waitlist</p>
          </div>
        </div>
        <WaitlistExplanationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </>
    );
  }

  return (
    <>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-semibold text-gray-900">Dynamic Waitlist</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="ml-2 p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
            title="Learn how the waitlist works"
          >
            <Info className="w-4 h-4" />
          </button>
          <span className="ml-auto px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
            {waitlist.length} Patients
          </span>
        </div>

      <div className="mb-3 text-sm text-gray-600">
        <p>AI-ranked by likelihood to accept earlier appointment</p>
      </div>

      <div className="space-y-3">
        {waitlist.map((entry, index) => {
          const appointmentDate = new Date(entry.patient.currentAppointmentDate);
          const formattedDate = appointmentDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });

          return (
            <div
              key={entry.patientId}
              className={`p-4 rounded-lg border transition-all cursor-pointer ${
                entry.contacted
                  ? 'border-primary-300 bg-primary-50'
                  : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
              }`}
              onClick={() => onPatientClick(entry.patientId)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{entry.patient.name}</div>
                      <div className="text-sm text-gray-600">
                        Current: {formattedDate}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary-600" />
                      <span className="text-sm font-medium text-gray-700">
                        Score: <span className="text-primary-600">{entry.score.toFixed(1)}</span>
                      </span>
                    </div>
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                      {entry.reason}
                    </span>
                  </div>
                </div>
                {entry.contacted && (
                  <div className="ml-4">
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium">
                      Contacted
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      </div>
      <WaitlistExplanationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}

