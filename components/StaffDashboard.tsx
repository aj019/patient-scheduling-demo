'use client';

import { Metrics } from '@/types';
import { Activity, TrendingUp } from 'lucide-react';

interface StaffDashboardProps {
  metrics: Metrics;
}

export default function StaffDashboard({ metrics }: StaffDashboardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-semibold text-gray-900">Staff Dashboard</h2>
      </div>

      <div className="space-y-4">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="text-sm text-blue-600 font-medium mb-1">Active Fills in Progress</div>
          <div className="text-2xl font-bold text-blue-900">{metrics.activeFills}</div>
        </div>

        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="text-sm text-green-600 font-medium mb-1">Recently Filled Cancellations</div>
          <div className="text-2xl font-bold text-green-900">{metrics.slotsSavedToday}</div>
          <div className="text-xs text-green-700 mt-1">Today</div>
        </div>

        <div className="pt-4 border-t border-gray-200">
          <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors">
            Manual Override
          </button>
          <p className="text-xs text-gray-500 mt-2 text-center">Override AI recommendations</p>
        </div>
      </div>
    </div>
  );
}

