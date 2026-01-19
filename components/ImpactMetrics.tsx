'use client';

import { Metrics } from '@/types';
import { DollarSign, Clock, CheckCircle } from 'lucide-react';

interface ImpactMetricsProps {
  metrics: Metrics;
}

export default function ImpactMetrics({ metrics }: ImpactMetricsProps) {
  return (
    <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg shadow-sm border border-primary-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <CheckCircle className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-semibold text-gray-900">Impact Metrics</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 border border-primary-200">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <div className="text-sm text-gray-600 font-medium">Slots Saved Today</div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{metrics.slotsSavedToday}</div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-primary-200">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-green-600" />
            <div className="text-sm text-gray-600 font-medium">Revenue Recovered</div>
          </div>
          <div className="text-3xl font-bold text-gray-900">
            ${metrics.revenueRecovered.toLocaleString()}
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-primary-200">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <div className="text-sm text-gray-600 font-medium">Avg Time to Fill</div>
          </div>
          <div className="text-3xl font-bold text-gray-900">
            {metrics.averageTimeToFill > 0 
              ? `${metrics.averageTimeToFill.toFixed(1)}m`
              : '—'}
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-white rounded-lg border border-primary-200">
        <div className="text-sm text-gray-600">
          <span className="font-semibold text-gray-900">Operational Impact:</span> Automated waitlist
          management reduces manual scheduling work and prevents revenue loss from unfilled cancellations.
        </div>
      </div>
    </div>
  );
}

