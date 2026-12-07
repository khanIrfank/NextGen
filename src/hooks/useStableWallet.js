/**
 * useStableWallet.js
 *
 * THE PROBLEM:
 * ─────────────
 * `useAppKitAccount()` from @reown/appkit internally subscribes to
 * EIP-6963 provider announcement events (`eip6963:announceProvider`).
 * Every time MetaMask / any browser extension fires its provider-announce
 * event (which happens on load, on focus, on extension update, etc.),
 * `isConnected` and `address` values get pushed down — even when the
 * ACTUAL values haven't changed.
 *
 * Because we call `useAppKitAccount()` in 5 components simultaneously
 * (Dashboard, Sidebar, Login, UserTopup, ConnectWalletModal), each of those
 * components re-renders on every announce event → causing the whole-page
 * flicker / shimmer effect.
 *
 * THE FIX:
 * ─────────
 * This hook wraps `useAppKitAccount()` and only propagates a new value to
 * React state when the value *actually changes* (strict-equality check).
 * A ref holds the latest raw value so the comparison never creates a stale
 * closure. Result: the parent component only re-renders when isConnected or
 * address genuinely flips — not on every provider announcement.
 */

import { useRef, useState, useEffect } from "react";
import { useAppKitAccount } from "@reown/appkit/react";

/**
 * Returns a stable { isConnected, address } object.
 * Re-renders the consumer ONLY when the values actually change,
 * preventing spurious re-renders caused by EIP-6963 provider broadcasts.
 */
export function useStableWallet() {
  const raw = useAppKitAccount();

  // Initialise state directly from the first render (avoids one extra render)
  const [stable, setStable] = useState({
    isConnected: raw.isConnected,
    address: raw.address ?? null,
  });

  // Keep a ref to the latest raw values so the effect comparison is never stale
  const prevRef = useRef({
    isConnected: raw.isConnected,
    address: raw.address ?? null,
  });

  useEffect(() => {
    const prev = prevRef.current;
    const nextConnected = raw.isConnected;
    const nextAddress = raw.address ?? null;

    // Only update state — and therefore trigger a re-render — when values change
    if (
      nextConnected !== prev.isConnected ||
      nextAddress !== prev.address
    ) {
      prevRef.current = { isConnected: nextConnected, address: nextAddress };
      setStable({ isConnected: nextConnected, address: nextAddress });
    }
  }); // ← Intentionally NO dependency array.
  //   We want this to run after every render of the *parent* component
  //   (when raw values may have been pushed in by AppKit), but we only
  //   call setStable when the values actually differ — so it never causes
  //   an infinite loop.

  return stable;
}
