import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { DemoBadge, Icon, PrimaryButton, SecondaryButton } from "@/components/lucky-ui";
import { CATEGORY_META, COLORS, GAMES, formatPoints } from "@/constants/lucky-data";
import { ScreenContainer } from "@/components/screen-container";
import { useVirtualWallet } from "@/lib/virtual-wallet";

export default function GameDetailScreen() {
  const router = useRouter();
  const { points, playRound } = useVirtualWallet();
  const { id } = useLocalSearchParams<{ id: string }>();
  const game = useMemo(() => GAMES.find((item) => item.id === id) ?? GAMES[0], [id]);
  const [played, setPlayed] = useState(false);
  const [multiplier, setMultiplier] = useState("2.14x");
  const [stake, setStake] = useState(25);
  const [playing, setPlaying] = useState(false);
  const [result, setResult] = useState<"win" | "loss" | "insufficient" | null>(null);
  const [net, setNet] = useState(0);
  const [crashLive, setCrashLive] = useState("1.00");
  const [reels, setReels] = useState(["7", "★", "◆"]);
  const [wheelValue, setWheelValue] = useState("JACK");
  const [fishHit, setFishHit] = useState(false);
  const category = CATEGORY_META[game.category];
  useEffect(() => {
    if (!playing) return;
    if (game.category !== "crash") return;
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      setCrashLive((1 + step * 0.14).toFixed(2));
    }, 80);
    return () => clearInterval(timer);
  }, [game.category, playing]);
  const play = () => {
    if (playing) return;
    const round = playRound(game.category, stake);
    if (!round) {
      setResult("insufficient");
      setPlayed(true);
      return;
    }
    setPlaying(true);
    setMultiplier(round.won ? `${round.multiplier.toFixed(2)}x` : "0.00x");
    setResult(round.won ? "win" : "loss");
    setNet(round.net);
    if (game.category === "slots") {
      const symbols = round.won ? ["7", "7", "7"] : ["7", "★", "◆"];
      setReels(["◈", "●", "♠"]);
      setTimeout(() => setReels(symbols), 520);
    } else if (game.category === "table") {
      setWheelValue("SPIN");
      setTimeout(() => setWheelValue(round.won ? "WIN" : "MISS"), 520);
    } else if (game.category === "fishing") {
      setFishHit(false);
      setTimeout(() => setFishHit(round.won), 520);
    } else {
      setCrashLive("1.00");
    }
    setTimeout(() => {
      setPlayed(true);
      setPlaying(false);
    }, 650);
  };
  return <ScreenContainer containerClassName="bg-[#080A12]" safeAreaClassName="bg-[#080A12]" edges={["top", "left", "right", "bottom"]}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.topBar}><Pressable onPress={() => router.back()} style={styles.back}><Icon name="arrow-back" size={20} color={COLORS.text} /></Pressable><DemoBadge small /><View style={{ width: 42 }} /></View>
    <View style={[styles.hero, { borderColor: `${game.accent}66` }]}><View style={[styles.heroIcon, { backgroundColor: `${game.accent}22` }]}><Icon name={game.icon as keyof typeof import("@expo/vector-icons").Ionicons.glyphMap} size={31} color={game.accent} /></View><Text style={styles.heroTitle}>{game.name}</Text><Text style={styles.heroCategory}>{category.label.toUpperCase()} · SIMULATED</Text><Text style={styles.heroDetail}>{game.description}</Text></View>
    {game.category === "crash" ? (
      <View style={styles.chartCard}>
        <View style={styles.chartTop}>
          <View><Text style={styles.chartLabel}>LIVE DEMO CURVE</Text><Text style={[styles.chartValue, { color: game.accent }]}>{playing ? `${crashLive}x` : played ? multiplier : "1.00x"}</Text></View>
          <View style={styles.openPill}><View style={styles.openDot} /><Text style={styles.openText}>{playing ? "RUNNING" : "SIMULATION"}</Text></View>
        </View>
        <View style={styles.chart}><View style={[styles.chartRise, { borderColor: game.accent }]} /><View style={styles.chartGridLine} /><View style={[styles.chartDot, { backgroundColor: game.accent }]} /></View>
        <Text style={styles.chartHint}>Virtual curve only. No real wager, cash value or payout exists.</Text>
      </View>
    ) : game.category === "slots" ? (
      <View style={styles.previewCard}>
        <Text style={styles.previewLabel}>LUCKY REELS</Text>
        <View style={styles.reelRow}>{reels.map((symbol, index) => <View key={index} style={[styles.reel, playing && styles.reelSpinning]}><Text style={styles.reelSymbol}>{symbol}</Text></View>)}</View>
        <Text style={styles.previewHint}>{playing ? "Reels spinning..." : "Tap start to spin the virtual reels."}</Text>
      </View>
    ) : game.category === "table" ? (
      <View style={styles.previewCard}>
        <Text style={styles.previewLabel}>FORTUNE TABLE</Text>
        <View style={[styles.wheel, playing && styles.wheelSpinning]}><View style={styles.wheelInner}><Text style={styles.wheelText}>{wheelValue}</Text></View></View>
        <Text style={styles.previewHint}>{playing ? "Wheel in motion..." : "Tap start to spin the virtual wheel."}</Text>
      </View>
    ) : (
      <View style={styles.previewCard}>
        <Text style={styles.previewLabel}>ARCADE CATCH</Text>
        <View style={styles.fishingLane}>
          <View style={[styles.fish, { backgroundColor: `${game.accent}33`, borderColor: game.accent }]}><Icon name="fish" size={34} color={game.accent} /></View>
          {fishHit ? <View style={styles.catchBadge}><Icon name="checkmark" size={16} color={COLORS.ink} /></View> : null}
        </View>
        <Text style={styles.previewHint}>{playing ? "Casting..." : fishHit ? "Virtual catch secured." : "Tap start to cast in the arcade."}</Text>
      </View>
    )}
    {played ? <View style={[styles.resultCard, result === "loss" && styles.resultLoss, result === "insufficient" && styles.resultNeutral]}><Icon name={result === "win" ? "checkmark-circle" : result === "loss" ? "close-circle" : "alert-circle"} size={21} color={result === "win" ? COLORS.mint : result === "loss" ? COLORS.coral : COLORS.amber} /><View style={styles.resultCopy}><Text style={[styles.resultTitle, { color: result === "win" ? COLORS.mint : result === "loss" ? COLORS.coral : COLORS.amber }]}>{result === "win" ? "Virtual win" : result === "loss" ? "Virtual loss" : "Insufficient virtual points"}</Text><Text style={styles.resultText}>{result === "insufficient" ? "Choose a smaller stake or add free demo points." : `Round ${multiplier} · ${net >= 0 ? "+" : ""}${net.toLocaleString("en-US")} VP net`}</Text></View></View> : null}
    <View style={styles.infoRow}><View><Text style={styles.infoLabel}>CATALOG</Text><Text style={styles.infoValue}>{game.players}</Text></View><View><Text style={styles.infoLabel}>BALANCE</Text><Text style={styles.infoValue}>{formatPoints(points)}</Text></View><View><Text style={styles.infoLabel}>STATUS</Text><Text style={[styles.infoValue, { color: COLORS.mint }]}>OPEN</Text></View></View>
    <View style={styles.stakeRow}>{[25, 50, 100].map((amount) => <Pressable key={amount} onPress={() => { setStake(amount); setPlayed(false); setResult(null); }} style={[styles.stakeChip, stake === amount && styles.stakeChipActive]}><Text style={[styles.stakeText, stake === amount && styles.stakeTextActive]}>{amount} VP</Text></Pressable>)}</View>
    <PrimaryButton label={playing ? "Round in progress..." : played ? "Play another virtual round" : "Start virtual round"} icon="play" onPress={play} disabled={playing} /><View style={styles.safeNote}><Icon name="shield-checkmark-outline" size={16} color={COLORS.mint} /><Text style={styles.safeNoteText}>Virtual points only · no real money or payout.</Text></View><SecondaryButton label="Back to game library" icon="arrow-back" onPress={() => router.back()} />
  </ScrollView></ScreenContainer>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 34 },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 19 },
  back: { width: 42, height: 42, borderRadius: 15, backgroundColor: COLORS.panel, borderWidth: 1, borderColor: COLORS.line, alignItems: "center", justifyContent: "center" },
  hero: { alignItems: "center", backgroundColor: COLORS.panel, borderRadius: 25, borderWidth: 1, padding: 21 },
  heroIcon: { width: 64, height: 64, borderRadius: 22, alignItems: "center", justifyContent: "center", marginBottom: 14 },
  heroTitle: { color: COLORS.text, fontSize: 24, fontWeight: "900", letterSpacing: -0.5, textAlign: "center" },
  heroCategory: { color: COLORS.violetSoft, fontSize: 9, fontWeight: "900", letterSpacing: 1, marginTop: 7 },
  heroDetail: { color: COLORS.muted, fontSize: 12, textAlign: "center", marginTop: 8 },
  chartCard: { backgroundColor: COLORS.panel, borderRadius: 22, borderWidth: 1, borderColor: COLORS.line, padding: 16, marginTop: 15 },
  chartTop: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between" },
  chartLabel: { color: COLORS.dim, fontSize: 9, fontWeight: "900", letterSpacing: 1 },
  chartValue: { fontSize: 31, fontWeight: "900", marginTop: 5 },
  openPill: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "#173A35", borderRadius: 99, paddingHorizontal: 8, paddingVertical: 6 },
  openDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.mint },
  openText: { color: COLORS.mint, fontSize: 8, fontWeight: "900", letterSpacing: 0.6 },
  chart: { height: 116, marginTop: 8, overflow: "hidden", position: "relative", borderBottomWidth: 1, borderLeftWidth: 1, borderColor: COLORS.line },
  chartRise: { position: "absolute", width: 205, height: 205, borderTopWidth: 3, borderRightWidth: 3, borderRadius: 120, bottom: -143, left: 18, transform: [{ rotate: "-20deg" }] },
  chartGridLine: { position: "absolute", left: 0, right: 0, top: 57, borderTopWidth: 1, borderTopColor: "#FFFFFF12" },
  chartDot: { position: "absolute", width: 10, height: 10, borderRadius: 5, right: 31, top: 11 },
  chartHint: { color: COLORS.dim, fontSize: 10, lineHeight: 15, marginTop: 10 },
  previewCard: { backgroundColor: COLORS.panel, borderRadius: 22, borderWidth: 1, borderColor: COLORS.line, padding: 17, marginTop: 15, alignItems: "center" },
  previewLabel: { color: COLORS.dim, fontSize: 9, fontWeight: "900", letterSpacing: 1 },
  previewIcons: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 15 },
  previewToken: { width: 54, height: 54, borderRadius: 17, backgroundColor: COLORS.panelRaised, alignItems: "center", justifyContent: "center" },
  previewQuestion: { color: COLORS.violetSoft, fontSize: 25, fontWeight: "900" },
  previewHint: { color: COLORS.muted, fontSize: 11, marginTop: 13 },
  reelRow: { flexDirection: "row", gap: 8, marginTop: 14 },
  reel: { width: 70, height: 78, borderRadius: 16, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.panelRaised, alignItems: "center", justifyContent: "center" },
  reelSpinning: { borderColor: COLORS.violet, backgroundColor: "#2A2451" },
  reelSymbol: { color: COLORS.text, fontSize: 34, fontWeight: "900" },
  wheel: { width: 118, height: 118, borderRadius: 59, borderWidth: 8, borderColor: "#3E336C", backgroundColor: COLORS.violet, alignItems: "center", justifyContent: "center", marginTop: 14 },
  wheelSpinning: { borderColor: COLORS.amber },
  wheelInner: { width: 82, height: 82, borderRadius: 41, backgroundColor: "#171A31", borderWidth: 2, borderColor: COLORS.violetSoft, alignItems: "center", justifyContent: "center" },
  wheelText: { color: COLORS.white, fontSize: 15, fontWeight: "900" },
  fishingLane: { width: "100%", height: 92, borderRadius: 18, borderWidth: 1, borderColor: "#20505B", backgroundColor: "#0C2532", marginTop: 14, alignItems: "center", justifyContent: "center", overflow: "hidden" },
  fish: { width: 74, height: 62, borderRadius: 31, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  catchBadge: { position: "absolute", right: 28, top: 18, width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.mint, alignItems: "center", justifyContent: "center" },
  resultCard: { flexDirection: "row", alignItems: "center", gap: 9, backgroundColor: "#15392F", borderWidth: 1, borderColor: "#286756", borderRadius: 17, padding: 13, marginTop: 12 },
  resultLoss: { backgroundColor: "#3A2028", borderColor: "#74404D" },
  resultNeutral: { backgroundColor: "#302A22", borderColor: "#6A4F2F" },
  resultCopy: { flex: 1 },
  resultTitle: { color: COLORS.mint, fontSize: 12, fontWeight: "900" },
  resultText: { color: "#A8D9C9", fontSize: 10, marginTop: 3 },
  infoRow: { flexDirection: "row", justifyContent: "space-between", backgroundColor: COLORS.panel, borderRadius: 17, borderWidth: 1, borderColor: COLORS.line, padding: 15, marginVertical: 15 },
  infoLabel: { color: COLORS.dim, fontSize: 8, fontWeight: "900", letterSpacing: 1 },
  infoValue: { color: COLORS.text, fontSize: 11, fontWeight: "900", marginTop: 5 },
  stakeRow: { flexDirection: "row", gap: 8, marginBottom: 12 },
  stakeChip: { flex: 1, height: 42, borderRadius: 13, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.panelRaised, alignItems: "center", justifyContent: "center" },
  stakeChipActive: { borderColor: COLORS.violet, backgroundColor: "#2A2451" },
  stakeText: { color: COLORS.muted, fontSize: 11, fontWeight: "900" },
  stakeTextActive: { color: COLORS.violetSoft },
  safeNote: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, marginVertical: 13 },
  safeNoteText: { color: COLORS.dim, fontSize: 10 },
});
