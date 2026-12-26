import { Ionicons } from "@expo/vector-icons";
import { ImageBackground, Pressable, StyleSheet, Text, View, type ColorValue } from "react-native";
import type { ReactNode } from "react";

import { COLORS, type CasinoGame, formatPoints } from "@/constants/lucky-data";

type IconName = keyof typeof Ionicons.glyphMap;

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <View style={[styles.brandMark, compact && styles.brandMarkCompact]}>
      <View style={styles.brandMarkBlock}><Text style={[styles.brandMarkText, compact && styles.brandMarkTextCompact]}>GM</Text></View>
    </View>
  );
}

export function Icon({ name, size = 20, color = COLORS.text }: { name: IconName; size?: number; color?: string | ColorValue }) {
  return <Ionicons name={name} size={size} color={color} />;
}

export function DemoBadge({ small = false }: { small?: boolean }) {
  return <View style={[styles.demoBadge, small && styles.demoBadgeSmall]}><View style={styles.demoDot} /><Text style={[styles.demoText, small && styles.demoTextSmall]}>DEMO ONLY</Text></View>;
}

export function ScreenHeader({ eyebrow, title, right }: { eyebrow?: string; title: string; right?: ReactNode }) {
  return <View style={styles.screenHeader}><View style={styles.headerCopy}>{eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}<Text style={styles.screenTitle}>{title}</Text></View>{right}</View>;
}

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>{title}</Text>{action ? <Pressable onPress={onAction} disabled={!onAction}><Text style={styles.sectionAction}>{action}</Text></Pressable> : null}</View>;
}

export function PrimaryButton({ label, onPress, icon, disabled = false }: { label: string; onPress: () => void; icon?: IconName; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled} style={({ pressed }) => [styles.primaryButton, disabled && styles.buttonDisabled, pressed && styles.buttonPressed]}><Text style={styles.primaryButtonText}>{label}</Text>{icon ? <Icon name={icon} size={18} color={COLORS.ink} /> : null}</Pressable>;
}

export function SecondaryButton({ label, onPress, icon }: { label: string; onPress: () => void; icon?: IconName }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}>{icon ? <Icon name={icon} size={18} color={COLORS.violetSoft} /> : null}<Text style={styles.secondaryButtonText}>{label}</Text></Pressable>;
}

export function GameTile({ game, onPress }: { game: CasinoGame; onPress: () => void }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.gameTile, { borderColor: `${game.accent}66` }, pressed && styles.cardPressed]}><ImageBackground source={game.banner} imageStyle={styles.artworkImage} style={[styles.gameArtwork, { backgroundColor: `${game.accent}25` }]}><View style={styles.artworkShade} /><Icon name={game.icon as IconName} size={28} color={game.accent} /><View style={styles.artworkGlow} /></ImageBackground><View style={styles.tileBody}><View style={styles.tileTop}><Text style={styles.tileName} numberOfLines={1}>{game.name}</Text>{game.badge ? <Text style={[styles.hotBadge, { color: game.accent }]}>{game.badge}</Text> : null}</View><Text style={styles.tileMeta} numberOfLines={1}>{game.players} · virtual</Text><Text style={[styles.tileCategory, { color: game.accent }]}>{game.category === "crash" ? "LIVE SIM" : game.category.toUpperCase()}</Text></View></Pressable>;
}

export function PointsCard({ points, onPress }: { points: number; onPress?: () => void }) {
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.pointsCard, pressed && styles.cardPressed]}><View style={styles.pointsTop}><View style={styles.pointsLabelRow}><View style={styles.pointsIcon}><Icon name="flash" size={17} color={COLORS.ink} /></View><Text style={styles.pointsLabel}>VIRTUAL POINTS</Text></View><Icon name="arrow-up" size={18} color={COLORS.ink} /></View><Text style={styles.pointsBalance}>{formatPoints(points)}</Text><View style={styles.pointsBottom}><Text style={styles.pointsHint}>No cash value · demo balance</Text><Text style={styles.pointsLink}>Open wallet</Text></View></Pressable>;
}

export function SafetyBanner() {
  return <View style={styles.safetyBanner}><View style={styles.safetyIcon}><Icon name="shield-checkmark" size={18} color={COLORS.mint} /></View><View style={styles.safetyCopy}><Text style={styles.safetyTitle}>Virtual points only</Text><Text style={styles.safetyText}>No real-money wagering, deposits, withdrawals, prizes, or payouts are enabled.</Text></View></View>;
}

