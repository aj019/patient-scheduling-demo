'use client';

import { X, Sparkles, TrendingUp, Clock, CheckCircle, Calendar } from 'lucide-react';

interface WaitlistExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WaitlistExplanationModal({ isOpen, onClose }: WaitlistExplanationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary-600" />
            <h2 className="text-2xl font-semibold text-gray-900">How the Dynamic Waitlist Works</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Overview */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Overview</h3>
            <p className="text-gray-700 leading-relaxed">
              When an appointment is cancelled, our AI-powered system instantly generates a ranked waitlist 
              of eligible patients who can fill the slot. The system automatically contacts patients in order 
              of likelihood to accept, maximizing fill rates and minimizing manual work.
            </p>
          </div>

          {/* Eligibility */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary-600" />
              Eligibility Criteria
            </h3>
            <p className="text-gray-700 mb-3">Only patients who meet these criteria are included:</p>
            <ul className="space-y-2 ml-4">
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-primary-600 mt-1">•</span>
                <span>Have a scheduled appointment <strong>after</strong> the cancelled slot time</span>
              </li>
              <li className="flex items-start gap-2 text-gray-700">
                <span className="text-primary-600 mt-1">•</span>
                <span>Have <strong>opted in</strong> for earlier appointment notifications</span>
              </li>
            </ul>
          </div>

          {/* Scoring Algorithm */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary-600" />
              AI Scoring Algorithm
            </h3>
            <p className="text-gray-700 mb-4">
              Each eligible patient receives a score from 0-100 based on five key factors:
            </p>
            
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold text-sm">
                    1
                  </div>
                  <h4 className="font-semibold text-gray-900">Past Acceptance Rate (0-40 points)</h4>
                </div>
                <p className="text-sm text-gray-700 ml-10">
                  Based on historical acceptance behavior. Higher acceptance rates = higher scores.
                </p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-semibold text-sm">
                    2
                  </div>
                  <h4 className="font-semibold text-gray-900">Opt-in Status (20 points)</h4>
                </div>
                <p className="text-sm text-gray-700 ml-10">
                  Binary bonus for patients who have explicitly opted in for earlier appointments.
                </p>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-700 font-semibold text-sm">
                    3
                  </div>
                  <h4 className="font-semibold text-gray-900">Short Notice Preference (15 points)</h4>
                </div>
                <p className="text-sm text-gray-700 ml-10">
                  Bonus for patients who allow short-notice appointments, crucial for same-day cancellations.
                </p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-semibold text-sm">
                    4
                  </div>
                  <h4 className="font-semibold text-gray-900">Appointment Proximity (0-25 points)</h4>
                </div>
                <p className="text-sm text-gray-700 ml-10">
                  Patients with closer future appointments get higher scores. Formula: 25 × (1 - days away / 14).
                </p>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-semibold text-sm">
                    5
                  </div>
                  <h4 className="font-semibold text-gray-900">Response Time (0-10 points)</h4>
                </div>
                <p className="text-sm text-gray-700 ml-10">
                  Faster responders get higher scores. Formula: 10 × (1 - avg response time / 30 minutes).
                </p>
              </div>
            </div>
          </div>

          {/* Ranking */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary-600" />
              Ranking & Outreach
            </h3>
            <p className="text-gray-700 mb-3">After scoring, patients are:</p>
            <ol className="space-y-2 ml-4 list-decimal list-inside text-gray-700">
              <li>Sorted by score (highest first)</li>
              <li>Assigned reason tags based on score ranges (e.g., "High likelihood to accept" for scores ≥90)</li>
              <li>Automatically contacted in order, starting with the top-ranked patient</li>
              <li>If declined or no response, the system moves to the next patient</li>
            </ol>
          </div>

          {/* Example */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Example</h3>
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-700 mb-2">
                <strong>Scenario:</strong> A 2:00 PM appointment is cancelled
              </p>
              <p className="text-sm text-gray-700 mb-2">
                <strong>Top Patient Score Breakdown:</strong>
              </p>
              <ul className="text-sm text-gray-700 space-y-1 ml-4">
                <li>• 91% past acceptance = 36.4 points</li>
                <li>• Opted in = 20 points</li>
                <li>• Short notice allowed = 15 points</li>
                <li>• Appointment in 3 days = 21 points</li>
                <li>• 2 min response time = 9.3 points</li>
                <li className="font-semibold text-primary-600 mt-2">Total: 92.5 points → Ranked #1</li>
              </ul>
            </div>
          </div>

          {/* Benefits */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Benefits</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 bg-primary-50 rounded-lg border border-primary-200">
                <p className="text-sm font-medium text-gray-900">Maximizes Fill Rates</p>
                <p className="text-xs text-gray-600 mt-1">Prioritizes patients most likely to accept</p>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg border border-primary-200">
                <p className="text-sm font-medium text-gray-900">Minimizes Manual Work</p>
                <p className="text-xs text-gray-600 mt-1">Fully automated outreach and scheduling</p>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg border border-primary-200">
                <p className="text-sm font-medium text-gray-900">Fast Response Times</p>
                <p className="text-xs text-gray-600 mt-1">Contacts fastest responders first</p>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg border border-primary-200">
                <p className="text-sm font-medium text-gray-900">Revenue Recovery</p>
                <p className="text-xs text-gray-600 mt-1">Prevents lost revenue from unfilled slots</p>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

