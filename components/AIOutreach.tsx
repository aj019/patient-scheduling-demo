'use client';

import { useEffect, useState } from 'react';
import { OutreachState } from '@/types';
import { MessageSquare, Clock, CheckCircle, XCircle } from 'lucide-react';

interface AIOutreachProps {
  outreachState: OutreachState;
}

export default function AIOutreach({ outreachState }: AIOutreachProps) {
  const [countdown, setCountdown] = useState(outreachState.countdown || 0);

  useEffect(() => {
    if (outreachState.status === 'waiting' && outreachState.countdown) {
      setCountdown(outreachState.countdown);
      const interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    } else if (outreachState.countdown) {
      setCountdown(outreachState.countdown);
    }
  }, [outreachState.status, outreachState.countdown]);

  if (outreachState.status === 'idle') {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-semibold text-gray-900">AI Outreach</h2>
        </div>
        <div className="text-center py-8 text-gray-500">
          <p>No active outreach</p>
          <p className="text-sm mt-2">Waiting for appointment cancellation</p>
        </div>
      </div>
    );
  }

  const getStatusColor = () => {
    switch (outreachState.status) {
      case 'contacting':
        return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'waiting':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'accepted':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'declined':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'timeout':
        return 'text-gray-600 bg-gray-50 border-gray-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = () => {
    switch (outreachState.status) {
      case 'accepted':
        return <CheckCircle className="w-5 h-5" />;
      case 'declined':
      case 'timeout':
        return <XCircle className="w-5 h-5" />;
      default:
        return <MessageSquare className="w-5 h-5" />;
    }
  };

  const getStatusText = () => {
    switch (outreachState.status) {
      case 'contacting':
        return 'Sending message...';
      case 'waiting':
        return 'Waiting for response...';
      case 'accepted':
        return 'Patient accepted!';
      case 'declined':
        return 'Patient declined';
      case 'timeout':
        return 'Response timeout';
      default:
        return 'Active';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <MessageSquare className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-semibold text-gray-900">AI Outreach</h2>
        <span className={`ml-auto px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor()}`}>
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            {getStatusText()}
          </div>
        </span>
      </div>

      {outreachState.patientName && (
        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-1">Contacting patient:</div>
          <div className="font-semibold text-gray-900">{outreachState.patientName}</div>
        </div>
      )}

      {outreachState.message && (
        <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="text-xs text-gray-500 mb-2 font-medium">OUTBOUND MESSAGE</div>
          <div className="text-gray-900">{outreachState.message}</div>
        </div>
      )}

      {outreachState.status === 'waiting' && countdown > 0 && (
        <div className="flex items-center gap-2 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <Clock className="w-5 h-5 text-yellow-600" />
          <div className="flex-1">
            <div className="text-sm font-medium text-yellow-900">Response window</div>
            <div className="text-2xl font-bold text-yellow-700">{countdown}s</div>
          </div>
        </div>
      )}

      {outreachState.status === 'accepted' && (
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 text-green-700">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">Patient accepted the earlier appointment!</span>
          </div>
        </div>
      )}

      {(outreachState.status === 'declined' || outreachState.status === 'timeout') && (
        <div className="p-4 bg-red-50 rounded-lg border border-red-200">
          <div className="flex items-center gap-2 text-red-700">
            <XCircle className="w-5 h-5" />
            <span className="font-medium">
              {outreachState.status === 'declined' 
                ? 'Patient declined. Trying next patient...' 
                : 'No response received. Trying next patient...'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

