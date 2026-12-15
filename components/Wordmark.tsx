import React from 'react';

/** Company name with the single violet dot. `large` is the all-violet hero version. */
export default function Wordmark({ large = false }: { large?: boolean }) {
  if (large) {
    return (
      <span className="block text-shop-violet font-semibold leading-none tracking-[-0.06em] text-[clamp(2.75rem,10vw,6.5rem)]">
        Tidemark Timber
      </span>
    );
  }
  return (
    <span className="text-heading font-semibold whitespace-nowrap">
      Tidemark Timber<span className="text-shop-violet">.</span>
    </span>
  );
}
