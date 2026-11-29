"use client"; // Error boundaries must be Client Components

import "./globals.css";

/**
 * Last-resort screen when the root layout itself crashes. It replaces the whole document,
 * so it brings its own <html>/<body> and stays free of app components that might be the cause.
 */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  console.error(error);
  return (
    <html lang="en">
      <body className="bg-grid text-ink flex min-h-dvh flex-col items-center justify-center gap-5 px-5 py-16 text-center font-sans antialiased">
        <title>Something went wrong · Yap101</title>
        <h1 className="text-[34px] leading-tight font-bold">Oops, Yap101 hit a snag</h1>
        <p className="text-stone max-w-sm">Your saved yaps are safe. Try again, or reload the page.</p>
        <div className="flex w-full max-w-xs flex-col gap-3">
          <button type="button" onClick={() => retry()} className="bg-ink h-14 rounded-full text-base font-semibold text-white">Try again</button>
          <a href="/home" className="h-14 rounded-full bg-white text-base leading-[3.5rem] font-semibold shadow-sm">Back to today</a>
        </div>
      </body>
    </html>
  );
}
