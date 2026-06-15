import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Profile() {
  return (
    <View style={styles.container}>
      <View style={styles.profileSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>İ</Text>
        </View>

        <Text style={styles.name}>Qalib</Text>
        <Text style={styles.email}>Qalib@example.com</Text>
      </View>

      <View style={styles.card}>
        <TouchableOpacity style={styles.item}>
          <Ionicons name="person-outline" size={24} color="#191b4b" />
          <Text style={styles.itemText}>My Account</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="notifications-outline" size={24} color="#191b4b" />
          <Text style={styles.itemText}>Notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="settings-outline" size={24} color="#191b4b" />
          <Text style={styles.itemText}>Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.item}>
          <Ionicons name="log-out-outline" size={24} color="#191b4b" />
          <Text style={styles.itemText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    padding: 20,
  },

  profileSection: {
    alignItems: "center",
    marginTop: 50,
    marginBottom: 30,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#191b4b",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: "white",
    fontSize: 40,
    fontWeight: "bold",
  },

  name: {
    marginTop: 15,
    fontSize: 24,
    fontWeight: "bold",
    color: "#191b4b",
  },

  email: {
    color: "#777",
    marginTop: 5,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 10,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  itemText: {
    marginLeft: 15,
    fontSize: 16,
    color: "#191b4b",
  },
});