# Legion Health - Patient Scheduling Demo

A clickable demo web app showcasing AI-powered dynamic waitlist functionality for healthcare scheduling. This demo illustrates how last-minute appointment cancellations are automatically filled using an intelligent waitlist system.

## Features

- **Appointment Calendar**: View and cancel today's appointments
- **Dynamic Waitlist**: AI-ranked list of patients who can fill cancelled slots
- **AI Outreach Simulation**: Automated patient contact with response tracking
- **Auto-Scheduling**: Automatic slot filling when patients accept
- **Real-time Metrics**: Track slots saved, revenue recovered, and fill times
- **Staff Dashboard**: Monitor active fills and recent completions

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use the Demo

1. **Cancel an Appointment**: Click the "Cancel" button on any scheduled appointment in the calendar
2. **Watch the Waitlist**: The system automatically generates a ranked waitlist of eligible patients
3. **Observe AI Outreach**: The top-ranked patient is contacted automatically
4. **See the Response**: The patient responds (simulated based on their profile)
5. **Automatic Fill**: If accepted, the slot is filled automatically and metrics update

The entire process completes in under one minute, demonstrating operational efficiency and revenue recovery.

## Tech Stack

- **Next.js 14** - React framework with API routes
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library
- **In-memory data store** - No database required for demo

## Demo Constraints

- No real EHR integrations
- No authentication required
- Mock patient and appointment data
- Simulated AI behavior with deterministic scoring
- All data is in-memory (resets on server restart)

## AI Scoring Algorithm

Patients are ranked based on:
- Past acceptance rate (0-40 points)
- Opt-in status (20 points)
- Short notice preference (15 points)
- Appointment date proximity (0-25 points)
- Average response time (0-10 points)

Total score: 0-100 (higher is better)

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── page.tsx          # Main demo page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/           # React components
├── lib/
│   └── data.ts          # In-memory data store
├── types/
│   └── index.ts         # TypeScript types
└── package.json
```

## License

This is a demo application for demonstration purposes only.

