import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6 text-center">
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[120px]" style={{ background: "var(--grad)" }} />
      <div className="relative">
        <p className="label text-acid">Error 404</p>
        <h1 className="mt-4 font-display text-[clamp(6rem,25vw,20rem)] font-extrabold leading-[0.8] text-outline">Lost</h1>
        <p className="mt-6 text-lg text-bone/70">This page drifted off into the void.</p>
        <Link href="/" className="label mt-10 inline-block rounded-full bg-bone px-7 py-4 font-semibold text-ink transition-colors hover:bg-acid">
          Take me home →
        </Link>
      </div>
    </section>
  );
}
