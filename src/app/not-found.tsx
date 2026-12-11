import Link from "next/link";
import { BookButton, LinkButton } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";

export default function NotFound() {
  return (
    <section className="bg-night on-dark grain relative flex min-h-[80dvh] items-center overflow-hidden pt-28 pb-16">
      <div className="container-page relative z-10 text-center">
        <p className="font-display text-8xl font-semibold text-accent sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl font-semibold sm:text-5xl">This road does not lead anywhere</h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-navy-100">
          The page you are looking for has moved or does not exist. Let us get you back on route.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <LinkButton href="/" size="lg" variant="secondary">
            Back to home
          </LinkButton>
          <BookButton size="lg" />
        </div>
        <p className="mt-8 text-sm text-navy-100">
          Or try{" "}
          <Link href="/services" className="underline">
            Services
          </Link>
          ,{" "}
          <Link href="/fleet" className="underline">
            Fleet
          </Link>
          ,{" "}
          <Link href="/airports" className="underline">
            Airports
          </Link>{" "}
          or call{" "}
          <a href={siteConfig.phoneHref} className="underline">
            {siteConfig.phoneDisplay}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
