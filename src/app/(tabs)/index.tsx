import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Home() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.welcome}>Welcome Back!</Text>

        <View style={styles.balanceSection}>
          <Text style={styles.name}>Qalib</Text>
          <Text style={styles.balance}>$9,999</Text>
          <Text style={styles.balanceLabel}>Available Balance</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>Activities</Text>
          <Text style={styles.report}>Monthly report</Text>
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.orangeCard}>
            <Ionicons name="cash-outline" size={34} color="white" />
            <Text style={styles.actionText}>Add expense</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.blueCard}>
            <Ionicons name="add-circle-outline" size={34} color="white" />
            <Text style={styles.actionText}>Topup</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          <View style={styles.smallCard}>
            <Text style={styles.cardTitle}>Shopping</Text>
            <Text style={styles.cardDate}>20 June 2020</Text>
            <Ionicons
              style={styles.icon}
              name="cart-outline"
              size={28}
              color="#191b4b"
            />
          </View>

          <View style={styles.smallCard}>
            <Text style={styles.cardTitle}>Grocery</Text>
            <Text style={styles.cardDate}>20 June 2020</Text>
            <Ionicons
              style={styles.icon}
              name="cube-outline"
              size={28}
              color="#191b4b"
            />
          </View>

          <View style={styles.smallCard}>
            <Text style={styles.cardTitle}>Pharmacy</Text>
            <Text style={styles.cardDate}>20 June 2020</Text>
            <Ionicons
              style={styles.icon}
              name="medical-outline"
              size={28}
              color="#191b4b"
            />
          </View>

          <View style={styles.smallCard}>
            <Text style={styles.cardTitle}>Bills</Text>
            <Text style={styles.cardDate}>20 June 2020</Text>
            <Ionicons
              style={styles.icon}
              name="wallet-outline"
              size={28}
              color="#191b4b"
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },

  headerCard: {
    backgroundColor: "#191b4b",
    height: 250,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    padding: 25,
    justifyContent: "space-between",
  },

  welcome: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },

  balanceSection: {
    alignItems: "flex-end",
  },

  name: {
    color: "white",
    fontSize: 16,
  },

  balance: {
    color: "white",
    fontSize: 40,
    fontWeight: "bold",
  },

  balanceLabel: {
    color: "#cbd5e1",
    fontSize: 14,
  },

  section: {
    padding: 20,
    marginTop: 10,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 28,
    fontWeight: "bold",
  },

  report: {
    color: "#777",
  },

  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  orangeCard: {
    width: "48%",
    backgroundColor: "#ef7d32",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },

  blueCard: {
    width: "48%",
    backgroundColor: "#191b4b",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },

  actionText: {
    color: "white",
    marginTop: 10,
    fontWeight: "600",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  smallCard: {
    width: "48%",
    backgroundColor: "white",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    position: "relative",
    minHeight: 120,
  },

  cardTitle: {
    fontWeight: "bold",
    fontSize: 16,
  },

  cardDate: {
    color: "#999",
    marginTop: 5,
  },

  icon: {
    position: "absolute",
    right: 15,
    bottom: 15,
  },
});