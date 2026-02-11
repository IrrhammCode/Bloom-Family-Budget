import { useState } from "react";
import { Text, View, TouchableOpacity, StyleSheet, ScrollView, Dimensions, TextInput, Modal, Keyboard, Platform } from "react-native";

import { useRouter } from "expo-router";
import Animated, { FadeIn, FadeInUp } from "react-native-reanimated";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/lib/app-context";
import { useFinancial, BillCategory } from "@/lib/financial-context";
import { PremiumBackground } from "@/components/ui/premium-background";
import { GradientButton } from "@/components/ui/gradient-button";
import { Ionicons } from "@expo/vector-icons";
import { NumericKeypad } from "@/components/ui/numeric-keypad";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

// Common bills for quick add - sorted by most common first
const COMMON_BILLS = [
  { name: "Rent/Mortgage", category: "housing" as BillCategory, icon: "home-outline" },
  { name: "Electricity", category: "utilities" as BillCategory, icon: "flash-outline" },
  { name: "Gas", category: "utilities" as BillCategory, icon: "flame-outline" },
  { name: "Water", category: "utilities" as BillCategory, icon: "water-outline" },
  { name: "Internet", category: "utilities" as BillCategory, icon: "wifi-outline" },
  { name: "Phone", category: "utilities" as BillCategory, icon: "phone-portrait-outline" },
  { name: "Car Insurance", category: "insurance" as BillCategory, icon: "car-outline" },
  { name: "Health Insurance", category: "insurance" as BillCategory, icon: "medkit-outline" },
  { name: "Car Payment", category: "loans" as BillCategory, icon: "car-sport-outline" },
  { name: "Netflix", category: "subscriptions" as BillCategory, icon: "play-outline" },
  { name: "Spotify", category: "subscriptions" as BillCategory, icon: "musical-notes-outline" },
  { name: "Gym", category: "subscriptions" as BillCategory, icon: "fitness-outline" },
];

interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDay: number;
  category: BillCategory;
}

