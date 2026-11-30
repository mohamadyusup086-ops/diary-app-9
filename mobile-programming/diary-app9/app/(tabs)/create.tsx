import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { addDiary } from "../../src/diarySlice";
import { useAppDispatch } from "../../src/hooks";
import MoodPicker from "../../src/MoodPicker";
import { colors, radius } from "../../src/theme";

// Tanggal lokal (bukan UTC) supaya tidak mundur sehari di WIB
function todayLocal() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function CreateScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [mood, setMood] = useState("😊");
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (saving) return;

    if (title.trim().length < 3) {
      Alert.alert("Validasi", "Judul minimal 3 karakter");
      return;
    }
    if (!body.trim()) {
      Alert.alert("Validasi", "Isi diary wajib diisi");
      return;
    }

    setSaving(true);
    try {
      await dispatch(
        addDiary({
          title: title.trim(),
          diary_date: todayLocal(),
          body: body.trim(),
          mood,
        })
      ).unwrap();

      setTitle("");
      setBody("");
      setMood("😊");
      router.replace("/");
    } catch {
      Alert.alert("Error", "Diary gagal disimpan");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={[styles.container, { paddingTop: insets.top + 12 }]}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.header}>Tulis Diary</Text>
      <Text style={styles.sub}>Ceritakan harimu</Text>

      <Text style={styles.label}>Mood hari ini</Text>
      <MoodPicker value={mood} onChange={setMood} />

      <View style={styles.labelRow}>
        <Text style={styles.label}>Judul</Text>
        <Text style={styles.counter}>{title.length}/150</Text>
      </View>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Judul (minimal 3 karakter)"
        placeholderTextColor="#94A3B8"
        maxLength={150}
        style={styles.input}
      />

      <Text style={styles.label}>Cerita</Text>
      <TextInput
        value={body}
        onChangeText={setBody}
        placeholder="Apa yang terjadi hari ini?"
        placeholderTextColor="#94A3B8"
        multiline
        style={[styles.input, styles.body]}
      />

      <Pressable
        style={[styles.button, saving && { opacity: 0.6 }]}
        onPress={save}
        disabled={saving}
      >
        <Text style={styles.buttonText}>
          {saving ? "Menyimpan..." : "Simpan Diary"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingBottom: 32, gap: 8 },
  header: { fontSize: 30, fontWeight: "800", color: colors.text },
  sub: { fontSize: 13, color: colors.sub, marginBottom: 8 },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.text,
    marginTop: 12,
    marginBottom: 6,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  counter: { fontSize: 12, color: colors.sub, marginBottom: 6 },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 14,
    color: colors.text,
    fontSize: 15,
  },
  body: { minHeight: 140, textAlignVertical: "top" },
  button: {
    marginTop: 20,
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: radius.md,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