const styles = StyleSheet.create({
  brandMark: { width: 48, height: 48, borderRadius: 16, backgroundColor: COLORS.violet, alignItems: "center", justifyContent: "center", transform: [{ rotate: "-8deg" }], shadowColor: COLORS.violet, shadowOpacity: 0.4, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 5 },
  brandMarkCompact: { width: 40, height: 40, borderRadius: 13 },
  brandMarkBlock: { width: 31, height: 31, borderWidth: 2, borderColor: COLORS.white, borderRadius: 9, alignItems: "center", justifyContent: "center", transform: [{ rotate: "8deg" }] },
  brandMarkText: { color: COLORS.white, fontSize: 12, fontWeight: "900", letterSpacing: -0.6 },
  brandMarkTextCompact: { fontSize: 10 },
  demoBadge: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", gap: 7, backgroundColor: "#322752", borderColor: "#6A4E92", borderWidth: 1, borderRadius: 999, paddingHorizontal: 11, paddingVertical: 7 },
  demoBadgeSmall: { paddingHorizontal: 8, paddingVertical: 5, gap: 5 },
  demoDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.amber },
  demoText: { color: "#E4C9FF", fontSize: 10, fontWeight: "900", letterSpacing: 1.1 },
  demoTextSmall: { fontSize: 8, letterSpacing: 0.8 },
  screenHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 22 },
  headerCopy: { flex: 1 },
  eyebrow: { color: COLORS.violetSoft, fontSize: 11, fontWeight: "900", letterSpacing: 1.4, textTransform: "uppercase", marginBottom: 5 },
  screenTitle: { color: COLORS.text, fontSize: 29, fontWeight: "900", letterSpacing: -0.8 },
  sectionHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 13, marginTop: 23 },
  sectionTitle: { color: COLORS.text, fontSize: 18, fontWeight: "900", letterSpacing: -0.3 },
  sectionAction: { color: COLORS.violetSoft, fontSize: 12, fontWeight: "800" },
  primaryButton: { minHeight: 52, borderRadius: 16, backgroundColor: COLORS.violet, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, paddingHorizontal: 18 },
  primaryButtonText: { color: COLORS.ink, fontWeight: "900", fontSize: 14 },
  secondaryButton: { minHeight: 48, borderRadius: 15, backgroundColor: COLORS.panelRaised, borderWidth: 1, borderColor: COLORS.line, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingHorizontal: 16 },
  secondaryButtonText: { color: COLORS.violetSoft, fontWeight: "800", fontSize: 13 },
  buttonPressed: { opacity: 0.78, transform: [{ scale: 0.985 }] },
  buttonDisabled: { opacity: 0.45 },
  cardPressed: { opacity: 0.86, transform: [{ scale: 0.985 }] },
  gameTile: { width: "48.2%", minHeight: 174, borderRadius: 20, borderWidth: 1, backgroundColor: COLORS.panel, overflow: "hidden", marginBottom: 12 },
  gameArtwork: { height: 93, alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" },
  artworkImage: { opacity: 0.78 },
  artworkShade: { ...StyleSheet.absoluteFill, backgroundColor: "#080A1266" },
  artworkGlow: { position: "absolute", width: 94, height: 94, borderRadius: 47, borderWidth: 1, borderColor: "#FFFFFF24", transform: [{ rotate: "25deg" }] },
  tileBody: { padding: 11 },
  tileTop: { flexDirection: "row", alignItems: "center", gap: 5 },
  tileName: { color: COLORS.text, fontSize: 12, fontWeight: "900", flex: 1 },
  hotBadge: { fontSize: 8, fontWeight: "900", letterSpacing: 0.6 },
  tileMeta: { color: COLORS.muted, fontSize: 10, marginTop: 5 },
  tileCategory: { fontSize: 8, fontWeight: "900", letterSpacing: 0.8, marginTop: 7 },
  pointsCard: { backgroundColor: COLORS.violet, borderRadius: 25, padding: 20, minHeight: 156, justifyContent: "space-between", shadowColor: COLORS.violet, shadowOpacity: 0.25, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 4 },
  pointsTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  pointsLabelRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  pointsIcon: { width: 30, height: 30, borderRadius: 10, backgroundColor: "#A496FF", alignItems: "center", justifyContent: "center" },
  pointsLabel: { color: "#EEE9FF", fontSize: 11, fontWeight: "900", letterSpacing: 1.1 },
  pointsBalance: { color: COLORS.white, fontSize: 31, fontWeight: "900", letterSpacing: -1.2, marginTop: 8 },
  pointsBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  pointsHint: { color: "#D6D0FF", fontSize: 10, fontWeight: "700" },
  pointsLink: { color: COLORS.white, fontSize: 10, fontWeight: "900" },
  safetyBanner: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#102A2B", borderWidth: 1, borderColor: "#1B5D5B", borderRadius: 18, padding: 13 },
  safetyIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: "#17403D", alignItems: "center", justifyContent: "center" },
  safetyCopy: { flex: 1 },
  safetyTitle: { color: COLORS.mint, fontSize: 12, fontWeight: "900" },
  safetyText: { color: "#9ED4C7", fontSize: 10, lineHeight: 15, marginTop: 3 },
});

export const uiStyles = styles;
