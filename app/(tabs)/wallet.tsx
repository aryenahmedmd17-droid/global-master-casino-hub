import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { DemoBadge, Icon, PointsCard, PrimaryButton, ScreenHeader, SecondaryButton } from "@/components/lucky-ui";
import { COLORS, formatPoints } from "@/constants/lucky-data";
import { useVirtualWallet } from "@/lib/virtual-wallet";
import { ScreenContainer } from "@/components/screen-container";

export default function WalletScreen() {
  const { points, activity, environment, addVirtualPoints, claimDailyReward } = useVirtualWallet();
  const [amount, setAmount] = useState(250);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const slabs = [{ amount: 250, bonus: "+250 VP" }, { amount: 500, bonus: "+500 VP" }, { amount: 1000, bonus: "+1,000 VP" }];
  const environmentLabel = environment === "beta" ? "Beta arena" : environment === "user" ? "User demo" : "Local demo";
  return <ScreenContainer containerClassName="bg-[#080A12]" safeAreaClassName="bg-[#080A12]" edges={["top", "left", "right"]}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <ScreenHeader eyebrow="Demo wallet" title="Your points" right={<DemoBadge small />} />
    <PointsCard points={points} />
    <View style={styles.notice}><Icon name="lock-closed" size={17} color={COLORS.amber} /><Text style={styles.noticeText}>Virtual wallet sandbox. No real card, deposit, withdrawal or cash value is connected.</Text></View>
    <View style={styles.environmentStrip}><View><Text style={styles.environmentLabel}>ACTIVE ENVIRONMENT</Text><Text style={styles.environmentName}>{environmentLabel}</Text></View><Text style={styles.environmentBadge}>VIRTUAL ONLY</Text></View>
    <View style={styles.requestCard}><Text style={styles.fieldLabel}>Choose a virtual top-up</Text><View style={styles.slabRow}>{slabs.map((slab) => <Pressable key={slab.amount} onPress={() => { setAmount(slab.amount); setSubmitted(false); }} style={[styles.slab, amount === slab.amount && styles.slabActive]}><Text style={styles.slabAmount}>{formatPoints(slab.amount)}</Text><Text style={styles.slabBonus}>{slab.bonus}</Text></Pressable>)}</View><View style={styles.virtualMethod}><View style={styles.virtualCardIcon}><Icon name="card-outline" size={20} color={COLORS.violetSoft} /></View><View style={styles.virtualMethodCopy}><Text style={styles.virtualMethodTitle}>Virtual Gaming Card</Text><Text style={styles.virtualMethodMeta}>•••• 0000 · fictional payment method</Text></View><Icon name="checkmark-circle" size={18} color={COLORS.mint} /></View>{submitted ? <View style={styles.submitted}><Icon name="checkmark-circle" size={18} color={COLORS.mint} /><Text style={styles.submittedText}>{message}</Text></View> : <PrimaryButton label={`Top up ${amount.toLocaleString("en-US")} VP`} icon="card-outline" onPress={() => { addVirtualPoints(amount, "Virtual top-up"); setMessage(`${amount.toLocaleString("en-US")} VP added by virtual payment · no real charge`); setSubmitted(true); }} />}<Text style={styles.formHint}>This is a simulated top-up. No real money is charged.</Text><Pressable onPress={async () => { const claimed = await claimDailyReward(); setMessage(claimed ? "Daily reward: +250 VP added" : "Today’s daily reward was already claimed"); setSubmitted(true); }} style={styles.dailyButton}><Text style={styles.dailyText}>Claim daily +250 VP</Text></Pressable></View>
    <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>Recent virtual activity</Text><Text style={styles.testOnly}>{environmentLabel.toUpperCase()}</Text></View><View style={styles.activityCard}>{activity.map((item) => { const color = item.accent === "mint" ? COLORS.mint : item.accent === "coral" ? COLORS.coral : COLORS.violetSoft; return <View key={item.id} style={styles.activityRow}><View style={[styles.activityIcon, { backgroundColor: `${color}22` }]}><Icon name="flash" size={16} color={color} /></View><View style={styles.activityCopy}><Text style={styles.activityLabel}>{item.label}</Text><Text style={styles.activityMeta}>{item.meta}</Text></View><Text style={[styles.activityAmount, { color }]}>{item.amount}</Text></View>; })}</View>
    <SecondaryButton label="Read virtual points policy" icon="document-text-outline" onPress={() => setSubmitted(false)} />
  </ScrollView></ScreenContainer>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 34 },
  notice: { flexDirection: "row", alignItems: "center", gap: 9, backgroundColor: "#302A22", borderWidth: 1, borderColor: "#6A4F2F", borderRadius: 16, padding: 12, marginTop: 13 },
  noticeText: { color: "#E6C895", fontSize: 10, lineHeight: 15, flex: 1 },
  segment: { flexDirection: "row", backgroundColor: COLORS.panel, borderRadius: 15, padding: 4, marginTop: 20 },
  segmentButton: { flex: 1, alignItems: "center", paddingVertical: 11, borderRadius: 12 },
  segmentActive: { backgroundColor: "#30275B" },
  segmentText: { color: COLORS.muted, fontSize: 12, fontWeight: "800" },
  segmentTextActive: { color: COLORS.violetSoft },
  requestCard: { backgroundColor: COLORS.panel, borderRadius: 21, padding: 16, borderWidth: 1, borderColor: COLORS.line, marginTop: 12 },
  fieldLabel: { color: COLORS.muted, fontSize: 11, fontWeight: "800", marginBottom: 11 },
  slabRow: { flexDirection: "row", gap: 7, marginBottom: 15 },
  slab: { flex: 1, backgroundColor: COLORS.panelRaised, borderRadius: 13, borderWidth: 1, borderColor: COLORS.line, padding: 10 },
  slabActive: { borderColor: COLORS.violet, backgroundColor: "#2A2451" },
  slabAmount: { color: COLORS.text, fontSize: 11, fontWeight: "900" },
  slabBonus: { color: COLORS.mint, fontSize: 9, fontWeight: "800", marginTop: 5 },
  dailyButton: { minHeight: 44, marginTop: 10, borderRadius: 13, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.panelRaised, alignItems: "center", justifyContent: "center" },
  dailyText: { color: COLORS.violetSoft, fontSize: 12, fontWeight: "900" },
  environmentStrip: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 12, marginBottom: -2, backgroundColor: "#171A31", borderWidth: 1, borderColor: COLORS.line, borderRadius: 16, paddingHorizontal: 13, paddingVertical: 10 },
  environmentLabel: { color: COLORS.dim, fontSize: 8, fontWeight: "900", letterSpacing: 0.8 },
  environmentName: { color: COLORS.text, fontSize: 12, fontWeight: "900", marginTop: 3 },
  environmentBadge: { color: COLORS.mint, fontSize: 8, fontWeight: "900", letterSpacing: 0.7 },
  virtualMethod: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: COLORS.panelRaised, borderWidth: 1, borderColor: COLORS.line, borderRadius: 14, padding: 11, marginBottom: 12 },
  virtualCardIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: "#30275B", alignItems: "center", justifyContent: "center" },
  virtualMethodCopy: { flex: 1 },
  virtualMethodTitle: { color: COLORS.text, fontSize: 11, fontWeight: "900" },
  virtualMethodMeta: { color: COLORS.dim, fontSize: 9, marginTop: 3 },
  submitted: { minHeight: 52, borderRadius: 15, backgroundColor: "#15392F", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingHorizontal: 13 },
  submittedText: { color: COLORS.mint, fontSize: 11, fontWeight: "800", flexShrink: 1, textAlign: "center" },
  formHint: { color: COLORS.dim, fontSize: 10, textAlign: "center", lineHeight: 15, marginTop: 10 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 25, marginBottom: 12 },
  sectionTitle: { color: COLORS.text, fontSize: 18, fontWeight: "900" },
  testOnly: { color: COLORS.amber, fontSize: 9, fontWeight: "900", letterSpacing: 1 },
  activityCard: { backgroundColor: COLORS.panel, borderRadius: 21, borderWidth: 1, borderColor: COLORS.line, paddingHorizontal: 14, marginBottom: 12 },
  activityRow: { minHeight: 70, flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderBottomColor: COLORS.line, gap: 10 },
  activityIcon: { width: 36, height: 36, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  activityCopy: { flex: 1 },
  activityLabel: { color: COLORS.text, fontSize: 12, fontWeight: "800" },
  activityMeta: { color: COLORS.dim, fontSize: 10, marginTop: 4 },
  activityAmount: { fontSize: 11, fontWeight: "900" },
});
