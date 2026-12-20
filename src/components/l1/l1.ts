import { useEffect, useState } from "react";

// Starknet L1 milestones, from l1.starknet.io and github.com/starkware-libs/starknet-l1.
// Announced on 2026-12-03 as "public testnet within 45 days" (no exact date yet).
// Update this when an official date is published.
export const STARKNET_L1_TESTNET_DATE = new Date("2027-01-17T00:00:00Z");
export const STARKNET_L1_URL = "https://l1.starknet.io";
export const STARKNET_L1_REPO_URL = "https://github.com/starkware-libs/starknet-l1";

const DAY_MS = 24 * 60 * 60 * 1000;

export function getDaysToL1Testnet() {
  return Math.ceil((STARKNET_L1_TESTNET_DATE.getTime() - Date.now()) / DAY_MS);
}

// Days left before the L1 testnet, computed on the client only (refreshed hourly),
// so statically generated pages never show a stale number. Null until mounted.
export function useDaysToL1Testnet() {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    setDaysLeft(getDaysToL1Testnet());
    const interval = setInterval(() => setDaysLeft(getDaysToL1Testnet()), 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return daysLeft;
}
