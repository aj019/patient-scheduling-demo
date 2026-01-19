export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  currentAppointmentDate: string; // ISO date string
  optInForEarlier: boolean;
  shortNoticeAllowed: boolean;
  pastAcceptanceRate: number; // 0-1
  averageResponseTime: number; // minutes
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string; // ISO date string
  time: string; // HH:mm format
  status: 'scheduled' | 'cancelled' | 'filled';
  cancelledAt?: string;
}

export interface WaitlistEntry {
  patientId: string;
  patient: Patient;
  score: number;
  reason: string;
  contacted: boolean;
  responded: boolean;
  responseTime?: number; // minutes
}

export interface Metrics {
  slotsSavedToday: number;
  revenueRecovered: number;
  averageTimeToFill: number; // minutes
  activeFills: number;
}

export interface OutreachState {
  status: 'idle' | 'contacting' | 'waiting' | 'accepted' | 'declined' | 'timeout';
  patientId?: string;
  patientName?: string;
  message?: string;
  countdown?: number; // seconds
  startTime?: number;
}

