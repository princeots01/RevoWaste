// app/notifications.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Alert,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BG = "#F6FFF3";
const ACCENT = "#66AA00";
const CARD = "#FFFFFF";
const MUTED = "#6B756F";
const READ_BG = "#F3FFF3";

interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: "n1",
    title: "Scan result: Plastic Bottle",
    body: "We detected Plastic Bottle. You can list it for sale or find a nearby drop-off.",
    time: "2h ago",
    read: false,
  },
  {
    id: "n2",
    title: "New collection point added",
    body: "A new recycling drop-off has opened in GRA Phase 2. Check it out on the map.",
    time: "1 day ago",
    read: false,
  },
  {
    id: "n3",
    title: "Weekly Tips: Rinse before recycling",
    body: "Rinsing containers prevents contamination and increases acceptance rate by recyclers.",
    time: "3 days ago",
    read: true,
  },
  {
    id: "n4",
    title: "Promotion: Bonus points",
    body: "Earn 10% bonus points for all recycled metal items this week.",
    time: "4 days ago",
    read: true,
  },
];

export default function Notifications() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      const newNotif: Notification = {
        id: `n${Date.now()}`,
        title: "Reminder: Sell your recyclables",
        body: "You have recyclables nearby — list them now and earn points!",
        time: "Just now",
        read: false,
      };
      setNotifications((prev) => [newNotif, ...prev]);
      setRefreshing(false);
    }, 900);
  }, []);

  const toggleRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  };

  const clearAll = () => {
    Alert.alert(
      "Clear all notifications",
      "Are you sure you want to clear all notifications?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Clear", style: "destructive", onPress: () => setNotifications([]) },
      ],
      { cancelable: true }
    );
  };

  const renderItem = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[styles.card, item.read && styles.cardRead]}
      activeOpacity={0.8}
      onPress={() => toggleRead(item.id)}
    >
      <View style={styles.cardBody}>
        <View style={styles.row}>
          <Text style={[styles.title, item.read && styles.titleRead]} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>
        <Text style={[styles.body, item.read && styles.bodyRead]} numberOfLines={3}>
          {item.body}
        </Text>

        <View style={styles.cardFooter}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => {
              if (item.title.toLowerCase().includes("map") || item.title.toLowerCase().includes("drop-off")) {
                router.push("/map");
              } else if (item.title.toLowerCase().includes("scan")) {
                router.push("/scan");
              } else {
                toggleRead(item.id);
              }
            }}
          >
            <Ionicons name="chevron-forward" size={18} color={ACCENT} />
            <Text style={styles.actionText}>Open</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, { marginLeft: 12 }]}
            onPress={() => toggleRead(item.id)}
            accessibilityLabel={item.read ? "Mark as unread" : "Mark as read"}
          >
            <Ionicons
              name={item.read ? "mail-unread-outline" : "mail-open-outline"}
              size={18}
              color="#666"
            />
            <Text style={styles.actionText}>{item.read ? "Unread" : "Mark read"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={22} color="#222" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notifications</Text>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity onPress={clearAll} style={styles.iconBtn} accessibilityLabel="Clear all notifications">
            <Ionicons name="trash-outline" size={20} color="#9A9A9A" />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={ACCENT} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="notifications-off-outline" size={48} color={MUTED} />
            <Text style={styles.emptyTitle}>No notifications</Text>
            <Text style={styles.emptySub}>
              You're all caught up — we'll notify you about important updates.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Safe area
  safe: {
    flex: 1,
    backgroundColor: BG,
    marginTop: 20,
  },

  // Header
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: CARD,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#222",
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: CARD,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

  // FlatList container
  list: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 120,
  },

  // Notification card
  card: {
    backgroundColor: CARD,
    borderRadius: 12,
    padding: 12,
    elevation: 2,
  },
  cardRead: {
    backgroundColor: READ_BG,
  },
  cardBody: {},

  // Card content
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 15,
    fontWeight: "800",
    color: "#222",
    flex: 1,
  },
  titleRead: {
    color: "#6B756F",
    fontWeight: "700",
  },
  time: {
    fontSize: 12,
    color: MUTED,
    marginLeft: 8,
  },
  body: {
    marginTop: 8,
    color: MUTED,
    fontSize: 13,
    lineHeight: 18,
  },
  bodyRead: {
    color: "#8A8A8A",
  },

  // Card footer actions
  cardFooter: {
    flexDirection: "row",
    marginTop: 12,
    alignItems: "center",
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionText: {
    color: ACCENT,
    marginLeft: 6,
    fontWeight: "700",
  },

  // Empty state
  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 60,
  },
  emptyTitle: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "800",
    color: "#222",
  },
  emptySub: {
    marginTop: 6,
    color: MUTED,
    textAlign: "center",
    paddingHorizontal: 24,
  },
});
