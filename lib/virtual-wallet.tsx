import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { ACTIVITY, DEFAULT_POINTS, type CasinoCategory } from "@/constants/lucky-data";

export type VirtualActivity = {
  id: string;
  label: string;
  meta: string;
  amount: string;
  accent: "mint" | "coral" | "violetSoft";
  createdAt: number;
};

export type RoundResult = {
  won: boolean;
  stake: number;
  payout: number;
  net: number;
  multiplier: number;
  label: string;
};

type WalletContextValue = {
  points: number;
  activity: VirtualActivity[];
  ready: boolean;
  playRound: (category: CasinoCategory, stake: number) => RoundResult | null;
  addVirtualPoints: (amount: number, label?: string) => void;
  claimDailyReward: () => Promise<boolean>;
};

const STORAGE_KEY = "gmch.virtual-wallet.v1";
const initialActivity: VirtualActivity[] = ACTIVITY.map((item) => ({
  ...item,
  accent: item.accent === "#46E0B0" ? "mint" : item.accent === "#FF7895" ? "coral" : "violetSoft",
  createdAt: 0,
}));

const WalletContext = createContext<WalletContextValue | null>(null);

export function VirtualWalletProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState(DEFAULT_POINTS);
  const [activity, setActivity] = useState<VirtualActivity[]>(initialActivity);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((saved) => {
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as { points?: number; activity?: VirtualActivity[] };
          if (typeof parsed.points === "number" && parsed.points >= 0) setPoints(parsed.points);
          if (Array.isArray(parsed.activity)) setActivity(parsed.activity);
        } catch {}
      }
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ points, activity })).catch(() => {});
  }, [activity, points, ready]);

  const addVirtualPoints = useCallback((amount: number, label = "Virtual points bonus") => {
    if (!Number.isFinite(amount) || amount <= 0) return;
    setPoints((current) => current + Math.floor(amount));
    setActivity((current) => [{
      id: `vp-${Date.now()}-${Math.random()}`,
      label,
      meta: "Free demo points",
      amount: `+${Math.floor(amount).toLocaleString("en-US")} VP`,
      accent: "mint" as const,
      createdAt: Date.now(),
    }, ...current].slice(0, 20));
  }, []);

  const claimDailyReward = useCallback(async () => {
    const today = new Date().toISOString().slice(0, 10);
    const savedKey = `${STORAGE_KEY}.daily`;
    const lastClaim = await AsyncStorage.getItem(savedKey);
    if (lastClaim === today) return false;
    await AsyncStorage.setItem(savedKey, today);
    addVirtualPoints(250, "Daily demo reward");
    return true;
  }, [addVirtualPoints]);

  const playRound = useCallback((category: CasinoCategory, stake: number): RoundResult | null => {
    if (!Number.isFinite(stake) || stake <= 0 || points < stake) return null;
    const winChances: Record<CasinoCategory, number> = { crash: 0.42, slots: 0.48, fishing: 0.52, table: 0.46 };
    const won = Math.random() < winChances[category];
    const multiplierOptions = category === "crash"
      ? [1.35, 1.72, 2.14, 3.25, 5.5]
      : category === "slots"
        ? [1.5, 2, 3, 4]
        : category === "fishing"
          ? [1.25, 1.75, 2.5, 3]
          : [1.5, 2, 2.5, 3.5];
    const multiplier = won ? multiplierOptions[Math.floor(Math.random() * multiplierOptions.length)] : 0;
    const payout = won ? Math.floor(stake * multiplier) : 0;
    const net = won ? payout - stake : -stake;
    setPoints(points - stake + payout);
    setActivity((currentActivity) => [{
      id: `round-${Date.now()}-${Math.random()}`,
      label: `${category[0].toUpperCase()}${category.slice(1)} virtual round`,
      meta: won ? "Simulated win" : "Simulated loss",
      amount: `${net >= 0 ? "+" : ""}${net.toLocaleString("en-US")} VP`,
      accent: (won ? "mint" : "coral") as "mint" | "coral",
      createdAt: Date.now(),
    }, ...currentActivity].slice(0, 20));
    return { won, stake, payout, net, multiplier, label: won ? "Virtual win" : "Virtual loss" };
  }, [points]);

  const value = useMemo(() => ({ points, activity, ready, playRound, addVirtualPoints, claimDailyReward }), [points, activity, ready, playRound, addVirtualPoints, claimDailyReward]);
  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useVirtualWallet() {
  const value = useContext(WalletContext);
  if (!value) throw new Error("useVirtualWallet must be used inside VirtualWalletProvider");
  return value;
}
