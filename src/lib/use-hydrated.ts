"use client";

import { useEffect, useState } from "react";

/** True only after client mount — use to avoid opacity:0 SSR shells. */
export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
}
