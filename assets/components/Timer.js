import React, { useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";
import { formatTime } from "../../app/utils/formatTime";

export default function Timer({ onSessionComplete, defaultMinutes = 25 }) {
  const [duration, setDuration] = useState(defaultMinutes * 60); // seconds
  const [remaining, setRemaining] = useState(defaultMinutes * 60);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  const toggle = () => setRunning((r) => !r);

  const reset = () => {
    setRunning(false);
    setRemaining(duration);
    clearInterval(intervalRef.current);
  };

  const setMinutes = (mins) => {
    const sec = mins * 60;
    setDuration(sec);
    setRemaining(sec);
    setRunning(false);
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    if (!running) {
      clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          Vibration.vibrate(500);
          onSessionComplete(duration);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [running, duration, onSessionComplete]);

  const progress = 1 - remaining / duration; // 0 → 1

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Focus Sessions</Text>

      <View style={styles.quickRow}>
        {[15, 25, 50].map((m) => (
          <TouchableOpacity
            key={m}
            style={styles.chip}
            onPress={() => setMinutes(m)}
          >
            <Text style={styles.chipText}>{m} mins</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Minuteur */}
      <View style={styles.timerCircle}>
        <Text style={styles.time}>{formatTime(remaining)}</Text>
        <Text style={styles.sub}>
          {running ? "In progress..." : remaining === 0 ? "Done !" : "Ready ?"}
        </Text>
      </View>

      {/* Barre de progression simple */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.btn, running ? styles.btnPause : styles.btnStart]}
          onPress={toggle}
        >
          <Text style={styles.btnText}>{running ? "Pause" : "Start"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.btn, styles.btnReset]} onPress={reset}>
          <Text style={styles.btnText}>Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", padding: 24, gap: 16 },
  title: { fontSize: 20, fontWeight: "600" },
  quickRow: { flexDirection: "row", gap: 8 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: "#eee",
  },
  chipText: { fontSize: 14 },
  timerCircle: {
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 6,
    borderColor: "#ddd",
    marginTop: 8,
  },
  time: { fontSize: 48, fontWeight: "700" },
  sub: { marginTop: 4, color: "#666" },
  progressTrack: {
    width: "100%",
    height: 10,
    backgroundColor: "#eee",
    borderRadius: 6,
    overflow: "hidden",
    marginTop: 12,
  },
  progressBar: { height: "100%", backgroundColor: "#3b82f6" },
  actions: { flexDirection: "row", gap: 12, marginTop: 16 },
  btn: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
  btnStart: { backgroundColor: "#16a34a" },
  btnPause: { backgroundColor: "#eab308" },
  btnReset: { backgroundColor: "#ef4444" },
  btnText: { color: "white", fontWeight: "700" },
});
