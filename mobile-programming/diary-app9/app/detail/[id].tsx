import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { removeDiary, toggleLiked } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/hooks";
import { confirmAction } from "../../src/confirm";
import { formatDate, formatDateTime } from "../../src/format";
import { colors, radius, shadow } from "../../src/theme";

export default function DetailScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [deleting, setDeleting] = useState(false);
  const [liking, setLiking] = useState(false);

  const entry = useAppSelector((state) =>
    state.diary.entries.find((item) => item.id === Number(id))
  );

  if (!entry) {
    return <Text style={{ padding: 16 }}>Diary tidak ditemukan.</Text>;
  }

  const doRemove = async () => {
    if (deleting) return;

    setDeleting(true);
    try {
      await dispatch(removeDiary(entry.id)).unwrap();
      router.replace("/");
    } catch {
      Alert.alert("Error", "Gagal menghapus diary");
      setDeleting(false);
    }
  };

  const remove = () =>
    confirmAction(
      "Hapus diary?",
      `"${entry.title}" akan dihapus permanen.`,
      "Hapus",
      doRemove
    );

  const toggleFavorite = async () => {
    if (liking) return;

    setLiking(true);
    try {
      await dispatch(
        toggleLiked({ id: entry.id, liked: !entry.liked })
      ).unwrap();
    } catch {
      Alert.alert("Error", "Gagal mengubah favorit");
    } finally {
      setLiking(false);
    }
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={styles.container}
    >
      <View style={styles.hero}>
        <Pressable
          style={[styles.heart, liking && { opacity: 0.5 }]}
          onPress={toggleFavorite}
          disabled={liking}
          hitSlop={10}
        >
          <Ionicons
            name={entry.liked ? "heart" : "heart-outline"}
            size={26}
            color={entry.liked ? colors.love : colors.sub}
          />
        </Pressable>

        <View style={styles.bubble}>
          <Text style={styles.mood}>{entry.mood}</Text>
        </View>
        <Text style={styles.title}>{entry.title}</Text>
        <Text style={styles.date}>{formatDate(entry.diary_date)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.body}>{entry.body}</Text>
      </View>

      <Text style={styles.meta}>
        Dibuat: {formatDateTime(entry.created_at)}
      </Text>

      <View style={styles.actions}>
        <Pressable
          style={[styles.btn, styles.edit]}
          onPress={() =>
            router.push({
              pathname: "/edit/[id]",
              params: { id: String(entry.id) },
            })
          }
        >
          <Ionicons name="create-outline" size={20} color="#fff" />
          <Text style={styles.editText}>Edit</Text>
        </Pressable>

        <Pressable
          style={[styles.btn, styles.delete, deleting && { opacity: 0.6 }]}
          onPress={remove}
          disabled={deleting}
        >
          <Ionicons name="trash-outline" size={20} color={colors.danger} />
          <Text style={styles.deleteText}>
            {deleting ? "Menghapus..." : "Hapus"}
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 14 },
  hero: {
    alignItems: "center",
    padding: 24,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    ...shadow,
  },
  heart: { position: "absolute", top: 14, right: 14 },
  bubble: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  mood: { fontSize: 52 },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
  },
  date: { fontSize: 13, color: colors.sub, marginTop: 6 },
  card: {
    padding: 18,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    ...shadow,
  },
  body: { fontSize: 16, lineHeight: 26, color: colors.text },
  meta: { fontSize: 12, color: colors.sub, textAlign: "center" },
  actions: { flexDirection: "row", gap: 12, marginTop: 6 },
  btn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 14,
    borderRadius: radius.md,
  },
  edit: { backgroundColor: colors.primary },
  editText: { color: "#fff", fontWeight: "700" },
  delete: { backgroundColor: colors.dangerLight },
  deleteText: { color: colors.danger, fontWeight: "700" },
});
