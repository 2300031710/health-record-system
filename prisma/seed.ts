import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@healthrecords.com" },
    update: {},
    create: {
      email: "admin@healthrecords.com",
      passwordHash,
      role: "ADMIN",
      name: "System Admin",
      phone: "+1-555-0100",
    },
  });

  const doctor1 = await prisma.user.upsert({
    where: { email: "doctor@healthrecords.com" },
    update: {},
    create: {
      email: "doctor@healthrecords.com",
      passwordHash,
      role: "DOCTOR",
      name: "Dr. Sarah Mitchell",
      phone: "+1-555-0200",
      specialty: "General Medicine",
    },
  });

  const doctor2 = await prisma.user.upsert({
    where: { email: "doctor2@healthrecords.com" },
    update: {},
    create: {
      email: "doctor2@healthrecords.com",
      passwordHash,
      role: "DOCTOR",
      name: "Dr. James Chen",
      phone: "+1-555-0201",
      specialty: "Cardiology",
    },
  });

  const patient1 = await prisma.user.upsert({
    where: { email: "patient@healthrecords.com" },
    update: {},
    create: {
      email: "patient@healthrecords.com",
      passwordHash,
      role: "PATIENT",
      name: "John Anderson",
      phone: "+1-555-0300",
      dateOfBirth: new Date("1990-05-15"),
      address: "123 Oak Street, Springfield",
    },
  });

  const patient2 = await prisma.user.upsert({
    where: { email: "patient2@healthrecords.com" },
    update: {},
    create: {
      email: "patient2@healthrecords.com",
      passwordHash,
      role: "PATIENT",
      name: "Emily Davis",
      phone: "+1-555-0301",
      dateOfBirth: new Date("1985-11-22"),
      address: "456 Maple Ave, Springfield",
    },
  });

  await prisma.medicalRecord.deleteMany({
    where: { patientId: patient1.id },
  });

  await prisma.medicalRecord.createMany({
    data: [
      {
        patientId: patient1.id,
        doctorId: doctor1.id,
        diagnosis: "Seasonal Allergic Rhinitis",
        treatment: "Antihistamines, nasal spray",
        notes: "Symptoms improved with treatment",
        visitDate: new Date("2025-03-10"),
      },
      {
        patientId: patient1.id,
        doctorId: doctor1.id,
        diagnosis: "Hypertension (Stage 1)",
        treatment: "Lifestyle modification, monitor BP weekly",
        notes: "Follow-up in 4 weeks",
        visitDate: new Date("2025-04-15"),
      },
    ],
  });

  await prisma.prescription.deleteMany({ where: { patientId: patient1.id } });
  await prisma.prescription.createMany({
    data: [
      {
        patientId: patient1.id,
        doctorId: doctor1.id,
        medicine: "Lisinopril",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Take in the morning with water",
      },
      {
        patientId: patient1.id,
        doctorId: doctor1.id,
        medicine: "Cetirizine",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "14 days",
        instructions: "Take at bedtime if drowsy",
      },
    ],
  });

  await prisma.labReport.deleteMany({ where: { patientId: patient1.id } });
  await prisma.labReport.createMany({
    data: [
      {
        patientId: patient1.id,
        doctorId: doctor1.id,
        title: "Complete Blood Count",
        reportType: "Blood Test",
        results:
          "WBC: 7.2 K/uL (normal), RBC: 4.8 M/uL (normal), Hemoglobin: 14.2 g/dL (normal), Platelets: 250 K/uL (normal)",
        reportDate: new Date("2025-04-01"),
      },
      {
        patientId: patient1.id,
        doctorId: doctor2.id,
        title: "Chest X-Ray",
        reportType: "Scan",
        results: "No acute cardiopulmonary abnormality. Lungs clear.",
        reportDate: new Date("2025-04-20"),
      },
    ],
  });

  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  nextWeek.setHours(10, 0, 0, 0);

  await prisma.appointment.deleteMany({ where: { patientId: patient1.id } });
  await prisma.appointment.create({
    data: {
      patientId: patient1.id,
      doctorId: doctor1.id,
      dateTime: nextWeek,
      reason: "Blood pressure follow-up",
      status: "SCHEDULED",
    },
  });

  await prisma.notification.deleteMany({ where: { userId: patient1.id } });
  await prisma.notification.createMany({
    data: [
      {
        userId: patient1.id,
        type: "APPOINTMENT",
        title: "Upcoming Appointment",
        message: `You have an appointment with Dr. Sarah Mitchell on ${nextWeek.toLocaleDateString()}`,
      },
      {
        userId: patient1.id,
        type: "PRESCRIPTION",
        title: "Prescription Reminder",
        message: "Remember to take Lisinopril 10mg this morning",
      },
    ],
  });

  await prisma.systemReport.deleteMany();
  await prisma.systemReport.createMany({
    data: [
      {
        title: "Monthly Patient Activity",
        description: "Summary of patient visits and record updates for April 2025",
        data: JSON.stringify({ visits: 45, newPatients: 8, prescriptions: 62 }),
      },
      {
        title: "System Health Check",
        description: "All services operational. Database backup completed.",
        data: JSON.stringify({ status: "healthy", uptime: "99.9%" }),
      },
    ],
  });

  console.log("Seed completed:");
  console.log("  Admin:   admin@healthrecords.com / password123");
  console.log("  Doctor:  doctor@healthrecords.com / password123");
  console.log("  Patient: patient@healthrecords.com / password123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
