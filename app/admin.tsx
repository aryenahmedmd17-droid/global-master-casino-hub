import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

import { DemoBadge, Icon, ScreenHeader } from "@/components/lucky-ui";
import { COLORS, formatPoints } from "@/constants/lucky-data";
import { ScreenContainer } from "@/components/screen-container";

const REQUESTS = [
  { id: "REQ-1042", user: "demo.player@test", type: "Virtual points request", amount: 500, status: "Pending" },
  { id: "REQ-1038", user: "preview.user@test", type: "Simulated review", amount: 1000, status: "Approved" },
  { id: "REQ-1031", user: "arcade.fan@test", type: "Virtual points request", amount: 200, status: "Pending" },
];

export default function AdminScreen() {
  const router = useRouter();
  const [approved, setApproved] = useState<string[]>([]);
  return <ScreenContainer containerClassName="bg-[#080A12]" safeAreaClassName="bg-[#080A12]" edges={["top", "left", "right", "bottom"]}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <View style={styles.topBar}><Pressable onPress={() => router.back()} style={styles.back}><Icon name="arrow-back" size={20} color={COLORS.text} /></Pressable><DemoBadge small /><View style={{ width: 42 }} /></View>
    <ScreenHeader eyebrow="Preview console" title="Admin review" />
    <View style={styles.accessCard}><View style={styles.accessIcon}><Icon name="lock-closed" size={19} color={COLORS.mint} /></View><View style={styles.accessCopy}><Text style={styles.accessTitle}>Mock admin access only</Text><Text style={styles.accessText}>Demo admin identity: Ayanahmedhasan9@gmail.com{"\n"}This panel has no real authentication, wallet access, payment API or payout capability.</Text></View></View>
    <View style={styles.metrics}><View style={styles.metric}><Text style={styles.metricValue}>03</Text><Text style={styles.metricLabel}>Test requests</Text></View><View style={styles.metric}><Text style={styles.metricValue}>01</Text><Text style={styles.metricLabel}>Demo approved</Text></View><View style={styles.metric}><Text style={styles.metricValue}>1,000</Text><Text style={styles.metricLabel}>Catalog games</Text></View></View>
    <Text style={styles.sectionLabel}>REQUEST QUEUE · SIMULATED</Text>
    {REQUESTS.map((request) => { const isApproved = approved.includes(request.id) || request.status === "Approved"; return <View key={request.id} style={styles.requestCard}><View style={styles.requestTop}><View><Text style={styles.requestId}>{request.id}</Text><Text style={styles.requestUser}>{request.user}</Text></View><Text style={[styles.status, { color: isApproved ? COLORS.mint : COLORS.amber }]}>{isApproved ? "Approved" : "Pending"}</Text></View><Text style={styles.requestType}>{request.type} · {formatPoints(request.amount)}</Text><View style={styles.divider} />{isApproved ? <View style={styles.doneRow}><Icon name="checkmark-circle" size={17} color={COLORS.mint} /><Text style={styles.doneText}>Recorded as a local demo state only</Text></View> : <Pressable onPress={() => setApproved((current) => [...current, request.id])} style={styles.approveButton}><Text style={styles.approveText}>Mark demo request reviewed</Text><Icon name="checkmark" size={17} color={COLORS.ink} /></Pressable>}</View>; })}
    <View style={styles.footer}><Icon name="shield-checkmark-outline" size={17} color={COLORS.mint} /><Text style={styles.footerText}>No real funds are credited by this button.</Text></View>
  </ScrollView></ScreenContainer>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 34 },
  topBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 19 },
  back: { width: 42, height: 42, borderRadius: 15, backgroundColor: COLORS.panel, borderWidth: 1, borderColor: COLORS.line, alignItems: "center", justifyContent: "center" },
  accessCard: { flexDirection: "row", gap: 11, backgroundColor: "#102A2B", borderWidth: 1, borderColor: "#1B5D5B", borderRadius: 18, padding: 14 },
  accessIcon: { width: 35, height: 35, borderRadius: 12, backgroundColor: "#17403D", alignItems: "center", justifyContent: "center" },
  accessCopy: { flex: 1 },
  accessTitle: { color: COLORS.mint, fontSize: 12, fontWeight: "900" },
  accessText: { color: "#9ED4C7", fontSize: 10, lineHeight: 15, marginTop: 4 },
  metrics: { flexDirection: "row", justifyContent: "space-between", backgroundColor: COLORS.panel, borderRadius: 18, borderWidth: 1, borderColor: COLORS.line, padding: 15, marginTop: 13 },
  metric: { alignItems: "center", flex: 1 },
  metricValue: { color: COLORS.text, fontSize: 21, fontWeight: "900" },
  metricLabel: { color: COLORS.dim, fontSize: 9, marginTop: 4, textAlign: "center" },
  sectionLabel: { color: COLORS.dim, fontSize: 10, fontWeight: "900", letterSpacing: 1.1, marginTop: 25, marginBottom: 11 },
  requestCard: { backgroundColor: COLORS.panel, borderRadius: 19, borderWidth: 1, borderColor: COLORS.line, padding: 15, marginBottom: 10 },
  requestTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  requestId: { color: COLORS.violetSoft, fontSize: 10, fontWeight: "900", letterSpacing: 0.8 },
  requestUser: { color: COLORS.text, fontSize: 13, fontWeight: "800", marginTop: 4 },
  status: { fontSize: 10, fontWeight: "900" },
  requestType: { color: COLORS.muted, fontSize: 11, marginTop: 13 },
  divider: { height: 1, backgroundColor: COLORS.line, marginVertical: 13 },
  approveButton: { minHeight: 42, borderRadius: 13, backgroundColor: COLORS.violet, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  approveText: { color: COLORS.ink, fontSize: 11, fontWeight: "900" },
  doneRow: { flexDirection: "row", alignItems: "center", gap: 7 },
  doneText: { color: COLORS.mint, fontSize: 10, fontWeight: "800" },
  footer: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, marginTop: 15 },
  footerText: { color: COLORS.dim, fontSize: 10 },
});
