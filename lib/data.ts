import { Patient, Appointment, Metrics, WaitlistEntry, OutreachState } from '@/types';

// Mock patient data
export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '(555) 123-4567',
    currentAppointmentDate: '2024-01-15',
    optInForEarlier: true,
    shortNoticeAllowed: true,
    pastAcceptanceRate: 0.85,
    averageResponseTime: 3,
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'm.chen@email.com',
    phone: '(555) 234-5678',
    currentAppointmentDate: '2024-01-16',
    optInForEarlier: true,
    shortNoticeAllowed: false,
    pastAcceptanceRate: 0.72,
    averageResponseTime: 8,
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily.r@email.com',
    phone: '(555) 345-6789',
    currentAppointmentDate: '2024-01-17',
    optInForEarlier: true,
    shortNoticeAllowed: true,
    pastAcceptanceRate: 0.91,
    averageResponseTime: 2,
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david.k@email.com',
    phone: '(555) 456-7890',
    currentAppointmentDate: '2024-01-18',
    optInForEarlier: false,
    shortNoticeAllowed: true,
    pastAcceptanceRate: 0.65,
    averageResponseTime: 12,
  },
  {
    id: '5',
    name: 'Jessica Martinez',
    email: 'j.martinez@email.com',
    phone: '(555) 567-8901',
    currentAppointmentDate: '2024-01-19',
    optInForEarlier: true,
    shortNoticeAllowed: true,
    pastAcceptanceRate: 0.88,
    averageResponseTime: 4,
  },
  {
    id: '6',
    name: 'Robert Taylor',
    email: 'r.taylor@email.com',
    phone: '(555) 678-9012',
    currentAppointmentDate: '2024-01-20',
    optInForEarlier: true,
    shortNoticeAllowed: false,
    pastAcceptanceRate: 0.78,
    averageResponseTime: 6,
  },
];

// In-memory data store
class DataStore {
  private appointments: Appointment[] = [];
  private metrics: Metrics = {
    slotsSavedToday: 0,
    revenueRecovered: 0,
    averageTimeToFill: 0,
    activeFills: 0,
  };
  private outreachState: OutreachState = { status: 'idle' };
  private waitlist: WaitlistEntry[] = [];
  private fillTimes: number[] = []; // Track fill times for average calculation

