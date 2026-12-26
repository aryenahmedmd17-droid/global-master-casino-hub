import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { BrandMark, DemoBadge, GameTile, Icon, PointsCard, SafetyBanner, ScreenHeader, SectionHeader } from "@/components/lucky-ui";
import { CATEGORY_META, COLORS, FEATURED_GAMES, LIVE_ROOMS, GAMES } from "@/constants/lucky-data";
import { useVirtualWallet } from "@/lib/virtual-wallet";
import { ScreenContainer } from "@/components/screen-container";

export default function HomeScreen() {
  const router = useRouter();
  const { points } = useVirtualWallet();
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URL(window.location.href).searchParams;
    if (params.get("guest") === "1") {
      router.replace("/(tabs)/games");
    }
  }, [router]);
  return (
    <ScreenContainer containerClassName="bg-[#080A12]" safeAreaClassName="bg-[#080A12]" edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}><View style={styles.brandRow}><BrandMark compact /><View><Text style={styles.brandName}>Global Master</Text><Text style={styles.brandSub}>CASINO HUB · VIRTUAL PLAY</Text></View></View><Pressable style={styles.iconButton}><Icon name="notifications-outline" size={19} color={COLORS.violetSoft} /><View style={styles.notificationDot} /></Pressable></View>
        <View style={styles.heroRow}><View style={styles.heroCopy}><DemoBadge small /><Text style={styles.heroTitle}>Every game.{`\n`}One virtual arena.</Text><Text style={styles.heroDetail}>Explore a massive catalog of simulated crash, reels, arcade and table experiences.</Text></View><View style={styles.heroOrb}><Icon name="sparkles" size={32} color={COLORS.violetSoft} /></View></View>
        <PointsCard points={points} onPress={() => router.push("/(tabs)/wallet")} />
        <ImageBackground source={FEATURED_GAMES[0].banner} imageStyle={styles.featureImage} style={styles.featureBanner}>
          <View style={styles.featureShade} /><View style={styles.featureCopy}><Text style={styles.featureEyebrow}>MASTER LIBRARY · 1,000 VIRTUAL GAMES</Text><Text style={styles.featureTitle}>Find your next favourite room.</Text><Text style={styles.featureText}>Fresh artwork, fast discovery and fictional play across four worlds.</Text><Pressable onPress={() => router.push("/(tabs)/games")} style={styles.featureButton}><Text style={styles.featureButtonText}>Browse the library</Text><Icon name="arrow-forward" size={15} color={COLORS.ink} /></Pressable></View>
        </ImageBackground>
        <SectionHeader title="Live multiplier rooms" action="Explore" onAction={() => router.push("/(tabs)/games")} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.liveScroller}>
          {LIVE_ROOMS.map((room) => <Pressable key={room.name} onPress={() => router.push({ pathname: "/game/[id]", params: { id: GAMES.find((game) => game.name.startsWith(room.name))?.id ?? GAMES[0].id } })} style={[styles.liveCard, { borderColor: `${room.accent}66` }]}><View style={styles.liveCardTop}><Text style={styles.liveName}>{room.name}</Text><View style={styles.liveDot} /></View><Text style={[styles.multiplier, { color: room.accent }]}>{room.multiplier}</Text><View style={styles.curve}><View style={[styles.curveLine, { backgroundColor: room.accent, transform: [{ rotate: "-12deg" }] }]} /><View style={[styles.curveLine, { backgroundColor: room.accent, transform: [{ rotate: "-28deg" }], width: 48 }]} /></View><Text style={styles.liveMeta}>{room.trend} · simulation</Text></Pressable>)}
        </ScrollView>
        <SectionHeader title="Featured games" action="See all" onAction={() => router.push("/(tabs)/games")} />
        <View style={styles.grid}>{FEATURED_GAMES.slice(0, 4).map((game) => <GameTile key={game.id} game={game} onPress={() => router.push({ pathname: "/game/[id]", params: { id: game.id } })} />)}</View>
        <SectionHeader title="Browse by mood" />
        <View style={styles.categoryGrid}>{(Object.keys(CATEGORY_META) as Array<keyof typeof CATEGORY_META>).map((key) => { const meta = CATEGORY_META[key]; return <Pressable key={key} onPress={() => router.push("/(tabs)/games")} style={[styles.categoryCard, { borderColor: `${meta.accent}55` }]}><View style={[styles.categoryIcon, { backgroundColor: `${meta.accent}22` }]}><Icon name={meta.icon as keyof typeof import("@expo/vector-icons").Ionicons.glyphMap} size={22} color={meta.accent} /></View><Text style={styles.categoryLabel}>{meta.shortLabel}</Text><Text style={styles.categoryCount}>250 virtual games</Text></Pressable>; })}</View>
        <SafetyBanner />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 34 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 23 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  brandName: { color: COLORS.text, fontWeight: "900", fontSize: 17, letterSpacing: -0.4 },
  brandSub: { color: COLORS.dim, fontSize: 8, fontWeight: "900", letterSpacing: 1.1, marginTop: 2 },
  iconButton: { width: 42, height: 42, borderRadius: 15, backgroundColor: COLORS.panel, borderWidth: 1, borderColor: COLORS.line, alignItems: "center", justifyContent: "center" },
  notificationDot: { position: "absolute", top: 10, right: 10, width: 5, height: 5, borderRadius: 3, backgroundColor: COLORS.coral },
  heroRow: { flexDirection: "row", justifyContent: "space-between", gap: 12, marginBottom: 18 },
  heroCopy: { flex: 1 },
  heroTitle: { color: COLORS.text, fontSize: 30, lineHeight: 33, fontWeight: "900", letterSpacing: -1, marginTop: 13 },
  heroDetail: { color: COLORS.muted, fontSize: 12, lineHeight: 18, marginTop: 9 },
  heroOrb: { width: 88, height: 88, borderRadius: 31, backgroundColor: "#241F4D", borderWidth: 1, borderColor: "#5A49A6", alignItems: "center", justifyContent: "center", transform: [{ rotate: "10deg" }], marginTop: 10 },
  featureBanner: { minHeight: 174, borderRadius: 23, overflow: "hidden", marginTop: 15, backgroundColor: COLORS.panel },
  featureImage: { borderRadius: 23 },
  featureShade: { ...StyleSheet.absoluteFill, backgroundColor: "#080A12AA" },
  featureCopy: { padding: 17, maxWidth: 300 },
  featureEyebrow: { color: COLORS.violetSoft, fontSize: 9, fontWeight: "900", letterSpacing: 1 },
  featureTitle: { color: COLORS.text, fontSize: 21, lineHeight: 24, fontWeight: "900", marginTop: 8 },
  featureText: { color: "#D5D7E5", fontSize: 11, lineHeight: 16, marginTop: 5 },
  featureButton: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 7, backgroundColor: COLORS.violet, borderRadius: 12, paddingHorizontal: 11, paddingVertical: 9, marginTop: 13 },
  featureButtonText: { color: COLORS.ink, fontSize: 10, fontWeight: "900" },
  liveScroller: { gap: 10, paddingBottom: 2 },
  liveCard: { width: 153, height: 146, borderRadius: 20, backgroundColor: COLORS.panel, borderWidth: 1, padding: 13, overflow: "hidden" },
  liveCardTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  liveName: { color: COLORS.text, fontSize: 11, fontWeight: "900", flex: 1 },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: COLORS.mint },
  multiplier: { fontSize: 28, fontWeight: "900", marginTop: 9, letterSpacing: -1 },
  curve: { height: 28, marginTop: 2, overflow: "hidden", justifyContent: "flex-end" },
  curveLine: { width: 82, height: 3, borderRadius: 2, alignSelf: "flex-end", marginBottom: 8 },
  liveMeta: { color: COLORS.dim, fontSize: 9, marginTop: 7 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginBottom: 18 },
  categoryCard: { width: "48.2%", backgroundColor: COLORS.panel, borderWidth: 1, borderRadius: 18, padding: 13, marginBottom: 10 },
  categoryIcon: { width: 38, height: 38, borderRadius: 13, alignItems: "center", justifyContent: "center", marginBottom: 10 },
  categoryLabel: { color: COLORS.text, fontSize: 13, fontWeight: "900" },
  categoryCount: { color: COLORS.dim, fontSize: 10, marginTop: 4 },
});
