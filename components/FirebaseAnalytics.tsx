'use client';

import { useEffect } from 'react';

async function startAnalytics() {
  const { getAnalytics, isSupported } = await import('firebase/analytics');
  const { firebaseApp } = await import('@/lib/firebase');
  if (await isSupported()) getAnalytics(firebaseApp);
}

/** Starts Google Analytics on the live site only, after the page has loaded. */
export default function FirebaseAnalytics() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    startAnalytics().catch((error) => console.warn('Analytics did not start', error));
  }, []);
  return null;
}
