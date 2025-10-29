import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { formatTime } from "../../app/utils/formatTime";

export default function Stats({ sessionsCount, totalSeconds }) {
  const totalMinutes = Math.floor(totalSeconds / 60);
  const avgSession =
    sessionsCount > 0 ? Math.floor(totalSeconds / sessionsCount) : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Statistics</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Completed sessions</Text>
        <Text style={styles.value}>{sessionsCount}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Ttotal focus time</Text>
        <Text style={styles.value}>{totalMinutes} min</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Average timing / session</Text>
        <Text style={styles.value}>{formatTime(avgSession)}</Text>
      </View>

      <Text style={styles.hint}>
        Tip: Start with short sessions (15–25 min) and then do 3–4 sessions per
        day.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 12 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 8 },
  card: {
    backgroundColor: "#f7f7f7",
    padding: 16,
    borderRadius: 12,
  },
  label: { color: "#666", marginBottom: 4 },
  value: { fontSize: 24, fontWeight: "800" },
  hint: { marginTop: 12, color: "#666" },
});
