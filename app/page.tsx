import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex flex-col">
      <nav className="px-8 py-6 flex items-center justify-between">
        <span className="font-bold text-lg">SLA Desk</span>
        <Link href="/login">
          <Button variant="outline">Log in</Button>
        </Link>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">
          Customer support, organized around what matters most.
        </h1>
        <p className="mt-4 text-lg text-gray-500 max-w-xl">
          Track tickets, meet SLA deadlines, and give your customers the
          answers they need — all in one place.
        </p>
        <div className="mt-8 flex gap-4">
          <Link href="/login">
            <Button size="lg">Get started</Button>
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
          <div className="p-6 rounded-xl bg-white border shadow-sm text-left">
            <div className="text-2xl mb-2">🎯</div>
            <h3 className="font-semibold">Track every ticket</h3>
            <p className="text-sm text-gray-500 mt-1">
              A clear view of every customer issue, from open to resolved.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-white border shadow-sm text-left">
            <div className="text-2xl mb-2">⏱️</div>
            <h3 className="font-semibold">Never miss an SLA</h3>
            <p className="text-sm text-gray-500 mt-1">
              Automatic deadline tracking based on ticket priority.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-white border shadow-sm text-left">
            <div className="text-2xl mb-2">🔒</div>
            <h3 className="font-semibold">Secure by design</h3>
            <p className="text-sm text-gray-500 mt-1">
              Role-based access keeps customer and agent data separate.
            </p>
          </div>
        </div>
      </main>

      <footer className="px-8 py-6 text-center text-sm text-gray-400">
        Built with Next.js, Spring Boot, and PostgreSQL.
      </footer>
    </div>
  );
}