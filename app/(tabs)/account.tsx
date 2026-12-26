import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

import { BrandMark, DemoBadge, Icon, PrimaryButton, ScreenHeader, SecondaryButton } from "@/components/lucky-ui";
import { COLORS } from "@/constants/lucky-data";
import { ScreenContainer } from "@/components/screen-container";
import { useVirtualWallet, VIRTUAL_ENVIRONMENTS } from "@/lib/virtual-wallet";

export default function AccountScreen() {
  const router = useRouter();
  const { environment, setEnvironment, roundsPlayed, roundsWon, resetEnvironment } = useVirtualWallet();
  const [signedIn, setSignedIn] = useState(false);
  const [email, setEmail] = useState("demo@mastercasino.test");
  const [notice, setNotice] = useState("");
  const [guestName, setGuestName] = useState("Guest player");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [motionEnabled, setMotionEnabled] = useState(true);
  useEffect(() => {
    AsyncStorage.getItem("gmch.guest-profile").then((saved) => {
      if (saved) {
        try {
          const profile = JSON.parse(saved) as { name?: string };
          if (profile.name) setGuestName(profile.name);
        } catch {}
      }
    });
  }, []);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URL(window.location.href).searchParams;
    if (params.get("guest") === "1") {
      setSignedIn(true);
      setGuestName(params.get("name")?.trim() || "Guest player");
      setEmail(params.get("name")?.trim() || "Guest player");
    }
  }, []);
  const enterGuestProfile = async () => {
    const name = guestName.trim() || "Guest player";
    setGuestName(name);
    setEmail(name);
    await AsyncStorage.setItem("gmch.guest-profile", JSON.stringify({ name }));
    setSignedIn(true);
  };
  return <ScreenContainer containerClassName="bg-[#080A12]" safeAreaClassName="bg-[#080A12]" edges={["top", "left", "right"]}><ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
    <ScreenHeader eyebrow="Member space" title="Profile" right={<DemoBadge small />} />
    {signedIn ? <View style={styles.profileCard}><View style={styles.profileTop}><View style={styles.profileAvatar}><Text style={styles.profileInitial}>{guestName.slice(0, 1).toUpperCase()}</Text></View><View style={styles.profileCopy}><Text style={styles.profileName}>{guestName}</Text><Text style={styles.profileEmail}>{email}</Text></View><View style={styles.verified}><Icon name="checkmark" size={14} color={COLORS.mint} /></View></View><View style={styles.profileDivider} /><View style={styles.profileStats}><View><Text style={styles.statValue}>{roundsPlayed}</Text><Text style={styles.statLabel}>Rounds played</Text></View><View><Text style={styles.statValue}>{roundsWon}</Text><Text style={styles.statLabel}>Virtual wins</Text></View><View><Text style={styles.statValue}>1,000</Text><Text style={styles.statLabel}>Games cataloged</Text></View></View></View> : <View style={styles.loginCard}><View style={styles.loginMark}><BrandMark /></View><Text style={styles.loginTitle}>Enter the demo arena</Text><Text style={styles.loginDetail}>No signup needed. Enter as a guest and play with fictional virtual points.</Text><Text style={styles.fieldLabel}>Guest display name</Text><View style={styles.inputWrap}><Icon name="person-outline" size={18} color={COLORS.dim} /><TextInput value={guestName} onChangeText={setGuestName} autoCapitalize="words" style={styles.input} /></View><PrimaryButton label="Play as guest" icon="arrow-forward" onPress={enterGuestProfile} /><Text style={styles.formHint}>No real account, payment or age verification is connected.</Text></View>}
    <Text style={styles.sectionLabel}>HUB TOOLS</Text><View style={styles.menuCard}><MenuRow icon="shield-checkmark-outline" title="Safety & fair play" detail="Virtual points only" onPress={() => setNotice("No cash value, no wagering, no payouts. This is a UI sandbox.")} /><MenuRow icon={soundEnabled ? "volume-high-outline" : "volume-mute-outline"} title="Game sounds" detail={soundEnabled ? "On" : "Off"} onPress={() => { setSoundEnabled((current) => !current); setNotice("Game sound preference updated."); }} /><MenuRow icon={motionEnabled ? "sparkles-outline" : "pause-outline"} title="Round animations" detail={motionEnabled ? "On" : "Off"} onPress={() => { setMotionEnabled((current) => !current); setNotice("Round animation preference updated."); }} /><MenuRow icon="refresh-outline" title="Reset virtual environment" detail="Restore 1,000 VP and clear round stats" onPress={() => { resetEnvironment(); setNotice("Current demo environment reset to 1,000 VP."); }} /><MenuRow icon="speedometer-outline" title="Admin preview" detail="Demo admin · mock review only" onPress={() => router.push("/admin" as never)} /></View>
    <Text style={styles.sectionLabel}>DEMO ENVIRONMENTS</Text>
    <View style={styles.environmentCard}>{VIRTUAL_ENVIRONMENTS.map((item) => { const active = environment === item.id; return <Pressable key={item.id} onPress={() => { setEnvironment(item.id); setNotice(`${item.label} activated — this profile has a separate virtual balance.`); }} style={[styles.environmentRow, active && styles.environmentRowActive]}><View style={styles.environmentIcon}><Icon name={active ? "checkmark-circle" : "layers-outline"} size={18} color={active ? COLORS.mint : COLORS.violetSoft} /></View><View style={styles.menuCopy}><Text style={styles.menuTitle}>{item.label}</Text><Text style={styles.menuDetail}>{item.detail}</Text></View>{active ? <Text style={styles.activeText}>ACTIVE</Text> : null}</Pressable>; })}</View>
    {notice ? <View style={styles.noticeCard}><Icon name="information-circle-outline" size={17} color={COLORS.violetSoft} /><Text style={styles.noticeText}>{notice}</Text></View> : null}
    <View style={styles.accountActions}>{signedIn ? <SecondaryButton label="Log out of demo" icon="log-out-outline" onPress={() => setSignedIn(false)} /> : <Pressable onPress={() => setSignedIn(true)}><Text style={styles.registerLink}>Create a demo profile</Text></Pressable>}</View>
    <View style={styles.footer}><Icon name="information-circle-outline" size={16} color={COLORS.dim} /><Text style={styles.footerText}>Production authentication, payments and age verification are not connected.</Text></View>
  </ScrollView></ScreenContainer>;
}