  constructor() {
    // Initialize with today's appointments
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    
    // Update patient appointment dates to be in the future
    const futureDate1 = new Date(today);
    futureDate1.setDate(today.getDate() + 3);
    const futureDate2 = new Date(today);
    futureDate2.setDate(today.getDate() + 4);
    const futureDate3 = new Date(today);
    futureDate3.setDate(today.getDate() + 5);
    const futureDate4 = new Date(today);
    futureDate4.setDate(today.getDate() + 6);
    
    mockPatients[0].currentAppointmentDate = futureDate1.toISOString().split('T')[0];
    mockPatients[1].currentAppointmentDate = futureDate2.toISOString().split('T')[0];
    mockPatients[2].currentAppointmentDate = futureDate3.toISOString().split('T')[0];
    mockPatients[3].currentAppointmentDate = futureDate4.toISOString().split('T')[0];
    mockPatients[4].currentAppointmentDate = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    mockPatients[5].currentAppointmentDate = new Date(today.getTime() + 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    this.appointments = [
      {
        id: 'apt-1',
        patientId: '1',
        patientName: 'Sarah Johnson',
        date: todayStr,
        time: '09:00',
        status: 'scheduled',
      },
      {
        id: 'apt-2',
        patientId: '2',
        patientName: 'Michael Chen',
        date: todayStr,
        time: '10:30',
        status: 'scheduled',
      },
      {
        id: 'apt-3',
        patientId: '3',
        patientName: 'Emily Rodriguez',
        date: todayStr,
        time: '14:00',
        status: 'scheduled',
      },
      {
        id: 'apt-4',
        patientId: '4',
        patientName: 'David Kim',
        date: todayStr,
        time: '15:30',
        status: 'scheduled',
      },
    ];
  }

  getAppointments(): Appointment[] {
    return this.appointments;
  }

  getMetrics(): Metrics {
    return { ...this.metrics };
  }

  getWaitlist(): WaitlistEntry[] {
    return [...this.waitlist];
  }

  getOutreachState(): OutreachState {
    return { ...this.outreachState };
  }

  getPatient(id: string): Patient | undefined {
    return mockPatients.find(p => p.id === id);
  }

  getAllPatients(): Patient[] {
    return mockPatients;
  }

  cancelAppointment(appointmentId: string): { appointment: Appointment; waitlist: WaitlistEntry[] } {
    const appointment = this.appointments.find(a => a.id === appointmentId);
    if (!appointment || appointment.status !== 'scheduled') {
      throw new Error('Appointment not found or already cancelled');
    }

    // Mark as cancelled
    appointment.status = 'cancelled';
    appointment.cancelledAt = new Date().toISOString();

    // Generate waitlist
    const cancelledDate = new Date(appointment.date);
    const waitlist = this.generateWaitlist(cancelledDate, appointment.time);
    this.waitlist = waitlist;

    // Update metrics
    this.metrics.activeFills += 1;

    // Start outreach to top patient
    if (waitlist.length > 0) {
      this.startOutreach(waitlist[0]);
    }

    return { appointment, waitlist };
  }

  private generateWaitlist(cancelledDate: Date, cancelledTime: string): WaitlistEntry[] {
    const today = new Date();
    const cancelledDateTime = new Date(`${cancelledDate.toISOString().split('T')[0]}T${cancelledTime}:00`);

    const entries: WaitlistEntry[] = mockPatients
      .filter(patient => {
        const patientDate = new Date(patient.currentAppointmentDate);
        return patientDate > cancelledDateTime && patient.optInForEarlier;
      })
      .map(patient => {
        const score = this.calculateScore(patient, cancelledDateTime);
        const reason = this.getReasonTag(patient, score);
        return {
          patientId: patient.id,
          patient,
          score,
          reason,
          contacted: false,
          responded: false,
        };
      })
      .sort((a, b) => b.score - a.score);

    return entries;
  }

  private calculateScore(patient: Patient, cancelledDateTime: Date): number {
    const patientDate = new Date(patient.currentAppointmentDate);
    const daysDifference = (patientDate.getTime() - cancelledDateTime.getTime()) / (1000 * 60 * 60 * 24);

    // Base score from past acceptance rate (0-40 points)
    let score = patient.pastAcceptanceRate * 40;

    // Opt-in bonus (20 points)
    if (patient.optInForEarlier) {
      score += 20;
    }

    // Short notice bonus (15 points)
    if (patient.shortNoticeAllowed) {
      score += 15;
    }

    // Closer appointment date bonus (0-25 points)
    // Closer dates get higher scores
    const maxDays = 14;
    const daysScore = Math.max(0, 25 * (1 - daysDifference / maxDays));
    score += daysScore;

    // Response time bonus (0-10 points, faster is better)
    const responseScore = Math.max(0, 10 * (1 - patient.averageResponseTime / 30));
    score += responseScore;

    return Math.min(100, Math.round(score * 10) / 10);
  }

  private getReasonTag(patient: Patient, score: number): string {
    if (score >= 90) return 'High likelihood to accept';
    if (score >= 75) return 'Very likely to accept';
    if (score >= 60) return 'Likely to accept';
    if (score >= 45) return 'Moderate likelihood';
    return 'Lower likelihood';
  }

  startOutreach(entry: WaitlistEntry): void {
    this.outreachState = {
      status: 'contacting',
      patientId: entry.patientId,
      patientName: entry.patient.name,
      message: this.generateMessage(entry.patient),
      countdown: 30, // 30 second response window
      startTime: Date.now(),
    };
    entry.contacted = true;

    // Transition to waiting after 1 second
    setTimeout(() => {
      if (this.outreachState.status === 'contacting' && this.outreachState.patientId === entry.patientId) {
        this.outreachState.status = 'waiting';
        // Start countdown timer
        let remaining = 30;
        const countdownInterval = setInterval(() => {
          remaining -= 1;
          if (this.outreachState.patientId === entry.patientId && this.outreachState.status === 'waiting') {
            this.outreachState.countdown = remaining;
          }
          if (remaining <= 0 || this.outreachState.status !== 'waiting') {
            clearInterval(countdownInterval);
          }
        }, 1000);
      }
    }, 1000);

    // Simulate patient response after their average response time
    const responseDelay = Math.min(entry.patient.averageResponseTime * 1000, 25000); // Cap at 25 seconds for demo
    setTimeout(() => {
      if (this.outreachState.patientId === entry.patientId) {
        this.simulateResponse(entry);
      }
    }, responseDelay);
  }

  private generateMessage(patient: Patient): string {
    const messages = [
      `Hi ${patient.name.split(' ')[0]}, we have an earlier appointment available today. Would you like to move your appointment up?`,
      `${patient.name.split(' ')[0]}, a spot opened up earlier today. Interested in taking it?`,
      `Good news ${patient.name.split(' ')[0]}! We can see you earlier today if you're available.`,
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  simulateResponse(entry: WaitlistEntry): void {
    // Only process if this is still the active outreach
    if (this.outreachState.patientId !== entry.patientId) {
      return;
    }

    // Simulate acceptance based on score (higher score = more likely to accept)
    const acceptProbability = entry.score / 100;
    const accepted = Math.random() < acceptProbability;

    if (accepted) {
      this.outreachState.status = 'accepted';
      entry.responded = true;
      entry.responseTime = (Date.now() - (this.outreachState.startTime || 0)) / 1000 / 60;
      
      // Auto-fill the appointment
      setTimeout(() => {
        this.fillAppointment(entry);
      }, 1000);
    } else {
      this.outreachState.status = 'declined';
      entry.responded = true;
      
      // Try next patient after 2 seconds
      setTimeout(() => {
        this.tryNextPatient();
      }, 2000);
    }
  }

  tryNextPatient(): void {
    // Find next uncontacted patient or one that was declined
    const nextEntry = this.waitlist.find(e => {
      if (e.responded) return false;
      if (!e.contacted) return true;
      return false;
    });
    
    if (nextEntry) {
      this.startOutreach(nextEntry);
    } else {
      this.outreachState.status = 'timeout';
      this.metrics.activeFills = Math.max(0, this.metrics.activeFills - 1);
    }
  }

  fillAppointment(entry: WaitlistEntry): void {
    const cancelledAppt = this.appointments.find(a => a.status === 'cancelled');
    if (!cancelledAppt) return;

    // Find the cancelled appointment and fill it
    cancelledAppt.status = 'filled';
    cancelledAppt.patientId = entry.patientId;
    cancelledAppt.patientName = entry.patient.name;

    // Update metrics
    const fillTime = entry.responseTime || 5;
    this.fillTimes.push(fillTime);
    this.metrics.slotsSavedToday += 1;
    this.metrics.revenueRecovered += 150; // $150 per appointment
    this.metrics.averageTimeToFill = this.fillTimes.reduce((a, b) => a + b, 0) / this.fillTimes.length;
    this.metrics.activeFills = Math.max(0, this.metrics.activeFills - 1);
    
    // Update patient's current appointment date to today
    entry.patient.currentAppointmentDate = cancelledAppt.date;

    // Reset outreach state after showing confirmation
    setTimeout(() => {
      this.outreachState = { status: 'idle' };
      this.waitlist = [];
    }, 5000);
  }

  resetOutreach(): void {
    this.outreachState = { status: 'idle' };
  }
}

// Singleton instance
export const dataStore = new DataStore();

