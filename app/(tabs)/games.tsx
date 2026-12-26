import { useMemo, useState } from "react";
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";

import { DemoBadge, GameTile, Icon, ScreenHeader } from "@/components/lucky-ui";
import { CATEGORY_META, COLORS, GAMES, type CasinoCategory } from "@/constants/lucky-data";
import { ScreenContainer } from "@/components/screen-container";

const FILTERS: Array<"all" | CasinoCategory> = ["all", "crash", "slots", "fishing", "table"];

export default function GamesScreen() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | CasinoCategory>("all");
  const filtered = useMemo(() => GAMES.filter((game) => (filter === "all" || game.category === filter) && game.name.toLowerCase().includes(query.trim().toLowerCase())), [filter, query]);
  const visible = filtered.slice(0, 48);
  const bannerMeta = filter === "all" ? CATEGORY_META.slots : CATEGORY_META[filter];
  return <ScreenContainer containerClassName="bg-[#080A12]" safeAreaClassName="bg-[#080A12]" edges={["top", "left", "right"]}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <ScreenHeader eyebrow="The arena" title="Discover games" right={<DemoBadge small />} />
    <View style={styles.searchWrap}><Icon name="search" size={18} color={COLORS.dim} /><TextInput value={query} onChangeText={setQuery} placeholder="Search 1,000 virtual games" placeholderTextColor={COLORS.dim} style={styles.searchInput} /></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>{FILTERS.map((item) => { const active = filter === item; const label = item === "all" ? "All games" : CATEGORY_META[item].shortLabel; return <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filterPill, active && styles.filterPillActive]}><Text style={[styles.filterText, active && styles.filterTextActive]}>{label}</Text></Pressable>; })}</ScrollView>
    <View style={styles.libraryBar}><View><Text style={styles.libraryEyebrow}>MASTER LIBRARY</Text><Text style={styles.libraryTitle}>{filtered.length} games available</Text></View><View style={styles.sortChip}><Icon name="options-outline" size={15} color={COLORS.violetSoft} /><Text style={styles.sortText}>Popular</Text></View></View>
    <ImageBackground source={bannerMeta.banner} imageStyle={styles.categoryBannerImage} style={[styles.categoryBanner, { borderColor: `${bannerMeta.accent}66` }]}><View style={styles.categoryBannerShade} /><View style={styles.categoryBannerCopy}><Text style={[styles.categoryBannerEyebrow, { color: bannerMeta.accent }]}>{bannerMeta.label.toUpperCase()}</Text><Text style={styles.categoryBannerTitle}>{filter === "all" ? "A thousand ways to play." : bannerMeta.description}</Text></View></ImageBackground>
    <View style={styles.grid}>{Array.from({ length: Math.ceil(visible.length / 2) }, (_, row) => visible.slice(row * 2, row * 2 + 2).map((game) => <GameTile key={game.id} game={game} onPress={() => router.push({ pathname: "/game/[id]", params: { id: game.id } })} />))}</View>
    <View style={styles.disclaimer}><Icon name="shield-checkmark-outline" size={18} color={COLORS.mint} /><View style={styles.disclaimerCopy}><Text style={styles.disclaimerTitle}>A simulated arena</Text><Text style={styles.disclaimerText}>All rounds, curves, reels and results are fictional UI demos powered by virtual points only.</Text></View></View>
  </ScrollView></ScreenContainer>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 34 },
  searchWrap: { height: 51, borderRadius: 16, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.panel, flexDirection: "row", alignItems: "center", paddingHorizontal: 14, gap: 9 },
  searchInput: { flex: 1, color: COLORS.text, fontSize: 13 },
  filterRow: { gap: 8, paddingVertical: 16 },
  filterPill: { borderRadius: 999, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.panel, paddingHorizontal: 13, paddingVertical: 9 },
  filterPillActive: { borderColor: COLORS.violet, backgroundColor: "#2B2457" },
  filterText: { color: COLORS.muted, fontSize: 11, fontWeight: "800" },
  filterTextActive: { color: COLORS.violetSoft },
  libraryBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 13 },
  libraryEyebrow: { color: COLORS.dim, fontSize: 9, fontWeight: "900", letterSpacing: 1.1 },
  libraryTitle: { color: COLORS.text, fontSize: 18, fontWeight: "900", marginTop: 4 },
  sortChip: { flexDirection: "row", alignItems: "center", gap: 5, borderWidth: 1, borderColor: COLORS.line, borderRadius: 12, paddingHorizontal: 9, paddingVertical: 8 },
  sortText: { color: COLORS.violetSoft, fontSize: 10, fontWeight: "800" },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  disclaimer: { flexDirection: "row", gap: 10, alignItems: "flex-start", backgroundColor: "#102A2B", borderWidth: 1, borderColor: "#1B5D5B", borderRadius: 18, padding: 14, marginTop: 8 },
  disclaimerCopy: { flex: 1 },
  disclaimerTitle: { color: COLORS.mint, fontSize: 12, fontWeight: "900" },
  disclaimerText: { color: "#9ED4C7", fontSize: 10, lineHeight: 15, marginTop: 4 },
  categoryBanner: { minHeight: 116, borderRadius: 20, borderWidth: 1, overflow: "hidden", marginBottom: 14, backgroundColor: COLORS.panel },
  categoryBannerImage: { borderRadius: 20 },
  categoryBannerShade: { ...StyleSheet.absoluteFill, backgroundColor: "#080A12A8" },
  categoryBannerCopy: { padding: 15, maxWidth: 290 },
  categoryBannerEyebrow: { fontSize: 9, fontWeight: "900", letterSpacing: 1 },
  categoryBannerTitle: { color: COLORS.text, fontSize: 16, lineHeight: 19, fontWeight: "900", marginTop: 7 },
});