function MenuRow({ icon, title, detail, onPress }: { icon: keyof typeof import("@expo/vector-icons").Ionicons.glyphMap; title: string; detail: string; onPress: () => void }) {
  return <Pressable style={styles.menuRow} onPress={onPress}><View style={styles.menuIcon}><Icon name={icon} size={18} color={COLORS.violetSoft} /></View><View style={styles.menuCopy}><Text style={styles.menuTitle}>{title}</Text><Text style={styles.menuDetail}>{detail}</Text></View><Icon name="chevron-forward" size={17} color={COLORS.dim} /></Pressable>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, paddingTop: 19, paddingBottom: 34 },
  loginCard: { backgroundColor: COLORS.panel, borderRadius: 23, borderWidth: 1, borderColor: COLORS.line, padding: 18 },
  loginMark: { alignItems: "center", marginBottom: 16 },
  loginTitle: { color: COLORS.text, fontSize: 21, fontWeight: "900", textAlign: "center" },
  loginDetail: { color: COLORS.muted, fontSize: 12, lineHeight: 18, textAlign: "center", marginTop: 7, marginBottom: 22 },
  fieldLabel: { color: COLORS.muted, fontSize: 11, fontWeight: "800", marginBottom: 8, marginTop: 12 },
  inputWrap: { height: 51, borderRadius: 14, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.panelRaised, flexDirection: "row", alignItems: "center", paddingHorizontal: 13, gap: 9, marginBottom: 16 },
  input: { flex: 1, color: COLORS.text, fontSize: 13 },
  formHint: { color: COLORS.dim, fontSize: 10, textAlign: "center", marginTop: 11 },
  profileCard: { backgroundColor: COLORS.panel, borderRadius: 23, padding: 18, borderWidth: 1, borderColor: COLORS.line },
  profileTop: { flexDirection: "row", alignItems: "center" },
  profileAvatar: { width: 52, height: 52, borderRadius: 18, backgroundColor: COLORS.violet, alignItems: "center", justifyContent: "center", marginRight: 12 },
  profileInitial: { color: COLORS.white, fontSize: 23, fontWeight: "900" },
  profileCopy: { flex: 1 },
  profileName: { color: COLORS.text, fontWeight: "900", fontSize: 16 },
  profileEmail: { color: COLORS.muted, fontSize: 11, marginTop: 4 },
  verified: { width: 26, height: 26, borderRadius: 9, backgroundColor: "#173A35", alignItems: "center", justifyContent: "center" },
  profileDivider: { height: 1, backgroundColor: COLORS.line, marginVertical: 17 },
  profileStats: { flexDirection: "row", justifyContent: "space-between" },
  statValue: { color: COLORS.text, fontSize: 16, fontWeight: "900" },
  statLabel: { color: COLORS.dim, fontSize: 10, marginTop: 4 },
  sectionLabel: { color: COLORS.dim, fontSize: 10, fontWeight: "900", letterSpacing: 1.1, marginTop: 26, marginBottom: 11 },
  menuCard: { backgroundColor: COLORS.panel, borderRadius: 21, paddingHorizontal: 14, borderWidth: 1, borderColor: COLORS.line },
  menuRow: { minHeight: 69, flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderBottomColor: COLORS.line, gap: 11 },
  menuIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: "#2B2850", alignItems: "center", justifyContent: "center" },
  menuCopy: { flex: 1 },
  menuTitle: { color: COLORS.text, fontSize: 12, fontWeight: "800" },
  menuDetail: { color: COLORS.dim, fontSize: 10, marginTop: 3 },
  environmentCard: { backgroundColor: COLORS.panel, borderRadius: 21, paddingHorizontal: 14, borderWidth: 1, borderColor: COLORS.line },
  environmentRow: { minHeight: 69, flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderBottomColor: COLORS.line, gap: 11 },
  environmentRowActive: { backgroundColor: "#17252B", marginHorizontal: -7, paddingHorizontal: 7, borderRadius: 13 },
  environmentIcon: { width: 34, height: 34, borderRadius: 11, backgroundColor: "#2B2850", alignItems: "center", justifyContent: "center" },
  activeText: { color: COLORS.mint, fontSize: 8, fontWeight: "900", letterSpacing: 0.8 },
  noticeCard: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#201E3B", borderRadius: 15, borderWidth: 1, borderColor: "#3C376C", padding: 12, marginTop: 10 },
  noticeText: { color: COLORS.violetSoft, fontSize: 11, lineHeight: 16, flex: 1 },
  accountActions: { marginTop: 17 },
  registerLink: { color: COLORS.violetSoft, textAlign: "center", fontSize: 12, fontWeight: "800", padding: 8 },
  footer: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 7, marginTop: 22 },
  footerText: { color: COLORS.dim, fontSize: 10, textAlign: "center", flexShrink: 1 },
});
