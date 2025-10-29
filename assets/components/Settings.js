import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Settings({ duration, onChangeDuration }) {
  const options = [15, 25, 50];

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>Durée par défaut</Text>

      <View style={styles.row}>
        {options.map((m) => (
          <Pressable
            key={m}
            onPress={() => onChangeDuration(m)}
            style={[styles.opt, duration === m && styles.optActive]}
          >
            <Text
              style={[styles.optText, duration === m && styles.optTextActive]}
            >
              {m} min
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.tip}>Tu peux changer la durée à tout moment.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, padding: 16 },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: { color: "#cbd5e1", marginBottom: 12, textAlign: "center" },
  row: { flexDirection: "row", justifyContent: "space-around" },
  opt: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#1f2937",
    borderRadius: 10,
  },
  optActive: { backgroundColor: "#2563eb" },
  optText: { color: "#cbd5e1", fontWeight: "700" },
  optTextActive: { color: "white" },
  tip: { color: "#9ca3af", fontSize: 12, marginTop: 16, textAlign: "center" },
});
