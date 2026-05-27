# Health Records System

Secure storage and management of patient health records. Patients access medical history, prescriptions, and lab reports. Healthcare providers update records and monitor progress.

## Modules

1. **Authentication** — Login, Register, Forgot Password (Patient / Doctor / Admin)
2. **Patient** — Dashboard, Medical Records, Prescriptions, Lab Reports, Profile, Appointments
3. **Doctor** — Dashboard, Patient list, Appointments, Add records, Prescriptions, Monitoring, Schedule
4. **Admin** — Dashboard, Manage Patients/Doctors, System Reports
5. **Appointments** — Book, History, Doctor Schedule
6. **Notifications** — Appointment alerts, Prescription reminders

## Patient navigation flow

Login → Dashboard → Medical Records → Prescriptions → Lab Reports

## Quick start

```bash
npm install
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Demo accounts

| Role    | Email                      | Password     |
|---------|----------------------------|--------------|
| Patient | patient@healthrecords.com  | password123  |
| Doctor  | doctor@healthrecords.com   | password123  |
| Admin   | admin@healthrecords.com    | password123  |

## Tech stack

- Next.js 14 (App Router)
- TypeScript + Tailwind CSS
- Prisma + SQLite
- JWT session cookies (httpOnly)

## Scripts

- `npm run dev` — Development server
- `npm run build` — Production build
- `npm run db:setup` — Create database and seed demo data
