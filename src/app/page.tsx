import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-800 to-medical-teal">
      <header className="border-b border-white/10 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-xl">
              ⚕
            </div>
            <span className="text-lg font-bold text-white">Health Records System</span>
          </div>
          <div className="flex gap-3">
            <Link href="/login" className="btn-secondary !border-white/20 !bg-white/10 !text-white hover:!bg-white/20">
              Sign In
            </Link>
            <Link href="/register" className="btn-primary !bg-white !text-primary-700 hover:!bg-slate-100">
              Register
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Secure Health Records Management
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-200">
          Patients access medical history, prescriptions, and lab reports. Healthcare providers
          update records and monitor progress — with privacy and compliance built in.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/login" className="btn-primary px-8 py-3 text-base">
            Patient / Doctor / Admin Login
          </Link>
          <Link href="/register" className="btn-secondary px-8 py-3 text-base !border-white/30 !text-white hover:!bg-white/10">
            Create Account
          </Link>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          {[
            { title: "Patients", desc: "View history, prescriptions, lab reports, and book appointments" },
            { title: "Doctors", desc: "Manage records, prescriptions, and monitor patient progress" },
            { title: "Admins", desc: "Manage users, doctors, and system reports" },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-white/10 bg-white/5 p-6 text-left backdrop-blur">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
