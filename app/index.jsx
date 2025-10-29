import React, { useCallback, useState } from "react";
import {
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Stats from "../assets/components/Stats";
import Timer from "../assets/components/Timer";

export default function App() {
  const [tab, setTab] = useState("focus");

  const [sessionsCount, setSessionsCount] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);

  const handleSessionComplete = useCallback((sessionSeconds) => {
    setSessionsCount((c) => c + 1);
    setTotalSeconds((t) => t + sessionSeconds);
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.header}>FOCUSme</Text>

        <View style={styles.content}>
          {tab === "focus" ? (
            <Timer
              onSessionComplete={handleSessionComplete}
              defaultMinutes={25}
            />
          ) : (
            <Stats sessionsCount={sessionsCount} totalSeconds={totalSeconds} />
          )}
        </View>

        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tabBtn, tab === "focus" && styles.tabActive]}
            onPress={() => setTab("focus")}
          >
            <Text
              style={[styles.tabText, tab === "focus" && styles.tabTextActive]}
            >
              Focus
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabBtn, tab === "stats" && styles.tabActive]}
            onPress={() => setTab("stats")}
          >
            <Text
              style={[styles.tabText, tab === "stats" && styles.tabTextActive]}
            >
              Stats
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  container: { flex: 1, alignItems: "stretch" },
  header: { fontSize: 28, fontWeight: "800", textAlign: "center", padding: 16 },
  content: { flex: 1, paddingHorizontal: 16 },
  tabs: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
  },
  tabActive: {
    borderTopWidth: 3,
    borderTopColor: "#3b82f6",
    backgroundColor: "#f9fafb",
  },
  tabText: { fontSize: 16, color: "#666", fontWeight: "600" },
  tabTextActive: { color: "#111" },
});
