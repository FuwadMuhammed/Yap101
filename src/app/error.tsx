"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { Yapper } from "@/components/brand/mascot";
import { YapButton, YapLink } from "@/components/yap/yap-button";

/** Shown when a page crashes. The root layout (fonts, demo banner, toaster) stays in place. */
export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-5 px-5 py-16 text-center">
      <Yapper shape="blob" color="#f4a3c0" mood="sleepy" className="size-28" />
      <h1 className="text-[38px]">Oops, we tripped over our words</h1>
      <p className="text-stone max-w-sm">Something went wrong on this page. Your saved yaps are safe. Try again, or head back to today.</p>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <YapButton size="lg" onClick={() => retry()}>Try again</YapButton>
        <YapLink href="/home" variant="soft" size="lg">Back to today</YapLink>
      </div>
    </main>
  );
}
