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
  roundsPlayed: number;
  roundsWon: number;
  accountId: string;
  switchAccount: (accountId: string) => void;
  environment: VirtualEnvironment;
  setEnvironment: (environment: VirtualEnvironment) => void;
  playRound: (category: CasinoCategory, stake: number) => RoundResult | null;
  addVirtualPoints: (amount: number, label?: string) => void;
  claimDailyReward: () => Promise<boolean>;
  resetEnvironment: () => void;
};

export type VirtualEnvironment = "local" | "beta" | "user";

export const VIRTUAL_ENVIRONMENTS: Array<{ id: VirtualEnvironment; label: string; detail: string }> = [
  { id: "local", label: "Local demo", detail: "Personal on-device sandbox" },
  { id: "beta", label: "Beta arena", detail: "Shared test-environment style" },
  { id: "user", label: "User demo", detail: "Separate fictional-player profile" },
];

const ENVIRONMENT_KEY = "gmch.virtual-environment.v1";
const ACCOUNT_KEY = "gmch.current-account.v1";
const walletStorageKey = (environment: VirtualEnvironment, accountId: string) => `gmch.virtual-wallet.${accountId}.${environment}.v1`;
const initialActivity: VirtualActivity[] = ACTIVITY.map((item) => ({
  ...item,
  accent: item.accent === "#46E0B0" ? "mint" : item.accent === "#FF7895" ? "coral" : "violetSoft",
  createdAt: 0,
}));

const WalletContext = createContext<WalletContextValue | null>(null);

export function VirtualWalletProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState(DEFAULT_POINTS);
  const [activity, setActivity] = useState<VirtualActivity[]>(initialActivity);
  const [roundsPlayed, setRoundsPlayed] = useState(0);
  const [roundsWon, setRoundsWon] = useState(0);
  const [ready, setReady] = useState(false);
  const [environment, setEnvironmentState] = useState<VirtualEnvironment>("local");
  const [accountId, setAccountId] = useState("guest");

  useEffect(() => {
    Promise.all([AsyncStorage.getItem(ENVIRONMENT_KEY), AsyncStorage.getItem(ACCOUNT_KEY)]).then(([saved, savedAccount]) => {
      let queryEnvironment: string | null = null;
      if (typeof window !== "undefined") {
        queryEnvironment = new URL(window.location.href).searchParams.get("env");
      }
      const candidate = queryEnvironment ?? saved;
      const next: VirtualEnvironment =
        candidate === "beta" || candidate === "user" ? candidate : "local";
      setEnvironmentState(next);
      setAccountId(savedAccount || "guest");
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.getItem(walletStorageKey(environment, accountId)).then((saved) => {
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as { points?: number; activity?: VirtualActivity[] };
          setPoints(typeof parsed.points === "number" && parsed.points >= 0 ? parsed.points : DEFAULT_POINTS);
          setActivity(Array.isArray(parsed.activity) ? parsed.activity : initialActivity);
          setRoundsPlayed(typeof (parsed as { roundsPlayed?: number }).roundsPlayed === "number" ? (parsed as { roundsPlayed: number }).roundsPlayed : 0);
          setRoundsWon(typeof (parsed as { roundsWon?: number }).roundsWon === "number" ? (parsed as { roundsWon: number }).roundsWon : 0);
        } catch {
          setPoints(DEFAULT_POINTS);
          setActivity(initialActivity);
          setRoundsPlayed(0);
          setRoundsWon(0);
        }
      } else {
        setPoints(DEFAULT_POINTS);
        setActivity(initialActivity);
        setRoundsPlayed(0);
        setRoundsWon(0);
      }
    });
  }, [environment, ready, accountId]);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(ENVIRONMENT_KEY, environment).catch(() => {});
    AsyncStorage.setItem(walletStorageKey(environment, accountId), JSON.stringify({ points, activity, roundsPlayed, roundsWon })).catch(() => {});
  }, [accountId, activity, environment, points, ready, roundsPlayed, roundsWon]);

  const switchAccount = useCallback((nextAccountId: string) => {
    if (!nextAccountId) return;
    setAccountId(nextAccountId);
    AsyncStorage.setItem(ACCOUNT_KEY, nextAccountId).catch(() => {});
  }, []);

  const setEnvironment = useCallback((next: VirtualEnvironment) => {
    if (next === environment) return;
    setPoints(DEFAULT_POINTS);
    setActivity(initialActivity);
    setEnvironmentState(next);
  }, [environment]);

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
    const savedKey = `${walletStorageKey(environment, accountId)}.daily`;
    const lastClaim = await AsyncStorage.getItem(savedKey);
    if (lastClaim === today) return false;
    await AsyncStorage.setItem(savedKey, today);
    addVirtualPoints(250, "Daily demo reward");
    return true;
  }, [accountId, addVirtualPoints, environment]);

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
    setRoundsPlayed((current) => current + 1);
    if (won) setRoundsWon((current) => current + 1);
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

  const resetEnvironment = useCallback(() => {
    setPoints(DEFAULT_POINTS);
    setActivity(initialActivity);
    setRoundsPlayed(0);
    setRoundsWon(0);
  }, []);

  const value = useMemo(() => ({ points, activity, ready, roundsPlayed, roundsWon, accountId, switchAccount, environment, setEnvironment, playRound, addVirtualPoints, claimDailyReward, resetEnvironment }), [points, activity, ready, roundsPlayed, roundsWon, accountId, switchAccount, environment, setEnvironment, playRound, addVirtualPoints, claimDailyReward, resetEnvironment]);
  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useVirtualWallet() {
  const value = useContext(WalletContext);
  if (!value) throw new Error("useVirtualWallet must be used inside VirtualWalletProvider");
  return value;
}