export default function OnboardingStep3() {
  const router = useRouter();
  const colors = useColors();
  const { completeOnboarding } = useApp();
  const { addBill, completeFinancialSetup } = useFinancial();
  const insets = useSafeAreaInsets();

  // Bills list
  const [bills, setBills] = useState<Bill[]>([]);

  // Add bill modal
  const [showAddBill, setShowAddBill] = useState(false);
  const [selectedBillTemplate, setSelectedBillTemplate] = useState<typeof COMMON_BILLS[0] | null>(null);
  const [newBillAmount, setNewBillAmount] = useState("");
  const [newBillDueDay, setNewBillDueDay] = useState("");
  const [customBillName, setCustomBillName] = useState("");

  // Custom keypad state
  const [showKeypad, setShowKeypad] = useState(false);

  const handleAddBill = () => {
    if (!newBillAmount || !newBillDueDay) return;

    const bill: Bill = {
      id: Date.now().toString(),
      name: selectedBillTemplate?.name || customBillName || "Bill",
      amount: parseInt(newBillAmount.replace(/[^0-9]/g, '')) || 0,
      dueDay: parseInt(newBillDueDay) || 1,
      category: selectedBillTemplate?.category || "other",
    };

    setBills([...bills, bill]);
    setShowAddBill(false);
    setNewBillAmount("");
    setNewBillDueDay("");
    setSelectedBillTemplate(null);
    setCustomBillName("");
  };

  const handleRemoveBill = (id: string) => {
    setBills(bills.filter(b => b.id !== id));
  };

  const handleQuickAddBill = (template: typeof COMMON_BILLS[0]) => {
    setSelectedBillTemplate(template);
    setShowAddBill(true);
  };

  const handleComplete = () => {
    // Add all bills to financial context (they will appear in calendar)
    bills.forEach(bill => {
      addBill({
        name: bill.name,
        amount: bill.amount,
        dueDay: bill.dueDay,
        category: bill.category,
        isAutoPay: false,
      });
    });

    // Mark financial setup as complete
    completeFinancialSetup();

    // Mark onboarding complete
    completeOnboarding();

    // Go to home
    router.replace("/(tabs)/home");
  };

  const handleBack = () => {
    router.back();
  };

  const totalBills = bills.reduce((sum, b) => sum + b.amount, 0);

  return (
    <PremiumBackground variant="home">
      <ScreenContainer edges={["bottom", "left", "right"]} style={styles.transparent}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Back Button */}
          <TouchableOpacity onPress={handleBack} style={styles.floatingBackButton}>
            <Ionicons name="arrow-back-circle" size={40} color="#4A4A4A" />
          </TouchableOpacity>

          {/* Hero Banner */}
          <Animated.View entering={FadeIn.duration(600)} style={styles.heroContainer}>
            <Image
              source={require("@/assets/images/illustrations/onboarding-3-premium.png")}
              style={styles.heroImage}
              contentFit="cover"
            />
            <LinearGradient
              colors={["transparent", "#FDFCF8"]}
              style={styles.heroGradient}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
            />
          </Animated.View>

          {/* Progress Indicator - All Complete */}
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { backgroundColor: '#6B8E78' }]} />
            <View style={[styles.progressBar, { backgroundColor: '#6B8E78' }]} />
            <View style={[styles.progressBar, { backgroundColor: '#6B8E78' }]} />
          </View>

          {/* Content */}
          <Animated.View entering={FadeInUp.duration(600).delay(200)} style={styles.contentPadding}>
            <Text style={styles.title}>Last step — your bills</Text>
            <Text style={styles.subtitle}>
              Let's keep track of what's due so nothing sneaks up on you!
            </Text>

            {/* Privacy Reminder */}
            <View style={styles.privacyReminder}>
              <Ionicons name="calendar" size={14} color="#6B8E78" />
              <Text style={styles.privacyText}>I'll remind you before bills are due</Text>
            </View>

            {/* Bills Summary */}
            {bills.length > 0 && (
              <View style={styles.billsSummary}>
                <Text style={styles.summaryLabel}>Monthly bills total</Text>
                <Text style={styles.summaryAmount}>${totalBills.toLocaleString()}</Text>
              </View>
            )}

            {/* Added Bills List */}
            {bills.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Added bills</Text>
                {bills.map((bill) => (
                  <View key={bill.id} style={styles.billRow}>
                    <View style={styles.billInfo}>
                      <Text style={styles.billName}>{bill.name}</Text>
                      <Text style={styles.billDue}>Due on the {bill.dueDay}{getDaySuffix(bill.dueDay)}</Text>
                    </View>
                    <Text style={styles.billAmount}>${bill.amount.toLocaleString()}</Text>
                    <TouchableOpacity
                      onPress={() => handleRemoveBill(bill.id)}
                      style={styles.removeBtn}
                      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                      <Ionicons name="close-circle" size={22} color="#D4A5A5" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {/* Quick Add Bills */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {bills.length > 0 ? "Add more bills" : "Tap to add a bill"}
              </Text>
              <View style={styles.quickAddGrid}>
                {COMMON_BILLS.filter(b => !bills.some(added => added.name === b.name)).map((bill, index) => (
                  <TouchableOpacity
                    key={bill.name}
                    onPress={() => handleQuickAddBill(bill)}
                    style={styles.quickAddCard}
                    activeOpacity={0.7}
                  >
                    <View style={styles.quickAddIconContainer}>
                      <Ionicons name={bill.icon as any} size={20} color="#6B8E78" />
                    </View>
                    <Text style={styles.quickAddText} numberOfLines={1}>{bill.name}</Text>
                    <View style={styles.quickAddPlusIcon}>
                      <Ionicons name="add-circle" size={18} color="#6B8E78" />
                    </View>
                  </TouchableOpacity>
                ))}

                {/* Custom Bill */}
                <TouchableOpacity
                  onPress={() => setShowAddBill(true)}
                  style={[styles.quickAddCard, styles.customCard]}
                  activeOpacity={0.7}
                >
                  <View style={[styles.quickAddIconContainer, { backgroundColor: '#E8F5EE' }]}>
                    <Ionicons name="create-outline" size={20} color="#6B8E78" />
                  </View>
                  <Text style={[styles.quickAddText, { color: '#6B8E78' }]}>Other...</Text>
                  <View style={styles.quickAddPlusIcon}>
                    <Ionicons name="add-circle" size={18} color="#6B8E78" />
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            {/* Skip Note */}
            <Text style={styles.skipNote}>
              Don't worry, you can always add more later!
            </Text>

          </Animated.View>

          <View style={{ height: 20 }} />
        </ScrollView>

        {/* CTA Button */}
        <Animated.View entering={FadeInUp.duration(600).delay(500)} style={styles.ctaContainer}>
          <GradientButton
            label={bills.length > 0 ? "Let's Go! 🎉" : "I'll Add Them Later"}
            onPress={handleComplete}
            variant="primary"
          />
        </Animated.View>

        {/* Add Bill Modal */}
        <Modal visible={showAddBill} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {selectedBillTemplate ? `Add ${selectedBillTemplate.name}` : "Add Custom Bill"}
                </Text>
                <TouchableOpacity onPress={() => {
                  setShowAddBill(false);
                  setSelectedBillTemplate(null);
                  setCustomBillName("");
                  setNewBillAmount("");
                  setNewBillDueDay("");
                }}>
                  <Ionicons name="close" size={24} color="#8B8B8B" />
                </TouchableOpacity>
              </View>

              {/* Custom Bill Name */}
              {!selectedBillTemplate && (
                <View style={styles.modalField}>
                  <Text style={styles.modalLabel}>Bill name</Text>
                  <TextInput
                    value={customBillName}
                    onChangeText={setCustomBillName}
                    placeholder="e.g. Gym membership"
                    placeholderTextColor="#C0C0C0"
                    style={styles.modalInput}
                  />
                </View>
              )}

              {/* Amount */}
              <View style={styles.modalField}>
                <Text style={styles.modalLabel}>Monthly amount</Text>
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => {
                    Keyboard.dismiss();
                    setShowKeypad(true);
                  }}
                  style={[
                    styles.amountInputRow,
                    showKeypad && { borderColor: '#6B8E78', backgroundColor: '#F9FCFA' }
                  ]}
                >
                  <Text style={styles.dollarSign}>$</Text>
                  <Text style={[styles.amountDisplayText, !newBillAmount && { color: '#C0C0C0' }]}>
                    {newBillAmount || "0"}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Due Day - Calendar Grid */}
              <View style={styles.modalField}>
                <Text style={styles.modalLabel}>Due day of month</Text>
                <View style={styles.dayGrid}>
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                    const isSelected = newBillDueDay === day.toString();
                    return (
                      <TouchableOpacity
                        key={day}
                        onPress={() => {
                          setShowKeypad(false);
                          setNewBillDueDay(day.toString());
                        }}
                        style={[
                          styles.dayCell,
                          isSelected && styles.dayCellSelected
                        ]}
                      >
                        <Text style={[
                          styles.dayText,
                          isSelected && styles.dayTextSelected
                        ]}>
                          {day}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {!showKeypad && (
                <TouchableOpacity
                  onPress={handleAddBill}
                  style={[
                    styles.addBillBtn,
                    (!newBillAmount || !newBillDueDay || (!selectedBillTemplate && !customBillName)) && styles.addBillBtnDisabled
                  ]}
                  disabled={!newBillAmount || !newBillDueDay || (!selectedBillTemplate && !customBillName)}
                >
                  <Ionicons name="checkmark-circle" size={20} color="#fff" style={{ marginRight: 8 }} />
                  <Text style={styles.addBillBtnText}>Add Bill</Text>
                </TouchableOpacity>
              )}

              {/* Custom Numeric Keypad */}
              <NumericKeypad
                isVisible={showKeypad}
                onPress={(digit) => {
                  setNewBillAmount(prev => {
                    const clean = (prev + digit).replace(/[^0-9]/g, '');
                    if (clean) {
                      return parseInt(clean).toLocaleString();
                    }
                    return '';
                  });
                }}
                onDelete={() => {
                  setNewBillAmount(prev => {
                    const clean = prev.replace(/,/g, '').slice(0, -1);
                    if (clean) {
                      return parseInt(clean).toLocaleString();
                    }
                    return '';
                  });
                }}
                onClose={() => setShowKeypad(false)}
              />
            </View>
          </View>
        </Modal>



      </ScreenContainer>
    </PremiumBackground>
  );
}

// Helper for day suffix
function getDaySuffix(day: number): string {
  if (day >= 11 && day <= 13) return 'th';
  switch (day % 10) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
}

const styles = StyleSheet.create({
  transparent: { backgroundColor: "transparent" },
  scrollView: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 20 },
  floatingBackButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
  },
  heroContainer: {
    width: width,
    height: width * 0.55,
    position: "relative",
    marginTop: -40,
  },
  heroImage: { width: "100%", height: "100%" },
  heroGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginVertical: 16,
  },
  progressBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  contentPadding: { paddingHorizontal: 24 },
  title: {
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 8,
    color: "#3D3D3D",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 12,
    color: "#8B8B8B",
    lineHeight: 20,
  },

  // Privacy Reminder
  privacyReminder: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginBottom: 20,
  },
  privacyText: {
    fontSize: 12,
    color: "#6B8E78",
    fontWeight: "600",
  },

  section: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
    color: "#3D3D3D",
  },

  // Bills Summary
  billsSummary: {
    backgroundColor: "#E8F5EE",
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 14,
    color: "#4A7C59",
    fontWeight: "500",
  },
  summaryAmount: {
    fontSize: 22,
    fontWeight: "800",
    color: "#2D5A3D",
  },

  // Bill Row
  billRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#F0EBE5",
  },
  billInfo: { flex: 1 },
  billName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#3D3D3D",
  },
  billDue: {
    fontSize: 12,
    color: "#A0A0A0",
    marginTop: 2,
  },
  billAmount: {
    fontSize: 16,
    fontWeight: "700",
    color: "#3D3D3D",
    marginRight: 10,
  },
  removeBtn: {
    padding: 4,
  },

  // Quick Add - Enhanced Card Design
  quickAddGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  quickAddCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E8E4E0",
    width: '48%',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  customCard: {
    borderStyle: "dashed",
    borderColor: "#6B8E78",
    backgroundColor: "#FCFCFC",
  },
  quickAddIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  quickAddText: {
    flex: 1,
    fontSize: 13,
    fontWeight: "600",
    color: "#4A4A4A",
  },
  quickAddPlusIcon: {
    marginLeft: 4,
  },

  skipNote: {
    textAlign: "center",
    fontSize: 12,
    color: "#B0B0B0",
    marginTop: 8,
  },

  ctaContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#3D3D3D",
  },
  modalField: {
    marginBottom: 18,
  },
  modalLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5D5D5D",
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#3D3D3D",
    borderWidth: 1,
    borderColor: "#E8E4E0",
  },
  amountInputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#E8E4E0",
  },
  dollarSign: {
    fontSize: 20,
    fontWeight: "600",
    color: "#6B8E78",
    marginRight: 4,
  },
  amountInput: {
    flex: 1,
    fontSize: 24,
    fontWeight: "700",
    color: "#3D3D3D",
    paddingVertical: 14,
  },
  amountDisplayText: {
    flex: 1,
    fontSize: 24,
    fontWeight: "700",
    color: "#3D3D3D",
    paddingVertical: 14,
  },
  addBillBtn: {
    backgroundColor: "#4A7C59",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "center",
  },
  addBillBtnDisabled: {
    backgroundColor: "#D0D0D0",
  },
  addBillBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },

  // Calendar Day Grid
  dayGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  dayCell: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
  },
  dayCellSelected: {
    backgroundColor: "#6B8E78",
  },
  dayText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5D5D5D",
  },
  dayTextSelected: {
    color: "#fff",
  },
});

