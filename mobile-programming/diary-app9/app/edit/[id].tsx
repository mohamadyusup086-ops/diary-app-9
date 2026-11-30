import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { editDiary } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/hooks";
import { confirmAction } from "../../src/confirm";
import MoodPicker from "../../src/MoodPicker";
import { colors, radius } from "../../src/theme";

export default function EditScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { id } = useLocalSearchParams<{ id: string }>();

  const entry = useAppSelector((state) =>
    state.diary.entries.find((item) => item.id === Number(id))
  );

  const [title, setTitle] = useState(entry?.title || "");
  const [body, setBody] = useState(entry?.body || "");
  const [mood, setMood] = useState(entry?.mood || "😊");
  const [saving, setSaving] = useState(false);

  // true kalau ada perubahan yang belum disimpan
  const dirty =
    !!entry &&
    (title !== entry.title || body !== entry.body || mood !== entry.mood);

  // Setelah simpan berhasil, izinkan keluar tanpa konfirmasi
  const allowLeave = useRef(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e: any) => {
      if (!dirty || allowLeave.current) return;

      e.preventDefault();
      confirmAction(
        "Perubahan belum disimpan",
        "Kalau keluar sekarang, perubahanmu akan hilang.",
        "Buang perubahan",
        () => navigation.dispatch(e.data.action)
      );
    });

    return unsubscribe;
  }, [navigation, dirty]);

  if (!entry) {
    return <Text style={{ padding: 16 }}>Diary tidak ditemukan.</Text>;
  }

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
        editDiary({
          id: entry.id,
          data: {
            title: title.trim(),
            diary_date: entry.diary_date,
            body: body.trim(),
            mood,
          },
        })
      ).unwrap();

      allowLeave.current = true; // simpan berhasil, jangan tanya lagi
      router.replace({
        pathname: "/detail/[id]",
        params: { id: String(entry.id) },
      });
    } catch {
      Alert.alert("Error", "Gagal mengubah diary");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.label}>Mood</Text>
      <MoodPicker value={mood} onChange={setMood} />

      <View style={styles.labelRow}>
        <Text style={styles.label}>Judul</Text>
        <Text style={styles.counter}>{title.length}/150</Text>
      </View>
      <TextInput
        value={title}
        onChangeText={setTitle}
        maxLength={150}
        style={styles.input}
      />

      <Text style={styles.label}>Cerita</Text>
      <TextInput
        value={body}
        onChangeText={setBody}
        multiline
        style={[styles.input, styles.body]}
      />

      <Pressable
        style={[styles.button, saving && { opacity: 0.6 }]}
        onPress={save}
        disabled={saving}
      >
        <Text style={styles.buttonText}>
          {saving ? "Menyimpan..." : "Simpan Perubahan"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 32, gap: 8 },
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
