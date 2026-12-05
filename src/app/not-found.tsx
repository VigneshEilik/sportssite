import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-ink px-6 pt-24 text-center">
      <div>
        <p className="display text-outline text-[30vw] leading-none md:text-[18vw]">404</p>
        <h1 className="display -mt-6 text-4xl text-white md:text-6xl">Out of bounds</h1>
        <p className="mt-4 text-white/60">This page isn&apos;t on the field. Let&apos;s get you back in the game.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">Home</Link>
          <Link href="/products/" className="btn btn-ghost">Products</Link>
        </div>
      </div>
    </section>
  );
}
