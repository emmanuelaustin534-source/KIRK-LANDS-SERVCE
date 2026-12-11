import Link from "next/link";
import { BookButton, CallButton } from "@/components/ui/Button";
import { MagneticWrap } from "@/components/ui/MagneticWrap";

/** "Ready to Ride in Comfort?" - the closing call to action rendered at the end of every page. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="bg-surface py-16 sm:py-20">
      <div className="container-page">
        <div className="bg-night on-dark grain relative overflow-hidden rounded-[2rem] px-6 py-14 text-center shadow-lift sm:px-12 sm:py-20">
          <h2 id="cta-heading" className="mx-auto max-w-2xl text-3xl font-semibold sm:text-5xl">
            Ready to Ride in Comfort?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-navy-100">Book your luxury transfer today.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MagneticWrap>
              <BookButton size="lg" />
            </MagneticWrap>
            <CallButton size="lg" />
          </div>
          <p className="mt-6 text-sm text-navy-200">
            Prefer a price first?{" "}
            <Link href="/book#quote" className="font-semibold text-white underline underline-offset-4">
              Request a quote
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
