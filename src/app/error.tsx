"use client";

import { useEffect } from "react";
import { Button, LinkButton } from "@/components/ui/Button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-night on-dark flex min-h-[80dvh] items-center pt-28 pb-16">
      <div className="container-page text-center">
        <h1 className="text-3xl font-semibold sm:text-5xl">Something went wrong</h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-navy-100">
          We hit an unexpected problem. Please try again, or head back to the home page.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button size="lg" onClick={reset}>
            Try again
          </Button>
          <LinkButton href="/" size="lg" variant="outline">
            Back to home
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
