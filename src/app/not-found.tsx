import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[68vh] flex items-center justify-center px-5 sm:px-8 py-24">
      <div className="max-w-xl text-center space-y-6">
        <p className="text-[11px] uppercase tracking-[0.28em] text-accent font-medium">
          Error 404
        </p>
        <h1 className="font-serif text-6xl sm:text-7xl text-fg leading-none">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-fg-muted leading-relaxed">
          The page or service you requested does not exist or may have moved.
          Return home or explore our active divisions below.
        </p>
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-md bg-accent text-on-accent text-xs uppercase tracking-[0.15em] font-semibold hover:bg-accent-hover transition-colors w-full sm:w-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-md border border-border text-fg text-xs uppercase tracking-[0.15em] font-medium hover:border-accent hover:text-accent transition-colors w-full sm:w-auto"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
