import Link from "next/link";

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 flex-col justify-between bg-gradient-to-br from-primary-800 to-medical-teal p-12 text-white lg:flex">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="text-2xl">⚕</span> Health Records
        </Link>
        <div>
          <h2 className="text-3xl font-bold">Your health, securely managed</h2>
          <p className="mt-4 text-primary-100">
            Access medical history, prescriptions, and lab reports. Healthcare providers
            stay connected while your data stays private.
          </p>
        </div>
        <p className="text-sm text-primary-200">HIPAA-aware design • Encrypted sessions</p>
      </div>
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link href="/" className="mb-8 inline-flex items-center gap-2 text-primary-600 lg:hidden">
            <span className="text-xl">⚕</span>
            <span className="font-bold">Health Records</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          {subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
